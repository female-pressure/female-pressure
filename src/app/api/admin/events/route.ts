import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  deleteEvent,
  eventExists,
  eventMembersExist,
  insertEvent,
  updateEvent,
} from "@/db/models/eventsModel"
import { requireAdminSection } from "@/lib/auth-server"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { changedMeanwhileError } from "@/lib/validation/errorMessages"
import { eventSchema } from "@/lib/validation/schemas"

const exists = "this event already exists"
// date, title and venue together identify an event
const existsResponse = () =>
  NextResponse.json(
    { error: exists, errors: { date: [], event: [], location: [] } },
    { status: 409 }
  )

const eventKeySchema = z.object({
  date: z.iso.date(),
  event: z.string().trim().min(1),
  location: z.string().trim().min(1),
})

const validateEventReferences = async (
  event: z.infer<typeof eventSchema>
): Promise<string | null> => {
  const memberIds = event.artists.flatMap(({ member_id }) =>
    member_id ? [member_id] : []
  )
  if (!(await eventMembersExist(memberIds))) {
    return "one or more selected members do not exist"
  }

  return null
}

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = eventSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid event data" },
        { status: 400 }
      )
    }

    const event = {
      ...parsed.data,
      city: parsed.data.city || null,
      info: parsed.data.info || null,
    }
    const referenceError = await validateEventReferences(event)
    if (referenceError) {
      return NextResponse.json({ error: referenceError }, { status: 400 })
    }

    if (await eventExists(event.date, event.event, event.location)) {
      return existsResponse()
    }

    await insertEvent(event)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to save event") },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = z
      .object({
        // the version the form loaded, so a save cannot overwrite a change made
        // since [src/db/rowVersion.ts]
        original: eventKeySchema.extend({ version: z.string().min(1) }),
        event: eventSchema,
      })
      .safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid event data" },
        { status: 400 }
      )
    }

    const event = {
      ...parsed.data.event,
      city: parsed.data.event.city || null,
      info: parsed.data.event.info || null,
    }
    const referenceError = await validateEventReferences(event)
    if (referenceError) {
      return NextResponse.json({ error: referenceError }, { status: 400 })
    }

    const { original } = parsed.data
    const keyChanged =
      original.date !== event.date ||
      original.event !== event.event ||
      original.location !== event.location
    if (
      keyChanged &&
      (await eventExists(event.date, event.event, event.location))
    ) {
      return existsResponse()
    }

    const outcome = await updateEvent(
      original.date,
      original.event,
      original.location,
      event,
      original.version
    )
    if (outcome === "gone") {
      return NextResponse.json(
        { error: "event not found or already removed" },
        { status: 404 }
      )
    }
    if (outcome === "changed") {
      return NextResponse.json(
        { error: changedMeanwhileError },
        { status: 409 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to update event") },
      { status: 500 }
    )
  }
}

export async function DELETE(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = eventKeySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "invalid event key" }, { status: 400 })
    }

    const deleted = await deleteEvent(
      parsed.data.date,
      parsed.data.event,
      parsed.data.location
    )
    if (!deleted) {
      return NextResponse.json(
        { error: "event not found or already removed" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to delete event") },
      { status: 500 }
    )
  }
}

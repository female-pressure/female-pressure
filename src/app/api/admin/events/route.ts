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
import { urlValidator } from "@/lib/validation/validators"
import { logError } from "@/lib/log"
import { changedMeanwhileError } from "@/lib/validation/errorMessages"

const eventArtistSchema = z.object({
  artist: z.string().trim().min(1),
  member_id: z.number().int().positive().nullable(),
  connector: z.string().min(1).nullable(),
})

const eventSaveSchema = z
  .object({
    date: z.iso.date(),
    event: z.string().trim().min(1),
    location: z.string().trim().min(1),
    loc_link: urlValidator.nullable(),
    city: z.string().trim().nullable(),
    info: z.string().trim().nullable(),
    info_link: urlValidator.nullable(),
    start_word: z.string().trim().min(1),
    trailing_word: z.string().trim().min(1).nullable(),
    artists: z.array(eventArtistSchema).min(1),
  })
  .superRefine(({ artists }, ctx) => {
    artists.forEach((artist, index) => {
      if (index === 0 && artist.connector !== null) {
        ctx.addIssue({
          code: "custom",
          message: "the first artist cannot have a connector",
          path: ["artists", index, "connector"],
        })
      }
      if (index > 0 && artist.connector === null) {
        ctx.addIssue({
          code: "custom",
          message: "select a connector before each additional artist",
          path: ["artists", index, "connector"],
        })
      }
    })
  })

const eventKeySchema = z.object({
  date: z.iso.date(),
  event: z.string().trim().min(1),
  location: z.string().trim().min(1),
})

const validateEventReferences = async (
  event: z.infer<typeof eventSaveSchema>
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
    const parsed = eventSaveSchema.safeParse(await req.json())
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
      return NextResponse.json(
        { error: "this event already exists" },
        { status: 409 }
      )
    }

    await insertEvent(event)
    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to save event"
    return NextResponse.json({ error: message }, { status: 500 })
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
        event: eventSaveSchema,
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
      return NextResponse.json(
        { error: "this event already exists" },
        { status: 409 }
      )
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
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to update event"
    return NextResponse.json({ error: message }, { status: 500 })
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
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to delete event"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

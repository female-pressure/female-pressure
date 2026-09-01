import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  describeInterval,
  getMaxCatalog,
  updateMaxCatalogInterval,
  updateMaxCatalogMaximum,
} from "@/db/models/maxCatalogModel"
import { auth } from "@/lib/auth-server"
import { ADMIN_SECTION_MIN_LEVEL, hasAdminLevel } from "@/lib/adminAccess"

const updateSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("maximum"),
    table_name: z.string().trim().min(1),
    type: z.string().trim().min(1),
    maximum: z.number().int().min(1).max(32767),
  }),
  z.object({
    kind: z.literal("interval"),
    table_name: z.string().trim().min(1),
    type: z.string().trim().min(1),
    interval: z.string().trim().min(1),
  }),
])

const intervalSyntaxError = (error: unknown): boolean =>
  error instanceof Error &&
  error.message.includes("invalid input syntax for type interval")

const adminGuard = async () => {
  const session = await auth()
  const minLevel = ADMIN_SECTION_MIN_LEVEL["edit-catalogs"]
  if (!hasAdminLevel(session?.user?.role, minLevel)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }
  return null
}

const intervalError = (error: unknown) =>
  intervalSyntaxError(error)
    ? NextResponse.json(
        {
          error:
            "please enter a valid interval, e.g. 6 months, 1 day, 12 hours, 15 minutes, 1 second",
        },
        { status: 400 }
      )
    : null

// reads back what postgres makes of a typed interval, so the confirmation can
// say "1 second" where the admin typed "1"
export async function GET(req: NextRequest) {
  const denied = await adminGuard()
  if (denied) {
    return denied
  }

  const value = (req.nextUrl.searchParams.get("interval") ?? "").trim()
  if (!value) {
    return NextResponse.json(
      { error: "an interval can't be empty" },
      { status: 400 }
    )
  }

  try {
    const { positive, parts } = await describeInterval(value)
    return NextResponse.json({ positive, parts })
  } catch (error) {
    const readable = intervalError(error)
    if (readable) {
      return readable
    }
    // eslint-disable-next-line no-console
    console.error(error)
    return NextResponse.json(
      { error: "failed to read the interval" },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest) {
  const session = await auth()
  const minLevel = ADMIN_SECTION_MIN_LEVEL["edit-catalogs"]
  if (!hasAdminLevel(session?.user?.role, minLevel)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  try {
    const parsed = updateSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid maximums data",
        },
        { status: 400 }
      )
    }

    const { table_name: tableName, type } = parsed.data

    // postgres accepts "0" and negatives; a zero-length validity would expire
    // every link the moment it was sent
    if (parsed.data.kind === "interval") {
      const { positive } = await describeInterval(parsed.data.interval)
      if (!positive) {
        return NextResponse.json(
          { error: "the interval must be longer than zero" },
          { status: 400 }
        )
      }
    }

    // members/join_work_fields is a product rule with no trigger behind it,
    // while fieldsgenres_conn/work field is the cap max_watch enforces on
    // insert. if the join number is the higher of the two, an applicant can
    // pick more work fields than the database accepts and the public join form
    // dies on a raw trigger error - so neither may be moved past the other
    if (parsed.data.kind === "maximum") {
      const limits = await getMaxCatalog()
      const isJoin = tableName === "members" && type === "join_work_fields"
      const isWorkField =
        tableName === "fieldsgenres_conn" && type === "work field"

      if (isJoin && parsed.data.maximum > limits.work_fields) {
        return NextResponse.json(
          {
            error: `work fields on the join form can't be higher than the work fields maximum (${limits.work_fields})`,
          },
          { status: 409 }
        )
      }
      if (isWorkField && parsed.data.maximum < limits.join_work_fields) {
        return NextResponse.json(
          {
            error: `the work fields maximum can't be lower than work fields on the join form (${limits.join_work_fields})`,
          },
          { status: 409 }
        )
      }
    }

    const updated =
      parsed.data.kind === "maximum"
        ? await updateMaxCatalogMaximum(tableName, type, parsed.data.maximum)
        : await updateMaxCatalogInterval(tableName, type, parsed.data.interval)

    if (!updated) {
      return NextResponse.json(
        { error: "maximums entry not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    if (intervalSyntaxError(error)) {
      return NextResponse.json(
        {
          error:
            "please enter a valid interval, e.g. 6 months, 1 day, 12 hours, 15 minutes, 1 second",
        },
        { status: 400 }
      )
    }
    const message =
      error instanceof Error ? error.message : "failed to update maximums"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

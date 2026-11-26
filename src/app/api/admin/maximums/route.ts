import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  compareWithInterval,
  describeInterval,
  getMaxCatalog,
  updateMaxCatalogInterval,
  updateMaxCatalogMaximum,
} from "@/db/models/maxCatalogModel"
import { requireAdminSection } from "@/lib/auth-server"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { intervalSchema, maximumSchema } from "@/lib/validation/schemas"

const updateSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("maximum"),
    table_name: z.string().trim().min(1),
    type: z.string().trim().min(1),
    maximum: maximumSchema.shape.maximum,
  }),
  z.object({
    kind: z.literal("interval"),
    table_name: z.string().trim().min(1),
    type: z.string().trim().min(1),
    interval: intervalSchema.shape.interval,
  }),
])

const intervalSyntaxError = (error: unknown): boolean =>
  error instanceof Error &&
  error.message.includes("invalid input syntax for type interval")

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
  const { denied } = await requireAdminSection("edit-catalogs")
  if (denied) {
    return denied
  }

  const parsed = intervalSchema.shape.interval.safeParse(
    req.nextUrl.searchParams.get("interval") ?? ""
  )
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 }
    )
  }
  const value = parsed.data

  try {
    const { positive, parts } = await describeInterval(value)
    return NextResponse.json({ positive, parts })
  } catch (error) {
    const readable = intervalError(error)
    if (readable) {
      return readable
    }
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to read the interval", false) },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-catalogs")
  if (denied) {
    return denied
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

      // a reminder as long as the validity would go out the night after
      // approval, so neither may be moved past the other
      const { interval } = parsed.data
      if (tableName === "members" && type === "create_account_reminder") {
        const validity = await compareWithInterval(
          interval,
          "members",
          "create_account"
        )
        if (validity && !validity.shorter) {
          return NextResponse.json(
            {
              error: `the reminder must be shorter than the create-account link validity (${validity.stored})`,
            },
            { status: 409 }
          )
        }
      }
      if (tableName === "members" && type === "create_account") {
        const reminder = await compareWithInterval(
          interval,
          "members",
          "create_account_reminder"
        )
        if (reminder && !reminder.longer) {
          return NextResponse.json(
            {
              error: `the create-account link validity must be longer than the reminder (${reminder.stored})`,
            },
            { status: 409 }
          )
        }
      }
    }

    // the join cap has no trigger behind it, the work field cap is enforced on
    // insert: a join cap above it would break the public join form on a raw
    // trigger error, so neither may be moved past the other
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
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to update maximums") },
      { status: 500 }
    )
  }
}

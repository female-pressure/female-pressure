import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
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

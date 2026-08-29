import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  categoryChildCount,
  deleteEntry,
  entryExists,
  entryMemberCount,
  insertCategory,
  insertField,
  moveEntry,
  renameEntry,
  workFieldEntryKind,
} from "@/db/models/fieldsGenresModel"
import { requireSuperadmin } from "@/lib/auth-server"

const addSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("category"),
    name: z.string().trim().min(1),
  }),
  z.object({
    kind: z.literal("field"),
    name: z.string().trim().min(1),
    parent: z.string().trim().min(1),
  }),
])

const updateSchema = z.object({
  name: z.string().trim().min(1),
  newName: z.string().trim().min(1).optional(),
  newParent: z.string().trim().min(1).optional(),
})

const deleteSchema = z.object({
  name: z.string().trim().min(1),
})

const superadminGuard = async () => {
  const problem = await requireSuperadmin()
  if (!problem) {
    return null
  }
  return NextResponse.json(
    { error: problem },
    { status: problem === "not logged in" ? 401 : 403 }
  )
}

const nameTakenMessage =
  "that name is already used by another work field or music genre"

export async function POST(req: NextRequest) {
  const denied = await superadminGuard()
  if (denied) {
    return denied
  }

  try {
    const parsed = addSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid work field data" },
        { status: 400 }
      )
    }

    const { name } = parsed.data
    if (await entryExists(name)) {
      return NextResponse.json({ error: nameTakenMessage }, { status: 409 })
    }

    if (parsed.data.kind === "field") {
      const parentKind = await workFieldEntryKind(parsed.data.parent)
      if (parentKind !== "category") {
        return NextResponse.json(
          { error: "unknown work field category" },
          { status: 400 }
        )
      }
      await insertField(name, parsed.data.parent)
    } else {
      await insertCategory(name)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to add work field"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  const denied = await superadminGuard()
  if (denied) {
    return denied
  }

  try {
    const parsed = updateSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid work field data" },
        { status: 400 }
      )
    }

    const { name, newName, newParent } = parsed.data
    const kind = await workFieldEntryKind(name)
    if (!kind) {
      return NextResponse.json(
        { error: "unknown work field entry" },
        { status: 404 }
      )
    }

    // move first (still keyed by the current name), then rename
    if (newParent && newParent !== name) {
      if (kind !== "field") {
        return NextResponse.json(
          { error: "only work fields can be moved to a category" },
          { status: 400 }
        )
      }
      if ((await workFieldEntryKind(newParent)) !== "category") {
        return NextResponse.json(
          { error: "unknown work field category" },
          { status: 400 }
        )
      }
      const moved = await moveEntry(name, newParent)
      if (!moved) {
        return NextResponse.json(
          { error: "work field not found" },
          { status: 404 }
        )
      }
    }

    if (newName && newName !== name) {
      if (await entryExists(newName)) {
        return NextResponse.json({ error: nameTakenMessage }, { status: 409 })
      }
      const renamed = await renameEntry(name, newName)
      if (!renamed) {
        return NextResponse.json(
          { error: "work field entry not found" },
          { status: 404 }
        )
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to update work field"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await superadminGuard()
  if (denied) {
    return denied
  }

  try {
    const parsed = deleteSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid work field name" },
        { status: 400 }
      )
    }

    const { name } = parsed.data
    const kind = await workFieldEntryKind(name)
    if (!kind) {
      return NextResponse.json(
        { error: "unknown work field entry" },
        { status: 404 }
      )
    }

    if (kind === "category") {
      if ((await categoryChildCount(name)) > 0) {
        return NextResponse.json(
          {
            error:
              "this category still has work fields; move or delete them first",
          },
          { status: 409 }
        )
      }
    } else if ((await entryMemberCount(name)) > 0) {
      return NextResponse.json(
        {
          error:
            "this work field is still used by members; it can't be deleted",
        },
        { status: 409 }
      )
    }

    const deleted = await deleteEntry(name)
    if (!deleted) {
      return NextResponse.json(
        { error: "work field entry not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to delete work field"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

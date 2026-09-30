import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  categoryChildCount,
  deleteEntry,
  entryExists,
  entryMemberCount,
  insertGenre,
  insertGenreCategory,
  moveEntry,
  musicGenreEntryKind,
  renameEntry,
} from "@/db/models/fieldsGenresModel"
import { requireAdminSection } from "@/lib/auth-server"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import {
  catalogCategorySchema,
  musicGenreSchema,
} from "@/lib/validation/schemas"

const addSchema = z.discriminatedUnion("kind", [
  catalogCategorySchema.extend({ kind: z.literal("category") }),
  musicGenreSchema.extend({ kind: z.literal("genre") }),
])

const updateSchema = z.object({
  name: z.string().trim().min(1),
  newName: z.string().trim().min(1).optional(),
  newParent: z.string().trim().min(1).optional(),
})

const deleteSchema = z.object({
  name: z.string().trim().min(1),
})

const nameTakenMessage =
  "that name is already used by another music genre or work field"

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-catalogs")
  if (denied) {
    return denied
  }

  try {
    const parsed = addSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid music genre data",
          errors: parsed.error.flatten((i) => i.message).fieldErrors,
        },
        { status: 400 }
      )
    }

    const { name } = parsed.data
    if (await entryExists(name)) {
      return NextResponse.json(
        { error: nameTakenMessage, errors: { name: [nameTakenMessage] } },
        { status: 409 }
      )
    }

    if (parsed.data.kind === "genre") {
      const parentKind = await musicGenreEntryKind(parsed.data.parent)
      if (parentKind !== "category") {
        return NextResponse.json(
          {
            error:
              "this category doesn't exist any more, please reload the page",
          },
          { status: 400 }
        )
      }
      await insertGenre(name, parsed.data.parent)
    } else {
      await insertGenreCategory(name)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to add music genre") },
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
          error: parsed.error.issues[0]?.message ?? "invalid music genre data",
        },
        { status: 400 }
      )
    }

    const { name, newName, newParent } = parsed.data
    const kind = await musicGenreEntryKind(name)
    if (!kind) {
      return NextResponse.json(
        { error: "unknown music genre entry" },
        { status: 404 }
      )
    }

    // move first (still keyed by the current name), then rename
    if (newParent && newParent !== name) {
      if (kind !== "genre") {
        return NextResponse.json(
          { error: "only music genres can be moved to a category" },
          { status: 400 }
        )
      }
      if ((await musicGenreEntryKind(newParent)) !== "category") {
        return NextResponse.json(
          {
            error:
              "this category doesn't exist any more, please reload the page",
          },
          { status: 400 }
        )
      }
      const moved = await moveEntry(name, newParent)
      if (!moved) {
        return NextResponse.json(
          { error: "music genre not found" },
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
          { error: "music genre entry not found" },
          { status: 404 }
        )
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to update music genre") },
      { status: 500 }
    )
  }
}

export async function DELETE(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-catalogs")
  if (denied) {
    return denied
  }

  try {
    const parsed = deleteSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid music genre name" },
        { status: 400 }
      )
    }

    const { name } = parsed.data
    const kind = await musicGenreEntryKind(name)
    if (!kind) {
      return NextResponse.json(
        { error: "unknown music genre entry" },
        { status: 404 }
      )
    }

    // a genre category is selectable itself, so it needs both guards: no child
    // genres left, and nobody still holding the bare category
    if (kind === "category" && (await categoryChildCount(name)) > 0) {
      return NextResponse.json(
        {
          error:
            "this category still has music genres, move or delete them first",
        },
        { status: 409 }
      )
    }

    if ((await entryMemberCount(name)) > 0) {
      return NextResponse.json(
        {
          error:
            kind === "category"
              ? "this category is still selected by members, it can't be deleted"
              : "this music genre is still used by members, it can't be deleted",
        },
        { status: 409 }
      )
    }

    const deleted = await deleteEntry(name)
    if (!deleted) {
      return NextResponse.json(
        { error: "music genre entry not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to delete music genre") },
      { status: 500 }
    )
  }
}

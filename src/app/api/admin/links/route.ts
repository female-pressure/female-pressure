import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  categoryExists,
  deleteLink,
  insertLink,
  linkExists,
  updateLink,
} from "@/db/models/linksModel"
import { requireAdminSection } from "@/lib/auth-server"
import { urlValidator } from "@/lib/validation/validators"
import { logError } from "@/lib/log"
import { changedMeanwhileError } from "@/lib/validation/errorMessages"

const linkSaveSchema = z.object({
  category: z.string().trim().min(1),
  link_name: z.string().trim().min(1),
  link: urlValidator,
  language: z.string().trim().min(1),
})

const linkKeySchema = z.object({
  category: z.string().trim().min(1),
  link_name: z.string().trim().min(1),
})

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = linkSaveSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid link data" },
        { status: 400 }
      )
    }

    const item = parsed.data
    if (!(await categoryExists(item.category))) {
      return NextResponse.json(
        { error: "selected category does not exist" },
        { status: 400 }
      )
    }
    if (await linkExists(item.category, item.link_name)) {
      return NextResponse.json(
        { error: "a link with that name already exists in this category" },
        { status: 409 }
      )
    }

    await insertLink(item)
    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to save link"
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
        original: linkKeySchema.extend({ version: z.string().min(1) }),
        item: linkSaveSchema,
      })
      .safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid link data" },
        { status: 400 }
      )
    }

    const { original, item } = parsed.data
    if (!(await categoryExists(item.category))) {
      return NextResponse.json(
        { error: "selected category does not exist" },
        { status: 400 }
      )
    }

    const keyChanged =
      original.category !== item.category ||
      original.link_name !== item.link_name
    if (keyChanged && (await linkExists(item.category, item.link_name))) {
      return NextResponse.json(
        { error: "a link with that name already exists in this category" },
        { status: 409 }
      )
    }

    const outcome = await updateLink(original, item, original.version)
    if (outcome === "gone") {
      return NextResponse.json(
        { error: "link not found or already removed" },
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
      error instanceof Error ? error.message : "failed to update link"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = linkKeySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "invalid link key" }, { status: 400 })
    }

    const deleted = await deleteLink(
      parsed.data.category,
      parsed.data.link_name
    )
    if (!deleted) {
      return NextResponse.json(
        { error: "link not found or already removed" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to delete link"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

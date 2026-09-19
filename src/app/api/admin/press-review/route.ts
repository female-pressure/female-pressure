import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  deletePressReview,
  insertPressReview,
  pressReviewExists,
  updatePressReview,
} from "@/db/models/pressReviewModel"
import { requireAdminSection } from "@/lib/auth-server"
import { urlValidator } from "@/lib/validation/validators"
import { logError } from "@/lib/log"
import { changedMeanwhileError } from "@/lib/validation/errorMessages"

const pressReviewSaveSchema = z.object({
  date: z.iso.date(),
  journal: z.string().trim().min(1),
  article: z.string().trim().min(1),
  art_link: urlValidator.nullable(),
  // the country dropdown supplies a valid geo.countries iso2, and the press.iso2
  // foreign key enforces it at the db level, so a light non-empty check is enough
  iso2: z.string().trim().min(1).nullable(),
  author: z.string().trim().min(1).nullable(),
})

const pressReviewKeySchema = z.object({
  date: z.iso.date(),
  journal: z.string().trim().min(1),
  article: z.string().trim().min(1),
})

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = pressReviewSaveSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid press item data",
        },
        { status: 400 }
      )
    }

    const item = parsed.data
    if (await pressReviewExists(item.date, item.journal, item.article)) {
      return NextResponse.json(
        { error: "this press item already exists" },
        { status: 409 }
      )
    }

    await insertPressReview(item)
    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to save press item"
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
        original: pressReviewKeySchema.extend({ version: z.string().min(1) }),
        item: pressReviewSaveSchema,
      })
      .safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid press item data",
        },
        { status: 400 }
      )
    }

    const { original, item } = parsed.data
    const keyChanged =
      original.date !== item.date ||
      original.journal !== item.journal ||
      original.article !== item.article
    if (
      keyChanged &&
      (await pressReviewExists(item.date, item.journal, item.article))
    ) {
      return NextResponse.json(
        { error: "this press item already exists" },
        { status: 409 }
      )
    }

    const outcome = await updatePressReview(original, item, original.version)
    if (outcome === "gone") {
      return NextResponse.json(
        { error: "press item not found or already removed" },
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
      error instanceof Error ? error.message : "failed to update press item"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = pressReviewKeySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid press item key" },
        { status: 400 }
      )
    }

    const deleted = await deletePressReview(
      parsed.data.date,
      parsed.data.journal,
      parsed.data.article
    )
    if (!deleted) {
      return NextResponse.json(
        { error: "press item not found or already removed" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to delete press item"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

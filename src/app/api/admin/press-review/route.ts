import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  deletePressReview,
  insertPressReview,
  pressReviewExists,
  updatePressReview,
} from "@/db/models/pressReviewModel"
import { auth } from "@/lib/auth-server"
import { urlValidator } from "@/lib/validation/validators"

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
  const session = await auth()
  if (!session?.user?.memberId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }
  if (!session.user.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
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
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to save press item"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  try {
    const parsed = z
      .object({ original: pressReviewKeySchema, item: pressReviewSaveSchema })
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

    const updated = await updatePressReview(original, item)
    if (!updated) {
      return NextResponse.json(
        { error: "press item not found or already removed" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to update press item"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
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
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to delete press item"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

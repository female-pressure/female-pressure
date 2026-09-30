import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  categoryExists,
  categoryHasLinks,
  deleteCategory,
  insertCategory,
  updateCategory,
} from "@/db/models/linksModel"
import { requireAdminSection } from "@/lib/auth-server"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { linkCategorySchema } from "@/lib/validation/schemas"

const categoryKeySchema = z.object({
  category: z.string().trim().min(1),
})

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-catalogs")
  if (denied) {
    return denied
  }

  try {
    const parsed = linkCategorySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid category data",
          errors: parsed.error.flatten((i) => i.message).fieldErrors,
        },
        { status: 400 }
      )
    }

    const { category, cat_title } = parsed.data
    if (await categoryExists(category)) {
      const exists = "this category key already exists"
      return NextResponse.json(
        { error: exists, errors: { category: [exists] } },
        { status: 409 }
      )
    }

    await insertCategory(category, cat_title)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to save category") },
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
    const parsed = linkCategorySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid category data",
          errors: parsed.error.flatten((i) => i.message).fieldErrors,
        },
        { status: 400 }
      )
    }

    const { category, cat_title } = parsed.data
    const updated = await updateCategory(category, cat_title)
    if (!updated) {
      return NextResponse.json({ error: "category not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to update category") },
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
    const parsed = categoryKeySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid category key" },
        { status: 400 }
      )
    }

    const { category } = parsed.data
    if (await categoryHasLinks(category)) {
      return NextResponse.json(
        { error: "this category still has links; move or delete them first" },
        { status: 409 }
      )
    }

    const deleted = await deleteCategory(category)
    if (!deleted) {
      return NextResponse.json({ error: "category not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to delete category") },
      { status: 500 }
    )
  }
}

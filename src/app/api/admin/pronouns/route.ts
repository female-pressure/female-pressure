import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  deletePronounsSet,
  getPronouns,
  insertPronounsSet,
  pronounsSetExists,
  pronounsSetMemberCount,
  restorePronounsSet,
  updatePronounsOrder,
} from "@/db/models/pronounsCatalogModel"
import { requireAdminSection } from "@/lib/auth-server"
import { logError } from "@/lib/log"

// pronouns_catalog.pronouns is varchar(40) and checked to be lower(btrim(…)),
// so the input is normalised here and the constraint is the backstop
const pronounsValue = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "please enter a set of pronouns")
  .max(40, "a set of pronouns can have a maximum of 40 characters")

const pronounsSchema = z.object({
  pronouns: pronounsValue,
})

// undoing a delete posts the set together with the order the catalog held
// before it was deleted, so the set goes back to its old place rather than to
// the end of the list
const addSchema = pronounsSchema.extend({
  restoreOrder: z.array(pronounsValue).min(1).optional(),
})

const orderSchema = z.object({
  ordered: z.array(pronounsValue).min(1),
})

const inUseMessage = (count: number) =>
  count === 1
    ? "1 member still uses this set of pronouns; change their pronouns first"
    : `${count} members still use this set of pronouns; change their pronouns first`

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-catalogs")
  if (denied) {
    return denied
  }

  try {
    const parsed = addSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid pronouns" },
        { status: 400 }
      )
    }

    const { pronouns, restoreOrder } = parsed.data
    if (await pronounsSetExists(pronouns)) {
      return NextResponse.json(
        { error: "this set of pronouns already exists" },
        { status: 409 }
      )
    }

    if (!restoreOrder) {
      await insertPronounsSet(pronouns)
      return NextResponse.json({ success: true })
    }

    // the posted order must be exactly the catalog as it is now plus the set
    // being restored - if it is not, the catalog was edited elsewhere while
    // this page was open and the old place no longer means anything
    const current = await getPronouns()
    const restores =
      restoreOrder.length === current.length + 1 &&
      restoreOrder.includes(pronouns) &&
      current.every((set) => restoreOrder.includes(set))
    if (!restores) {
      return NextResponse.json(
        { error: "the pronouns catalog changed, please reload the page" },
        { status: 409 }
      )
    }

    await restorePronounsSet(pronouns, restoreOrder)
    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to add the pronouns"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-catalogs")
  if (denied) {
    return denied
  }

  try {
    const parsed = orderSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid pronouns order" },
        { status: 400 }
      )
    }

    // the new order must hold exactly the sets the catalog holds - if it does
    // not, the catalog was edited elsewhere while this page was open
    const { ordered } = parsed.data
    const current = await getPronouns()
    const unchanged =
      current.length === ordered.length &&
      current.every((pronouns) => ordered.includes(pronouns))
    if (!unchanged) {
      return NextResponse.json(
        { error: "the pronouns catalog changed, please reload the page" },
        { status: 409 }
      )
    }

    await updatePronounsOrder(ordered)
    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to save the new order"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-catalogs")
  if (denied) {
    return denied
  }

  try {
    const parsed = pronounsSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json({ error: "invalid pronouns" }, { status: 400 })
    }

    const { pronouns } = parsed.data
    const memberCount = await pronounsSetMemberCount(pronouns)
    if (memberCount > 0) {
      return NextResponse.json(
        { error: inUseMessage(memberCount) },
        { status: 409 }
      )
    }

    const deleted = await deletePronounsSet(pronouns)
    if (!deleted) {
      return NextResponse.json(
        { error: "set of pronouns not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to delete the pronouns"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  deletePronounsSet,
  getPronouns,
  insertPronounsSet,
  pronounsSetExists,
  pronounsSetMemberCount,
  updatePronounsOrder,
} from "@/db/models/pronounsCatalogModel"
import { requireSuperadmin } from "@/lib/auth-server"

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

const orderSchema = z.object({
  ordered: z.array(pronounsValue).min(1),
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

const inUseMessage = (count: number) =>
  count === 1
    ? "1 member still uses this set of pronouns; change their pronouns first"
    : `${count} members still use this set of pronouns; change their pronouns first`

export async function POST(req: NextRequest) {
  const denied = await superadminGuard()
  if (denied) {
    return denied
  }

  try {
    const parsed = pronounsSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid pronouns" },
        { status: 400 }
      )
    }

    const { pronouns } = parsed.data
    if (await pronounsSetExists(pronouns)) {
      return NextResponse.json(
        { error: "this set of pronouns already exists" },
        { status: 409 }
      )
    }

    await insertPronounsSet(pronouns)
    return NextResponse.json({ success: true })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to add the pronouns"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  const denied = await superadminGuard()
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
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to save the new order"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const denied = await superadminGuard()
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
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to delete the pronouns"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

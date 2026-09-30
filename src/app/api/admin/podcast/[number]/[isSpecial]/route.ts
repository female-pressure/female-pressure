import { NextResponse, type NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import {
  deletePodcast,
  podcastCover,
  podcastExists,
  podcastMemberExists,
  updatePodcast,
} from "@/db/models/podcastModel"
import { removePodcastCover, savePodcastCover } from "@/lib/podcastCover"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { changedMeanwhileError } from "@/lib/validation/errorMessages"
import { issuesByField, podcastUpdateSchema } from "@/lib/validation/schemas"

type RouteContext = {
  params: Promise<{ number: string; isSpecial: string }>
}

async function authorizeAndParseKey(context: RouteContext) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return { error: denied }
  }

  const { number: numberParam, isSpecial: isSpecialParam } =
    await context.params
  if (!/^\d+$/.test(numberParam)) {
    return {
      error: NextResponse.json(
        { error: "invalid podcast number" },
        { status: 400 }
      ),
    }
  }
  if (isSpecialParam !== "true" && isSpecialParam !== "false") {
    return {
      error: NextResponse.json(
        { error: "invalid special edition value" },
        { status: 400 }
      ),
    }
  }

  return {
    number: Number.parseInt(numberParam, 10),
    isSpecial: isSpecialParam === "true",
  }
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const key = await authorizeAndParseKey(context)
    if ("error" in key) {
      return key.error
    }

    const parsed = podcastUpdateSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid podcast data",
          errors: issuesByField(parsed.error),
        },
        { status: 400 }
      )
    }

    if (
      parsed.data.member_id &&
      !(await podcastMemberExists(parsed.data.member_id))
    ) {
      return NextResponse.json(
        { error: "selected member does not exist" },
        { status: 400 }
      )
    }

    const targetKeyChanged =
      parsed.data.number !== key.number ||
      parsed.data.is_special !== key.isSpecial
    if (
      targetKeyChanged &&
      (await podcastExists(parsed.data.number, parsed.data.is_special))
    ) {
      return NextResponse.json(
        {
          error: "a podcast with that number and special status already exists",
          errors: { number: [] },
        },
        { status: 409 }
      )
    }

    const existingCover = await podcastCover(key.number, key.isSpecial)
    const cover = parsed.data.cover_url
      ? await savePodcastCover(
          parsed.data.cover_url,
          parsed.data.number,
          parsed.data.is_special
        )
      : existingCover

    const { version, ...podcast } = parsed.data
    const outcome = await updatePodcast(
      key.number,
      key.isSpecial,
      {
        ...podcast,
        cover,
        special_title: podcast.is_special ? podcast.special_title : null,
      },
      version
    )
    if (outcome !== "saved") {
      if (cover && cover !== existingCover) {
        await removePodcastCover(cover)
      }
      return outcome === "changed"
        ? NextResponse.json({ error: changedMeanwhileError }, { status: 409 })
        : NextResponse.json(
            { error: "podcast not found or already removed" },
            { status: 404 }
          )
    }
    if (existingCover && cover !== existingCover) {
      await removePodcastCover(existingCover).catch(() => undefined)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to update podcast") },
      { status: 500 }
    )
  }
}

export async function DELETE(_: NextRequest, context: RouteContext) {
  try {
    const key = await authorizeAndParseKey(context)
    if ("error" in key) {
      return key.error
    }

    const cover = await podcastCover(key.number, key.isSpecial)
    const deleted = await deletePodcast(key.number, key.isSpecial)
    if (!deleted) {
      return NextResponse.json(
        { error: "podcast not found or already removed" },
        { status: 404 }
      )
    }
    if (cover) {
      await removePodcastCover(cover).catch(() => undefined)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to delete podcast") },
      { status: 500 }
    )
  }
}

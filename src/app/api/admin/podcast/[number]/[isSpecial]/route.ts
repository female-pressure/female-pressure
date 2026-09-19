import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { requireAdminSection } from "@/lib/auth-server"
import {
  deletePodcast,
  podcastCover,
  podcastExists,
  podcastMemberExists,
  updatePodcast,
} from "@/db/models/podcastModel"
import { removePodcastCover, savePodcastCover } from "@/lib/podcastCover"
import {
  podcastHtmlField,
  podcastTracklistField,
} from "@/lib/validation/podcastHtml"
import { logError } from "@/lib/log"
import { changedMeanwhileError } from "@/lib/validation/errorMessages"

type RouteContext = {
  params: Promise<{ number: string; isSpecial: string }>
}

const podcastUpdateSchema = z
  .object({
    number: z.number().int().positive(),
    recording_artist: z.string().trim().nullable(),
    podcast_link: z.string().trim().nullable(),
    cover_url: z.url().nullable(),
    member_id: z.number().int().positive().nullable(),
    is_special: z.boolean(),
    special_title: z.string().trim().nullable(),
    description_html: podcastHtmlField(),
    tracklist: podcastTracklistField(),
    // the version the form loaded, so a save cannot overwrite a change made
    // since [src/db/rowVersion.ts]
    version: z.string().min(1),
  })
  .refine(
    ({ is_special, special_title }) => !is_special || !!special_title?.length,
    {
      message: "special edition title is required",
      path: ["special_title"],
    }
  )
  .refine(
    ({ member_id, recording_artist }) => !member_id || !!recording_artist,
    {
      message: "recording artist is required when a member is linked",
      path: ["recording_artist"],
    }
  )

// the issues grouped by the field they belong to, so the form can mark each one
// and print its problems underneath. the flash keeps the first message for the
// cases the form has no field for.
const fieldErrors = (error: z.ZodError) => {
  const errors: Record<string, string[]> = {}
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form")
    errors[field] = [...(errors[field] ?? []), issue.message]
  }
  return errors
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
          errors: fieldErrors(parsed.error),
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
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to update podcast"
    return NextResponse.json({ error: message }, { status: 500 })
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
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to delete podcast"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

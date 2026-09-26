import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { requireAdminSection } from "@/lib/auth-server"
import {
  insertPodcast,
  podcastExists,
  podcastMemberExists,
} from "@/db/models/podcastModel"
import { removePodcastCover, savePodcastCover } from "@/lib/podcastCover"
import {
  podcastHtmlField,
  podcastTracklistField,
} from "@/lib/validation/podcastHtml"
import { logError } from "@/lib/log"

const podcastSaveSchema = z
  .object({
    number: z.number().int().positive(),
    recording_artist: z.string().trim().min(1),
    podcast_link: z.string().trim().min(1),
    cover_url: z.url({
      error: "no cover yet, fetch the soundcloud url to add one",
    }),
    member_id: z.number().int().positive().nullable(),
    is_special: z.boolean(),
    special_title: z.string().trim(),
    description_html: podcastHtmlField(),
    tracklist: podcastTracklistField(),
  })
  .refine(({ is_special, special_title }) => !is_special || !!special_title, {
    message: "special edition title is required",
    path: ["special_title"],
  })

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

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = podcastSaveSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid podcast data",
          errors: fieldErrors(parsed.error),
        },
        { status: 400 }
      )
    }

    const {
      number,
      recording_artist,
      podcast_link,
      cover_url,
      member_id,
      is_special,
      special_title,
      description_html,
      tracklist,
    } = parsed.data

    if (member_id && !(await podcastMemberExists(member_id))) {
      return NextResponse.json(
        { error: "selected member does not exist" },
        { status: 400 }
      )
    }

    if (await podcastExists(number, is_special)) {
      return NextResponse.json(
        {
          error: `${is_special ? "special edition " : ""}podcast #${number} already exists`,
        },
        { status: 409 }
      )
    }

    const cover = await savePodcastCover(cover_url, number, is_special)
    try {
      await insertPodcast({
        number,
        is_special,
        special_title: is_special ? special_title : null,
        member_id,
        recording_artist,
        podcast_link,
        cover,
        description_html,
        tracklist,
        comment: null,
      })
    } catch (error) {
      await removePodcastCover(cover).catch(() => undefined)
      throw error
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to save podcast"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

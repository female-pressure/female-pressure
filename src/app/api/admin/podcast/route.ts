import { NextResponse, type NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import {
  insertPodcast,
  podcastExists,
  podcastMemberExists,
} from "@/db/models/podcastModel"
import { removePodcastCover, savePodcastCover } from "@/lib/podcastCover"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { issuesByField, podcastSchema } from "@/lib/validation/schemas"

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = podcastSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "invalid podcast data",
          errors: issuesByField(parsed.error),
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
          errors: { number: [] },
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
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to save podcast") },
      { status: 500 }
    )
  }
}

import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { requireAdminSection } from "@/lib/auth-server"
import {
  podcastCover,
  podcastLink,
  updatePodcastImport,
} from "@/db/models/podcastModel"
import {
  fetchSoundCloudOembed,
  oembedUrlFromPlayer,
  parseSoundCloudOembed,
} from "@/lib/podcastSoundcloud"
import { removePodcastCover, savePodcastCover } from "@/lib/podcastCover"
import { logError } from "@/lib/log"

/*
 * Re-imports episodes from SoundCloud, in small batches driven by the admin
 * panel. Every episode is handled on its own and reports its own outcome, so
 * one dead link never costs the rest of the batch.
 *
 * The url is read from the row rather than taken from the request: the browser
 * says which episodes to do, never what to fetch for them.
 */
const BATCH_LIMIT = 5

const refetchSchema = z.object({
  episodes: z
    .array(
      z.object({
        number: z.number().int().positive(),
        is_special: z.boolean(),
      })
    )
    .min(1)
    .max(BATCH_LIMIT),
  // "cover" leaves description and tracklist untouched, which also means it
  // never parses the title and so works on episodes whose title does not fit
  // the expected pattern
  mode: z.enum(["cover", "cover-and-text"]),
})

type Mode = z.infer<typeof refetchSchema>["mode"]
type Episode = z.infer<typeof refetchSchema>["episodes"][number]

type EpisodeResult = Episode & {
  status: "updated" | "skipped" | "failed"
  reason?: string
}

const refetchEpisode = async (
  episode: Episode,
  mode: Mode
): Promise<EpisodeResult> => {
  const { number, is_special } = episode

  const link = await podcastLink(number, is_special)
  if (!link) {
    return { ...episode, status: "skipped", reason: "no link stored" }
  }

  const trackUrl = oembedUrlFromPlayer(link)
  if (!trackUrl) {
    return {
      ...episode,
      status: "failed",
      reason: "the stored link is not a soundcloud player url",
    }
  }

  const oembed = await fetchSoundCloudOembed(trackUrl)

  let text: { description_html: string; tracklist: string[] } | undefined
  if (mode === "cover-and-text") {
    const draft = parseSoundCloudOembed(oembed)
    // a special edition's title carries no episode number, so there is nothing
    // to check the row against. covers-only never gets here.
    if (draft.number === null) {
      return {
        ...episode,
        status: "failed",
        reason:
          "the soundcloud title has no episode number, re-fetch this one in covers-only mode",
      }
    }
    // the row says which episode this is; a parsed number that disagrees means
    // the stored link points at a different track, which is not ours to guess
    if (draft.number !== number) {
      return {
        ...episode,
        status: "failed",
        reason: `the track is episode ${draft.number}, not ${number}`,
      }
    }
    // the podcasts_tracklist_check constraint refuses an empty array, and the
    // add and edit routes refuse it too. say so here rather than letting the
    // database answer with a constraint name.
    if (draft.tracklist.length === 0) {
      return {
        ...episode,
        status: "failed",
        reason: "soundcloud has no tracklist for this episode",
      }
    }
    text = {
      description_html: draft.description_html,
      tracklist: draft.tracklist,
    }
  }

  const existingCover = await podcastCover(number, is_special)
  const cover = await savePodcastCover(oembed.thumbnail_url, number, is_special)

  const updated = await updatePodcastImport(number, is_special, {
    cover,
    ...text,
  })
  if (!updated) {
    if (cover !== existingCover) {
      await removePodcastCover(cover).catch(() => undefined)
    }
    return {
      ...episode,
      status: "failed",
      reason: "the episode was removed while the batch was running",
    }
  }

  if (existingCover && cover !== existingCover) {
    await removePodcastCover(existingCover).catch(() => undefined)
  }

  return { ...episode, status: "updated" }
}

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = refetchSchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid refetch request" },
        { status: 400 }
      )
    }

    const { episodes, mode } = parsed.data
    const results: EpisodeResult[] = []

    // one after another, not in parallel: this hits soundcloud once per episode
    for (const episode of episodes) {
      try {
        results.push(await refetchEpisode(episode, mode))
      } catch (error) {
        logError(error)
        results.push({
          ...episode,
          status: "failed",
          reason:
            error instanceof Error ? error.message : "could not be refetched",
        })
      }
    }

    return NextResponse.json({ results })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to refetch podcasts"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

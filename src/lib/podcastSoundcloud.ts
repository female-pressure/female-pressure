import { applyHouseStyle } from "@/lib/houseStyle"

interface SoundCloudOembedResponse {
  title: string
  description: string
  html: string
  thumbnail_url: string
}

export interface ParsedPodcastDraft {
  /*
   * Both come from the soundcloud title, and a special edition has neither:
   * "podcast Special Edition 20th Anniversary of female:pressure" carries no
   * episode number and no artist. Everything else in the response is still
   * usable, so they are left unset rather than failing the whole fetch, and the
   * admin fills them in.
   */
  number: number | null
  recording_artist: string
  description_html: string
  tracklist: string[]
  podcast_link: string
  cover_url: string
}

const SOUNDCLOUD_HOSTS = new Set(["soundcloud.com", "www.soundcloud.com"])

const TITLE_PATTERN =
  /episode\s*[_–-]?\s*(\d+)\s*[_–-]?\s*(.+?)\s+by\s+female:?pressure\s*$/i

// the colon is optional and may be spaced away from the word: soundcloud
// descriptions are typed by hand, and "TRACKLIST :" is as common as "TRACKLIST:".
// deliberately still only this one word, since matching "tracks" or "playlist"
// too could split a description that merely mentions them.
const TRACKLIST_SPLIT = /\n\s*TRACKLIST\s*:?\s*\n/i

const URL_LINE = /^https?:\/\//i

/*
 * The two shapes oembed answers to: a track page url, and the api track url a
 * player embed carries in its url parameter. The second is what a stored
 * podcast_link holds, which is how an episode already in the database can be
 * fetched again without anyone looking up its page url.
 */
function isSoundCloudOembedUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim())
    return (
      SOUNDCLOUD_HOSTS.has(parsed.hostname) ||
      (parsed.hostname === "api.soundcloud.com" &&
        /^\/tracks\/\d+$/.test(parsed.pathname))
    )
  } catch {
    return false
  }
}

function isSoundCloudSetUrl(url: string): boolean {
  try {
    return new URL(url.trim()).pathname.includes("/sets/")
  } catch {
    return false
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

// a bare url line is labelled by host and path, without the protocol, a leading
// www, a query string or a trailing slash. the full url stays in the title, so
// the title says something the link text does not.
function linkLabel(url: string): string {
  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, "")
    const path = parsed.pathname.replace(/\/$/, "")
    return `${host}${path}`
  } catch {
    return url
  }
}

function plainTextSectionToHtml(text: string): string {
  const lines = text
    .trim()
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)

  return lines
    .map((line) => {
      if (URL_LINE.test(line)) {
        const href = escapeHtml(line)
        const label = escapeHtml(linkLabel(line))
        return `<a href="${href}" title="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
      }
      return escapeHtml(line)
    })
    .join("<br>\n")
}

function parsePodcastTitle(title: string): {
  number: number
  recording_artist: string
} | null {
  const match = title.trim().match(TITLE_PATTERN)
  if (!match) {
    return null
  }

  const number = Number.parseInt(match[1], 10)
  const recording_artist = match[2].trim()

  if (!Number.isFinite(number) || recording_artist.length === 0) {
    return null
  }

  return { number, recording_artist }
}

function splitDescription(description: string): {
  bioText: string
  tracklist: string[]
} {
  const parts = description.split(TRACKLIST_SPLIT)
  const bioText = parts[0]?.trim() ?? ""
  const tracklistText = parts[1]?.trim() ?? ""

  const tracklist = tracklistText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)

  return { bioText, tracklist }
}

export function isPodcastEmbed(value: string): boolean {
  const trimmed = value.trim()
  return (
    trimmed.startsWith("<iframe") ||
    trimmed.includes("w.soundcloud.com/player") ||
    trimmed.includes("player?url=")
  )
}

function isPodcastIframeHtml(value: string): boolean {
  return value.trim().toLowerCase().startsWith("<iframe")
}

function extractIframeSrc(html: string): string | null {
  const match = html.trim().match(/<iframe[^>]+src="([^"]+)"/i)
  return match?.[1]?.replaceAll("&amp;", "&") ?? null
}

// force the classic (compact) soundcloud player: artwork shown whole as a
// small square on the left, rather than the tall visual player that crops the
// artwork into a wide background banner.
function forceClassicPlayer(src: string): string {
  try {
    const url = new URL(src)
    url.searchParams.set("visual", "false")
    url.searchParams.set("show_artwork", "true")
    return url.toString()
  } catch {
    return src
  }
}

export function getPodcastEmbedSrc(value: string): string | null {
  const trimmed = value.trim()
  if (!trimmed) {
    return null
  }

  if (isPodcastIframeHtml(trimmed)) {
    const src = extractIframeSrc(trimmed)
    return src ? forceClassicPlayer(src) : null
  }

  if (
    trimmed.includes("w.soundcloud.com/player") ||
    trimmed.includes("player?url=")
  ) {
    return forceClassicPlayer(trimmed)
  }

  return null
}

/*
 * The track url a stored player embed points at, which is what oembed needs.
 * Null when the link is not a player url, or carries no url parameter oembed
 * would accept. Takes a pasted iframe too, since getPodcastEmbedSrc does.
 */
export function oembedUrlFromPlayer(playerSrc: string): string | null {
  const src = getPodcastEmbedSrc(playerSrc)
  if (!src) {
    return null
  }
  try {
    const url = new URL(src).searchParams.get("url")
    return url && isSoundCloudOembedUrl(url) ? url : null
  } catch {
    return null
  }
}

export function parseSoundCloudOembed(
  oembed: SoundCloudOembedResponse
): ParsedPodcastDraft {
  const titleParts = parsePodcastTitle(oembed.title)

  const rawEmbedSrc = extractIframeSrc(oembed.html)
  if (!rawEmbedSrc) {
    throw new Error("soundcloud response did not include an iframe embed")
  }
  const podcast_link = forceClassicPlayer(rawEmbedSrc)

  const { bioText, tracklist } = splitDescription(oembed.description)
  const description_html = plainTextSectionToHtml(bioText)

  if (!description_html) {
    throw new Error("description is empty after parsing")
  }

  return {
    number: titleParts?.number ?? null,
    recording_artist: titleParts?.recording_artist ?? "",
    description_html: applyHouseStyle(description_html),
    // soundcloud track lines are plain text, and the page renders them as html:
    // escape them here, the way description lines already are
    tracklist: tracklist.map((line) => applyHouseStyle(escapeHtml(line))),
    podcast_link,
    cover_url: oembed.thumbnail_url,
  }
}

export async function fetchSoundCloudOembed(
  pageUrl: string
): Promise<SoundCloudOembedResponse> {
  if (!isSoundCloudOembedUrl(pageUrl)) {
    throw new Error("url must be a soundcloud.com link")
  }

  if (isSoundCloudSetUrl(pageUrl)) {
    throw new Error("url must be a single track, not a playlist or set")
  }

  const oembedUrl = `https://soundcloud.com/oembed?format=json&url=${encodeURIComponent(pageUrl.trim())}`
  const response = await fetch(oembedUrl)

  if (!response.ok) {
    throw new Error(`soundcloud request failed (${response.status})`)
  }

  const data = (await response.json()) as SoundCloudOembedResponse

  if (!data.title || !data.description || !data.html || !data.thumbnail_url) {
    throw new Error("soundcloud response is missing required fields")
  }

  return data
}

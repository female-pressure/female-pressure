import { applyHouseStyle } from "@/lib/houseStyle"

interface SoundCloudOembedResponse {
  title: string
  description: string
  html: string
  thumbnail_url: string
}

export interface ParsedPodcastDraft {
  /*
   * Both come from the soundcloud title, and a special edition has neither.
   * The rest of the response is still usable, so they stay unset and the admin
   * fills them in rather than the fetch failing.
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

// the colon is optional and may be spaced away, since descriptions are typed
// by hand. still only this one word: "tracks" or "playlist" would split a
// description that merely mentions them
const TRACKLIST_SPLIT = /\n\s*TRACKLIST\s*:?\s*\n/i

const URL_LINE = /^https?:\/\//i

/*
 * The two shapes oembed answers to: a track page url, and the api track url a
 * player embed carries — the second is what podcast_link holds, so an episode
 * already stored can be fetched again without its page url.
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

// a bare url line is labelled by host and path, without protocol, www, query
// or trailing slash; the full url stays in the title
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

// the classic compact player, whose artwork stays a whole square, rather than
// the visual one, which crops it into a banner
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
 * The track url behind a stored player embed, which is what oembed needs. Null
 * when the link is no player url or carries no usable url parameter. A pasted
 * iframe works too, as in getPodcastEmbedSrc.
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
    throw new Error(`soundcloud request failed [${response.status}]`)
  }

  const data = (await response.json()) as SoundCloudOembedResponse

  if (!data.title || !data.description || !data.html || !data.thumbnail_url) {
    throw new Error("soundcloud response is missing required fields")
  }

  return data
}

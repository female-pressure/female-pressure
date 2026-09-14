import { URLSearchParams } from "url"

// Single source of truth for the site's base URL on the server.
// - BASE_URL is set in local dev (via .envrc, e.g. http://localhost:3000)
// - NEXT_PUBLIC_BASE_URL is set per environment at build time by ./deploy
//   (staging -> https://test.femalepressure.net, prod -> https://femalepressure.net)
// - the final fallback is the production domain, never localhost
export function getBaseUrl(): string {
  return (
    process.env.BASE_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://femalepressure.net"
  )
}

export function buildUrl(
  path?: string,
  params?: string | [string, string][] | { [key: string]: string }
): string {
  const isClient = typeof window !== "undefined"

  const baseUrl = isClient ? window.location.origin : getBaseUrl()

  const pathUrl = path === undefined ? baseUrl : [baseUrl, path].join("/")

  const url = new URL(pathUrl)
  if (params) {
    for (const [key, value] of new URLSearchParams(params)) {
      url.searchParams.append(key, value)
    }
  }

  return url.toString()
}

export const ASSETS_BASE_URL = "https://assets.femalepressure.net"

export function buildAssetUrl(filename: string, path?: string) {
  const components = [ASSETS_BASE_URL]
  if (path) {
    components.push(path)
  }
  return [...components, filename].join("/")
}

/* shown in place of a podcast cover when the episode has none of its own */
export const PODCAST_COVER_PLACEHOLDER = "images/project-logos/2018-podcast.svg"

/*
 * A public file we are willing to show before the soundcloud podcast player
 * loads. Absolute urls must already be on our assets host; anything else is
 * treated as a path and run through buildAssetUrl. A SoundCloud thumbnail is
 * dropped, so a mistaken sndcdn url cannot leak a request.
 */
export function ownAssetSrc(value: string | null | undefined): string | null {
  if (!value) {
    return null
  }
  const trimmed = value.trim()
  if (!trimmed) {
    return null
  }

  const absolute = trimmed.startsWith("//") ? `https:${trimmed}` : trimmed
  try {
    const url = new URL(absolute)
    if (url.protocol !== "https:" || url.origin !== ASSETS_BASE_URL) {
      return null
    }
    return url.toString()
  } catch {
    if (trimmed.includes("://") || trimmed.startsWith("//")) {
      return null
    }
    return buildAssetUrl(trimmed)
  }
}

export const onProtectedPage = (urlPath: string) =>
  urlPath.startsWith("/member") || urlPath.startsWith("/admin")

export const logoutTarget = (urlPath: string) =>
  onProtectedPage(urlPath) ? "/member/login" : urlPath

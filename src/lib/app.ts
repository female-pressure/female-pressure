// The site's base url on the server: BASE_URL in local dev [.envrc],
// NEXT_PUBLIC_BASE_URL per environment at build time [./deploy], and the
// production domain as the last fallback, never localhost.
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
 * A public file we will show before the soundcloud player loads: an absolute
 * url has to be on our assets host, anything else is treated as a path. A
 * soundcloud thumbnail is dropped, so a stray sndcdn url leaks no request.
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

// one-time links are spent after use: logging in or out there goes home
export const onOneTimeLinkPage = (urlPath: string) =>
  ["/create-account", "/member/verify-email", "/member/reset-password"].some(
    (path) => urlPath.startsWith(path)
  )

export const logoutTarget = (urlPath: string) =>
  onOneTimeLinkPage(urlPath)
    ? "/"
    : onProtectedPage(urlPath)
      ? "/member/login"
      : urlPath

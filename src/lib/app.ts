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

export function buildAssetUrl(filename: string, path?: string) {
  const baseUrl = "https://assets.femalepressure.net"
  const components = [baseUrl]
  if (path) {
    components.push(path)
  }
  return [...components, filename].join("/")
}

export function buildPodcastCoverUrl(cover: string) {
  return buildAssetUrl(cover)
}

export const onProtectedPage = (urlPath: string) =>
  urlPath.startsWith("/member") || urlPath.startsWith("/admin")

export const logoutTarget = (urlPath: string) =>
  onProtectedPage(urlPath) ? "/member/login" : urlPath

import { URLSearchParams } from "url"

export function buildUrl(
  path?: string,
  params?: string | [string, string][] | { [key: string]: string }
): string {
  const isClient = typeof window !== "undefined"

  const baseUrl = isClient
    ? window.location.origin
    : process.env.BASE_URL || "https://femalepressure.net" // fallback for SSR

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

export const onProtectedPage = (urlPath: string) =>
  urlPath.startsWith("/member") || urlPath.startsWith("/admin")

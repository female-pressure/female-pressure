import { URLSearchParams } from "url"

export const buildUrl = (
  path?: string,
  params?: string | [string, string][] | { [key: string]: string }
): string => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
  const pathUrl = path === undefined ? baseUrl : [baseUrl, path].join("/")
  const url = new URL(pathUrl)
  if (params) {
    for (const [key, value] of new URLSearchParams(params)) {
      url.searchParams.append(key, value)
    }
  }
  return url.toString()
}

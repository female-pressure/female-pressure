import { sessionEndedError } from "@/lib/validation/errorMessages"

export function deleteJson(url: string, body?: unknown) {
  return fetch(url, {
    method: "DELETE",
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

export const responseError = (
  response: Response,
  data: { error?: string },
  fallback: string
) => (response.status === 401 ? sessionEndedError : (data.error ?? fallback))

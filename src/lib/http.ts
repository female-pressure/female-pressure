import { sessionEndedError } from "@/lib/validation/errorMessages"

// a DELETE, with a JSON body when one is given
export function deleteJson(url: string, body?: unknown) {
  return fetch(url, {
    method: "DELETE",
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

// the route's error, or that the session has ended
export const responseError = (
  response: Response,
  data: { error?: string },
  fallback: string
) => (response.status === 401 ? sessionEndedError : (data.error ?? fallback))

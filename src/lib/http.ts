import { sessionEndedError } from "@/lib/validation/errorMessages"

export function deleteJson(url: string, body?: unknown) {
  return fetch(url, {
    method: "DELETE",
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

// an ended session or a server failure says nothing about what was asked
export const isGeneralFailure = (response: Response) =>
  response.status === 401 || response.status >= 500

export const responseError = (
  response: Response,
  data: { error?: string },
  fallback: string
) => (response.status === 401 ? sessionEndedError : (data.error ?? fallback))

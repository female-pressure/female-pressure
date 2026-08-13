/**
 * Fires a DELETE request, JSON-encoding the body when one is given (some
 * endpoints identify the row by URL path and need no body). Keeps the admin
 * managers' useRowDelete `request` callbacks to a single line.
 */
export function deleteJson(url: string, body?: unknown) {
  return fetch(url, {
    method: "DELETE",
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
}

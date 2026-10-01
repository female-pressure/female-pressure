import type { CommentSaveResult } from "./CommentField"

import { redirectAfterSessionEnded } from "@/lib/sessionEnded"
import { lockNotHeldError, withReference } from "@/lib/validation/errorMessages"

type CommentLoadResult =
  | { ok: true; comment: string }
  | { ok: false; error?: string }

const url = (memberId: number) => `/api/admin/member/${memberId}/comment`

// no error: the session ended and the login page says so
async function failure(
  response: Response,
  message: string
): Promise<{ ok: false; error?: string; lockLost?: boolean }> {
  if (response.status === 401) {
    redirectAfterSessionEnded()
    return { ok: false }
  }
  const body = await response.json().catch(() => ({}))
  if (response.status === 423) {
    return { ok: false, error: body.error ?? lockNotHeldError, lockLost: true }
  }
  if (body.reference) {
    return { ok: false, error: withReference(message, body) }
  }
  // the route's own refusal is appended to our wording
  return {
    ok: false,
    error: body.error ? `${message}: ${body.error}` : message,
  }
}

export async function loadComment(
  memberId: number
): Promise<CommentLoadResult> {
  const message = "comment could not be loaded"
  try {
    const response = await fetch(url(memberId), {
      headers: { Accept: "application/json" },
    })
    if (!response.ok) {
      const { error } = await failure(response, message)
      return { ok: false, error }
    }
    const { comment } = await response.json()
    return { ok: true, comment: comment ?? "" }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e)
    return { ok: false, error: message }
  }
}

export async function saveComment(
  memberId: number,
  comment: string
): Promise<CommentSaveResult> {
  const message = "comment could not be saved"
  try {
    const response = await fetch(url(memberId), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ comment }),
    })
    if (!response.ok) {
      return failure(response, message)
    }
    return { ok: true }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e)
    return { ok: false, error: message }
  }
}

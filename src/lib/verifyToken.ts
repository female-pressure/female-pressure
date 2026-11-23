import type { CatalogInterval } from "@/interfaces/models/maxCatalog"
import { decryptObject, encryptObject } from "./crypto"

/*
 * url-safe for the link path: a "/" splits the (token) segment and ":" arrives
 * percent-encoded, breaking decryptObject's split. translated rather than
 * base64'd twice (a third longer); decryptObject reads it as is
 */
function encode(data: Record<string, string | number>): string {
  return encryptObject(data)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "")
    .replace(":", ".")
}

function decode<T extends Record<string, string | number>>(
  token: string
): T | null {
  return decryptObject<T>(token.replace(".", ":"))
}

export function encodeToken(payload: {
  randomString: string
  memberId: string
}): string {
  return encode(payload)
}

export function decodeToken<T extends Record<string, string | number>>(
  token: string
): T | null {
  return decode<T>(token)
}

// what a member token opens: the old-username step, or the verify-email form
type MemberTokenPurpose = "old_login_reset_password" | "verify_email_request"

export function encodeMemberToken(
  memberId: string | number,
  purpose: MemberTokenPurpose,
  validFor: CatalogInterval
): string {
  const expires = new Date()
  expires.setMonth(expires.getMonth() + validFor.months)
  expires.setDate(expires.getDate() + validFor.days)
  expires.setMinutes(expires.getMinutes() + validFor.minutes)
  return encode({ memberId, purpose, expires: expires.getTime() })
}

// the member id, if the token is for this purpose and not expired
export function decodeMemberToken(
  token: string,
  purpose: MemberTokenPurpose
): string | null {
  const data = decode<{ memberId: string; purpose: string; expires: number }>(
    token
  )
  if (
    !data ||
    data.purpose !== purpose ||
    typeof data.expires !== "number" ||
    data.expires < Date.now()
  ) {
    return null
  }
  return String(data.memberId)
}

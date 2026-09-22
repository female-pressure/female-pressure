import { decryptObject, encryptObject } from "./crypto"

/*
 * The token in the email-verify and admin_only invite links.
 *
 * encryptObject returns "base64(iv):base64(cipher)", which used to be
 * base64-encoded a second time to keep "+" and "/" out of the path — a "/"
 * splits the segment and the [token] route stops matching. That made every
 * link a third longer, so the alphabet is translated instead.
 *
 * The ":" becomes a "." for the same reason: as a reserved character it
 * arrives percent-encoded, decryptObject's split(":") then finds no separator
 * and fails on the iv. Every character is now unreserved, so nothing encodes
 * it. crypto.ts is unchanged — decryptObject reads the url-safe alphabet and
 * the stripped padding by itself.
 */
export function encodeToken(payload: {
  randomString: string
  memberId: string
}): string {
  return encryptObject(payload)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "")
    .replace(":", ".")
}

export function decodeToken<T extends Record<string, string | number>>(
  token: string
): T | null {
  return decryptObject<T>(token.replace(".", ":"))
}

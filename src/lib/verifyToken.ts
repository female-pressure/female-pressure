import { decryptObject, encryptObject } from "./crypto"

/*
 * url-safe for the link path: a "/" splits the (token) segment and ":" arrives
 * percent-encoded, breaking decryptObject's split. translated rather than
 * base64'd twice (a third longer); decryptObject reads it as is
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

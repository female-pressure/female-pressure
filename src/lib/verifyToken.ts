import { decryptObject, encryptObject } from "./crypto"

/*
 * builds and reads the token used in the email-verify and admin_only invite
 * links.
 *
 * encryptObject already returns a printable string, "base64(iv):base64(cipher)".
 * that string used to be base64-encoded a second time before going into the url.
 * the second pass was never redundant: it was what kept "+" and "/" out of the
 * path, since a "/" would split the segment and the [token] route would not
 * match. but it also made every link about a third longer, so the alphabet is
 * translated instead.
 *
 * the ":" separator is replaced by a "." as well, which is not cosmetic: ":" is
 * a reserved character and reaches the route handler percent-encoded as "%3A".
 * decryptObject's split(":") then finds no separator, takes the whole string for
 * the iv, and fails with "Invalid initialization vector". every character of the
 * token is now unreserved (RFC 3986), so nothing has any reason to encode it.
 *
 * crypto.ts is unchanged: decryptObject reads the url-safe alphabet and
 * tolerates the stripped padding on its own.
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

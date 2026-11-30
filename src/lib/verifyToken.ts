import type { CatalogInterval } from "@/interfaces/models/maxCatalog"
import { decryptBytes, encryptBytes } from "./crypto"

// what a member token opens: the old-username step, or the verify-email form
type MemberTokenPurpose = "old_login_reset_password" | "verify_email_request"

// stored as one byte; never renumber
const purposeCodes: Record<MemberTokenPurpose, number> = {
  old_login_reset_password: 1,
  verify_email_request: 2,
}

// member id (4 bytes), purpose (1), expiry in seconds (4): a 50-character token
export function encodeMemberToken(
  memberId: string | number,
  purpose: MemberTokenPurpose,
  validFor: CatalogInterval
): string {
  const expires = new Date()
  expires.setMonth(expires.getMonth() + validFor.months)
  expires.setDate(expires.getDate() + validFor.days)
  expires.setMinutes(expires.getMinutes() + validFor.minutes)
  const data = Buffer.alloc(9)
  data.writeUInt32BE(Number(memberId), 0)
  data.writeUInt8(purposeCodes[purpose], 4)
  data.writeUInt32BE(Math.floor(expires.getTime() / 1000), 5)
  return encryptBytes(data)
}

// the member id, if the token is for this purpose and not expired
export function decodeMemberToken(
  token: string,
  purpose: MemberTokenPurpose
): string | null {
  const data = decryptBytes(token)
  if (
    !data ||
    data.length !== 9 ||
    data.readUInt8(4) !== purposeCodes[purpose] ||
    data.readUInt32BE(5) * 1000 < Date.now()
  ) {
    return null
  }
  return String(data.readUInt32BE(0))
}

// what maintenance.sh would do that night for a link that has expired, done at
// once, so the address can be used again (reset page, join form)
import type { PossibleMember } from "@/db/models/authModel"
import { clearExpiredNewAddress } from "@/db/models/authModel"
import {
  deleteExpiredAccount,
  deleteExpiredApplicant,
} from "@/db/models/memberApplicationModel"

type ExpiredLink = "application" | "invitation" | "account" | "new-address"

const hasExpired = (secondsLeft: number | null) =>
  secondsLeft !== null && secondsLeft <= 0

function expiredLink(
  member: PossibleMember,
  address: string
): ExpiredLink | null {
  if (member.member_status === "applicant") {
    if (hasExpired(member.verify_seconds_left)) {
      return member.invited ? "invitation" : "application"
    }
    return null
  }
  if (member.member_status === "approved") {
    return hasExpired(member.account_seconds_left) ? "account" : null
  }
  // a legacy member keeps email_tobe, so the nightly job's clearing frees nothing
  if (
    !member.old_login &&
    address === member.email_tobe &&
    address !== member.email &&
    hasExpired(member.verify_seconds_left)
  ) {
    return "new-address"
  }
  return null
}

async function cleanUpExpired(member: PossibleMember, expired: ExpiredLink) {
  switch (expired) {
    case "application":
    case "invitation":
      return await deleteExpiredApplicant(member.member_id)
    case "account":
      return await deleteExpiredAccount(member.member_id)
    case "new-address":
      return await clearExpiredNewAddress(member.member_id)
  }
}

export { cleanUpExpired, expiredLink }
export type { ExpiredLink }

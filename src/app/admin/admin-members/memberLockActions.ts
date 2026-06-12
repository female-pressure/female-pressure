"use server"

import { auth } from "@/lib/auth-server"
import {
  isMemberRecordLocked,
  lockMemberRecord,
  unlockMemberRecord,
} from "@/db/models/memberModel"
import { withLegacyConsentBypass } from "@/db/legacyConsent"

export type MemberLockResult =
  | { status: "acquired" }
  | { status: "locked" }
  | { status: "error"; error: string }

export async function acquireMemberLock(
  memberId: string
): Promise<MemberLockResult> {
  const session = await auth()
  if (!session?.user) {
    return { status: "error", error: "not logged in" }
  }
  if (session.user.role !== "superadmin") {
    return { status: "error", error: "not authorized" }
  }
  const adminMemberId = session.user.memberId
  if (!adminMemberId) {
    return { status: "error", error: "no member id on session" }
  }

  try {
    // both run on the transaction client so the legacy-consent bypass covers
    // the lock write. lockMemberRecord only takes the lock when the record is
    // free or already ours, so afterwards a positive isMemberRecordLocked means
    // another admin holds it and we did not get it.
    const locked = await withLegacyConsentBypass(memberId, async (client) => {
      await lockMemberRecord(memberId, adminMemberId, client)
      return isMemberRecordLocked(memberId, adminMemberId, client)
    })
    return locked ? { status: "locked" } : { status: "acquired" }
  } catch (error) {
    return {
      status: "error",
      error: error instanceof Error ? error.message : "could not lock record",
    }
  }
}

export async function releaseMemberLock(memberId: string): Promise<void> {
  const session = await auth()
  if (!session?.user || session.user.role !== "superadmin") {
    return
  }
  const adminMemberId = session.user.memberId
  if (!adminMemberId) {
    return
  }
  // unlockMemberRecord only clears the lock when admin_id matches, so this is a
  // no-op if another admin has since taken over. wrapped so the clearing write
  // also passes the edit constraint for not-yet-consented legacy members.
  await withLegacyConsentBypass(memberId, (client) =>
    unlockMemberRecord(memberId, adminMemberId, client)
  )
}

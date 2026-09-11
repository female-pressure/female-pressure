import { memberLockState } from "@/db/models/memberModel"
import {
  lockNotHeldError,
  lockTakenError,
} from "@/lib/validation/errorMessages"

/*
 * the message to refuse an admin write for a record with, or null when she may
 * write: every admin write needs a current lock of her own, so a panel left open
 * past the lock's expiry cannot overwrite what another admin did meanwhile. a
 * record that no longer exists gives null too, for the caller's own not-found
 * answer.
 */
export async function editLockProblem(
  memberId: string,
  adminMemberId: string
): Promise<string | null> {
  const state = await memberLockState(memberId, adminMemberId)
  if (state === "taken") {
    return lockTakenError
  }
  if (state === "expired") {
    return lockNotHeldError
  }
  return null
}

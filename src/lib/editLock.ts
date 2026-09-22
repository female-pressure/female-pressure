import { memberLockState } from "@/db/models/memberModel"
import {
  lockNotHeldError,
  lockTakenError,
} from "@/lib/validation/errorMessages"

/*
 * The message to refuse an admin write with, or null when she may write: every
 * write needs a current lock of her own, so a panel left open past its expiry
 * cannot overwrite another admin's work. A record that is gone gives null too,
 * for the caller's own not-found answer.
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

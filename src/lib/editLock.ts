import { memberLockState } from "@/db/models/memberModel"
import {
  lockNotHeldError,
  lockTakenError,
} from "@/lib/validation/errorMessages"

/*
 * every write needs a current lock of her own, so a panel left open past its
 * expiry cannot overwrite another admin's work. a record that is gone gives
 * null, for the caller's own not-found answer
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

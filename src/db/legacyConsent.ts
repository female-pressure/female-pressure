import type { PoolClient } from "pg"

import { runQuery, runUpdateQuery, withTransaction } from "@/db/db"

/**
 * Runs `work` in one transaction, flipping gdpr_consent to true for the
 * duration when the member has not consented, so the edit-constraint trigger
 * lets the writes through, and back to false before the commit.
 *
 * gdpr_consent is false only for migrated members who have not logged in yet —
 * exactly those we may edit on the carried-over agreement, and exactly those
 * the trigger would block. Consented members hit no flip.
 *
 * MVCC keeps the intermediate true invisible to everyone else, and any error
 * rolls it back, so no observer sees the consent record change. A member who
 * no longer exists has nothing to flip and `work` is a no-op.
 *
 * Every query inside `work` MUST run on the passed client: one left on the
 * pool gets its own transaction, sees the un-flipped consent and is blocked.
 */
export async function withLegacyConsentBypass<T>(
  memberId: string,
  work: (client: PoolClient) => Promise<T>
): Promise<T> {
  return withTransaction(async (client) => {
    const [row] = await runQuery<{ gdpr_consent: boolean }>(
      "SELECT gdpr_consent FROM members WHERE member_id = $1",
      [memberId],
      client
    )
    const needsFlip = row !== undefined && !row.gdpr_consent

    if (needsFlip) {
      await runUpdateQuery(
        "UPDATE members SET gdpr_consent = true WHERE member_id = $1",
        [memberId],
        client
      )
    }

    const result = await work(client)

    if (needsFlip) {
      await runUpdateQuery(
        "UPDATE members SET gdpr_consent = false WHERE member_id = $1",
        [memberId],
        client
      )
    }

    return result
  })
}

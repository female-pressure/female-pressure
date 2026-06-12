import type { PoolClient } from "pg"

import { runQuery, runUpdateQuery, withTransaction } from "@/db/db"

/**
 * Runs `work` inside a single transaction. When the member hasn't given gdpr
 * consent, it momentarily sets gdpr_consent = true so the edit-constraint
 * trigger lets the writes through, then sets it back to false before the
 * transaction commits.
 *
 * gdpr_consent is false only for legacy members (migrated from the old db) who
 * haven't logged in yet — everyone else has consented — so `false` is exactly
 * the population we're allowed to edit on the carried-over legacy agreement,
 * and also exactly the case the trigger would otherwise block. Consented
 * members hit no flip; their writes pass the trigger normally.
 *
 * Because it all happens in one transaction, MVCC keeps the intermediate
 * `true` invisible to every other transaction, and a rollback (on any error in
 * `work`) undoes it — so no observer ever sees the consent record change.
 *
 * If the member no longer exists (e.g. a delete whose lock release fires on
 * unmount), there's nothing to flip — `work` just runs as a no-op on the
 * missing row.
 *
 * Every query inside `work` MUST run on the passed client to share the
 * transaction — pass it as the executor to runQuery / runUpdateQuery and to any
 * model function that threads it through. A query left on the pool escapes into
 * its own transaction, sees the un-flipped consent, and gets blocked.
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

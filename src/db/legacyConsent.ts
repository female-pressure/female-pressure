import type { PoolClient } from "pg"

import { runQuery, runUpdateQuery, withTransaction } from "@/db/db"

/**
 * Lets the edit-constraint trigger accept edits to migrated members who have
 * not logged in (and so not consented) yet, which the carried-over agreement
 * allows: consent is true only inside this transaction, unseen by others.
 * Every query in `work` MUST use the passed client: one on the pool sees no
 * consent and is blocked.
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

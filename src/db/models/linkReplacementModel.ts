import type { PoolClient } from "pg"

import { runQuery, withTransaction } from "../db"
import {
  replaceInContent,
  setReplacement,
  toHomepageSql,
  type RedirectApplied,
} from "./linkChecksModel"
import { replaceOnProfiles } from "./memberLinkCheckModel"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

type ReplaceResult =
  | { ok: true; applied: RedirectApplied & { profiles: number } }
  | {
      ok: false
      // locked: another admin has a profile open; duplicate: a profile already
      // carries the new link; not-applicable: no permanent redirect, or one to
      // a homepage
      reason: "unknown" | "same" | "locked" | "duplicate" | "not-applicable"
      names?: string[]
    }

// profiles first: a locked one refuses the whole change, so no place is left
// behind unnoticed. static pages keep the link; the static links page shows
// the replacement for the code change
const replaceWithin = async (
  client: PoolClient,
  link: string,
  target: string,
  adminMemberId: string
): Promise<ReplaceResult> => {
  const profiles = await replaceOnProfiles(client, link, target, adminMemberId)
  if (!profiles.ok) {
    return profiles
  }
  const content = await replaceInContent(client, link, target)
  await setReplacement(client, link, target, adminMemberId)
  return { ok: true, applied: { ...content, profiles: profiles.profiles } }
}

/**
 * A broken link replaced by one an admin found, in every place at once:
 * profiles, press, links, podcasts, events and projects.
 */
const replaceEverywhere = async (
  link: string,
  target: string,
  adminMemberId: string
): Promise<ReplaceResult> =>
  withTransaction(async (client) => {
    if (target === link) {
      return { ok: false, reason: "same" }
    }
    const found = await runQuery<{ link: string }>(
      `SELECT link::text AS link FROM linkchecks WHERE link = $1 FOR UPDATE`,
      [link],
      client
    )
    if (found.length === 0) {
      return { ok: false, reason: "unknown" }
    }
    return replaceWithin(client, link, target, adminMemberId)
  })

/**
 * "use new link" for a superadmin: the permanent redirect's target in every
 * place. The target comes from linkchecks, never the browser.
 */
const applyRedirectEverywhere = async (
  link: string,
  adminMemberId: string
): Promise<ReplaceResult> =>
  withTransaction(async (client) => {
    const found = await runQuery<{
      location: string | null
      to_homepage: boolean
    }>(
      `
SELECT l.location::text AS location,
       ${toHomepageSql("l.link", "l.location")} AS to_homepage
  FROM linkchecks l
 WHERE l.link = $1
   FOR UPDATE
      `,
      [link],
      client
    )
    const row = found[0]
    if (!row || !row.location || row.to_homepage) {
      return { ok: false, reason: "not-applicable" }
    }
    const target = webLinkForStorage(row.location)
    if (target === link) {
      return { ok: false, reason: "not-applicable" }
    }
    return replaceWithin(client, link, target, adminMemberId)
  })

export { applyRedirectEverywhere, replaceEverywhere }

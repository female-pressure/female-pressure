import type { PoolClient } from "pg"

import { runQuery, runUpdateQuery, withTransaction } from "../db"
import {
  LISTED_SQL,
  PLACES_SQL,
  REPLACEMENT_SQL,
  setReplacement,
  STATE_SQL,
  VERDICT_SQL,
  toHomepageSql,
  type LinkCheckState,
  type Result,
  type Verdict,
} from "./linkChecksModel"
import { isCosmeticRedirect } from "@/lib/cosmeticRedirect"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

// verdicts and cosmetic redirects from approval up, any other redirect only a
// superadmin; a link in one place is replaced in admin members, one in several
// places by "replace" (linkReplacementModel)

// after "use new link" no profile carries the old link, and the replacement's
// members are listed
const MEMBER_REDIRECT_APPLIED_SQL = `(cur.items IS NULL AND nxt.items IS NOT NULL)`

interface MemberOnLink {
  member_id: number
  name_type: string
  display_name: string | null
  slug: string | null
  // her other working links: 0 = she is unreachable if this one is dead
  working_links: number
}

interface MemberLinkCheckRow {
  link: string
  verdict: Verdict | null
  state: LinkCheckState
  status: number | null
  msg: string | null
  status_msg: string | null
  link_sm: string | null
  redir: string | null
  location: string | null
  rule: string | null
  evidence: string | null
  result: Result | null
  since: string | null
  checked: string
  sources: string[]
  // who carries the link now; after "use new link" the new link's members
  members: MemberOnLink[]
  // false once no profile carries the link any more
  in_source: boolean
  redirect_applied: boolean
  no_working_link: boolean
  to_homepage: boolean
  places: number
  replacement: string | null
  r_admin_name: string | null
  r_date: string | null
}

interface MemberProfileLink {
  web_link: string
  name_type: string
  rank: number
  // false for a link added after the last run: unknown, so it counts as
  // working
  checked: boolean
  verdict: Verdict | null
  result: Result | null
  state: LinkCheckState | null
  status: number | null
  status_msg: string | null
  msg: string | null
  redir: string | null
  location: string | null
  rule: string | null
  evidence: string | null
  since: string | null
  working: boolean
  places: number
  replacement: string | null
  r_admin_name: string | null
  r_date: string | null
}

interface MemberRepairRow {
  member_id: number
  display_name: string | null
  slug: string | null
  member_status: string
  rundate: string | null
  links: MemberProfileLink[]
}

interface MemberLinkRepairSummary {
  rundate: string | null
  members: number
  // as the first filter counts them
  links: number
  unreachable: number
  // still on a profile: a broken verdict, or a broken result where none holds
  broken: number
}

interface MemberLinkCheckSummary {
  rundate: string | null
  toCheck: number
  // of those
  broken: number
  // members with links, none of them working
  unreachable: number
}

// applicants and approved members have no account and no public profile yet:
// their links are checked, but left out of these pages
const LISTED_MEMBER_SQL = (memberId: string) => `
    EXISTS (SELECT FROM members m
             WHERE m.member_id = ${memberId}
               AND m.member_status > 'approved')`

// aggregated once, not per row: names has no index starting with web_link, and
// per-row lookups took ~2 s against ~60 ms (measured on a full-size sample)
const MEMBER_CTES = `
-- a link not checked yet counts as working; otherwise the verdict that holds,
-- or the result where none does
WITH member_links AS (
  SELECT n.member_id,
         n.web_link,
         COALESCE(l.check_ts IS NULL
                  OR COALESCE(${VERDICT_SQL}, l.result) = 'ok', false) AS working
    FROM names n
    LEFT JOIN linkchecks l
      ON l.link = n.web_link
   WHERE n.name_type = 'link'
     AND ${LISTED_MEMBER_SQL("n.member_id")}
),
member_working AS (
  SELECT member_id,
         count(*) FILTER (WHERE working)::int AS working
    FROM member_links
   GROUP BY member_id
),
holders AS (
  SELECT n.web_link,
         json_agg(
           json_build_object(
             'member_id', n.member_id,
             'name_type', n.name_type,
             'display_name', d.name,
             'slug', m.slug,
             'working_links',
               COALESCE(mw.working, 0)
               - CASE WHEN COALESCE(ml.working, false) THEN 1 ELSE 0 END
           ) ORDER BY d.name
         ) AS items
    FROM names n
    JOIN members m ON m.member_id = n.member_id
    LEFT JOIN names d
      ON d.member_id = n.member_id
     AND d.name_type = 'display_name'
    LEFT JOIN member_working mw
      ON mw.member_id = n.member_id
    LEFT JOIN member_links ml
      ON ml.member_id = n.member_id
     AND ml.web_link = n.web_link
     AND n.name_type = 'link'
   WHERE n.web_link IS NOT NULL
     AND m.member_status > 'approved'
   GROUP BY n.web_link
)`

const MEMBER_LINK_CHECK_FROM = `
  FROM linkchecks l
  LEFT JOIN httpcodes h
    ON h.status = l.status
  LEFT JOIN holders cur
    ON cur.web_link = l.link
  LEFT JOIN holders nxt
    ON nxt.web_link = l.replacement
   AND cur.items IS NULL
 WHERE ${LISTED_SQL}
   AND EXISTS (
         SELECT FROM sourcelinks s
          WHERE s.link = l.link
            AND s.table_name = 'names'
            AND s.fld_name = 'web_link')
   AND (cur.items IS NOT NULL
        OR NOT EXISTS (
             SELECT FROM names n
              WHERE n.web_link = l.link
                AND NOT ${LISTED_MEMBER_SQL("n.member_id")}))`

const IN_SOURCE_SQL = `(cur.items IS NOT NULL)`

const NO_WORKING_LINK_SQL = `
    COALESCE((
      SELECT bool_or((e ->> 'working_links')::int = 0)
        FROM json_array_elements(cur.items) e
    ), false)`

const memberLinkCheckRows = async (): Promise<MemberLinkCheckRow[]> => {
  const query = `
${MEMBER_CTES}
SELECT
    l.link::text AS link,
    ${VERDICT_SQL} AS verdict,
    ${STATE_SQL} AS state,
    l.status,
    l.error AS msg,
    h.msg AS status_msg,
    l.link_sm,
    l.redir,
    l.location::text AS location,
    l.rule,
    l.evidence,
    l.result,
    l.since::text AS since,
    l.check_ts::date::text AS checked,
    ARRAY(
      SELECT DISTINCT s.table_name || '.' || s.fld_name
        FROM sourcelinks s
       WHERE s.link = l.link
       ORDER BY 1
    ) AS sources,
    COALESCE(cur.items, nxt.items, '[]'::json) AS members,
    ${IN_SOURCE_SQL} AS in_source,
    ${MEMBER_REDIRECT_APPLIED_SQL} AS redirect_applied,
    ${NO_WORKING_LINK_SQL} AS no_working_link,
    ${toHomepageSql("l.link", "l.location")} AS to_homepage,
    ${PLACES_SQL} AS places,
    ${REPLACEMENT_SQL}
  ${MEMBER_LINK_CHECK_FROM}
 ORDER BY CASE
            WHEN NOT ${IN_SOURCE_SQL} THEN 3
            WHEN ${VERDICT_SQL} IS NULL THEN 0
            WHEN ${VERDICT_SQL} = 'broken' THEN 1
            ELSE 2
          END,
          ${NO_WORKING_LINK_SQL} DESC,
          l.since NULLS LAST,
          l.link
    `

  return await runQuery<MemberLinkCheckRow>(query)
}

const memberLinkCheckSummary = async (): Promise<MemberLinkCheckSummary> => {
  const query = `
${MEMBER_CTES}
SELECT
    (SELECT max(check_ts)::date::text FROM linkchecks) AS rundate,
    count(*) FILTER (
      WHERE ${VERDICT_SQL} IS NULL AND ${IN_SOURCE_SQL}
    )::int AS to_check,
    count(*) FILTER (
      WHERE ${IN_SOURCE_SQL} AND ${STATE_SQL} = 'broken'
        AND ${VERDICT_SQL} IS DISTINCT FROM 'ok'
    )::int AS broken,
    (SELECT count(*)::int FROM member_working WHERE working = 0) AS unreachable
  ${MEMBER_LINK_CHECK_FROM}
    `

  const rows = await runQuery<{
    rundate: string | null
    to_check: number
    broken: number
    unreachable: number
  }>(query)

  return {
    rundate: rows[0]?.rundate ?? null,
    toCheck: rows[0]?.to_check ?? 0,
    broken: rows[0]?.broken ?? 0,
    unreachable: rows[0]?.unreachable ?? 0,
  }
}

type MemberRedirectResult =
  | { ok: true; profiles: number }
  | {
      ok: false
      // not-cosmetic: needs a superadmin; locked: another admin has a profile
      // open; duplicate: a profile already has the new link
      reason:
        | "not-applicable"
        | "not-cosmetic"
        | "locked"
        | "duplicate"
        | "gone"
      names?: string[]
    }

type ProfilesResult =
  | { ok: true; profiles: number }
  | { ok: false; reason: "locked" | "duplicate"; names: string[] }

/**
 * The link replaced by the target on every profile that carries it. A profile
 * locked by another admin, or already carrying the target (unique index),
 * refuses the whole change, by name. The member's own settings form has no
 * version check and can write the old link back (not addressed here).
 */
const replaceOnProfiles = async (
  client: PoolClient,
  link: string,
  target: string,
  adminMemberId: string
): Promise<ProfilesResult> => {
  const holders = await runQuery<{
    member_id: number
    display_name: string | null
    taken: boolean
  }>(
    `
SELECT m.member_id,
       d.name::text AS display_name,
       (m.admin_id IS NOT NULL
         AND m.admin_id <> $2::int
         AND m.locked_until > current_timestamp) AS taken
  FROM members m
  LEFT JOIN names d
    ON d.member_id = m.member_id
   AND d.name_type = 'display_name'
 WHERE m.member_id IN (SELECT n.member_id FROM names n WHERE n.web_link = $1)
   FOR UPDATE OF m
    `,
    [link, adminMemberId],
    client
  )
  const locked = holders.filter((holder) => holder.taken)
  if (locked.length > 0) {
    return {
      ok: false,
      reason: "locked",
      names: locked.map((holder) => holder.display_name ?? "?"),
    }
  }

  const duplicates = await runQuery<{ display_name: string | null }>(
    `
SELECT DISTINCT d.name::text AS display_name
  FROM names n
  JOIN names o
    ON o.member_id = n.member_id
   AND o.name_type = n.name_type
   AND o.web_link = $2
  LEFT JOIN names d
    ON d.member_id = n.member_id
   AND d.name_type = 'display_name'
 WHERE n.web_link = $1
    `,
    [link, target],
    client
  )
  if (duplicates.length > 0) {
    return {
      ok: false,
      reason: "duplicate",
      names: duplicates.map((duplicate) => duplicate.display_name ?? "?"),
    }
  }

  const profiles =
    (await runUpdateQuery(
      `UPDATE names SET web_link = $2 WHERE web_link = $1`,
      [link, target],
      client
    )) ?? 0

  return { ok: true, profiles }
}

/**
 * The target comes from linkchecks, never the browser.
 */
const applyMemberRedirect = async (
  link: string,
  adminMemberId: string,
  allowAny: boolean
): Promise<MemberRedirectResult> =>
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
    if (!allowAny && !isCosmeticRedirect(link, row.location)) {
      return { ok: false, reason: "not-cosmetic" }
    }

    const target = webLinkForStorage(row.location)
    if (target === link) {
      return { ok: false, reason: "not-applicable" }
    }

    const replaced = await replaceOnProfiles(
      client,
      link,
      target,
      adminMemberId
    )
    if (replaced.ok && replaced.profiles === 0) {
      return { ok: false, reason: "gone" }
    }
    if (replaced.ok) {
      await setReplacement(client, link, target, adminMemberId)
    }
    return replaced
  })

// members without any link are not listed: the check knows nothing about them.
// a link is broken by a person's verdict, or by the result where none holds
const MEMBER_REPAIR_CTES = `
WITH member_link_rows AS (
  SELECT n.member_id,
         n.name_type::text AS name_type,
         n.rank,
         n.web_link::text AS web_link,
         (l.check_ts IS NOT NULL) AS checked,
         ${VERDICT_SQL} AS verdict,
         l.result,
         CASE WHEN l.check_ts IS NULL THEN NULL ELSE ${STATE_SQL} END AS state,
         l.status,
         h.msg AS status_msg,
         l.error AS msg,
         l.redir,
         l.location::text AS location,
         l.rule,
         l.evidence,
         l.since::text AS since,
         (n.name_type = 'link'
          AND COALESCE(l.check_ts IS NULL
                       OR COALESCE(${VERDICT_SQL}, l.result) = 'ok', false))
           AS working,
         COALESCE(${VERDICT_SQL}, l.result) IS NOT DISTINCT FROM 'broken'
           AS broken,
         ${PLACES_SQL} AS places,
         ${REPLACEMENT_SQL}
    FROM names n
    LEFT JOIN linkchecks l
      ON l.link = n.web_link
    LEFT JOIN httpcodes h
      ON h.status = l.status
   WHERE n.web_link IS NOT NULL
     AND ${LISTED_MEMBER_SQL("n.member_id")}
),
member_flags AS (
  SELECT member_id,
         count(*) FILTER (WHERE name_type = 'link')::int AS web_links,
         count(*) FILTER (WHERE name_type = 'link' AND working)::int
           AS working_links,
         count(*) FILTER (WHERE broken)::int AS broken
    FROM member_link_rows
   GROUP BY member_id
),
targets AS (
  SELECT * FROM member_flags
   WHERE (web_links > 0 AND working_links = 0)
      OR broken > 0
)`

const memberLinkRepairRows = async (): Promise<MemberRepairRow[]> => {
  const query = `
${MEMBER_REPAIR_CTES}
SELECT m.member_id,
       d.name::text AS display_name,
       m.slug::text AS slug,
       m.member_status::text AS member_status,
       (SELECT max(check_ts)::date::text FROM linkchecks) AS rundate,
       json_agg(json_build_object(
         'web_link', r.web_link,
         'name_type', r.name_type,
         'rank', r.rank,
         'checked', r.checked,
         'verdict', r.verdict,
         'result', r.result,
         'state', r.state,
         'status', r.status,
         'status_msg', r.status_msg,
         'msg', r.msg,
         'redir', r.redir,
         'location', r.location,
         'rule', r.rule,
         'evidence', r.evidence,
         'since', r.since,
         'working', r.working,
         'places', r.places,
         'replacement', r.replacement,
         'r_admin_name', r.r_admin_name,
         'r_date', r.r_date
       ) ORDER BY r.name_type, r.rank, r.web_link) AS links
  FROM targets t
  JOIN members m
    ON m.member_id = t.member_id
  LEFT JOIN names d
    ON d.member_id = m.member_id
   AND d.name_type = 'display_name'
  JOIN member_link_rows r
    ON r.member_id = m.member_id
 GROUP BY m.member_id, d.name, m.slug, m.member_status,
          t.web_links, t.working_links, t.broken
 ORDER BY (t.working_links = 0 AND t.web_links > 0) DESC,
          t.broken DESC,
          d.name
    `

  return await runQuery<MemberRepairRow>(query)
}

// broken counts links, so a link on two profiles counts once
const memberLinkRepairSummary = async (): Promise<MemberLinkRepairSummary> => {
  const query = `
${MEMBER_REPAIR_CTES}
SELECT (SELECT max(check_ts)::date::text FROM linkchecks) AS rundate,
       (SELECT count(*) FROM targets)::int AS members,
       (SELECT count(*) FROM member_link_rows r
         JOIN targets t ON t.member_id = r.member_id
        WHERE r.checked
          AND COALESCE(r.verdict, r.result) IS DISTINCT FROM 'ok')::int AS links,
       (SELECT count(*) FROM targets
         WHERE web_links > 0 AND working_links = 0)::int AS unreachable,
       (SELECT count(DISTINCT web_link) FROM member_link_rows
         WHERE broken)::int AS broken
    `

  const rows = await runQuery<{
    rundate: string | null
    members: number
    links: number
    unreachable: number
    broken: number
  }>(query)

  return {
    rundate: rows[0]?.rundate ?? null,
    members: rows[0]?.members ?? 0,
    links: rows[0]?.links ?? 0,
    unreachable: rows[0]?.unreachable ?? 0,
    broken: rows[0]?.broken ?? 0,
  }
}

export {
  applyMemberRedirect,
  replaceOnProfiles,
  memberLinkCheckRows,
  memberLinkCheckSummary,
  memberLinkRepairRows,
  memberLinkRepairSummary,
}

export type {
  MemberLinkCheckRow,
  MemberOnLink,
  MemberProfileLink,
  MemberRepairRow,
}

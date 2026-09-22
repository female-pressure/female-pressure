import { runQuery, runUpdateQuery, withTransaction } from "../db"
import {
  LAST_RUN_SQL,
  STATE_SQL,
  toHomepageSql,
  type LinkCheckState,
} from "./brokenLinksModel"
import { isCosmeticRedirect } from "@/lib/cosmeticRedirect"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

/*
 * The member side of the link check [names.web_link: links, affiliations,
 * booking contacts]. State, "last run" and the homepage rule come from
 * brokenLinksModel.ts.
 *
 * Marking and cosmetic redirects from approval up, any other redirect only a
 * superadmin; replacing a link by hand happens in admin members, not here.
 */

const MEMBER_SOURCE = "names.web_link"

// this page's own marker; the non-member queue reads "redirect applied", and
// a link can sit in both
const MEMBER_REDIRECT_APPLIED_SQL = `(COALESCE(b.comment, '') LIKE '% new link on member profiles [admin %')`

interface MemberOnLink {
  member_id: number
  // link, affiliation or booking_contact
  name_type: string
  display_name: string | null
  slug: string | null
  // her other working links: 0 = she is unreachable if this one is dead
  working_links: number
}

interface MemberLinkCheckRow {
  link: string
  ok: boolean | null
  state: LinkCheckState
  status: number | null
  msg: string | null
  status_msg: string | null
  link_sm: string | null
  redir: string | null
  location: string | null
  ok_h: string | null
  old_cnt: number | null
  old_days: number | null
  sources: string[]
  rundate: string
  // who carries the link now; after "use new link" the new link's members
  members: MemberOnLink[]
  // false once no profile carries the link any more
  in_source: boolean
  redirect_applied: boolean
  // at least one of the members has no other working link
  no_working_link: boolean
  to_homepage: boolean
}

// one link of a profile, with what the last scan says about it
interface MemberProfileLink {
  web_link: string
  name_type: string
  rank: number
  // false for a link added after the scan: unknown, so it counts as working
  in_last_run: boolean
  ok: boolean | null
  status: number | null
  status_msg: string | null
  msg: string | null
  location: string | null
  state: LinkCheckState | null
  working: boolean
  // set by an admin, not the script: only those can be taken back
  admin_mark: boolean
}

// a profile to fix, with every link it carries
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
  // members listed on the page
  members: number
  // all their links together, as the first filter counts them
  links: number
  unreachable: number
  // links marked broken that are still on a profile
  markedBroken: number
}

interface MemberLinkCheckSummary {
  rundate: string | null
  toCheck: number
  // of those, the ones the scan or an admin calls broken
  broken: number
  // members with links, none of them working
  unreachable: number
}

/*
 * The profiles behind the links, aggregated once instead of per row: names has
 * no index starting with web_link, and per-row lookups took ~2 s [measured
 * 2026-09-20 on a full-size sample], these CTEs ~60 ms.
 *
 * member_links: every profile link and whether it works [scan found it ok, or
 * newer than the scan]. member_working: working links per member. holders: per
 * link, its members with their *other* working links.
 */
const MEMBER_CTES = `
WITH member_links AS (
  SELECT n.member_id,
         n.web_link,
         (lb.link IS NULL OR COALESCE(lb.ok, false)) AS working
    FROM names n
    LEFT JOIN brokenlinks lb
      ON lb.link = n.web_link
     AND lb.rundate = ${LAST_RUN_SQL}
   WHERE n.name_type = 'link'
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
   GROUP BY n.web_link
)`

/*
 * Member links of the last run that are not ok, plus the ones an admin marked
 * ok for this run [comment and okdate: the script writes no comment], with the
 * profiles carrying them — after "use new link", the new link's profiles.
 */
const MEMBER_LINK_CHECK_FROM = `
  FROM brokenlinks_v v
  JOIN brokenlinks b
    ON b.link = v.link
   AND b.rundate = v.rundate
  LEFT JOIN httpcodes h
    ON h.status = v.status
  LEFT JOIN holders cur
    ON cur.web_link = v.link
  LEFT JOIN holders nxt
    ON nxt.web_link = v.location
   AND cur.items IS NULL
   AND ${MEMBER_REDIRECT_APPLIED_SQL}
 WHERE (v.ok IS DISTINCT FROM true
        OR (b.comment IS NOT NULL AND b.okdate >= v.rundate))
   AND v.sources @> ARRAY['${MEMBER_SOURCE}']::text[]`

const IN_SOURCE_SQL = `(cur.items IS NOT NULL)`

const NO_WORKING_LINK_SQL = `
    COALESCE((
      SELECT bool_or((e ->> 'working_links')::int = 0)
        FROM json_array_elements(cur.items) e
    ), false)`

/**
 * The queue's rows in page order: to do, marked broken, marked ok, gone from
 * every profile; within each, no other working link first, then oldest.
 */
const memberLinkCheckRows = async (): Promise<MemberLinkCheckRow[]> => {
  const query = `
${MEMBER_CTES}
SELECT
    v.link::text AS link,
    v.ok,
    ${STATE_SQL} AS state,
    v.status,
    b.msg,
    h.msg AS status_msg,
    v.link_sm,
    v.redir,
    v.location::text AS location,
    v.ok_h,
    v.old_cnt,
    v.old_days,
    v.sources,
    v.rundate::text AS rundate,
    COALESCE(cur.items, nxt.items, '[]'::json) AS members,
    ${IN_SOURCE_SQL} AS in_source,
    ${MEMBER_REDIRECT_APPLIED_SQL} AS redirect_applied,
    ${NO_WORKING_LINK_SQL} AS no_working_link,
    ${toHomepageSql("v.link", "v.location")} AS to_homepage
  ${MEMBER_LINK_CHECK_FROM}
 ORDER BY CASE
            WHEN NOT ${IN_SOURCE_SQL} THEN 3
            WHEN v.ok IS NULL THEN 0
            WHEN v.ok IS FALSE THEN 1
            ELSE 2
          END,
          ${NO_WORKING_LINK_SQL} DESC,
          v.old_days DESC NULLS LAST,
          v.link
    `

  return await runQuery<MemberLinkCheckRow>(query)
}

/**
 * The overview tile: links left to do [no mark, still on a profile], of those
 * the broken ones, and members without a working link.
 */
const memberLinkCheckSummary = async (): Promise<MemberLinkCheckSummary> => {
  const query = `
${MEMBER_CTES}
SELECT
    ${LAST_RUN_SQL}::text AS rundate,
    count(*) FILTER (WHERE v.ok IS NULL AND ${IN_SOURCE_SQL})::int AS to_check,
    count(*) FILTER (
      WHERE v.ok IS NULL AND ${IN_SOURCE_SQL} AND ${STATE_SQL} = 'broken'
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
      // not-applicable: no permanent redirect, or it lands on a homepage;
      // not-cosmetic: needs a superadmin; locked: another admin has a profile
      // open; duplicate: a profile already has the new link; gone: nobody
      // carries the old one
      reason:
        | "not-applicable"
        | "not-cosmetic"
        | "locked"
        | "duplicate"
        | "gone"
      names?: string[]
    }

/**
 * Write the scan's redirect target into every profile carrying the old link,
 * in one transaction or not at all. The target is read from the last run,
 * never from the browser; the cosmetic rule is checked here too; allowAny is
 * superadmin.
 *
 * Lock: a profile another admin holds a current lock on is not touched and the
 * whole change is refused, naming it. Rows are read FOR UPDATE and written
 * conditional on the old value.
 *
 * A profile that already carries the new link would break the unique index on
 * (member_id, name_type, web_link), so it is refused by name first. The
 * member's own settings form has no version check and can write the old link
 * back [not addressed here].
 */
const applyMemberRedirect = async (
  link: string,
  adminMemberId: string,
  allowAny: boolean
): Promise<MemberRedirectResult> =>
  withTransaction(async (client) => {
    const found = await runQuery<{
      location: string | null
      status: number | null
      to_homepage: boolean
    }>(
      `
SELECT b.location::text AS location,
       b.status,
       ${toHomepageSql("b.link", "b.location")} AS to_homepage
  FROM brokenlinks b
 WHERE b.link = $1
   AND b.rundate = ${LAST_RUN_SQL}
   FOR UPDATE
      `,
      [link],
      client
    )
    const row = found[0]
    if (
      !row ||
      !row.location ||
      (row.status !== 301 && row.status !== 308) ||
      row.to_homepage
    ) {
      return { ok: false, reason: "not-applicable" }
    }
    if (!allowAny && !isCosmeticRedirect(link, row.location)) {
      return { ok: false, reason: "not-cosmetic" }
    }

    const target = webLinkForStorage(row.location)
    if (target === link) {
      return { ok: false, reason: "not-applicable" }
    }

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
    if (holders.length === 0) {
      return { ok: false, reason: "gone" }
    }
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

    await runUpdateQuery(
      `
UPDATE brokenlinks
   SET comment = to_char(CURRENT_DATE, 'YYYY-MM-DD')
                 || ' new link on member profiles [admin ' || $2::text || ']'
 WHERE link = $1
   AND rundate = ${LAST_RUN_SQL}
      `,
      [link, adminMemberId],
      client
    )

    return { ok: true, profiles }
  })

/*
 * Profiles to fix: no working link left, or a link marked broken still on the
 * profile. One row per member, so a profile in both groups is listed once.
 * "working" as above. Members without any link are not here — the scan knows
 * nothing about them.
 */
const MEMBER_REPAIR_CTES = `
WITH member_link_rows AS (
  SELECT n.member_id,
         n.name_type::text AS name_type,
         n.rank,
         n.web_link::text AS web_link,
         (v.link IS NOT NULL) AS in_last_run,
         v.ok,
         v.status,
         v.location::text AS location,
         v.msg,
         h.msg AS status_msg,
         CASE WHEN v.link IS NULL THEN NULL ELSE ${STATE_SQL} END AS state,
         (n.name_type = 'link'
          AND (v.link IS NULL OR COALESCE(v.ok, false))) AS working,
         (v.comment IS NOT NULL AND v.okdate >= v.rundate) AS admin_mark
    FROM names n
    LEFT JOIN brokenlinks v
      ON v.link = n.web_link
     AND v.rundate = ${LAST_RUN_SQL}
    LEFT JOIN httpcodes h
      ON h.status = v.status
   WHERE n.web_link IS NOT NULL
),
member_flags AS (
  SELECT member_id,
         count(*) FILTER (WHERE name_type = 'link')::int AS web_links,
         count(*) FILTER (WHERE name_type = 'link' AND working)::int
           AS working_links,
         count(*) FILTER (WHERE ok IS FALSE)::int AS marked_broken
    FROM member_link_rows
   GROUP BY member_id
),
targets AS (
  SELECT * FROM member_flags
   WHERE (web_links > 0 AND working_links = 0)
      OR marked_broken > 0
)`

/**
 * Without a working link first, then most links marked broken, then by name.
 * Every link of the profile comes with the row, working ones included.
 */
const memberLinkRepairRows = async (): Promise<MemberRepairRow[]> => {
  const query = `
${MEMBER_REPAIR_CTES}
SELECT m.member_id,
       d.name::text AS display_name,
       m.slug::text AS slug,
       m.member_status::text AS member_status,
       ${LAST_RUN_SQL}::text AS rundate,
       json_agg(json_build_object(
         'web_link', r.web_link,
         'name_type', r.name_type,
         'rank', r.rank,
         'in_last_run', r.in_last_run,
         'ok', r.ok,
         'status', r.status,
         'status_msg', r.status_msg,
         'msg', r.msg,
         'location', r.location,
         'state', r.state,
         'working', r.working,
         'admin_mark', r.admin_mark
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
          t.web_links, t.working_links, t.marked_broken
 ORDER BY (t.working_links = 0 AND t.web_links > 0) DESC,
          t.marked_broken DESC,
          d.name
    `

  return await runQuery<MemberRepairRow>(query)
}

/**
 * The overview tile: profiles listed and their links. marked_broken counts
 * links, a link on two profiles once.
 */
const memberLinkRepairSummary = async (): Promise<MemberLinkRepairSummary> => {
  const query = `
${MEMBER_REPAIR_CTES}
SELECT ${LAST_RUN_SQL}::text AS rundate,
       (SELECT count(*) FROM targets)::int AS members,
       (SELECT count(*) FROM member_link_rows r
         JOIN targets t ON t.member_id = r.member_id)::int AS links,
       (SELECT count(*) FROM targets
         WHERE web_links > 0 AND working_links = 0)::int AS unreachable,
       (SELECT count(*) FROM brokenlinks b
         WHERE b.rundate = ${LAST_RUN_SQL}
           AND b.ok IS FALSE
           AND EXISTS (SELECT 1 FROM names n WHERE n.web_link = b.link)
       )::int AS marked_broken
    `

  const rows = await runQuery<{
    rundate: string | null
    members: number
    links: number
    unreachable: number
    marked_broken: number
  }>(query)

  return {
    rundate: rows[0]?.rundate ?? null,
    members: rows[0]?.members ?? 0,
    links: rows[0]?.links ?? 0,
    unreachable: rows[0]?.unreachable ?? 0,
    markedBroken: rows[0]?.marked_broken ?? 0,
  }
}

export {
  applyMemberRedirect,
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

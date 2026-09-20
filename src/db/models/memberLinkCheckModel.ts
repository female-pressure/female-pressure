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
 * The member side of the link check: links of the last scan that sit on member
 * profiles [names.web_link covers links, affiliations and booking contacts].
 * The non-member queue lives in brokenLinksModel.ts; the state, the "last run"
 * and the homepage rule are shared with it.
 *
 * Who may do what [decided 2026-09-20]: marking ok or broken, and applying a
 * cosmetic redirect [src/lib/cosmeticRedirect.ts], from approval up; any other
 * redirect only a superadmin. Replacing a link by hand happens in the member's
 * profile in admin members, which has the lock handling and lets links be
 * reordered, not here.
 */

const MEMBER_SOURCE = "names.web_link"

// "use new link" on this page signs the scan row "<date> new link on member
// profiles [admin …]". Deliberately not "redirect applied", which the
// non-member queue reads as its own marker: a link can sit in both places, and
// each page must only follow its own change.
const MEMBER_REDIRECT_APPLIED_SQL = `(COALESCE(b.comment, '') LIKE '% new link on member profiles [admin %')`

interface MemberOnLink {
  member_id: number
  // link, affiliation or booking_contact
  name_type: string
  display_name: string | null
  slug: string | null
  // the member's other profile links [name_type link] that the last scan found
  // ok, or that are newer than the scan. 0 = nobody can reach her through her
  // links if this one is dead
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
  // the members whose profile carries the link now; after "use new link" the
  // members carrying the new one, so the change can be checked
  members: MemberOnLink[]
  // false once no profile carries the link any more
  in_source: boolean
  redirect_applied: boolean
  // at least one of the members has no other working link
  no_working_link: boolean
  to_homepage: boolean
}

interface MemberLinkCheckSummary {
  rundate: string | null
  toCheck: number
  // members with at least one profile link, none of which the last scan found
  // ok or which are newer than the scan
  unreachable: number
}

/*
 * The profiles behind the links, aggregated once for the whole query rather
 * than looked up per row: names has no index that starts with web_link, and a
 * lookup per row made the page take ~2 s on a full-size copy [measured
 * 2026-09-20 on synthetic data the size of the 2026-09-12 run].
 *
 * member_links: every profile link [name_type link] and whether it counts as
 * working: the last scan found it ok, or it is newer than the scan.
 * member_working: how many working links each member has.
 * holders: per web_link, the members carrying it, each with the number of her
 * *other* working links [her count, minus this link if it is one of them].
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
 * The member links of the last scan that are not ok, plus the ones an admin
 * marked ok for this run [a comment and an okdate on or after the run: the
 * script's own verdicts never carry a comment], joined to the profiles that
 * carry them now. After "use new link" on this page, the profiles carrying the
 * new link are shown instead, so the change can be checked.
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
 * The rows of the member queue, in the page's order: what is left to do first,
 * then marked broken, then marked ok, then links no profile carries any more;
 * within each, rows whose member has no other working link first, then the
 * oldest problem.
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
 * The tile on the admin overview: member links left to do, counted as the page
 * counts them [no mark yet, still on a profile], and how many members have no
 * working link at all.
 */
const memberLinkCheckSummary = async (): Promise<MemberLinkCheckSummary> => {
  const query = `
${MEMBER_CTES}
SELECT
    ${LAST_RUN_SQL}::text AS rundate,
    count(*) FILTER (WHERE v.ok IS NULL AND ${IN_SOURCE_SQL})::int AS to_check,
    (SELECT count(*)::int FROM member_working WHERE working = 0) AS unreachable
  ${MEMBER_LINK_CHECK_FROM}
    `

  const rows = await runQuery<{
    rundate: string | null
    to_check: number
    unreachable: number
  }>(query)

  return {
    rundate: rows[0]?.rundate ?? null,
    toCheck: rows[0]?.to_check ?? 0,
    unreachable: rows[0]?.unreachable ?? 0,
  }
}

type MemberRedirectResult =
  | { ok: true; profiles: number }
  | {
      ok: false
      // not-applicable: not a permanent redirect in the last run, or it lands
      // on a homepage; not-cosmetic: needs a superadmin; locked: another
      // admin has one of the profiles open; duplicate: a profile already has
      // the new link; gone: no profile carries the old link any more
      reason:
        | "not-applicable"
        | "not-cosmetic"
        | "locked"
        | "duplicate"
        | "gone"
      names?: string[]
    }

/**
 * Write the scan's redirect target into every member profile that carries the
 * old link, in one transaction, or nothing at all.
 *
 * The target is read here from the last run, never taken from the browser, and
 * the cosmetic rule is checked here as well as on the page. allowAny is true
 * for superadmins.
 *
 * The member edit lock: a profile another admin holds a current lock on is not
 * touched, and the whole change is refused, naming the profile. The rows are
 * read FOR UPDATE, so a lock taken meanwhile waits for this transaction. The
 * write itself is conditional on the old value, so it cannot overwrite a
 * change made in between.
 *
 * names has a unique index on (member_id, name_type, web_link): a profile that
 * already carries the new link would fail on it, so that is checked first and
 * refused by name. The member's own profile settings form has no version
 * check: if it is open with the old link and saved afterwards, it writes the
 * old link back [not addressed here].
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

export { applyMemberRedirect, memberLinkCheckRows, memberLinkCheckSummary }

export type { MemberLinkCheckRow, MemberOnLink }

import type { PoolClient } from "pg"

import { runQuery, runUpdateQuery, withTransaction } from "../db"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

// the sources other than member profiles, as sourcelinks names them. a link
// can be a member's too, hence display_names in the queue
const NON_MEMBER_SOURCES = [
  "press.art_link",
  "links.link",
  "podcasts.podcast_link",
  "podcast_desclinks.desclink",
  "events.loc_link",
  "events.info_link",
  "projects.link",
]

/**
 * A person's verdict holds while no later check changed the link's result or
 * status - the runner writes a linkcheck_changes row only then - and for the
 * time max_catalog sets. An expired verdict brings the link back; nothing is
 * re-dated.
 */
const VALID_VERDICT_SQL = `
    (l.verdict IS NOT NULL
      AND l.v_ts > LOCALTIMESTAMP - (
            SELECT m."interval"
              FROM max_catalog m
             WHERE m.table_name = 'linkchecks'
               AND m.type = 'verdict')
      AND NOT EXISTS (
            SELECT FROM linkcheck_changes c
             WHERE c.link = l.link
               AND c.ts > l.v_ts
               AND c.check_from IS NOT NULL))`

// the verdict that holds, or null
const VERDICT_SQL = `(CASE WHEN ${VALID_VERDICT_SQL} THEN l.verdict END)`

// from the machine's result and a person's verdict. status and error are only
// shown: a failed request, a 5xx or a 404 no rule decided is undecided
const STATE_SQL = `
    CASE
      WHEN l.result = 'broken' OR ${VERDICT_SQL} = 'broken' THEN 'broken'
      WHEN l.location IS NOT NULL THEN 'redirected'
      ELSE 'undecided'
    END`

// checked, something to look at, and no ok verdict that holds - except one given since
// the link's last check, so the click can be taken back
const LISTED_SQL = `
    (l.check_ts IS NOT NULL
      AND (l.result IS DISTINCT FROM 'ok'
        OR l.location IS NOT NULL
        OR ${VERDICT_SQL} IS NOT DISTINCT FROM 'broken')
      AND NOT (${VERDICT_SQL} IS NOT DISTINCT FROM 'ok' AND l.v_ts < l.check_ts))`

type LinkCheckState = "broken" | "redirected" | "undecided"

type Verdict = "ok" | "broken"

// the machine's answer; null is undecided
type Result = "ok" | "broken"

/**
 * A redirect from an article to a bare homepage means the content is gone, so
 * it is never applied. A front page has no path, so a redirect from one front
 * page to another is not caught.
 */
const toHomepageSql = (link: string, location: string) => `
    (${location} IS NOT NULL
      AND regexp_replace(${location}::text, '^[a-zA-Z]+://[^/?#]*', '') IN ('', '/')
      AND regexp_replace(${link}::text, '^[a-zA-Z]+://[^/?#]*', '') NOT IN ('', '/'))`

interface PressTarget {
  date: string
  journal: string
  article: string
}

interface CatalogTarget {
  category: string
  cat_title: string
  link_name: string
}

interface EventLinkTarget {
  date: string
  event: string
  location: string
  city: string | null
  field: "location" | "info"
}

interface ProjectTarget {
  project: string
  year: string | null
}

interface PodcastTarget {
  number: number
  is_special: boolean
  in_description: boolean
}

interface LinkCheckRow {
  link: string
  // a person's verdict that holds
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
  // the first check of the current unbroken series of the same result
  since: string | null
  checked: string
  sources: string[]
  display_names: string | null
  members: { member_id: number; display_name: string | null }[]
  press: PressTarget[]
  catalog: CatalogTarget[]
  podcasts: PodcastTarget[]
  events: EventLinkTarget[]
  projects: ProjectTarget[]
  // false once no source row carries the link: fixed or removed after the check
  in_source: boolean
  to_homepage: boolean
  // after "use new link" the targets and lookup_link are those of the new link
  redirect_applied: boolean
  lookup_link: string
  places: number
  replacement: string | null
  r_admin_name: string | null
  r_date: string | null
}

interface RedirectApplied {
  press: number
  catalog: number
  podcastLinks: number
  descriptions: number
  events: number
  projects: number
}

interface LinkCheckSummary {
  rundate: string | null
  toCheck: number
  broken: number
}

// the members whose profile carries the link. link: the column to compare with,
// on the link check the replacement once it is applied
const displayNamesSql = (link: string) => `
    (SELECT string_agg(DISTINCT d.name, ', ' ORDER BY d.name)
       FROM names n
       JOIN names d
         ON d.member_id = n.member_id
        AND d.name_type = 'display_name'
      WHERE n.web_link = ${link})`

// the same, for opening them in admin members
const membersOnLinkSql = (link: string) => `
    COALESCE((
      SELECT json_agg(
               json_build_object('member_id', n.member_id, 'display_name', d.name)
               ORDER BY d.name
             )
        FROM names n
        LEFT JOIN names d
          ON d.member_id = n.member_id
         AND d.name_type = 'display_name'
       WHERE n.web_link = ${link}
    ), '[]'::json)`

// how many places carry the link: rows, podcasts, files. a replacement is
// offered from two on
const PLACES_SQL = `
    (SELECT COALESCE(sum(s.cnt), 0)::int FROM sourcelinks s WHERE s.link = l.link)`

// a suggested or applied replacement, who set it and when
const REPLACEMENT_SQL = `
    l.replacement::text AS replacement,
    (SELECT d.name::text FROM names d
      WHERE d.member_id = l.r_admin AND d.name_type = 'display_name') AS r_admin_name,
    l.r_ts::date::text AS r_date`

// whether the old link is still in one of this queue's sources now, not at the
// check. a description is matched on the quoted link, closing quote included,
// so a longer link sharing the prefix does not match; strpos, as a % in an
// encoded link would be a LIKE wildcard
const OLD_IN_SOURCE_SQL = `
    (EXISTS (SELECT FROM press p WHERE p.art_link = l.link)
      OR EXISTS (SELECT FROM links k WHERE k.link = l.link::text)
      OR EXISTS (SELECT FROM podcasts p
                  WHERE p.podcast_link = l.link::text
                     OR strpos(p.description_html, '"' || l.link::text || '"') > 0)
      OR EXISTS (SELECT FROM events e
                  WHERE e.loc_link = l.link OR e.info_link = l.link)
      OR EXISTS (SELECT FROM projects pj WHERE pj.link = l.link::text))`

// after "use new link" the targets are looked up by the replacement
const LINK_CHECK_FROM = `
  FROM linkchecks l
  LEFT JOIN httpcodes h
    ON h.status = l.status
  CROSS JOIN LATERAL (
    SELECT l.replacement IS NOT NULL AND NOT ${OLD_IN_SOURCE_SQL} AS applied
  ) ra
  CROSS JOIN LATERAL (
    SELECT CASE WHEN ra.applied THEN l.replacement ELSE l.link END AS link
  ) lu
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'date', p.date::text,
               'journal', p.journal,
               'article', p.article
             ) ORDER BY p.date DESC
           ) AS items
      FROM press p
     WHERE p.art_link = lu.link
  ) pr ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'category', k.category,
               'cat_title', c.cat_title,
               'link_name', k.link_name
             ) ORDER BY k.link_name
           ) AS items
      FROM links k
      JOIN categories c ON c.category = k.category
     WHERE k.link = lu.link::text
  ) lk ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'number', p.number,
               'is_special', p.is_special,
               'in_description',
                 strpos(p.description_html, '"' || lu.link::text || '"') > 0
             ) ORDER BY p.number, p.is_special
           ) AS items
      FROM podcasts p
     WHERE p.podcast_link = lu.link::text
        OR strpos(p.description_html, '"' || lu.link::text || '"') > 0
  ) pod ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'date', e.date::text,
               'event', e.event,
               'location', e.location,
               'city', e.city,
               'field', CASE WHEN e.loc_link = lu.link THEN 'location' ELSE 'info' END
             ) ORDER BY e.date DESC
           ) AS items
      FROM events e
     WHERE e.loc_link = lu.link
        OR e.info_link = lu.link
  ) ev ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'project', pj.project,
               'year', pj.year
             ) ORDER BY pj.year_from DESC, pj.project
           ) AS items
      FROM projects pj
     WHERE pj.link = lu.link::text
  ) prj ON true
 WHERE ${LISTED_SQL}
   AND EXISTS (
         SELECT FROM sourcelinks s
          WHERE s.link = l.link
            AND s.table_name || '.' || s.fld_name = ANY($1::text[]))`

// json_agg over no rows is null: a source that dropped the link has no items
const IN_SOURCE_SQL = `
    (NOT ra.applied
      AND (pr.items IS NOT NULL
        OR lk.items IS NOT NULL
        OR pod.items IS NOT NULL
        OR ev.items IS NOT NULL
        OR prj.items IS NOT NULL))`

const linkCheckRows = async (): Promise<LinkCheckRow[]> => {
  const query = `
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
    ${displayNamesSql("lu.link")} AS display_names,
    ${membersOnLinkSql("lu.link")} AS members,
    COALESCE(pr.items, '[]'::json) AS press,
    COALESCE(lk.items, '[]'::json) AS catalog,
    COALESCE(pod.items, '[]'::json) AS podcasts,
    COALESCE(ev.items, '[]'::json) AS events,
    COALESCE(prj.items, '[]'::json) AS projects,
    ${IN_SOURCE_SQL} AS in_source,
    ra.applied AS redirect_applied,
    lu.link::text AS lookup_link,
    ${toHomepageSql("l.link", "l.location")} AS to_homepage,
    ${PLACES_SQL} AS places,
    ${REPLACEMENT_SQL}
  ${LINK_CHECK_FROM}
 ORDER BY CASE
            WHEN NOT ${IN_SOURCE_SQL} THEN 3
            WHEN ${VERDICT_SQL} IS NULL THEN 0
            WHEN ${VERDICT_SQL} = 'broken' THEN 1
            ELSE 2
          END,
          l.since NULLS LAST,
          l.link
    `

  return await runQuery<LinkCheckRow>(query, [NON_MEMBER_SOURCES])
}

// the date comes from the table, not the rows, so "0 to check" and a check
// that stopped running do not look alike
const linkCheckSummary = async (): Promise<LinkCheckSummary> => {
  const query = `
SELECT
    (SELECT max(check_ts)::date::text FROM linkchecks) AS rundate,
    count(*) FILTER (
      WHERE ${VERDICT_SQL} IS NULL AND ${IN_SOURCE_SQL}
    )::int AS to_check,
    count(*) FILTER (
      WHERE ${IN_SOURCE_SQL} AND ${STATE_SQL} = 'broken'
        AND ${VERDICT_SQL} IS DISTINCT FROM 'ok'
    )::int AS broken
  ${LINK_CHECK_FROM}
    `

  const rows = await runQuery<{
    rundate: string | null
    to_check: number
    broken: number
  }>(query, [NON_MEMBER_SOURCES])

  return {
    rundate: rows[0]?.rundate ?? null,
    toCheck: rows[0]?.to_check ?? 0,
    broken: rows[0]?.broken ?? 0,
  }
}

/**
 * A person's verdict, with a row in linkcheck_changes for its history. Taking
 * it back deletes that row again: a click taken back is not history. Never a
 * source row.
 */
const setVerdict = async (
  link: string,
  verdict: Verdict | null,
  adminMemberId: string
): Promise<boolean> => {
  const rows = await runQuery<{ link: string }>(
    `
WITH old AS (
  SELECT link, v_ts
    FROM linkchecks
   WHERE link = $1
     FOR UPDATE
),
upd AS (
  UPDATE linkchecks l
     SET verdict = $2::text,
         v_ts = CASE WHEN $2::text IS NULL THEN NULL ELSE LOCALTIMESTAMP(0) END,
         admin = CASE WHEN $2::text IS NULL THEN NULL ELSE $3::int END
    FROM old
   WHERE l.link = old.link
  RETURNING l.link, l.result, l.status, l.rule, l.verdict, l.v_ts, l.admin,
            old.v_ts AS old_ts
),
taken_back AS (
  DELETE FROM linkcheck_changes c
   USING upd
   WHERE upd.verdict IS NULL
     AND c.link = upd.link
     AND c.ts = upd.old_ts
     AND c.verdict IS NOT NULL
),
given AS (
  INSERT INTO linkcheck_changes (link, ts, result, status, rule, verdict, admin)
  SELECT link, v_ts, result, status, rule, verdict, admin
    FROM upd
   WHERE verdict IS NOT NULL
      ON CONFLICT (link, ts) DO UPDATE
     SET verdict = EXCLUDED.verdict,
         admin = EXCLUDED.admin
)
SELECT link::text AS link FROM upd
    `,
    [link, verdict, adminMemberId]
  )
  return rows.length === 1
}

/**
 * The link replaced by the target in press, links, podcasts, events and
 * projects. The delimiters are part of the description match, so a longer link
 * sharing the prefix is not touched. A description's link text is replaced with
 * and without protocol: the soundcloud line shows soundcloud.com/<name>
 */
const replaceInContent = async (
  client: PoolClient,
  link: string,
  target: string
): Promise<RedirectApplied> => {
  const update = async (query: string) =>
    (await runUpdateQuery(query, [link, target], client)) ?? 0

  return {
    press: await update(`UPDATE press SET art_link = $2 WHERE art_link = $1`),
    catalog: await update(`UPDATE links SET link = $2 WHERE link = $1`),
    podcastLinks: await update(
      `UPDATE podcasts SET podcast_link = $2 WHERE podcast_link = $1`
    ),
    descriptions: await update(`
UPDATE podcasts
   SET description_html =
         replace(
           replace(
             replace(description_html, '"' || $1::text || '"', '"' || $2::text || '"'),
             '>' || $1::text || '<',
             '>' || $2::text || '<'
           ),
           '>' || regexp_replace($1::text, '^https?://', '') || '<',
           '>' || regexp_replace($2::text, '^https?://', '') || '<'
         )
 WHERE strpos(description_html, '"' || $1::text || '"') > 0
    OR strpos(description_html, '>' || $1::text || '<') > 0
    OR strpos(description_html, '>' || regexp_replace($1::text, '^https?://', '') || '<') > 0
      `),
    events: await update(`
UPDATE events
   SET loc_link = CASE WHEN loc_link = $1 THEN $2 ELSE loc_link END,
       info_link = CASE WHEN info_link = $1 THEN $2 ELSE info_link END
 WHERE loc_link = $1
    OR info_link = $1
      `),
    projects: await update(`UPDATE projects SET link = $2 WHERE link = $1`),
  }
}

// the new link, who set it and when; null withdraws a suggestion
const setReplacement = async (
  client: PoolClient | undefined,
  link: string,
  target: string | null,
  adminMemberId: string
): Promise<boolean> =>
  ((await runUpdateQuery(
    `
UPDATE linkchecks
   SET replacement = $2::text,
       r_admin = CASE WHEN $2::text IS NULL THEN NULL ELSE $3::int END,
       r_ts = CASE WHEN $2::text IS NULL THEN NULL ELSE LOCALTIMESTAMP(0) END
 WHERE link = $1
    `,
    [link, target, adminMemberId],
    client
  )) ?? 0) === 1

/**
 * The target comes from linkchecks, never the browser. Member profiles are
 * left alone: they need the member edit lock.
 */
const applyRedirect = async (
  link: string,
  adminMemberId: string
): Promise<RedirectApplied | null> =>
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
      return null
    }

    const target = webLinkForStorage(row.location)
    if (target === link) {
      return null
    }

    const applied = await replaceInContent(client, link, target)
    await setReplacement(client, link, target, adminMemberId)
    return applied
  })

/**
 * A suggestion for another admin, a superadmin, to apply. Nothing but
 * linkchecks is written.
 */
const suggestReplacement = (
  link: string,
  target: string | null,
  adminMemberId: string
): Promise<boolean> => setReplacement(undefined, link, target, adminMemberId)

// the links written into the app's code, as the last run found them in
// staticlinks. no content table holds a static link, hence no lateral joins
const STATIC_LINK_FROM = `
  FROM linkchecks l
  LEFT JOIN httpcodes h
    ON h.status = l.status
 WHERE ${LISTED_SQL}
   AND EXISTS (
         SELECT FROM sourcelinks s
          WHERE s.link = l.link
            AND s.table_name = 'staticlinks')`

interface StaticLinkRow {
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
  display_names: string | null
  // "src/app/projects/dvd1/page.tsx", with " [19x]" where it occurs more than
  // once. from staticlinks, so it is where the link is now, not at the check
  places: string[]
  // the database sources the run also found it in; names.web_link is left out,
  // display_names already names the members
  other_sources: string[]
  // how often the database carries it, as of the last run: "replace" or
  // "replace everywhere"
  db_places: number
  replacement: string | null
  r_admin_name: string | null
  r_date: string | null
}

// a replacement from here writes only the database places, the code is changed
// by hand, so no source joins and no redirect lookup; the places are what it
// adds, read from staticlinks because the page is for editing the code as it
// stands
const staticLinkRows = async (): Promise<StaticLinkRow[]> => {
  const query = `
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
    ${displayNamesSql("l.link")} AS display_names,
    ARRAY(
      SELECT s.file || CASE WHEN s.cnt > 1 THEN ' [' || s.cnt || 'x]' ELSE '' END
        FROM staticlinks s
       WHERE s.link = l.link
       ORDER BY s.file
    ) AS places,
    ARRAY(
      SELECT DISTINCT s.table_name || '.' || s.fld_name
        FROM sourcelinks s
       WHERE s.link = l.link
         AND s.table_name <> 'staticlinks'
         AND s.table_name || '.' || s.fld_name <> 'names.web_link'
       ORDER BY 1
    ) AS other_sources,
    (SELECT COALESCE(sum(s.cnt), 0)::int FROM sourcelinks s
      WHERE s.link = l.link AND s.table_name <> 'staticlinks') AS db_places,
    ${REPLACEMENT_SQL}
  ${STATIC_LINK_FROM}
 ORDER BY CASE
            WHEN ${VERDICT_SQL} IS NULL THEN 0
            WHEN ${VERDICT_SQL} = 'broken' THEN 1
            ELSE 2
          END,
          l.since NULLS LAST,
          l.link
    `

  return await runQuery<StaticLinkRow>(query)
}

// when the shipped list was last loaded, so the page can say whether the places
// below are the ones in the code now
interface StatusNote {
  status: number
  msg: string
  admin_msg: string
}

// the status codes explained for the admin, for the list on the link check pages
const getStatusNotes = async (): Promise<StatusNote[]> =>
  await runQuery<StatusNote>(`
SELECT status, msg, admin_msg
  FROM httpcodes
 WHERE admin_msg IS NOT NULL
 ORDER BY status
    `)

const staticLinksLoaded = async (): Promise<string | null> => {
  const query = `
SELECT to_char(max(loaded), 'YYYY-MM-DD HH24:MI') AS loaded
  FROM staticlinks
    `

  const rows = await runQuery<{ loaded: string | null }>(query)

  return rows[0]?.loaded ?? null
}

// the date comes from the table, not the rows, so "0 to check" and a check
// that stopped running do not look alike
const staticLinkSummary = async (): Promise<LinkCheckSummary> => {
  const query = `
SELECT
    (SELECT max(check_ts)::date::text FROM linkchecks) AS rundate,
    count(*) FILTER (WHERE ${VERDICT_SQL} IS NULL)::int AS to_check,
    count(*) FILTER (WHERE ${VERDICT_SQL} = 'broken')::int AS broken
  ${STATIC_LINK_FROM}
    `

  const rows = await runQuery<{
    rundate: string | null
    to_check: number
    broken: number
  }>(query)

  return {
    rundate: rows[0]?.rundate ?? null,
    toCheck: rows[0]?.to_check ?? 0,
    broken: rows[0]?.broken ?? 0,
  }
}

export {
  applyRedirect,
  linkCheckRows,
  replaceInContent,
  setReplacement,
  suggestReplacement,
  linkCheckSummary,
  setVerdict,
  staticLinkRows,
  staticLinksLoaded,
  staticLinkSummary,
  getStatusNotes,
}

// shared with the member queues
export {
  LISTED_SQL,
  PLACES_SQL,
  REPLACEMENT_SQL,
  STATE_SQL,
  VERDICT_SQL,
  toHomepageSql,
}

export type {
  LinkCheckRow,
  LinkCheckState,
  RedirectApplied,
  Result,
  StaticLinkRow,
  StatusNote,
  Verdict,
}

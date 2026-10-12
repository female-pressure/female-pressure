import { runQuery, runUpdateQuery, withTransaction } from "../db"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

// the sources array's order varies, so it is matched with overlap (&&), never
// equality. a link can be a member's too, hence display_names in the queue
const NON_MEMBER_SOURCES = [
  "press.art_link",
  "links.link",
  "podcasts.podcast_link",
  "podcasts.description_html",
  "events.loc_link",
  "events.info_link",
  "projects.link",
]

/**
 * 800 and up is curl getting no answer (800 + its rc). 401, 403, 406, 429 and
 * LinkedIn's 9 and 999 are refusals, not dead pages. A permanent redirect is
 * worth a look: a lapsed domain in new hands answers with a genuine 301 too.
 */
const STATE_SQL = `
    CASE
      WHEN v.ok IS FALSE THEN 'broken'
      WHEN v.status IN (404, 410)
        OR v.status BETWEEN 500 AND 599
        OR (v.status >= 800 AND v.status NOT IN (9, 999)) THEN 'broken'
      WHEN v.status IN (301, 308) AND v.location IS NOT NULL THEN 'redirected'
      ELSE 'undecided'
    END`

type LinkCheckState = "broken" | "redirected" | "undecided"

// the same definition of the last run as the view's
const LAST_RUN_SQL = `(SELECT max(rundate) FROM brokenlinks WHERE rundate <= CURRENT_DATE)`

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
  display_names: string | null
  press: PressTarget[]
  catalog: CatalogTarget[]
  podcasts: PodcastTarget[]
  events: EventLinkTarget[]
  projects: ProjectTarget[]
  // false once no source row carries the link: fixed or removed after the scan
  in_source: boolean
  to_homepage: boolean
  // after "use new link" the targets and lookup_link are those of the new link
  redirect_applied: boolean
  lookup_link: string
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

// after "use new link" the new link sits where the old one was, so the row is
// looked up by its location; the coalesce keeps in_source from turning null
const REDIRECT_APPLIED_SQL = `(COALESCE(b.comment, '') LIKE '% redirect applied [admin %')`

const LOOKUP_SQL = `(CASE WHEN ${REDIRECT_APPLIED_SQL} THEN v.location ELSE v.link END)`

/**
 * An admin's ok is a comment plus an okdate on or after the run: the script
 * writes no comment, and the date keeps out marks carried forward (hand-typed
 * dates in comments are unreliable). msg is only on the table, hence the join
 * back. A description is matched on the quoted link, closing quote included,
 * so a longer link sharing the prefix does not match; strpos, as a % in an
 * encoded link would be a LIKE wildcard.
 */
const LINK_CHECK_FROM = `
  FROM brokenlinks_v v
  JOIN brokenlinks b
    ON b.link = v.link
   AND b.rundate = v.rundate
  LEFT JOIN httpcodes h
    ON h.status = v.status
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'date', p.date::text,
               'journal', p.journal,
               'article', p.article
             ) ORDER BY p.date DESC
           ) AS items
      FROM press p
     WHERE p.art_link = ${LOOKUP_SQL}
  ) pr ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'category', l.category,
               'cat_title', c.cat_title,
               'link_name', l.link_name
             ) ORDER BY l.link_name
           ) AS items
      FROM links l
      JOIN categories c ON c.category = l.category
     WHERE l.link = ${LOOKUP_SQL}::text
  ) lk ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'number', p.number,
               'is_special', p.is_special,
               'in_description',
                 strpos(p.description_html, '"' || ${LOOKUP_SQL}::text || '"') > 0
             ) ORDER BY p.number, p.is_special
           ) AS items
      FROM podcasts p
     WHERE p.podcast_link = ${LOOKUP_SQL}::text
        OR strpos(p.description_html, '"' || ${LOOKUP_SQL}::text || '"') > 0
  ) pod ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'date', e.date::text,
               'event', e.event,
               'location', e.location,
               'city', e.city,
               'field', CASE WHEN e.loc_link = ${LOOKUP_SQL} THEN 'location' ELSE 'info' END
             ) ORDER BY e.date DESC
           ) AS items
      FROM events e
     WHERE e.loc_link = ${LOOKUP_SQL}
        OR e.info_link = ${LOOKUP_SQL}
  ) ev ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'project', pj.project,
               'year', pj.year
             ) ORDER BY pj.year_from DESC, pj.project
           ) AS items
      FROM projects pj
     WHERE pj.link = ${LOOKUP_SQL}::text
  ) prj ON true
 WHERE (v.ok IS DISTINCT FROM true
        OR (b.comment IS NOT NULL AND b.okdate >= v.rundate))
   AND v.sources && $1::text[]`

// json_agg over no rows is null: a source that dropped the link has no items
const IN_SOURCE_SQL = `
    (NOT ${REDIRECT_APPLIED_SQL}
      AND (pr.items IS NOT NULL
        OR lk.items IS NOT NULL
        OR pod.items IS NOT NULL
        OR ev.items IS NOT NULL
        OR prj.items IS NOT NULL))`

const linkCheckRows = async (): Promise<LinkCheckRow[]> => {
  const query = `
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
    v.display_names,
    COALESCE(pr.items, '[]'::json) AS press,
    COALESCE(lk.items, '[]'::json) AS catalog,
    COALESCE(pod.items, '[]'::json) AS podcasts,
    COALESCE(ev.items, '[]'::json) AS events,
    COALESCE(prj.items, '[]'::json) AS projects,
    ${IN_SOURCE_SQL} AS in_source,
    ${REDIRECT_APPLIED_SQL} AS redirect_applied,
    ${LOOKUP_SQL}::text AS lookup_link,
    ${toHomepageSql("v.link", "v.location")} AS to_homepage
  ${LINK_CHECK_FROM}
 ORDER BY CASE
            WHEN NOT ${IN_SOURCE_SQL} THEN 3
            WHEN v.ok IS NULL THEN 0
            WHEN v.ok IS FALSE THEN 1
            ELSE 2
          END,
          v.old_days DESC NULLS LAST,
          v.link
    `

  return await runQuery<LinkCheckRow>(query, [NON_MEMBER_SOURCES])
}

// the date comes from the table, not the rows, so "0 to check" and a scan that
// stopped running do not look alike
const linkCheckSummary = async (): Promise<LinkCheckSummary> => {
  const query = `
SELECT
    (SELECT max(rundate)::text FROM brokenlinks WHERE rundate <= CURRENT_DATE)
      AS rundate,
    count(*) FILTER (
      WHERE v.ok IS NULL AND ${IN_SOURCE_SQL}
    )::int AS to_check,
    count(*) FILTER (
      WHERE v.ok IS NULL AND ${IN_SOURCE_SQL} AND ${STATE_SQL} = 'broken'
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
 * The page's only write, to one scan row, never a source row (a trigger stamps
 * okdate). The table, not the view: writing through the view would run its
 * whole query on every click.
 */
const setLinkOk = async (
  link: string,
  ok: boolean | null,
  adminMemberId: string
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `
UPDATE brokenlinks
   SET ok = $2::boolean,
       comment = CASE
                   WHEN $2::boolean IS NULL THEN NULL
                   ELSE to_char(CURRENT_DATE, 'YYYY-MM-DD')
                        || CASE WHEN $2::boolean THEN ' okay' ELSE ' broken' END
                        || ' [admin ' || $3::text || ']'
                 END
 WHERE link = $1
   AND rundate = ${LAST_RUN_SQL}
    `,
    [link, ok, adminMemberId]
  )
  return rowCount === 1
}

/**
 * The target comes from the last run, never the browser. Member profiles are
 * left alone: they need the member edit lock. The delimiters are part of the
 * description match, so a longer link sharing the prefix is not touched.
 */
const applyRedirect = async (
  link: string,
  adminMemberId: string
): Promise<RedirectApplied | null> =>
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
      return null
    }

    const target = webLinkForStorage(row.location)
    if (target === link) {
      return null
    }

    const update = async (query: string) =>
      (await runUpdateQuery(query, [link, target], client)) ?? 0

    const applied: RedirectApplied = {
      press: await update(`UPDATE press SET art_link = $2 WHERE art_link = $1`),
      catalog: await update(`UPDATE links SET link = $2 WHERE link = $1`),
      podcastLinks: await update(
        `UPDATE podcasts SET podcast_link = $2 WHERE podcast_link = $1`
      ),
      descriptions: await update(`
UPDATE podcasts
   SET description_html =
         replace(
           replace(description_html, '"' || $1::text || '"', '"' || $2::text || '"'),
           '>' || $1::text || '<',
           '>' || $2::text || '<'
         )
 WHERE strpos(description_html, '"' || $1::text || '"') > 0
    OR strpos(description_html, '>' || $1::text || '<') > 0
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

    await runUpdateQuery(
      `
UPDATE brokenlinks
   SET comment = to_char(CURRENT_DATE, 'YYYY-MM-DD')
                 || ' redirect applied [admin ' || $2::text || ']'
 WHERE link = $1
   AND rundate = ${LAST_RUN_SQL}
      `,
      [link, adminMemberId],
      client
    )

    return applied
  })

// the ninth source: one sources element per place, static:<path>:<line>, so it
// is matched by prefix. no content table holds a static link, hence no lateral
// joins. the ok clause is the link check's: a mark can be taken back
const STATIC_LINK_FROM = `
  FROM brokenlinks_v v
  JOIN brokenlinks b
    ON b.link = v.link
   AND b.rundate = v.rundate
  LEFT JOIN httpcodes h
    ON h.status = v.status
 WHERE (v.ok IS DISTINCT FROM true
        OR (b.comment IS NOT NULL AND b.okdate >= v.rundate))
   AND EXISTS (SELECT 1 FROM unnest(v.sources) s WHERE s LIKE 'static:%')`

interface StaticLinkRow {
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
  rundate: string
  display_names: string | null
  // "src/app/projects/dvd1/page.tsx:692", the static: prefix stripped
  places: string[]
}

// no repair from the admin, so no source joins and no redirect lookup; the
// places are what it adds
const staticLinkRows = async (): Promise<StaticLinkRow[]> => {
  const query = `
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
    v.rundate::text AS rundate,
    v.display_names,
    ARRAY(
      SELECT substring(s FROM 8)
        FROM unnest(v.sources) s
       WHERE s LIKE 'static:%'
       ORDER BY s
    ) AS places
  ${STATIC_LINK_FROM}
 ORDER BY CASE
            WHEN v.ok IS NULL THEN 0
            WHEN v.ok IS FALSE THEN 1
            ELSE 2
          END,
          v.old_days DESC NULLS LAST,
          v.link
    `

  return await runQuery<StaticLinkRow>(query)
}

// the date comes from the table, not the rows, so "0 to check" and a scan that
// stopped running do not look alike
const staticLinkSummary = async (): Promise<LinkCheckSummary> => {
  const query = `
SELECT
    (SELECT max(rundate)::text FROM brokenlinks WHERE rundate <= CURRENT_DATE)
      AS rundate,
    count(*) FILTER (WHERE v.ok IS NULL)::int AS to_check,
    count(*) FILTER (WHERE v.ok IS FALSE)::int AS broken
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
  staticLinkRows,
  staticLinkSummary,
  linkCheckRows,
  linkCheckSummary,
  setLinkOk,
}

// shared with the member link queue, so both piles are sorted and dated alike
export { LAST_RUN_SQL, STATE_SQL, toHomepageSql }

export type { StaticLinkRow, LinkCheckRow, LinkCheckState }

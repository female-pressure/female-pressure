import { runQuery, runUpdateQuery } from "../db"

/**
 * The entries of brokenlinks.sources that are not a member's own web link, i.e.
 * every link the team owns rather than a member: press articles, the links
 * catalog, podcast links and the links inside podcast descriptions, event links
 * and project links.
 *
 * sources is an array and its order varies from row to row, so it is matched
 * with array overlap (&&), never equality. A link can be a member's *and* ours
 * at the same time — those rows are in here too, which is why the queue shows
 * display_names.
 */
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
 * Which pile a row belongs in, derived from the last run rather than stored:
 * brokenlinks.sh sets ok = true when a media_catalog rule decides the link is
 * alive, and leaves ok null when no rule could decide. It set ok = false for
 * nothing at all in the 2026-09-12 run, so "broken" cannot come from ok alone.
 *
 * - broken: gone (404, 410), the server itself failing (5xx), or curl failing
 *   to get an answer at all, which brokenlinks.sh records as 800 + curl's rc.
 *   401, 403, 406 and 429 are deliberately NOT here: they are a refusal to
 *   answer a robot [resident advisor and tumblr answer every request that way
 *   now], not evidence that the page is gone.
 * - redirected: a permanent redirect with somewhere to go. Worth a look because
 *   a lapsed domain bought by someone else answers with a genuine 301 too.
 * - undecided: everything else, which is the pile that needs human eyes.
 */
const STATE_SQL = `
    CASE
      WHEN v.ok IS FALSE THEN 'broken'
      WHEN v.status IN (404, 410)
        OR v.status BETWEEN 500 AND 599
        OR v.status >= 800 THEN 'broken'
      WHEN v.status IN (301, 308) AND v.location IS NOT NULL THEN 'redirected'
      ELSE 'undecided'
    END`

type LinkCheckState = "broken" | "redirected" | "undecided"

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
  // which of the event's two links this is
  field: "location" | "info"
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
}

interface LinkCheckSummary {
  rundate: string | null
  toCheck: number
  broken: number
}

/**
 * The non-member links of the most recent scan that are not settled, with the
 * rows they belong to so the queue can link out to the form that edits them.
 *
 * brokenlinks_v already holds only the last run and carries the how-long-in-
 * this-state counters; msg is on the table and not in the view, hence the join
 * back to brokenlinks on the view's own key.
 *
 * The podcast side matches both ways a podcast can carry a link: the episode's
 * own podcast_link, and the link inside its description. The description is
 * matched on the quoted value, which covers href and the title attribute the
 * editor writes alongside it; the closing quote has to be there, otherwise a
 * link would match every longer link that starts with it [.../jacki-e would
 * find .../jacki-e-up-to-dec-2021]. strpos rather than LIKE because links are
 * stored url-encoded and a % in a link would act as a wildcard.
 */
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
    COALESCE(ev.items, '[]'::json) AS events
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
     WHERE p.art_link = v.link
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
     WHERE l.link = v.link::text
  ) lk ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'number', p.number,
               'is_special', p.is_special,
               'in_description',
                 strpos(p.description_html, '"' || v.link::text || '"') > 0
             ) ORDER BY p.number, p.is_special
           ) AS items
      FROM podcasts p
     WHERE p.podcast_link = v.link::text
        OR strpos(p.description_html, '"' || v.link::text || '"') > 0
  ) pod ON true
  LEFT JOIN LATERAL (
    SELECT json_agg(
             json_build_object(
               'date', e.date::text,
               'event', e.event,
               'location', e.location,
               'city', e.city,
               'field', CASE WHEN e.loc_link = v.link THEN 'location' ELSE 'info' END
             ) ORDER BY e.date DESC
           ) AS items
      FROM events e
     WHERE e.loc_link = v.link
        OR e.info_link = v.link
  ) ev ON true
 WHERE v.ok IS DISTINCT FROM true
   AND v.sources && $1::text[]
 ORDER BY v.old_days DESC NULLS LAST, v.link
    `

  return await runQuery<LinkCheckRow>(query, [NON_MEMBER_SOURCES])
}

/**
 * The tile on the admin overview: how much is waiting, and when the scan last
 * ran. The date comes from brokenlinks rather than from the rows, so it is
 * still there to show when nothing is waiting — "0 to check" and "the scan
 * stopped running in march" have to look different.
 */
const linkCheckSummary = async (): Promise<LinkCheckSummary> => {
  const query = `
SELECT
    (SELECT max(rundate)::text FROM brokenlinks WHERE rundate <= CURRENT_DATE)
      AS rundate,
    count(*)::int AS to_check,
    count(*) FILTER (WHERE ${STATE_SQL} = 'broken')::int AS broken
  FROM brokenlinks_v v
 WHERE v.ok IS DISTINCT FROM true
   AND v.sources && $1::text[]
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
 * Mark one link of the last run checked [true], broken [false], or undecided
 * again [null]. The write goes through brokenlinks_v, whose INSTEAD OF trigger
 * allows a change to ok and raises on anything else — so this is the whole
 * write surface of the link check page, and nothing here can touch a press,
 * links or podcast row.
 */
const setLinkOk = async (
  link: string,
  ok: boolean | null
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `UPDATE brokenlinks_v SET ok = $2 WHERE link = $1`,
    [link, ok]
  )
  return rowCount === 1
}

export { linkCheckRows, linkCheckSummary, setLinkOk }

export type { LinkCheckRow, LinkCheckState }

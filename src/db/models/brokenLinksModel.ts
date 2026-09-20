import { runQuery, runUpdateQuery, withTransaction } from "../db"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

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

// the last run's date, spelled the way brokenlinks_v spells it
const LAST_RUN_SQL = `(SELECT max(rundate) FROM brokenlinks WHERE rundate <= CURRENT_DATE)`

/**
 * A redirect from an article path to a bare homepage: the content is gone, not
 * moved [three mnmt.no articles all land on https://festival.mnmt.no/].
 * Applying such a redirect would swap an article for a homepage, which is never
 * the fix, so the page offers no button for it and applyRedirect refuses it.
 * "path" is everything after the host; a bare domain has none, so a redirect
 * from one domain's front page to another's is not caught here.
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
  // which of the event's two links this is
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
  // false once no press, links, podcast, event or project row carries the link
  // any more: it was fixed or removed at the source after the scan ran
  in_source: boolean
  to_homepage: boolean
  // "use new link" was used on this row; the targets are then those of the
  // new link, and lookup_link is that new link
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

/**
 * Everything both queries share: the non-member links of the last scan that
 * are not ok, plus the ones an admin marked ok for this run, joined to the
 * rows that carry them *now*.
 *
 * "Marked ok by an admin for this run" is a comment [page marks sign
 * themselves, hand marks in pgAdmin have always carried "<date> okay"] and an
 * okdate on or after the run date. The script's own verdicts never have a
 * comment, so they never appear. The date keeps out marks carried forward from
 * earlier runs, which bring their old comment and okdate along. okdate rather
 * than the date in the comment: set_okdate stamps it on every change of ok,
 * and it is a real date, where the hand-typed text has variants like
 * "2025--11-22 okay".
 *
 * brokenlinks_v already holds only the last run and carries the how-long-in-
 * this-state counters; msg is on the table and not in the view, hence the join
 * back to brokenlinks on the view's own key.
 *
 * The scan records where a link was when it ran; these joins look at the
 * content as it is today. That difference is what in_source is made of: a link
 * that was replaced or removed at the source finds no row here any more.
 *
 * The podcast side matches both ways a podcast can carry a link: the episode's
 * own podcast_link, and the link inside its description. The description is
 * matched on the quoted value, which covers href and the title attribute the
 * editor writes alongside it; the closing quote has to be there, otherwise a
 * link would match every longer link that starts with it [.../jacki-e would
 * find .../jacki-e-up-to-dec-2021]. strpos rather than LIKE because links are
 * stored url-encoded and a % in a link would act as a wildcard.
 */
// "use new link" signs the scan row "<date> redirect applied [admin …]". From
// then on the new link sits exactly where the old one was, so such a row is
// looked up by its location: the queue keeps pointing at the rows it changed,
// for checking. The comment can be null, hence the coalesce: a null here would
// make in_source null too.
const REDIRECT_APPLIED_SQL = `(COALESCE(b.comment, '') LIKE '% redirect applied [admin %')`

const LOOKUP_SQL = `(CASE WHEN ${REDIRECT_APPLIED_SQL} THEN v.location ELSE v.link END)`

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

// json_agg over no rows is null, so a source that no longer carries the link
// leaves its column null
const IN_SOURCE_SQL = `
    (NOT ${REDIRECT_APPLIED_SQL}
      AND (pr.items IS NOT NULL
        OR lk.items IS NOT NULL
        OR pod.items IS NOT NULL
        OR ev.items IS NOT NULL
        OR prj.items IS NOT NULL))`

/**
 * The rows of the queue, with the rows they belong to so the queue can link
 * out to the form that edits them. The order is the page's order: what is
 * left to do first, then marked broken, then marked ok, then links that are no
 * longer in any source; oldest problem first within each.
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

/**
 * The tile on the admin overview: what is left to do, counted exactly as the
 * page counts it [no mark yet, and still in a source], and when the scan last
 * ran. The date comes from brokenlinks rather than from the rows, so it is
 * still there to show when nothing is waiting — "0 to check" and "the scan
 * stopped running in march" have to look different.
 */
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
 * Mark one link of the last run checked [true], broken [false], or undecided
 * again [null]. This is the whole write surface of the link check page: ok and
 * comment on one row of brokenlinks, nothing else, so nothing here can touch a
 * press, links or podcast row. The set_okdate trigger stamps okdate as for any
 * other change of ok.
 *
 * The comment records who decided: "2026-09-19 okay [admin 2690]", or "broken"
 * in its place. It starts the way the hand-typed marks do ["<date> okay"], so
 * both read alike. Undo clears it together with ok.
 *
 * It writes the table, not brokenlinks_v: the view is a report, and updating
 * through it would evaluate its whole query, grouping included, on every
 * click. "The last run" is spelled the way the view spells it.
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
 * Replace a redirected link with where it now goes, in every non-member row
 * that carries it, in one transaction. The target is read here, from the last
 * run, never taken from the browser: the page sends only the old link, and
 * nothing is written unless that row is still a permanent redirect [301, 308]
 * with somewhere to go that is not a bare homepage. Null means "not applicable";
 * nothing was changed.
 *
 * Member profiles are left alone: a link that is also a member's keeps it
 * there. Changing names.web_link needs the member edit lock and its logging.
 *
 * In a podcast description the url sits up to three times: href="…", the
 * title="…" the editor writes alongside, and as the visible text >…</a>. The
 * delimiters are part of the match, so .../jacki-e does not touch
 * .../jacki-e-up-to-dec-2021.
 *
 * The scan row is signed "2026-09-19 redirect applied [admin 2690]"; ok stays
 * as it was. The old link is then in no source any more, so the queue greys it
 * and moves it to the back.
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

export { applyRedirect, linkCheckRows, linkCheckSummary, setLinkOk }

// shared with the member link queue [memberLinkCheckModel.ts], so both piles
// are sorted and dated the same way
export { LAST_RUN_SQL, STATE_SQL, toHomepageSql }

export type { LinkCheckRow, LinkCheckState }

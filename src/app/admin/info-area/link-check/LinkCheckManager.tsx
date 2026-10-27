"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import Pager from "@/components/search/Pager"
import SearchInput from "@/components/search/SearchInput"
import { useFlash } from "@/hooks/useFlash"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import type {
  LinkCheckRow,
  LinkCheckState,
  Verdict,
} from "@/db/models/linkChecksModel"
import LinkCheckLegend from "./LinkCheckLegend"
import styles from "./page.module.scss"

type Props = {
  rows: LinkCheckRow[]
  // admin level and above: "use new link" writes into the content tables
  canApplyRedirects: boolean
}

const PAGE_SIZE = 25

const TABS: { key: LinkCheckState; label: string }[] = [
  { key: "undecided", label: "undecided" },
  { key: "broken", label: "broken" },
  { key: "redirected", label: "redirected" },
]

// a row can carry several sources, so it can sit under more than one chip
const SOURCE_GROUPS = [
  { key: "press", label: "press review", sources: ["press.art_link"] },
  { key: "links", label: "links", sources: ["links.link"] },
  {
    key: "podcast",
    label: "podcast",
    sources: ["podcasts.podcast_link", "podcast_desclinks.desclink"],
  },
  {
    key: "events",
    label: "events",
    sources: ["events.loc_link", "events.info_link"],
  },
  { key: "projects", label: "projects", sources: ["projects.link"] },
] as const

type SourceGroupKey = (typeof SOURCE_GROUPS)[number]["key"]

const inGroup = (row: LinkCheckRow, group: SourceGroupKey): boolean => {
  // readonly string[] rather than the literal tuple, so includes() takes the
  // row's plain strings
  const wanted: readonly string[] | undefined = SOURCE_GROUPS.find(
    (entry) => entry.key === group
  )?.sources
  return !!wanted && row.sources.some((source) => wanted.includes(source))
}

// press and links rows are found by their url, which both editors match on;
// the podcast editor searches numbers and text, so it gets the number
const pressHref = (link: string) =>
  `/admin/edit-pages/press-review?term=${encodeURIComponent(link)}` as Route

const catalogHref = (link: string) =>
  `/admin/edit-pages/links?term=${encodeURIComponent(link)}` as Route

const podcastHref = (number: number) =>
  `/admin/edit-pages/podcast?term=${encodeURIComponent(`#${number}`)}` as Route

// the events editor matches name, location and city, not the link. location is
// the most distinctive, and a seeded search also reveals past events
const eventHref = (location: string) =>
  `/admin/edit-pages/events?term=${encodeURIComponent(location)}` as Route

// every row a redirect would be written into, for the confirmation
const targetLabels = (row: LinkCheckRow): string[] => [
  ...row.press.map((item) => `press review: ${item.journal}, ${item.article}`),
  ...row.catalog.map((item) => `links: ${item.cat_title}, ${item.link_name}`),
  ...row.podcasts.map(
    (item) =>
      `podcast #${item.number}${item.is_special ? " [special]" : ""}${
        item.in_description ? " [description]" : " [episode link]"
      }`
  ),
  ...row.events.map(
    (item) => `events: ${item.event}, ${item.location} [${item.date}]`
  ),
  ...row.projects.map((item) => `projects: ${item.project}`),
]

const LinkCheckManager = ({ rows, canApplyRedirects }: Props) => {
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [items, setItems] = useState(rows)
  const [tab, setTab] = useState<LinkCheckState>("undecided")
  const [group, setGroup] = useState<SourceGroupKey | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [busyLink, setBusyLink] = useState<string | null>(null)
  const [redirectToApply, setRedirectToApply] = useState<LinkCheckRow | null>(
    null
  )
  const [applying, setApplying] = useState(false)
  const [applyError, setApplyError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    setItems(rows)
  }, [rows])

  // links get fixed in the tabs the "open in …" links open, so coming back to
  // this tab refetches: a link that has left its source then moves to the back
  useRefreshWhenVisible(() => router.refresh())

  const lastCheck = items.reduce<string | null>(
    (latest, row) =>
      latest === null || row.checked > latest ? row.checked : latest,
    null
  )

  // the verdicts the rows arrived with: a row decided before this load goes
  // to the end, one decided here keeps its place until the next load
  const arrivedDecided = useMemo(
    () =>
      new Set(rows.filter((row) => row.verdict !== null).map((r) => r.link)),
    [rows]
  )

  // longest unchanged first; decided rows, then links no longer in any
  // source, last
  const tabRows = useMemo(
    () =>
      items
        .filter((row) => row.state === tab)
        .sort(
          (a, b) =>
            Number(!a.in_source) - Number(!b.in_source) ||
            Number(arrivedDecided.has(a.link)) -
              Number(arrivedDecided.has(b.link)) ||
            (a.since ?? "~").localeCompare(b.since ?? "~") ||
            a.link.localeCompare(b.link)
        ),
    [items, tab, arrivedDecided]
  )

  const visibleRows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return tabRows.filter((row) => {
      if (group !== null && !inGroup(row, group)) {
        return false
      }
      if (term === "") {
        return true
      }
      return (
        row.link.toLowerCase().includes(term) ||
        (row.location ?? "").toLowerCase().includes(term) ||
        (row.link_sm ?? "").toLowerCase().includes(term)
      )
    })
  }, [tabRows, group, searchTerm])

  const pages = Math.ceil(visibleRows.length / PAGE_SIZE)
  const pagedRows = visibleRows.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  )

  // only undecided rows count, so the numbers fall as the queue is worked
  // through — by a mark, or by fixing the link at its source
  const openRows = useMemo(
    () => items.filter((row) => row.verdict === null && row.in_source),
    [items]
  )

  const countFor = (state: LinkCheckState) =>
    openRows.filter((row) => row.state === state).length

  const handleTab = (next: LinkCheckState) => {
    setTab(next)
    setCurrentPage(0)
  }

  const handleGroup = (next: SourceGroupKey | null) => {
    setGroup(next)
    setCurrentPage(0)
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(0)
  }

  // the row stays put and shows the decision, so it can be taken back without
  // hunting for it; the next load drops it
  const decide = async (row: LinkCheckRow, verdict: Verdict | null) => {
    setBusyLink(row.link)
    try {
      const response = await fetch("/api/admin/link-check", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link: row.link, verdict }),
      })
      if (!response.ok) {
        const body = await response.json().catch(() => null)
        showError(body?.error ?? "failed to save the link state")
        return
      }
      setItems((current) =>
        current.map((item) =>
          item.link === row.link ? { ...item, verdict } : item
        )
      )
      showSuccess(
        verdict === "ok"
          ? "link marked ok"
          : verdict === "broken"
            ? "link marked broken"
            : "decision taken back"
      )
    } catch {
      showError("failed to save the link state")
    } finally {
      setBusyLink(null)
    }
  }

  const requestApply = (row: LinkCheckRow) => {
    setApplyError(null)
    setRedirectToApply(row)
  }

  // the old link leaves every source, so the row greys out on the next fetch;
  // its "open in …" lines now lead to the new link, for checking
  const confirmApply = async () => {
    if (!redirectToApply) {
      return
    }
    const row = redirectToApply
    setApplying(true)
    setApplyError(null)
    try {
      const response = await fetch("/api/admin/link-check/apply-redirect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link: row.link }),
      })
      const body = await response.json().catch(() => null)
      if (!response.ok) {
        setApplyError(body?.error ?? "failed to apply the redirect")
        return
      }
      const places = Object.values(
        (body?.applied ?? {}) as Record<string, number>
      ).reduce((sum, count) => sum + count, 0)
      setItems((current) =>
        current.map((item) =>
          item.link === row.link
            ? {
                ...item,
                in_source: false,
                redirect_applied: true,
                lookup_link: item.location ?? item.link,
              }
            : item
        )
      )
      setRedirectToApply(null)
      showSuccess(
        places === 1
          ? "new link written in 1 place"
          : `new link written in ${places} places`
      )
    } catch {
      setApplyError("failed to apply the redirect")
    } finally {
      setApplying(false)
    }
  }

  return (
    <>
      <Flash flash={flash} onClear={clearFlash} />

      <p className={styles.dates}>last check [{lastCheck ?? "no check yet"}]</p>

      <p className={styles.intro}>
        links from press review, links, podcast, events and projects. pick a
        link state with the buttons below [undecided, broken, redirected]; the
        filters under them apply to that state only.
      </p>

      <LinkCheckLegend page="linkCheck" />

      <div className={styles.tabs}>
        {TABS.map((entry) => (
          <button
            key={entry.key}
            type="button"
            className={`${styles.tab} ${tab === entry.key ? styles.tabActive : ""}`}
            onClick={() => handleTab(entry.key)}
          >
            {entry.label} [{countFor(entry.key)}]
          </button>
        ))}
      </div>

      <div className={styles.chips}>
        <button
          type="button"
          className={`${styles.chip} ${group === null ? styles.chipActive : ""}`}
          onClick={() => handleGroup(null)}
        >
          all sources
        </button>
        {SOURCE_GROUPS.map((entry) => (
          <button
            key={entry.key}
            type="button"
            className={`${styles.chip} ${group === entry.key ? styles.chipActive : ""}`}
            onClick={() => handleGroup(entry.key)}
          >
            {entry.label} [
            {
              openRows.filter(
                (row) => row.state === tab && inGroup(row, entry.key)
              ).length
            }
            ]
          </button>
        ))}
      </div>

      <div className={styles.searchRow}>
        <div className={styles.searchControl}>
          <SearchInput
            type="full-width"
            placeholder="search by url or medium…"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        {searchTerm.trim() !== "" && (
          <div className={styles.searchCount}>
            showing {visibleRows.length} of {tabRows.length}
          </div>
        )}
      </div>

      <div className={styles.table}>
        {pagedRows.length === 0 ? (
          <div className={styles.emptyRow}>nothing to check here…</div>
        ) : (
          pagedRows.map((row) => (
            <div
              key={row.link}
              className={`${styles.row} ${row.verdict !== null || !row.in_source ? styles.rowDecided : ""}`}
            >
              <div className={styles.rowMain}>
                <div className={styles.linkLine}>
                  <a
                    className="clickLink"
                    href={row.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {row.link}
                  </a>
                  {row.link_sm && (
                    <span className={styles.medium}>[{row.link_sm}]</span>
                  )}
                </div>

                <div className={styles.statusLine}>
                  {row.status !== null && (
                    <span className={styles.status}>{row.status}</span>
                  )}
                  {row.status_msg && <span>{row.status_msg}</span>}
                  {row.msg && <span className={styles.msg}>{row.msg}</span>}
                  {row.redir && <span>redirects: {row.redir}</span>}
                  {row.rule && <span>rule: {row.rule}</span>}
                  {row.evidence &&
                    !(row.msg && row.evidence.includes(row.msg)) && (
                      <span>{row.evidence}</span>
                    )}
                  {row.since && (
                    <span>
                      {row.result ?? "undecided"} since {row.since}
                    </span>
                  )}
                </div>

                {row.location && (
                  <div className={styles.locationLine}>
                    goes to{" "}
                    <a
                      className="clickLink"
                      href={row.location}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {row.location}
                    </a>
                  </div>
                )}

                {row.display_names && (
                  <div className={styles.membersLine}>
                    also on a member profile: {row.display_names}
                  </div>
                )}

                <div className={styles.targets}>
                  {row.press.map((item) => (
                    <Link
                      key={`press-${item.date}-${item.journal}-${item.article}`}
                      className={styles.target}
                      href={pressHref(row.lookup_link)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      open in press review: {item.journal}, {item.article}
                    </Link>
                  ))}
                  {row.catalog.map((item) => (
                    <Link
                      key={`links-${item.category}-${item.link_name}`}
                      className={styles.target}
                      href={catalogHref(row.lookup_link)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      open in links: {item.cat_title}, {item.link_name}
                    </Link>
                  ))}
                  {row.podcasts.map((item) => (
                    <Link
                      key={`podcast-${item.number}-${item.is_special}`}
                      className={styles.target}
                      href={podcastHref(item.number)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      open in podcast: #{item.number}
                      {item.is_special ? " [special]" : ""}
                      {item.in_description
                        ? " [in the description]"
                        : " [episode link]"}
                    </Link>
                  ))}
                  {row.events.map((item) => (
                    <Link
                      key={`event-${item.date}-${item.event}-${item.location}`}
                      className={styles.target}
                      href={eventHref(item.location)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      open in events: {item.event}, {item.location}
                      {item.city ? `, ${item.city}` : ""} [{item.date}]
                    </Link>
                  ))}
                  {row.projects.map((item) => (
                    <Link
                      key={`project-${item.project}-${item.year}`}
                      className={styles.target}
                      href={"/admin/edit-pages/projects" as Route}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      open in projects: {item.project}
                      {item.year ? ` [${item.year}]` : ""}
                    </Link>
                  ))}
                  {!row.in_source && (
                    <span className={styles.noTarget}>
                      {row.redirect_applied
                        ? "new link written, the links above lead to it"
                        : `no longer in any source: fixed or removed there since the check of ${row.checked}`}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.actions}>
                {row.verdict === null && !row.in_source ? null : row.verdict ===
                  null ? (
                  <>
                    {/* an ok verdict is stored against the old url, which on a redirect
                        would claim the old url is fine */}
                    {row.state !== "redirected" && (
                      <button
                        type="button"
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, "ok")}
                      >
                        mark ok
                      </button>
                    )}
                    {/* no button for an article that lands on a homepage:
                        that content is gone, not moved */}
                    {canApplyRedirects &&
                      row.state === "redirected" &&
                      !row.to_homepage && (
                        <button
                          type="button"
                          disabled={busyLink === row.link || applying}
                          onClick={() => requestApply(row)}
                        >
                          use new link
                        </button>
                      )}
                    <button
                      type="button"
                      className={styles.broken}
                      disabled={busyLink === row.link}
                      onClick={() => decide(row, "broken")}
                    >
                      mark broken
                    </button>
                  </>
                ) : (
                  <>
                    <span className={styles.decided}>
                      {row.verdict === "ok" ? "marked ok" : "marked broken"}
                    </span>
                    <button
                      type="button"
                      className={
                        row.verdict === "broken" ? styles.broken : undefined
                      }
                      disabled={busyLink === row.link}
                      onClick={() => decide(row, null)}
                    >
                      undo
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {pages > 1 && (
        <Pager
          pages={pages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          scrollToTopOnChange={false}
        />
      )}

      {redirectToApply && (
        <ConfirmModal
          heading="use the new link?"
          confirmLabel={applying ? "writing…" : "use new link"}
          error={applyError}
          busy={applying}
          onConfirm={confirmApply}
          onCancel={() => setRedirectToApply(null)}
        >
          <span className={styles.modalLine}>{redirectToApply.link}</span>
          <span className={styles.modalLine}>
            becomes {redirectToApply.location}
          </span>
          <span className={styles.modalGap}>in:</span>
          {targetLabels(redirectToApply).map((label) => (
            <span key={label} className={styles.modalLine}>
              {label}
            </span>
          ))}
          {redirectToApply.display_names && (
            <span className={styles.modalGap}>
              the member profile of {redirectToApply.display_names} keeps the
              old link.
            </span>
          )}
        </ConfirmModal>
      )}
    </>
  )
}

export default LinkCheckManager

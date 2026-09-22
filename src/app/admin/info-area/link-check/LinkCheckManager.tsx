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
import type { LinkCheckRow, LinkCheckState } from "@/db/models/brokenLinksModel"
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

// the source groups the queue filters by. one brokenlinks row can carry several
// sources, so a row can sit under more than one chip.
const SOURCE_GROUPS = [
  { key: "press", label: "press review", sources: ["press.art_link"] },
  { key: "links", label: "links", sources: ["links.link"] },
  {
    key: "podcast",
    label: "podcast",
    sources: ["podcasts.podcast_link", "podcasts.description_html"],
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

// a press or links row is found again by searching for its url, which both
// editors match on; the podcast editor searches episode numbers and text, not
// the episode's own url, so it is sent the number instead
const pressHref = (link: string) =>
  `/admin/edit-pages/press-review?term=${encodeURIComponent(link)}` as Route

const catalogHref = (link: string) =>
  `/admin/edit-pages/links?term=${encodeURIComponent(link)}` as Route

const podcastHref = (number: number) =>
  `/admin/edit-pages/podcast?term=${encodeURIComponent(`#${number}`)}` as Route

// the events editor matches the event name, its location and its city, not the
// link. the location is the most distinctive of the three, and a seeded search
// also reveals past events, which the page hides by default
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

  // the server sends the rows in their order [left to do, marked broken,
  // marked ok, gone from the source]. a click only changes the row in place;
  // the order is rebuilt when the rows come back from the server
  useEffect(() => {
    setItems(rows)
  }, [rows])

  // links get fixed in the tabs the "open in …" links open, so coming back to
  // this tab refetches: a link that has left its source then moves to the back
  useEffect(() => {
    const refetchWhenVisible = () => {
      if (document.visibilityState === "visible") {
        router.refresh()
      }
    }
    document.addEventListener("visibilitychange", refetchWhenVisible)
    return () =>
      document.removeEventListener("visibilitychange", refetchWhenVisible)
  }, [router])

  const rundate = items[0]?.rundate ?? null

  const tabRows = useMemo(
    () => items.filter((row) => row.state === tab),
    [items, tab]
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

  // only rows that still need a decision are counted, so the numbers fall as
  // the queue is worked through: a mark takes a row out, and so does fixing or
  // removing the link at its source
  const openRows = useMemo(
    () => items.filter((row) => row.ok === null && row.in_source),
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

  // the row stays where it is and shows what it was set to, so the decision can
  // be taken back without hunting for it again. the next load drops it: the
  // query only returns links that are not ok.
  const decide = async (row: LinkCheckRow, ok: boolean | null) => {
    setBusyLink(row.link)
    try {
      const response = await fetch("/api/admin/link-check", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link: row.link, ok }),
      })
      if (!response.ok) {
        const body = await response.json().catch(() => null)
        showError(body?.error ?? "failed to save the link state")
        return
      }
      setItems((current) =>
        current.map((item) => (item.link === row.link ? { ...item, ok } : item))
      )
      showSuccess(
        ok === true
          ? "link marked ok"
          : ok === false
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

  // the old link leaves every source it was written in, so the row greys out
  // and moves to the back on the next refetch. its "open in …" lines stay and
  // now lead to the new link, so the replacement can be checked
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

      <p className={styles.intro}>
        links from the last scan [{rundate ?? "no scan yet"}] that are not on a
        member profile: press review, links, podcast, events and projects.
        marking a link ok or broken is recorded in the scan, it does not change
        the link itself. use “open in …” to fix or remove it where it lives. the{" "}
        <span className={styles.introTab}>buttons</span> below pick a state; the{" "}
        <span className={styles.introFilter}>filters</span> under them apply to
        that state only.
      </p>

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
              className={`${styles.row} ${row.ok !== null || !row.in_source ? styles.rowDecided : ""}`}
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
                  <span className={styles.status}>{row.status ?? "?"}</span>
                  {row.status_msg && <span>{row.status_msg}</span>}
                  {row.msg && <span className={styles.msg}>{row.msg}</span>}
                  {row.redir && <span>redirects: {row.redir}</span>}
                  {row.ok_h && <span>headers: {row.ok_h}</span>}
                  {row.old_days !== null && row.old_days > 0 && (
                    <span>
                      unchanged for {row.old_days} days [{row.old_cnt ?? 0}{" "}
                      earlier runs]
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
                        : `no longer in any source: fixed or removed there since the scan of ${row.rundate}`}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.actions}>
                {row.ok === null && !row.in_source ? null : row.ok === null ? (
                  <>
                    {/* ok is stored against the old url, so on a redirect it
                        would claim the old url is fine. a redirect is either
                        replaced in its source or marked broken */}
                    {row.state !== "redirected" && (
                      <button
                        type="button"
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, true)}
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
                      onClick={() => decide(row, false)}
                    >
                      mark broken
                    </button>
                  </>
                ) : (
                  <>
                    <span className={styles.decided}>
                      {row.ok ? "marked ok" : "marked broken"}
                    </span>
                    <button
                      type="button"
                      className={!row.ok ? styles.broken : undefined}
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

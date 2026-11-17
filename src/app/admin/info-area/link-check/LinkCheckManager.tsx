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
import { isGeneralFailure, responseError } from "@/lib/http"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import type {
  LinkCheckRow,
  LinkCheckState,
  Verdict,
} from "@/db/models/linkChecksModel"
import { EvidenceText, noteMap, RedirectCodes, StatusCode } from "./StatusCode"
import type { StatusNote } from "@/db/models/linkChecksModel"
import LinkCheckLegend from "./LinkCheckLegend"
import ReplaceLinkDialog, {
  SuggestionLine,
  today,
  type ReplaceDone,
} from "./ReplaceLinkDialog"
import styles from "./page.module.scss"
import { isAlternative } from "@/lib/linkAlternative"

type Props = {
  // for the service icon in the replace dialog
  mediaDomains: MediaDomain[]
  // a superadmin's "use new link" also writes the member profiles
  isSuperadmin: boolean
  rows: LinkCheckRow[]
  // admin level and above: "use new link" writes into the content tables
  canApplyRedirects: boolean
  // the status codes explained, for the list beside the legend
  statusNotes: StatusNote[]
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
    sources: [
      "podcasts.podcast_link",
      "podcast_embed.desc_link",
      "podcast_embed.track_link",
      "podcast_embed.comment_link",
    ],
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
// one place the link is used: a link to its editor for admins who may edit
// pages, plain text for the others, who would be refused there
const Target = ({
  href,
  canOpen,
  children,
}: {
  href: Route
  canOpen: boolean
  children: React.ReactNode
}) =>
  canOpen ? (
    <Link
      className={styles.target}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      open in {children}
    </Link>
  ) : (
    <span className={styles.targetText}>in {children}</span>
  )

// where the link is used
const TargetLinks = ({
  row,
  canOpen,
}: {
  row: LinkCheckRow
  canOpen: boolean
}) => (
  <>
    {row.press.map((item) => (
      <Target
        key={`press-${item.date}-${item.journal}-${item.article}`}
        href={pressHref(row.lookup_link)}
        canOpen={canOpen}
      >
        press review
      </Target>
    ))}
    {row.catalog.map((item) => (
      <Target
        key={`links-${item.category}-${item.link_name}`}
        href={catalogHref(row.lookup_link)}
        canOpen={canOpen}
      >
        links: {item.cat_title}
      </Target>
    ))}
    {row.podcasts.map((item) => (
      <Target
        key={`podcast-${item.number}-${item.is_special}-${item.field}`}
        href={podcastHref(item.number)}
        canOpen={canOpen}
      >
        podcast: #{item.number}
        {item.is_special ? " [special]" : ""}
        {` [${item.field}]`}
      </Target>
    ))}
    {row.events.map((item) => (
      <Target
        key={`event-${item.date}-${item.event}-${item.location}`}
        href={eventHref(item.location)}
        canOpen={canOpen}
      >
        events: {item.event}, {item.location}
        {item.city ? `, ${item.city}` : ""} [{item.date}]
      </Target>
    ))}
    {row.projects.map((item) => (
      <Target
        key={`project-${item.project}-${item.year}`}
        href={"/admin/edit-pages/projects" as Route}
        canOpen={canOpen}
      >
        projects: {item.project}
        {item.year ? ` [${item.year}]` : ""}
      </Target>
    ))}
  </>
)

const LinkCheckManager = ({
  rows,
  canApplyRedirects,
  isSuperadmin,
  mediaDomains,
  statusNotes,
}: Props) => {
  const notes = useMemo(() => noteMap(statusNotes), [statusNotes])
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
  const [replaceRow, setReplaceRow] = useState<LinkCheckRow | null>(null)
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

  // undecided and redirected count the links nobody marked yet, so the numbers
  // fall as the queue is worked through; broken counts every broken link still
  // in a source, marked or not: each one waits for its repair
  const counted = (row: LinkCheckRow, state: LinkCheckState) =>
    row.in_source &&
    (state === "broken"
      ? row.verdict !== "ok" &&
        (row.state === "broken" || row.verdict === "broken")
      : row.verdict === null && row.state === state)

  const countFor = (state: LinkCheckState) =>
    items.filter((row) => counted(row, state)).length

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
        const message = responseError(
          response,
          body ?? {},
          "failed to apply the redirect"
        )
        if (isGeneralFailure(response)) {
          setRedirectToApply(null)
          showError(message)
        } else {
          setApplyError(message)
        }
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
      setRedirectToApply(null)
      showError("failed to apply the redirect")
    } finally {
      setApplying(false)
    }
  }

  // a replacement leaves the row like "use new link"; a suggestion stays on it
  const finishReplace = (row: LinkCheckRow, done: ReplaceDone) => {
    setReplaceRow(null)
    setItems((current) =>
      current.map((item) =>
        item.link !== row.link
          ? item
          : done.action === "replace"
            ? {
                ...item,
                in_source: false,
                redirect_applied: true,
                lookup_link: done.target ?? item.link,
                replacement: done.target,
              }
            : {
                ...item,
                replacement: done.target,
                r_admin_name: done.target ? "you" : null,
                r_date: done.target ? today() : null,
              }
      )
    )
    showSuccess(
      done.action === "replace"
        ? done.places === 1
          ? "new link written in 1 place"
          : `new link written in ${done.places} places`
        : done.target
          ? "suggestion saved"
          : "suggestion withdrawn"
    )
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

      <LinkCheckLegend page="linkCheck" statusNotes={statusNotes} />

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
              items.filter(
                (row) => counted(row, tab) && inGroup(row, entry.key)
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
              className={`${styles.row} ${row.verdict === "ok" || !row.in_source ? styles.rowDecided : ""}`}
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
                    <StatusCode
                      code={row.status}
                      notes={notes}
                      className={styles.status}
                    />
                  )}
                  {row.status_msg && (
                    <StatusCode code={row.status ?? 0} notes={notes}>
                      {row.status_msg}
                    </StatusCode>
                  )}
                  {row.msg && <span className={styles.msg}>{row.msg}</span>}
                  {row.redir && (
                    <RedirectCodes redir={row.redir} notes={notes} />
                  )}
                  {row.rule && <span>rule: {row.rule}</span>}
                  {row.evidence &&
                    !(row.msg && row.evidence.includes(row.msg)) && (
                      <EvidenceText text={row.evidence} notes={notes} />
                    )}
                  {row.since && (
                    <span>
                      {row.result ?? "undecided"} since {row.since}
                    </span>
                  )}
                </div>

                {row.location && (
                  <div className={styles.locationLine}>
                    {isAlternative(row) ? "alternative:" : "goes to"}{" "}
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

                {row.in_source && row.replacement && (
                  <SuggestionLine
                    replacement={row.replacement}
                    name={row.r_admin_name}
                    date={row.r_date}
                  />
                )}

                {row.display_names && (
                  <div className={styles.membersLine}>
                    also on a{" "}
                    <Link
                      className={styles.lineLink}
                      href="/admin/info-area/member-link-check"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      member profile
                    </Link>
                    : {row.display_names}
                  </div>
                )}

                <div className={styles.targets}>
                  <TargetLinks row={row} canOpen={canApplyRedirects} />
                  {!row.in_source && (
                    <span className={`${styles.noTarget} ${styles.targetNote}`}>
                      {row.redirect_applied ? (
                        <>
                          replaced with{" "}
                          <a
                            className="clickLink"
                            href={row.lookup_link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {row.lookup_link}
                          </a>
                        </>
                      ) : (
                        `no longer in any source: fixed or removed there since the check of ${row.checked}`
                      )}
                    </span>
                  )}
                </div>
              </div>

              <div className={styles.actions}>
                {row.verdict === null && !row.in_source ? null : row.verdict ===
                  null ? (
                  <>
                    {/* an ok verdict is stored against the old url, which on a redirect
                        would claim the old url is fine; on an alternative it is */}
                    {(row.state !== "redirected" || isAlternative(row)) && (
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
                      !!row.location &&
                      !row.to_homepage && (
                        <button
                          type="button"
                          disabled={busyLink === row.link || applying}
                          onClick={() => requestApply(row)}
                        >
                          use new link
                        </button>
                      )}
                    {/* both addresses work */}
                    {!(row.state === "redirected" && isAlternative(row)) && (
                      <button
                        type="button"
                        className={styles.broken}
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, "broken")}
                      >
                        mark broken
                      </button>
                    )}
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
                {row.in_source &&
                  (row.places >= 2 || row.verdict === "broken") &&
                  row.verdict !== "ok" &&
                  !(
                    row.verdict === null &&
                    canApplyRedirects &&
                    !!row.location &&
                    !row.to_homepage
                  ) && (
                    <button
                      type="button"
                      className={styles.replace}
                      disabled={busyLink === row.link}
                      onClick={() => setReplaceRow(row)}
                    >
                      {isSuperadmin ? "replace" : "suggest new"}
                    </button>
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
          tone="neutral"
          heading="use the new link?"
          confirmLabel={applying ? "writing…" : "use new link"}
          error={applyError}
          busy={applying}
          onConfirm={confirmApply}
          onCancel={() => setRedirectToApply(null)}
        >
          <span className={styles.modalLine}>
            <a
              className="clickLink"
              href={redirectToApply.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {redirectToApply.link}
            </a>
          </span>
          <span className={styles.modalBecomes}>becomes:</span>
          <span className={styles.modalLine}>
            <a
              className="clickLink"
              href={redirectToApply.location ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
            >
              {redirectToApply.location}
            </a>
          </span>
          <span className={styles.modalLabel}>in:</span>
          <span className={styles.targets}>
            <TargetLinks row={redirectToApply} canOpen={canApplyRedirects} />
          </span>
          {!isSuperadmin && redirectToApply.display_names && (
            <span className={styles.modalGap}>
              the profile page keeps the old link.
            </span>
          )}
        </ConfirmModal>
      )}
      {replaceRow && (
        <ReplaceLinkDialog
          link={replaceRow.link}
          prefill={
            replaceRow.replacement ??
            (replaceRow.to_homepage ? null : replaceRow.location)
          }
          places={
            <span className={styles.targets}>
              <TargetLinks row={replaceRow} canOpen={canApplyRedirects} />
              {replaceRow.members.map((member) => (
                <Link
                  key={member.member_id}
                  className={styles.target}
                  href={
                    `/admin/admin-members?member=${member.member_id}` as Route
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  open in admin members: {member.display_name ?? "?"}
                </Link>
              ))}
            </span>
          }
          inCode={replaceRow.sources.includes("staticlinks.link")}
          canReplace={isSuperadmin}
          placesCount={replaceRow.places}
          mediaDomains={mediaDomains}
          onClose={() => setReplaceRow(null)}
          onDone={(done) => finishReplace(replaceRow, done)}
          onFailure={(message) => {
            setReplaceRow(null)
            showError(message)
          }}
        />
      )}
    </>
  )
}

export default LinkCheckManager

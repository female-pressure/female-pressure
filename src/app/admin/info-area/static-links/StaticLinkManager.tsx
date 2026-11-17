"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import Flash from "@/components/shared/Flash"
import Pager from "@/components/search/Pager"
import SearchInput from "@/components/search/SearchInput"
import { useFlash } from "@/hooks/useFlash"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import type { StaticLinkRow, Verdict } from "@/db/models/linkChecksModel"
import CopyIcon from "@/components/shared/CopyIcon"
import { isAlternative } from "@/lib/linkAlternative"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import {
  EvidenceText,
  noteMap,
  RedirectCodes,
  StatusCode,
} from "../link-check/StatusCode"
import type { StatusNote } from "@/db/models/linkChecksModel"
import LinkCheckLegend from "../link-check/LinkCheckLegend"
import { otherPlaces } from "../link-check/sourceLabels"
import ReplaceLinkDialog, {
  today,
  type ReplaceDone,
} from "../link-check/ReplaceLinkDialog"
import linkCheckStyles from "../link-check/page.module.scss"
import styles from "./page.module.scss"

type Props = {
  rows: StaticLinkRow[]
  // when the shipped list was last loaded into staticlinks
  loaded: string | null
  // superadmin: "fixed in code", and "replace" for the database places; the
  // others suggest a new link
  isSuperadmin: boolean
  // for the service icon in the replace dialog
  mediaDomains: MediaDomain[]
  // the status codes explained, for the list beside the legend
  statusNotes: StatusNote[]
}

type TabKey = "check" | "fix"

const PAGE_SIZE = 25

// both addresses work: what is left is the change in the code
const bothWork = (row: StaticLinkRow) =>
  row.state === "redirected" && isAlternative(row)

// the url of the page a place is on: the folder below src/app, since a data
// file is rendered by its folder's page. null elsewhere [components, lib, a
// dynamic segment] - the path alone cannot name the page
const pageHrefFor = (place: string): string | null => {
  const path = place.replace(/:\d+$/, "")
  if (!path.startsWith("src/app/")) {
    return null
  }
  const rest = path.slice("src/app/".length)
  const slash = rest.lastIndexOf("/")
  const dir = slash === -1 ? "" : rest.slice(0, slash)
  // a route group's parentheses are not part of the url
  const segments = dir
    .split("/")
    .filter((part) => part !== "" && !part.startsWith("("))
  if (segments.some((part) => part.startsWith("["))) {
    return null
  }
  return `/${segments.join("/")}`
}

const StaticLinkManager = ({
  rows,
  loaded,
  isSuperadmin,
  mediaDomains,
  statusNotes,
}: Props) => {
  const notes = useMemo(() => noteMap(statusNotes), [statusNotes])
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [items, setItems] = useState(rows)
  const [tab, setTab] = useState<TabKey>("check")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [busyLink, setBusyLink] = useState<string | null>(null)
  const [copiedLink, setCopiedLink] = useState<string | null>(null)
  const [replaceRow, setReplaceRow] = useState<StaticLinkRow | null>(null)
  const router = useRouter()

  useEffect(() => {
    setItems(rows)
  }, [rows])

  // fixes arrive with the next check, so coming back here refetches
  useRefreshWhenVisible(() => router.refresh())

  const lastCheck = items.reduce<string | null>(
    (latest, row) =>
      latest === null || row.checked > latest ? row.checked : latest,
    null
  )

  const arrivedAs = useMemo(
    () => new Map(rows.map((row) => [row.link, row.verdict])),
    [rows]
  )

  // to check: nobody decided. to fix: marked broken, waiting for a commit. a
  // row marked broken moves to "to fix" at once; one marked ok or fixed stays
  // where it was, so it can be taken back. longest unchanged first, so an
  // undone row returns to its place
  const tabRows = useMemo(
    () =>
      items
        .filter((row) =>
          tab === "check"
            ? row.verdict === null ||
              (row.verdict === "ok" && arrivedAs.get(row.link) === null)
            : row.verdict === "broken" ||
              (row.verdict === "ok" && arrivedAs.get(row.link) === "broken")
        )
        .sort(
          (a, b) =>
            (a.since ?? "~").localeCompare(b.since ?? "~") ||
            a.link.localeCompare(b.link)
        ),
    [items, arrivedAs, tab]
  )

  const visibleRows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (term === "") {
      return tabRows
    }
    return tabRows.filter(
      (row) =>
        row.link.toLowerCase().includes(term) ||
        (row.link_sm ?? "").toLowerCase().includes(term) ||
        row.places.some((place) => place.toLowerCase().includes(term))
    )
  }, [tabRows, searchTerm])

  const pages = Math.ceil(visibleRows.length / PAGE_SIZE)
  const pagedRows = visibleRows.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  )

  const toCheckCount = items.filter((row) => row.verdict === null).length
  const toFixCount = items.filter((row) => row.verdict === "broken").length

  const handleTab = (next: TabKey) => {
    setTab(next)
    setCurrentPage(0)
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(0)
  }

  // the row shows its new state in place
  const decide = async (row: StaticLinkRow, verdict: Verdict | null) => {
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
          ? tab === "fix" || bothWork(row)
            ? "off the list, the next check judges it afresh"
            : "link marked ok"
          : verdict === "broken"
            ? "link marked broken, it moves to “to fix”"
            : tab === "fix"
              ? "broken mark taken back, it moves to “to check”"
              : "decision taken back"
      )
    } catch {
      showError("failed to save the link state")
    } finally {
      setBusyLink(null)
    }
  }

  // a replacement leaves the code: the row stays, the new link waits as a
  // suggestion for the code fix
  const finishReplace = (done: ReplaceDone) => {
    const link = replaceRow?.link
    const replaced = done.action === "replace"
    setReplaceRow(null)
    setItems((current) =>
      current.map((item) =>
        item.link === link
          ? {
              ...item,
              replacement: done.target,
              r_admin_name: done.target ? "you" : null,
              r_date: done.target ? today() : null,
              ...(replaced && {
                display_names: null,
                other_sources: [],
                db_places: 0,
                in_db: false,
              }),
            }
          : item
      )
    )
    showSuccess(
      replaced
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

      <p className={styles.dates}>
        last check [{lastCheck ?? "no check yet"}] &middot; list loaded{" "}
        {loaded ?? "never"}
      </p>

      <p className={styles.intro}>
        links from the app&rsquo;s code. a static link is repaired by a code
        change, a commit, and a deploy.
      </p>

      <LinkCheckLegend page="staticLinks" statusNotes={statusNotes} />

      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${tab === "check" ? styles.tabActive : ""}`}
          onClick={() => handleTab("check")}
        >
          to check [{toCheckCount}]
        </button>
        <button
          type="button"
          className={`${styles.tab} ${tab === "fix" ? styles.tabActive : ""}`}
          onClick={() => handleTab("fix")}
        >
          to fix [{toFixCount}]
        </button>
      </div>

      <div className={styles.searchRow}>
        <div className={styles.searchControl}>
          <SearchInput
            type="full-width"
            placeholder="search by url, medium or file…"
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
          <div className={styles.emptyRow}>
            {tab === "check" ? "nothing to check here…" : "nothing to fix…"}
          </div>
        ) : (
          pagedRows.map((row) => (
            <div
              key={row.link}
              className={`${styles.row} ${
                row.verdict !== (tab === "check" ? null : "broken")
                  ? styles.rowDecided
                  : ""
              }`}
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
                    {isSuperadmin && (
                      <CopyIcon
                        copied={copiedLink === `${row.link} location`}
                        alt="copy the new link"
                        className={styles.suggestionCopy}
                        onClick={() => {
                          void navigator.clipboard.writeText(row.location ?? "")
                          setCopiedLink(`${row.link} location`)
                          setTimeout(() => setCopiedLink(null), 200)
                        }}
                      />
                    )}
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

                {row.replacement && (
                  <div className={styles.suggestionLine}>
                    suggested:{" "}
                    {isSuperadmin && (
                      <CopyIcon
                        copied={copiedLink === row.link}
                        alt="copy the suggested link"
                        className={styles.suggestionCopy}
                        onClick={() => {
                          void navigator.clipboard.writeText(
                            row.replacement ?? ""
                          )
                          setCopiedLink(row.link)
                          setTimeout(() => setCopiedLink(null), 200)
                        }}
                      />
                    )}
                    <a
                      className="clickLink"
                      href={row.replacement}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {row.replacement}
                    </a>
                    <span className={styles.medium}>
                      [
                      {[row.r_admin_name, row.r_date]
                        .filter(Boolean)
                        .join(", ")}
                      ]
                    </span>
                  </div>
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

                {row.in_db && row.other_sources.length > 0 && (
                  <div className={styles.membersLine}>
                    also in:{" "}
                    {otherPlaces(row.other_sources).map((place, i) => (
                      <span key={place}>
                        {i > 0 && ", "}
                        <Link
                          className={styles.lineLink}
                          href="/admin/info-area/link-check"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {place}
                        </Link>
                      </span>
                    ))}
                  </div>
                )}

                <div className={styles.places}>
                  {row.places.map((place) => {
                    const href = pageHrefFor(place)
                    return (
                      <span key={place} className={styles.place}>
                        {href === null ? (
                          place
                        ) : (
                          <a
                            className={styles.placeLink}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`open ${href}`}
                          >
                            {place}
                          </a>
                        )}
                      </span>
                    )
                  })}
                </div>
              </div>

              <div className={styles.actions}>
                {tab === "fix" ? (
                  row.verdict === "broken" ? (
                    <>
                      <span className={styles.decided}>marked broken</span>
                      <button
                        type="button"
                        className={styles.broken}
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, null)}
                      >
                        undo
                      </button>
                      {/* an ok verdict, so it leaves both lists. after the deploy the url
                          is not in staticlinks any more, and the next run
                          drops it */}
                      {isSuperadmin ? (
                        <button
                          type="button"
                          disabled={busyLink === row.link}
                          onClick={() => decide(row, "ok")}
                        >
                          fixed in code
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={busyLink === row.link}
                          onClick={() => setReplaceRow(row)}
                        >
                          suggest new
                        </button>
                      )}
                    </>
                  ) : (
                    <>
                      <span className={styles.decided}>off the list</span>
                      <button
                        type="button"
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, "broken")}
                      >
                        undo
                      </button>
                    </>
                  )
                ) : row.verdict === null ? (
                  bothWork(row) ? (
                    // the code is changed by hand: an ok verdict takes it off
                    // the list, the next run after the deploy drops it
                    isSuperadmin && (
                      <button
                        type="button"
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, "ok")}
                      >
                        fixed in code
                      </button>
                    )
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, "ok")}
                      >
                        mark ok
                      </button>
                      <button
                        type="button"
                        className={styles.broken}
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, "broken")}
                      >
                        mark broken
                      </button>
                    </>
                  )
                ) : (
                  <>
                    <span className={styles.decided}>
                      {row.verdict === "ok"
                        ? bothWork(row)
                          ? "off the list"
                          : "marked ok"
                        : "marked broken"}
                    </span>
                    <button
                      type="button"
                      disabled={busyLink === row.link}
                      onClick={() => decide(row, null)}
                    >
                      undo
                    </button>
                  </>
                )}
                {/* the database places; the code keeps the old link */}
                {isSuperadmin && row.verdict !== "ok" && row.in_db && (
                  <button
                    type="button"
                    disabled={busyLink === row.link}
                    onClick={() => setReplaceRow(row)}
                  >
                    replace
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

      {replaceRow && (
        <ReplaceLinkDialog
          link={replaceRow.link}
          prefill={replaceRow.replacement}
          places={
            <span className={linkCheckStyles.targets}>
              {replaceRow.display_names && (
                <span>member profile: {replaceRow.display_names}</span>
              )}
              {otherPlaces(replaceRow.other_sources).map((place) => (
                <span key={place}>{place}</span>
              ))}
            </span>
          }
          placesCount={replaceRow.db_places}
          inCode
          canReplace={isSuperadmin}
          mediaDomains={mediaDomains}
          onClose={() => setReplaceRow(null)}
          onDone={finishReplace}
          onFailure={(message) => {
            setReplaceRow(null)
            showError(message)
          }}
        />
      )}
    </>
  )
}

export default StaticLinkManager

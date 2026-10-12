"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"

import Flash from "@/components/shared/Flash"
import Pager from "@/components/search/Pager"
import SearchInput from "@/components/search/SearchInput"
import { useFlash } from "@/hooks/useFlash"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import type { StaticLinkRow } from "@/db/models/brokenLinksModel"
import styles from "./page.module.scss"

type Props = {
  rows: StaticLinkRow[]
  // superadmin: the second tab, where a link marked broken waits for a commit
  isSuperadmin: boolean
}

type TabKey = "check" | "fix"

const PAGE_SIZE = 25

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

const StaticLinkManager = ({ rows, isSuperadmin }: Props) => {
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [items, setItems] = useState(rows)
  const [tab, setTab] = useState<TabKey>("check")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [busyLink, setBusyLink] = useState<string | null>(null)
  const router = useRouter()

  // the order is the server's, rebuilt on the next fetch
  useEffect(() => {
    setItems(rows)
  }, [rows])

  // fixes arrive with the next scan, so coming back here refetches
  useRefreshWhenVisible(() => router.refresh())

  const rundate = items[0]?.rundate ?? null

  // the tab goes by the state a row arrived in, so a row just marked stays
  // put and can be taken back; the next load moves it
  const arrivedAs = useMemo(
    () => new Map(rows.map((row) => [row.link, row.ok])),
    [rows]
  )

  // to check: nobody had decided. to fix: marked broken, waiting for a commit
  const tabRows = useMemo(
    () =>
      items.filter((row) =>
        tab === "check"
          ? arrivedAs.get(row.link) === null
          : arrivedAs.get(row.link) === false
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

  const toCheckCount = items.filter((row) => row.ok === null).length
  const toFixCount = items.filter((row) => row.ok === false).length

  const handleTab = (next: TabKey) => {
    if (next === "fix" && !isSuperadmin) {
      return
    }
    setTab(next)
    setCurrentPage(0)
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(0)
  }

  // the row shows its new state in place
  const decide = async (row: StaticLinkRow, ok: boolean | null) => {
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
          ? tab === "fix"
            ? "off the list, the next scan judges it afresh"
            : "link marked ok"
          : ok === false
            ? "link marked broken, it moves to “to fix”"
            : tab === "fix"
              ? "off the list, the next scan decides"
              : "decision taken back"
      )
    } catch {
      showError("failed to save the link state")
    } finally {
      setBusyLink(null)
    }
  }

  return (
    <>
      <Flash flash={flash} onClear={clearFlash} />

      <p className={styles.intro}>
        links from the last scan [{rundate ?? "no scan yet"}] that are written
        into the app&rsquo;s own code instead of the database. marking a link ok
        or broken is recorded in the scan, it does not change the link itself
        &mdash; a static link is repaired by a commit and a deploy, so the
        places below say which file and line to open, and link to the page they
        are on where there is one.
      </p>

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
          className={`${styles.tab} ${tab === "fix" ? styles.tabActive : ""} ${
            isSuperadmin ? "" : styles.tabDisabled
          }`}
          aria-disabled={!isSuperadmin}
          title={
            isSuperadmin
              ? undefined
              : "a static link is fixed by a commit, so this list is for superadmins"
          }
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
                row.ok !== arrivedAs.get(row.link) ? styles.rowDecided : ""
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
                  row.ok === false ? (
                    <>
                      <span className={styles.decided}>marked broken</span>
                      {/* ok, so it leaves both lists. no verdict is carried
                          forward, so the next scan judges it afresh - by then
                          the url is not in the code any more */}
                      <button
                        type="button"
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, true)}
                      >
                        fixed in code
                      </button>
                    </>
                  ) : (
                    <>
                      <span className={styles.decided}>off the list</span>
                      <button
                        type="button"
                        className={styles.broken}
                        disabled={busyLink === row.link}
                        onClick={() => decide(row, false)}
                      >
                        undo
                      </button>
                    </>
                  )
                ) : row.ok === null ? (
                  <>
                    <button
                      type="button"
                      disabled={busyLink === row.link}
                      onClick={() => decide(row, true)}
                    >
                      mark ok
                    </button>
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
    </>
  )
}

export default StaticLinkManager

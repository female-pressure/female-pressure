"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import Flash from "@/components/shared/Flash"
import Pager from "@/components/search/Pager"
import SearchInput from "@/components/search/SearchInput"
import { useFlash } from "@/hooks/useFlash"
import type {
  MemberProfileLink,
  MemberRepairRow,
} from "@/db/models/memberLinkCheckModel"
// the same look as the queues
import styles from "../link-check/page.module.scss"

type Props = {
  rows: MemberRepairRow[]
  // may open admin members, where links are fixed
  isSuperadmin: boolean
}

type RepairFilter = "all" | "unreachable"

const PAGE_SIZE = 25

// each number counts what its label says: links, then profiles
const FILTERS: { key: RepairFilter; label: string }[] = [
  { key: "all", label: "all links" },
  { key: "unreachable", label: "profiles without working link" },
]

const NAME_TYPE_LABELS: Record<string, string> = {
  link: "web links",
  affiliation: "affiliation",
  booking_contact: "booking contact",
}

// the statuses worth a marker next to the name
const STATUS_LABELS: Record<string, string> = {
  deceased_member: "deceased",
  admin_only: "admin only",
  applicant: "applicant",
}

// the admin view: /p/ 404s for admin_only members on purpose
const profileHref = (slug: string) => `/admin/p/${slug}` as Route

// opens this member's panel straight from the url
const adminMembersHref = (memberId: number) =>
  `/admin/admin-members?member=${memberId}` as Route

const webLinksOf = (row: MemberRepairRow) =>
  row.links.filter((link) => link.name_type === "link")

const hasNoWorkingLink = (row: MemberRepairRow) => {
  const links = webLinksOf(row)
  return links.length > 0 && links.every((link) => !link.working)
}

const markedBrokenCount = (row: MemberRepairRow) =>
  row.links.filter((link) => link.ok === false).length

const matchesFilter = (row: MemberRepairRow, filter: RepairFilter) =>
  filter === "unreachable" ? hasNoWorkingLink(row) : true

// what the scan says about one link
const linkState = (link: MemberProfileLink) => {
  if (!link.in_last_run) {
    return "not in the last scan"
  }
  if (link.ok === true) {
    return link.admin_mark ? "marked ok" : "ok"
  }
  if (link.ok === false) {
    return "marked broken"
  }
  return link.state ?? "undecided"
}

const MemberLinkRepairManager = ({ rows, isSuperadmin }: Props) => {
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [items, setItems] = useState(rows)
  const [filter, setFilter] = useState<RepairFilter>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [busyLink, setBusyLink] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    setItems(rows)
  }, [rows])

  // links are fixed in admin members, in another tab: refetch on return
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

  const visibleRows = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return items.filter((row) => {
      if (!matchesFilter(row, filter)) {
        return false
      }
      if (term === "") {
        return true
      }
      return (
        (row.display_name ?? "").toLowerCase().includes(term) ||
        row.links.some((link) => link.web_link.toLowerCase().includes(term))
      )
    })
  }, [items, filter, searchTerm])

  const pages = Math.ceil(visibleRows.length / PAGE_SIZE)
  const pagedRows = visibleRows.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  )

  const countFor = (key: RepairFilter) =>
    key === "all"
      ? items.reduce((total, row) => total + row.links.length, 0)
      : items.filter((row) => matchesFilter(row, key)).length

  const handleFilter = (next: RepairFilter) => {
    setFilter(next)
    setCurrentPage(0)
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(0)
  }

  // same route as the queues; a link marked ok counts as working again
  const decide = async (link: string, ok: boolean | null) => {
    setBusyLink(link)
    try {
      const response = await fetch("/api/admin/link-check", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link, ok }),
      })
      if (!response.ok) {
        const body = await response.json().catch(() => null)
        showError(body?.error ?? "failed to save the link state")
        return
      }
      setItems((current) =>
        current.map((row) => ({
          ...row,
          links: row.links.map((entry) =>
            entry.web_link === link
              ? {
                  ...entry,
                  ok,
                  admin_mark: ok !== null,
                  working:
                    entry.name_type === "link" &&
                    (!entry.in_last_run || ok === true),
                }
              : entry
          ),
        }))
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

  return (
    <>
      <Flash flash={flash} onClear={clearFlash} />

      <p className={styles.intro}>
        from the last scan [{rundate ?? "no scan yet"}]
      </p>

      <div className={styles.chips}>
        {FILTERS.map((entry) => (
          <button
            key={entry.key}
            type="button"
            className={`${styles.chip} ${filter === entry.key ? styles.chipActive : ""}`}
            onClick={() => handleFilter(entry.key)}
          >
            {entry.label} [{countFor(entry.key)}]
          </button>
        ))}
      </div>

      <div className={styles.searchRow}>
        <div className={styles.searchControl}>
          <SearchInput
            type="full-width"
            placeholder="search by member or url…"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        {searchTerm.trim() !== "" && (
          <div className={styles.searchCount}>
            showing {visibleRows.length} of {items.length}
          </div>
        )}
      </div>

      <div className={styles.table}>
        {pagedRows.length === 0 ? (
          <div className={styles.emptyRow}>nothing to repair here…</div>
        ) : (
          pagedRows.map((row) => {
            const statusLabel = STATUS_LABELS[row.member_status]
            const broken = markedBrokenCount(row)
            return (
              <div key={row.member_id} className={styles.repairRow}>
                <div className={styles.repairHead}>
                  {row.slug ? (
                    <Link
                      className={styles.repairName}
                      href={profileHref(row.slug)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {row.display_name ?? "?"}
                    </Link>
                  ) : (
                    <span className={styles.repairName}>
                      {row.display_name ?? "?"}
                    </span>
                  )}
                  {statusLabel && (
                    <span className={styles.medium}>[{statusLabel}]</span>
                  )}
                  {isSuperadmin && (
                    <Link
                      className={styles.target}
                      href={adminMembersHref(row.member_id)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      open in admin members
                    </Link>
                  )}
                  {hasNoWorkingLink(row) && (
                    <span className={styles.noTarget}>no working link</span>
                  )}
                  {broken > 0 && (
                    <span className={styles.noTarget}>
                      {broken === 1
                        ? "1 link marked broken"
                        : `${broken} links marked broken`}
                    </span>
                  )}
                </div>

                <div className={styles.repairLinks}>
                  {row.links.map((link) => (
                    <div
                      key={`${link.name_type}-${link.web_link}`}
                      className={`${styles.repairLink} ${link.working ? styles.rowDecided : ""}`}
                    >
                      <div className={styles.rowMain}>
                        <div className={styles.linkLine}>
                          <a
                            className="clickLink"
                            href={link.web_link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {link.web_link}
                          </a>
                          <span className={styles.medium}>
                            [
                            {NAME_TYPE_LABELS[link.name_type] ?? link.name_type}
                            ]
                          </span>
                        </div>

                        <div className={styles.statusLine}>
                          <span className={styles.status}>
                            {linkState(link)}
                          </span>
                          {link.status !== null && <span>{link.status}</span>}
                          {link.status_msg && <span>{link.status_msg}</span>}
                          {link.msg && (
                            <span className={styles.msg}>{link.msg}</span>
                          )}
                        </div>

                        {link.location && (
                          <div className={styles.locationLine}>
                            goes to{" "}
                            <a
                              className="clickLink"
                              href={link.location}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {link.location}
                            </a>
                          </div>
                        )}
                      </div>

                      <div className={styles.actions}>
                        {!link.in_last_run ||
                        (link.ok === true &&
                          !link.admin_mark) ? null : link.ok === null ? (
                          <>
                            <button
                              type="button"
                              disabled={busyLink === link.web_link}
                              onClick={() => decide(link.web_link, true)}
                            >
                              mark ok
                            </button>
                            <button
                              type="button"
                              className={styles.broken}
                              disabled={busyLink === link.web_link}
                              onClick={() => decide(link.web_link, false)}
                            >
                              mark broken
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            className={
                              link.ok === false ? styles.broken : undefined
                            }
                            disabled={busyLink === link.web_link}
                            onClick={() => decide(link.web_link, null)}
                          >
                            undo
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })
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

export default MemberLinkRepairManager

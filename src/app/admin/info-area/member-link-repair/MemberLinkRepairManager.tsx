"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import Flash from "@/components/shared/Flash"
import Pager from "@/components/search/Pager"
import SearchInput from "@/components/search/SearchInput"
import { useFlash } from "@/hooks/useFlash"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import type { Verdict } from "@/db/models/linkChecksModel"
import type {
  MemberProfileLink,
  MemberRepairRow,
} from "@/db/models/memberLinkCheckModel"
import { EvidenceText, noteMap, StatusCode } from "../link-check/StatusCode"
import type { StatusNote } from "@/db/models/linkChecksModel"
import { isAlternative } from "@/lib/linkAlternative"
import LinkCheckLegend from "../link-check/LinkCheckLegend"
import ReplaceLinkDialog, {
  SuggestionLine,
  today,
  type ReplaceDone,
} from "../link-check/ReplaceLinkDialog"
// the same look as the queues
import styles from "../link-check/page.module.scss"

type Props = {
  // for the service icon in the replace dialog
  mediaDomains: MediaDomain[]
  rows: MemberRepairRow[]
  // may open admin members, where links are fixed
  isSuperadmin: boolean
  // the status codes explained, for the list beside the legend
  statusNotes: StatusNote[]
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
}

// the admin view: /p/ 404s for admin_only members on purpose
const profileHref = (slug: string) => `/admin/p/${slug}` as Route

const adminMembersHref = (memberId: number) =>
  `/admin/admin-members?member=${memberId}` as Route

const webLinksOf = (row: MemberRepairRow) =>
  row.links.filter((link) => link.name_type === "link")

const hasNoWorkingLink = (row: MemberRepairRow) => {
  const links = webLinksOf(row)
  return links.length > 0 && links.every((link) => !link.working)
}

// a person's verdict, or the machine's result where none holds
const isBroken = (link: MemberProfileLink) =>
  (link.verdict ?? link.result) === "broken"

const brokenCount = (row: MemberRepairRow) => row.links.filter(isBroken).length

// a link to review: checked and not ok
const toReview = (link: MemberProfileLink) =>
  link.checked && (link.verdict ?? link.result) !== "ok"

const linkKey = (memberId: number, link: MemberProfileLink) =>
  `${memberId} ${link.name_type} ${link.web_link}`

const reviewKeys = (rows: MemberRepairRow[]) =>
  rows.flatMap((row) =>
    row.links.filter(toReview).map((link) => linkKey(row.member_id, link))
  )

const linkState = (link: MemberProfileLink) => {
  if (!link.checked) {
    return "not checked yet"
  }
  if (link.verdict !== null) {
    return `marked ${link.verdict}`
  }
  if (link.result === "ok" && link.location === null) {
    return "ok"
  }
  return link.state ?? "undecided"
}

const MemberLinkRepairManager = ({
  rows,
  isSuperadmin,
  mediaDomains,
  statusNotes,
}: Props) => {
  const notes = useMemo(() => noteMap(statusNotes), [statusNotes])
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [items, setItems] = useState(rows)
  const [filter, setFilter] = useState<RepairFilter>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [busyLink, setBusyLink] = useState<string | null>(null)
  const [replaceLink, setReplaceLink] = useState<MemberProfileLink | null>(null)
  const router = useRouter()

  // a member shown once stays for the whole visit, in every filter and search
  // she was found in: a refetch updates her links, only a reload removes her.
  // so a verdict given here can be taken back
  const [shownUnreachable, setShownUnreachable] = useState(
    () => new Set(rows.filter(hasNoWorkingLink).map((row) => row.member_id))
  )
  const [shownStates, setShownStates] = useState(
    () =>
      new Map(
        rows.map((row) => [
          row.member_id,
          row.links.filter(toReview).map(linkState),
        ])
      )
  )
  // the links to review when shown, for the whole visit: one marked ok here
  // stays, so it can be taken back
  const [shownLinks, setShownLinks] = useState(() => new Set(reviewKeys(rows)))

  useEffect(() => {
    setItems((current) => {
      const fresh = new Map(rows.map((row) => [row.member_id, row]))
      const known = new Set(current.map((row) => row.member_id))
      return [
        ...current.map((row) => fresh.get(row.member_id) ?? row),
        ...rows.filter((row) => !known.has(row.member_id)),
      ]
    })
    setShownUnreachable(
      (current) =>
        new Set([
          ...current,
          ...rows.filter(hasNoWorkingLink).map((row) => row.member_id),
        ])
    )
    setShownStates((current) => {
      const next = new Map(current)
      for (const row of rows) {
        next.set(row.member_id, [
          ...(next.get(row.member_id) ?? []),
          ...row.links.filter(toReview).map(linkState),
        ])
      }
      return next
    })
    setShownLinks((current) => new Set([...current, ...reviewKeys(rows)]))
  }, [rows])

  const linksOf = (row: MemberRepairRow) =>
    row.links.filter((link) => shownLinks.has(linkKey(row.member_id, link)))

  // members the last fetch no longer lists: nothing left to fix
  const listed = useMemo(
    () => new Set(rows.map((row) => row.member_id)),
    [rows]
  )

  const matchesFilter = (row: MemberRepairRow, key: RepairFilter) =>
    key === "unreachable" ? shownUnreachable.has(row.member_id) : true

  // links are fixed in admin members, in another tab: refetch on return
  useRefreshWhenVisible(() => router.refresh())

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
        linksOf(row).some(
          (link) =>
            link.web_link.toLowerCase().includes(term) ||
            linkState(link).includes(term)
        ) ||
        (shownStates.get(row.member_id) ?? []).some((state) =>
          state.includes(term)
        )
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
      ? items.reduce((total, row) => total + linksOf(row).length, 0)
      : items.filter(hasNoWorkingLink).length

  const handleFilter = (next: RepairFilter) => {
    setFilter(next)
    setCurrentPage(0)
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(0)
  }

  // same route as the queues; an ok verdict makes a link count as working
  const decide = async (link: string, verdict: Verdict | null) => {
    setBusyLink(link)
    try {
      const response = await fetch("/api/admin/link-check", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ link, verdict }),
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
                  verdict,
                  working:
                    entry.name_type === "link" &&
                    (!entry.checked || (verdict ?? entry.result) === "ok"),
                }
              : entry
          ),
        }))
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

  // a replacement changes profiles, so the page refetches; a suggestion is
  // shown on every entry of the link
  const finishReplace = (link: string, done: ReplaceDone) => {
    setReplaceLink(null)
    if (done.action === "replace") {
      router.refresh()
    } else {
      setItems((current) =>
        current.map((row) => ({
          ...row,
          links: row.links.map((entry) =>
            entry.web_link === link
              ? {
                  ...entry,
                  replacement: done.target,
                  r_admin_name: done.target ? "you" : null,
                  r_date: done.target ? today() : null,
                }
              : entry
          ),
        }))
      )
    }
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

      <p className={styles.dates}>last check [{rundate ?? "no check yet"}]</p>

      <LinkCheckLegend page="memberLinkRepair" statusNotes={statusNotes} />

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
            placeholder="search by member, url, or state…"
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
            const broken = brokenCount(row)
            return (
              <div
                key={row.member_id}
                className={`${styles.repairRow} ${listed.has(row.member_id) ? "" : styles.rowDecided}`}
              >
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
                        ? "1 link broken"
                        : `${broken} links broken`}
                    </span>
                  )}
                </div>

                <div className={styles.repairLinks}>
                  {linksOf(row).map((link) => (
                    <div
                      key={`${link.name_type}-${link.web_link}`}
                      className={`${styles.repairLink} ${(link.verdict ?? link.result) === "ok" ? styles.rowDecided : ""}`}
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
                          {link.status !== null && (
                            <StatusCode code={link.status} notes={notes} />
                          )}
                          {link.status_msg && (
                            <StatusCode code={link.status ?? 0} notes={notes}>
                              {link.status_msg}
                            </StatusCode>
                          )}
                          {link.msg && (
                            <span className={styles.msg}>{link.msg}</span>
                          )}
                          {link.rule && <span>rule: {link.rule}</span>}
                          {link.evidence &&
                            !(link.msg && link.evidence.includes(link.msg)) && (
                              <EvidenceText
                                text={link.evidence}
                                notes={notes}
                              />
                            )}
                          {link.since && (
                            <span>
                              {link.result ?? "undecided"} since {link.since}
                            </span>
                          )}
                        </div>

                        {link.location && (
                          <div className={styles.locationLine}>
                            {isAlternative(link) ? "alternative:" : "goes to"}{" "}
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

                        {link.replacement && (
                          <SuggestionLine
                            replacement={link.replacement}
                            name={link.r_admin_name}
                            date={link.r_date}
                          />
                        )}
                      </div>

                      <div className={styles.actions}>
                        {!link.checked ||
                        (link.verdict === null &&
                          link.result === "ok") ? null : link.verdict ===
                          null ? (
                          <>
                            <button
                              type="button"
                              disabled={busyLink === link.web_link}
                              onClick={() => decide(link.web_link, "ok")}
                            >
                              mark ok
                            </button>
                            <button
                              type="button"
                              className={styles.broken}
                              disabled={busyLink === link.web_link}
                              onClick={() => decide(link.web_link, "broken")}
                            >
                              mark broken
                            </button>
                          </>
                        ) : (
                          <>
                            <span className={styles.decided}>
                              marked {link.verdict}
                            </span>
                            <button
                              type="button"
                              className={
                                link.verdict === "broken"
                                  ? styles.broken
                                  : undefined
                              }
                              disabled={busyLink === link.web_link}
                              onClick={() => decide(link.web_link, null)}
                            >
                              undo
                            </button>
                          </>
                        )}
                        {link.checked &&
                          (link.places >= 2 || link.verdict === "broken") &&
                          link.verdict !== "ok" && (
                            <button
                              type="button"
                              className={styles.replace}
                              disabled={busyLink === link.web_link}
                              onClick={() => setReplaceLink(link)}
                            >
                              {isSuperadmin ? "replace" : "suggest new"}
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
      {replaceLink && (
        <ReplaceLinkDialog
          link={replaceLink.web_link}
          prefill={replaceLink.replacement ?? replaceLink.location}
          places={
            <span className={styles.modalLine}>
              {replaceLink.places} places, listed on the link check pages
            </span>
          }
          inCode={false}
          canReplace={isSuperadmin}
          placesCount={replaceLink.places}
          mediaDomains={mediaDomains}
          onClose={() => setReplaceLink(null)}
          onDone={(done) => finishReplace(replaceLink.web_link, done)}
          onFailure={(message) => {
            setReplaceLink(null)
            showError(message)
          }}
        />
      )}
    </>
  )
}

export default MemberLinkRepairManager

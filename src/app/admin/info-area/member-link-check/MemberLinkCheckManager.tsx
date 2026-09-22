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
import type { LinkCheckState } from "@/db/models/brokenLinksModel"
import type {
  MemberLinkCheckRow,
  MemberOnLink,
} from "@/db/models/memberLinkCheckModel"
import { isCosmeticRedirect } from "@/lib/cosmeticRedirect"
// the same look as the non-member queue
import styles from "../link-check/page.module.scss"

type Props = {
  rows: MemberLinkCheckRow[]
  // may apply any redirect and open members in admin members
  isSuperadmin: boolean
}

const PAGE_SIZE = 25

const TABS: { key: LinkCheckState; label: string }[] = [
  { key: "undecided", label: "undecided" },
  { key: "broken", label: "broken" },
  { key: "redirected", label: "redirected" },
]

const NAME_TYPE_LABELS: Record<string, string> = {
  link: "web links",
  affiliation: "affiliation",
  booking_contact: "booking contact",
}

// the admin view of the profile: /p/ 404s for admin_only members on purpose
const profileHref = (slug: string) => `/admin/p/${slug}` as Route

// admin members opens this member's panel straight from the url
const adminMembersHref = (memberId: number) =>
  `/admin/admin-members?member=${memberId}` as Route

const memberLabel = (member: MemberOnLink) =>
  `${member.display_name ?? "?"} [${NAME_TYPE_LABELS[member.name_type] ?? member.name_type}]`

const isCosmetic = (row: MemberLinkCheckRow) =>
  !!row.location && isCosmeticRedirect(row.link, row.location)

const MemberLinkCheckManager = ({ rows, isSuperadmin }: Props) => {
  const { flash, clearFlash, showSuccess, showError } = useFlash()
  const [items, setItems] = useState(rows)
  const [tab, setTab] = useState<LinkCheckState>("undecided")
  const [onlyUnreachable, setOnlyUnreachable] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [busyLink, setBusyLink] = useState<string | null>(null)
  const [redirectToApply, setRedirectToApply] =
    useState<MemberLinkCheckRow | null>(null)
  const [applying, setApplying] = useState(false)
  const [applyError, setApplyError] = useState<string | null>(null)
  const router = useRouter()

  // the server sends the rows in their order [left to do, marked broken,
  // marked ok, gone from every profile]. a click only changes the row in
  // place; the order is rebuilt when the rows come back from the server
  useEffect(() => {
    setItems(rows)
  }, [rows])

  // links get fixed in admin members, in another tab, so coming back to this
  // tab refetches: a link no profile carries any more then moves to the back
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
      if (onlyUnreachable && !row.no_working_link) {
        return false
      }
      if (term === "") {
        return true
      }
      return (
        row.link.toLowerCase().includes(term) ||
        (row.location ?? "").toLowerCase().includes(term) ||
        (row.link_sm ?? "").toLowerCase().includes(term) ||
        row.members.some((member) =>
          (member.display_name ?? "").toLowerCase().includes(term)
        )
      )
    })
  }, [tabRows, onlyUnreachable, searchTerm])

  const pages = Math.ceil(visibleRows.length / PAGE_SIZE)
  const pagedRows = visibleRows.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  )

  // only rows that still need a decision are counted, so the numbers fall as
  // the queue is worked through: a mark takes a row out, and so does fixing or
  // removing the link on the profile
  const openRows = useMemo(
    () => items.filter((row) => row.ok === null && row.in_source),
    [items]
  )

  const countFor = (state: LinkCheckState) =>
    openRows.filter((row) => row.state === state).length

  const unreachableCount = openRows.filter(
    (row) => row.state === tab && row.no_working_link
  ).length

  const handleTab = (next: LinkCheckState) => {
    setTab(next)
    setCurrentPage(0)
  }

  const handleUnreachable = (next: boolean) => {
    setOnlyUnreachable(next)
    setCurrentPage(0)
  }

  const handleSearch = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(0)
  }

  // marking only writes the scan, so it goes through the same route as on the
  // non-member queue
  const decide = async (row: MemberLinkCheckRow, ok: boolean | null) => {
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

  const requestApply = (row: MemberLinkCheckRow) => {
    setApplyError(null)
    setRedirectToApply(row)
  }

  // the old link leaves every profile it was on, so the row greys out and
  // moves to the back on the next refetch. its members stay listed, now with
  // the new link, so the change can be checked
  const confirmApply = async () => {
    if (!redirectToApply) {
      return
    }
    const row = redirectToApply
    setApplying(true)
    setApplyError(null)
    try {
      const response = await fetch(
        "/api/admin/member-link-check/apply-redirect",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ link: row.link }),
        }
      )
      const body = await response.json().catch(() => null)
      if (!response.ok) {
        setApplyError(body?.error ?? "failed to apply the redirect")
        return
      }
      const profiles = Number(body?.profiles ?? 0)
      setItems((current) =>
        current.map((item) =>
          item.link === row.link
            ? { ...item, in_source: false, redirect_applied: true }
            : item
        )
      )
      setRedirectToApply(null)
      showSuccess(
        profiles === 1
          ? "new link written on 1 profile"
          : `new link written on ${profiles} profiles`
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
        links on member profiles from the last scan [{rundate ?? "no scan yet"}
        ]. marking a link ok or broken is recorded in the scan, it does not
        change the profile. a redirect that only adds https, www or a slash can
        be applied by any admin; other redirects, and replacing or reordering
        links, are for superadmins, in admin members. the{" "}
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
          className={`${styles.chip} ${!onlyUnreachable ? styles.chipActive : ""}`}
          onClick={() => handleUnreachable(false)}
        >
          all members
        </button>
        <button
          type="button"
          className={`${styles.chip} ${onlyUnreachable ? styles.chipActive : ""}`}
          onClick={() => handleUnreachable(true)}
        >
          without another working link [{unreachableCount}]
        </button>
      </div>

      <div className={styles.searchRow}>
        <div className={styles.searchControl}>
          <SearchInput
            type="full-width"
            placeholder="search by url, medium or member…"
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
          pagedRows.map((row) => {
            const cosmetic = isCosmetic(row)
            const canApply =
              row.state === "redirected" &&
              !row.to_homepage &&
              (cosmetic || isSuperadmin)
            return (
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
                      {row.state === "redirected" && cosmetic && (
                        <span className={styles.medium}>
                          [only https, www or a slash]
                        </span>
                      )}
                    </div>
                  )}

                  {row.sources.some(
                    (source) => source !== "names.web_link"
                  ) && (
                    <div className={styles.membersLine}>
                      also used outside member profiles, see the link check
                    </div>
                  )}

                  <div className={styles.targets}>
                    {row.members.map((member) => (
                      <span
                        key={`${member.member_id}-${member.name_type}`}
                        className={styles.memberEntry}
                      >
                        {member.slug ? (
                          <Link
                            className={styles.target}
                            href={profileHref(member.slug)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {memberLabel(member)}
                          </Link>
                        ) : (
                          <span>{memberLabel(member)}</span>
                        )}
                        {isSuperadmin && (
                          <Link
                            className={styles.target}
                            href={adminMembersHref(member.member_id)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            open in admin members
                          </Link>
                        )}
                        {member.working_links === 0 && row.in_source && (
                          <span className={styles.noTarget}>
                            no other working link
                          </span>
                        )}
                      </span>
                    ))}
                    {!row.in_source && (
                      <span className={styles.noTarget}>
                        {row.redirect_applied
                          ? "new link written, the profiles above carry it"
                          : `no profile carries this link any more: fixed or removed since the scan of ${row.rundate}`}
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.actions}>
                  {row.ok === null && !row.in_source ? null : row.ok ===
                    null ? (
                    <>
                      {/* ok is stored against the old url, so on a redirect it
                          would claim the old url is fine */}
                      {row.state !== "redirected" && (
                        <button
                          type="button"
                          disabled={busyLink === row.link}
                          onClick={() => decide(row, true)}
                        >
                          mark ok
                        </button>
                      )}
                      {canApply && (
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
          <span className={styles.modalGap}>on the profile of:</span>
          {redirectToApply.members.map((member) => (
            <span
              key={`${member.member_id}-${member.name_type}`}
              className={styles.modalLine}
            >
              {memberLabel(member)}
            </span>
          ))}
        </ConfirmModal>
      )}
    </>
  )
}

export default MemberLinkCheckManager

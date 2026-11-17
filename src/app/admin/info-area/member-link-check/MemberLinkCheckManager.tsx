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
import type { LinkCheckState, Verdict } from "@/db/models/linkChecksModel"
import type {
  MemberLinkCheckRow,
  MemberOnLink,
} from "@/db/models/memberLinkCheckModel"
import { isCosmeticRedirect } from "@/lib/cosmeticRedirect"
import { isAlternative } from "@/lib/linkAlternative"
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
  SuggestionLine,
  today,
  type ReplaceDone,
} from "../link-check/ReplaceLinkDialog"
// the same look as the non-member queue
import styles from "../link-check/page.module.scss"

type Props = {
  // for the service icon in the replace dialog
  mediaDomains: MediaDomain[]
  rows: MemberLinkCheckRow[]
  // may apply any redirect and open members in admin members
  isSuperadmin: boolean
  // the status codes explained, for the list beside the legend
  statusNotes: StatusNote[]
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

const adminMembersHref = (memberId: number) =>
  `/admin/admin-members?member=${memberId}` as Route

const memberLabel = (member: MemberOnLink) =>
  `${member.display_name ?? "?"} [${NAME_TYPE_LABELS[member.name_type] ?? member.name_type}]`

const isCosmetic = (row: MemberLinkCheckRow) =>
  !!row.location && isCosmeticRedirect(row.link, row.location)

const MemberLinkCheckManager = ({
  rows,
  isSuperadmin,
  mediaDomains,
  statusNotes,
}: Props) => {
  const notes = useMemo(() => noteMap(statusNotes), [statusNotes])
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
  const [replaceRow, setReplaceRow] = useState<MemberLinkCheckRow | null>(null)
  const router = useRouter()

  useEffect(() => {
    setItems(rows)
  }, [rows])

  // links get fixed in admin members, in another tab, so coming back to this
  // tab refetches: a link no profile carries any more then moves to the back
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

  // members without another working link first, then longest unchanged;
  // decided rows, then links no profile carries any more, last
  const tabRows = useMemo(
    () =>
      items
        .filter((row) => row.state === tab)
        .sort(
          (a, b) =>
            Number(!a.in_source) - Number(!b.in_source) ||
            Number(arrivedDecided.has(a.link)) -
              Number(arrivedDecided.has(b.link)) ||
            Number(b.no_working_link) - Number(a.no_working_link) ||
            (a.since ?? "~").localeCompare(b.since ?? "~") ||
            a.link.localeCompare(b.link)
        ),
    [items, tab, arrivedDecided]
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

  // undecided and redirected count the links nobody marked yet, so the numbers
  // fall as the queue is worked through; broken counts every broken link still
  // in a source, marked or not: each one waits for its repair
  const counted = (row: MemberLinkCheckRow, state: LinkCheckState) =>
    row.in_source &&
    (state === "broken"
      ? row.verdict !== "ok" &&
        (row.state === "broken" || row.verdict === "broken")
      : row.verdict === null && row.state === state)

  const countFor = (state: LinkCheckState) =>
    items.filter((row) => counted(row, state)).length

  const unreachableCount = items.filter(
    (row) => counted(row, tab) && row.no_working_link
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

  // a verdict changes no profile, so it goes through the same route as on the
  // non-member queue
  const decide = async (row: MemberLinkCheckRow, verdict: Verdict | null) => {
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

  const requestApply = (row: MemberLinkCheckRow) => {
    setApplyError(null)
    setRedirectToApply(row)
  }

  // the old link leaves every profile, so the row greys out on the next fetch;
  // its members stay listed with the new link, for checking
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
      const profiles = Number(body?.profiles ?? 0)
      // a superadmin's goes into every place, not only the profiles
      const places = body?.applied
        ? Object.values(body.applied as Record<string, number>).reduce(
            (sum, count) => sum + count,
            0
          )
        : null
      setItems((current) =>
        current.map((item) =>
          item.link === row.link
            ? {
                ...item,
                in_source: false,
                redirect_applied: true,
                replacement: item.location,
              }
            : item
        )
      )
      setRedirectToApply(null)
      showSuccess(
        places !== null
          ? places === 1
            ? "new link written in 1 place"
            : `new link written in ${places} places`
          : profiles === 1
            ? "new link written on 1 profile"
            : `new link written on ${profiles} profiles`
      )
    } catch {
      setRedirectToApply(null)
      showError("failed to apply the redirect")
    } finally {
      setApplying(false)
    }
  }

  // a replacement leaves the row like "use new link"; a suggestion stays on it
  const finishReplace = (row: MemberLinkCheckRow, done: ReplaceDone) => {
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
        links on member profiles. pick a link state with the buttons below
        [undecided, broken, redirected]; the filters under them apply to that
        state only.
      </p>

      <LinkCheckLegend page="memberLinkCheck" statusNotes={statusNotes} />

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
              !!row.location && !row.to_homepage && (cosmetic || isSuperadmin)
            return (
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
                      {row.state === "redirected" && cosmetic && (
                        <span className={styles.medium}>
                          [only https, www or a slash]
                        </span>
                      )}
                    </div>
                  )}

                  {row.in_source && row.replacement && (
                    <SuggestionLine
                      replacement={row.replacement}
                      name={row.r_admin_name}
                      date={row.r_date}
                    />
                  )}

                  {otherPlaces(row.sources).length > 0 && (
                    <div className={styles.membersLine}>
                      also in:{" "}
                      {otherPlaces(row.sources).map((place, i) => (
                        <span key={place}>
                          {i > 0 && ", "}
                          <Link
                            className={styles.lineLink}
                            href={
                              place === "app code"
                                ? "/admin/info-area/static-links"
                                : "/admin/info-area/link-check"
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {place}
                          </Link>
                        </span>
                      ))}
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
                      <span
                        className={`${styles.noTarget} ${styles.targetNote}`}
                      >
                        {row.redirect_applied ? (
                          <>
                            replaced with{" "}
                            <a
                              className="clickLink"
                              href={
                                row.replacement ?? row.location ?? undefined
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {row.replacement ?? row.location ?? undefined}
                            </a>
                          </>
                        ) : (
                          `no profile carries this link any more: fixed or removed since the check of ${row.checked}`
                        )}
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.actions}>
                  {row.verdict === null &&
                  !row.in_source ? null : row.verdict === null ? (
                    <>
                      {/* an ok verdict is stored against the old url, so on a
                          redirect it would claim the old url is fine; on an
                          alternative it is */}
                      {(row.state !== "redirected" || isAlternative(row)) && (
                        <button
                          type="button"
                          disabled={busyLink === row.link}
                          onClick={() => decide(row, "ok")}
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
                    !(row.verdict === null && canApply) && (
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
          <span className={styles.modalLabel}>on the profile of:</span>
          <span className={styles.targets}>
            {redirectToApply.members.map((member) =>
              member.slug ? (
                <Link
                  key={`${member.member_id}-${member.name_type}`}
                  className={styles.target}
                  href={profileHref(member.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {memberLabel(member)}
                </Link>
              ) : (
                <span key={`${member.member_id}-${member.name_type}`}>
                  {memberLabel(member)}
                </span>
              )
            )}
          </span>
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
              {replaceRow.members.map((member) =>
                member.slug ? (
                  <Link
                    key={`${member.member_id}-${member.name_type}`}
                    className={styles.target}
                    href={profileHref(member.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {memberLabel(member)}
                  </Link>
                ) : (
                  <span key={`${member.member_id}-${member.name_type}`}>
                    {memberLabel(member)}
                  </span>
                )
              )}
              {otherPlaces(replaceRow.sources).length > 0 && (
                <span>
                  also in: {otherPlaces(replaceRow.sources).join(", ")}
                </span>
              )}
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

export default MemberLinkCheckManager

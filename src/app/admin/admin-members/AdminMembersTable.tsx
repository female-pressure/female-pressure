"use client"

import type { Continent, Genres, WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"
import type { AdminMemberDetail } from "@/interfaces/AdminMemberDetail"
import type { AdminMemberRow } from "@/interfaces/AdminMemberRow"
import type { SettingsPanel } from "./AdminMemberEditPanel"
import type { Route } from "next"

import classnames from "classnames"
import Image from "next/image"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import React, { useEffect, useMemo, useRef, useState } from "react"
import FilterTree from "@/components/search/FilterTree"
import LocationFilterTree from "@/components/search/LocationFilterTree"
import PageSizeControl from "@/components/admin/PageSizeControl"
import TableTooltip from "@/components/admin/TableTooltip"
import SearchInput from "@/components/search/SearchInput"
import AdminSortIcon from "@/components/vectors/AdminSortIcon"
import MaskedIcon from "@/components/shared/MaskedIcon"
import IconButton from "@/components/shared/IconButton"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import { useSortedPager } from "@/hooks/useSortedPager"
import { useRefreshWhenVisible } from "@/hooks/useRefreshWhenVisible"
import {
  getCityName,
  getContinentName,
  getCountryName,
  searchTermMatcher,
} from "@/lib/search"
import openArrow from "../../../../public/symbols/arrow-down-black.svg"
import clearSymbol from "../../../../public/symbols/clearSymbol.svg"
import checkboxXThin from "../../../../public/symbols/checkboxXThin.svg"
import commentIcon from "../../../../public/symbols/commentIcon.svg"

import tableStyles from "../join-requests/pending-join-requests/JoinRequestsTable.module.scss"
import selectorStyles from "@/components/search/search.module.scss"
import { useClickOutside } from "@/hooks/useClickOutside"

import styles from "./AdminMembers.module.scss"
import AdminMemberEditPanel from "./AdminMemberEditPanel"
import AdminInfoBubble from "./AdminInfoBubble"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import type UnsentMail from "@/interfaces/UnsentMail"
import { useEditLock } from "@/hooks/useEditLock"
import { LockCheckProvider, LockRefusalProvider } from "@/hooks/useLockRefusal"
import {
  lockCheckFailedError,
  withReference,
  recordLockedError,
  lockExpiredMessage,
  lockInOtherTabNote,
  lockNotHeldError,
  lockTakenError,
  memberDeletedDuringEditError,
  sessionEndedError,
} from "@/lib/validation/errorMessages"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

const PROFILE_STATUSES = ["admin_only", "member", "deceased_member"]

type SortKey =
  | "member_id"
  | "name"
  | "display_name"
  | "city"
  | "country"
  | "member_status"
type StatusFilter = `member:${string}` | `admin:${string}`
type OpenFilter = "location" | "workfield" | "genre" | null
type HeaderConfig =
  | { key: SortKey; label: string; icon?: false; sortable?: true }
  | { key: "comment"; label: string; icon: true }
  | { key: "locked_by"; label: string; icon?: false; sortable: false }
type StatusFilterOption = { key: StatusFilter; label: string }

const STATUS_LABELS: Record<string, string> = {
  deceased_member: "deceased",
}

function formatStatusLabel(status: string) {
  return STATUS_LABELS[status] ?? status.replace(/_/g, " ")
}

// the invited admin level, for the "i" bubble's tooltip and the search
function invitedNote(member: AdminMemberRow): string | null {
  if (!member.invited) {
    return null
  }
  return `invited: ${formatStatusLabel(member.invited)}`
}

const HEADERS: HeaderConfig[] = [
  { key: "member_id", label: "id" },
  { key: "display_name", label: "display name" },
  { key: "name", label: "name" },
  { key: "city", label: "city" },
  { key: "country", label: "country" },
  { key: "comment", label: "comment", icon: true },
  { key: "member_status", label: "member" },
  { key: "locked_by", label: "locked by", sortable: false },
]

interface Props {
  members: AdminMemberRow[]
  // the full catalog, for the filter and the edit forms
  availableGenres: Genres
  availableLocations: { continents: Continent[] }
  // the full catalog, for the filters and the edit forms
  availableWorkFields: WorkFields
  availablePronouns: string[]
  availableStatuses: { member: string[]; admin: string[] }
  maxCatalogLimits: MaxCatalogLimits
  slugChangeInterval: string
  inviteValidity: string
  initialWorkFields?: string[]
  // ?genre= from a genre's or category's own member count, ?genrecategory=
  // from a category's family count
  initialGenres?: string[]
  initialGenreCategories?: string[]
  initialPronouns?: string[]
  // member ids over a maximum (?over=), labelled with the raw key
  initialOverIds?: number[]
  overLabel?: string | null
  // the logged-in admin, from the page, so server and browser agree on whose
  // locks are someone else's
  adminMemberId: string | null
  mediaDomains: MediaDomain[]
}

// pill labels; an unmapped type shows as stored
const OVER_LABELS: Record<string, string> = {
  "names:alias": "aliases",
  "names:band": "band names",
  "names:affiliation": "affiliations",
  "names:link": "web links",
  "names:booking_contact": "booking contacts",
  "geo_conn:all": "locations",
  "fieldsgenres_conn:work field": "work fields",
  "fieldsgenres_conn:music genre": "music genres",
}

const overLabelText = (key: string) =>
  OVER_LABELS[key] ?? key.split(":")[1] ?? key

function getSortValue(member: AdminMemberRow, key: SortKey | "comment") {
  switch (key) {
    case "member_id":
      return member.member_id
    case "display_name":
      return member.display_name ?? ""
    case "name":
      return member.name ?? ""
    case "city":
      return member.city ?? ""
    case "country":
      return member.country ?? ""
    case "member_status":
      return member.member_status
    case "comment":
      return member.comment ? 0 : 1
    default:
      return ""
  }
}

function includesAny(values: string[], selectedValues: string[]) {
  if (selectedValues.length === 0) {
    return true
  }
  return selectedValues.some((value) => values.includes(value))
}

function matchesTerm(member: AdminMemberRow, term: string) {
  if (!term) {
    return true
  }
  const matches = searchTermMatcher(term)
  return [
    member.member_id.toString(),
    member.display_name,
    member.name,
    member.nickname,
    member.city,
    member.country,
    formatStatusLabel(member.member_status),
    invitedNote(member),
    member.admin_status ? formatStatusLabel(member.admin_status) : null,
    member.email,
    member.phone,
    ...member.locations,
    ...member.workfields,
    ...member.musicgenres,
    ...member.other_names,
  ].some((value) => value != null && matches(value))
}

interface StatusFilterSelectorProps {
  selectedStatusFilters: StatusFilter[]
  memberStatusFilters: StatusFilterOption[]
  adminStatusFilters: StatusFilterOption[]
  toggleStatusFilter: (statusFilter: StatusFilter) => void
}

const StatusFilterSelector = ({
  selectedStatusFilters,
  memberStatusFilters,
  adminStatusFilters,
  toggleStatusFilter,
}: StatusFilterSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useClickOutside([dropdownRef], [() => setIsOpen(false)], [isOpen])

  return (
    <div className={styles.statusSelect} ref={dropdownRef}>
      <button
        type="button"
        className={classnames(
          selectorStyles.selectorButton,
          styles.statusButton
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        filter by status
        <MaskedIcon
          src={openArrow}
          alt="open status filter"
          width={14}
          height={8}
          color="black"
          style={{ marginLeft: "10px" }}
        />
      </button>
      {isOpen && (
        <div className={styles.statusList}>
          {memberStatusFilters.map(({ key, label }) => (
            <label key={key} className={styles.statusItem}>
              <input
                type="checkbox"
                checked={selectedStatusFilters.includes(key)}
                onChange={() => toggleStatusFilter(key)}
              />
              {label}
            </label>
          ))}
          <div className={styles.statusSeparator} />
          {adminStatusFilters.map(({ key, label }) => (
            <label key={key} className={styles.statusItem}>
              <input
                type="checkbox"
                checked={selectedStatusFilters.includes(key)}
                onChange={() => toggleStatusFilter(key)}
              />
              {label}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

interface PronounsFilterSelectorProps {
  availablePronouns: string[]
  selectedPronouns: string[]
  togglePronounsFilter: (pronouns: string) => void
}

const PronounsFilterSelector = ({
  availablePronouns,
  selectedPronouns,
  togglePronounsFilter,
}: PronounsFilterSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useClickOutside([dropdownRef], [() => setIsOpen(false)], [isOpen])

  return (
    <div className={styles.pronounsSelect} ref={dropdownRef}>
      <button
        type="button"
        className={classnames(
          selectorStyles.selectorButton,
          styles.pronounsButton
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        filter by pronouns
        <MaskedIcon
          src={openArrow}
          alt="open pronouns filter"
          width={14}
          height={8}
          color="black"
          style={{ marginLeft: "10px" }}
        />
      </button>
      {isOpen && (
        <div className={styles.pronounsList}>
          {availablePronouns.map((pronouns) => (
            <label key={pronouns} className={styles.pronounsItem}>
              <input
                type="checkbox"
                checked={selectedPronouns.includes(pronouns)}
                onChange={() => togglePronounsFilter(pronouns)}
              />
              {pronouns}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

const AdminMembersTable = ({
  members,
  availableGenres,
  availableLocations,
  availableWorkFields,
  availablePronouns,
  availableStatuses,
  maxCatalogLimits,
  slugChangeInterval,
  inviteValidity,
  initialWorkFields = [],
  initialGenres = [],
  initialGenreCategories = [],
  initialPronouns = [],
  initialOverIds = [],
  overLabel = null,
  adminMemberId,
  mediaDomains,
}: Props) => {
  const router = useRouter()
  // only another admin's lock greys a row. the id comes from the page: during
  // the server render useSession() is empty, which greyed your own row too
  const isLockedByOther = (member: AdminMemberRow) =>
    !!member.locked_by && String(member.locked_by_id) !== adminMemberId
  const [term, setTerm] = useState("")
  const [selectedStatusFilters, setSelectedStatusFilters] = useState<
    StatusFilter[]
  >([])
  const [openFilter, setOpenFilter] = useState<OpenFilter>(null)
  const [selectedContinents, setSelectedContinents] = useState<string[]>([])
  const [selectedCountries, setSelectedCountries] = useState<string[]>([])
  const [selectedCities, setSelectedCities] = useState<string[]>([])
  const [selectedGenreCategories, setSelectedGenreCategories] = useState<
    string[]
  >(initialGenreCategories)
  const [selectedGenres, setSelectedGenres] = useState<string[]>(initialGenres)
  const [selectedWorkFields, setSelectedWorkFields] =
    useState<string[]>(initialWorkFields)
  const [selectedPronouns, setSelectedPronouns] =
    useState<string[]>(initialPronouns)
  const [overIds, setOverIds] = useState<number[]>(initialOverIds)
  const searchParams = useSearchParams()
  const pronounsParam = searchParams.get("pronouns")
  const overParam = searchParams.get("over")

  // coming back from the edit pronouns page often keeps the table mounted, so
  // the preselection follows ?pronouns=, not the first render
  useEffect(() => {
    if (pronounsParam === null) {
      return
    }
    setSelectedPronouns([pronounsParam])
  }, [pronounsParam])

  // the ids are resolved server-side, so a repeat visit re-runs the query and
  // shows who is over the maximum now rather than a frozen list
  useEffect(() => {
    if (overParam === null) {
      return
    }
    setOverIds(initialOverIds)
  }, [overParam, initialOverIds])
  const [selectedMember, setSelectedMember] =
    useState<AdminMemberDetail | null>(null)
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null)
  // not while the panel is open: it jumped to the top. the table is hidden
  // behind it, and closing the panel refreshes it
  useRefreshWhenVisible(() => {
    if (selectedMemberId === null) {
      router.refresh()
    }
  })
  const [isLoadingMember, setIsLoadingMember] = useState(false)
  const [loadMemberError, setLoadMemberError] = useState<string | null>(null)
  const [initialPanel, setInitialPanel] = useState<SettingsPanel>("profile")
  // bumped when the member is reloaded after locking again, so the panel starts
  // over from the stored record
  const [panelKey, setPanelKey] = useState(0)
  const restoredFromUrl = useRef(false)
  // a member left open in the url shows "loading member..." instead of the
  // table until the lock check has run. the lock itself waits for that check
  const [isRestoring, setIsRestoring] = useState(() =>
    /^[1-9]\d*$/.test(searchParams.get("member") ?? "")
  )

  const { memberStatusFilters, adminStatusFilters } = useMemo(
    () => ({
      memberStatusFilters: availableStatuses.member.map((status) => ({
        key: `member:${status}` as const,
        label: formatStatusLabel(status),
      })),
      adminStatusFilters: availableStatuses.admin.map((status) => ({
        key: `admin:${status}` as const,
        label: formatStatusLabel(status),
      })),
    }),
    [availableStatuses]
  )

  const categoryGenreSelections = useMemo(
    () =>
      selectedGenreCategories.flatMap((category) => [
        category,
        ...(availableGenres[category] ?? []),
      ]),
    [availableGenres, selectedGenreCategories]
  )

  const filteredMembers = useMemo(
    () =>
      members.filter((member) => {
        const matchesStatus =
          selectedStatusFilters.length === 0 ||
          selectedStatusFilters.some((statusFilter) => {
            const [statusType, statusValue] = statusFilter.split(":")
            if (statusType === "member") {
              return member.member_status === statusValue
            }
            return member.admin_status === statusValue
          })
        const matchesLocation =
          includesAny(member.location_continent_codes, selectedContinents) &&
          includesAny(member.location_country_codes, selectedCountries) &&
          includesAny(member.location_geo_ids, selectedCities)
        const matchesWorkFields = includesAny(
          member.workfields,
          selectedWorkFields
        )
        const matchesGenres = includesAny(member.musicgenres, [
          ...selectedGenres,
          ...categoryGenreSelections,
        ])

        const matchesOver =
          overIds.length === 0 || overIds.includes(member.member_id)
        const matchesPronouns =
          selectedPronouns.length === 0 ||
          (member.pronouns !== null &&
            selectedPronouns.includes(member.pronouns))

        return (
          matchesStatus &&
          matchesTerm(member, term) &&
          matchesLocation &&
          matchesWorkFields &&
          matchesGenres &&
          matchesPronouns &&
          matchesOver
        )
      }),
    [
      categoryGenreSelections,
      members,
      selectedCities,
      selectedContinents,
      selectedCountries,
      selectedGenres,
      selectedPronouns,
      overIds,
      selectedWorkFields,
      selectedStatusFilters,
      term,
    ]
  )

  const {
    sortKey,
    sortDirection,
    pageSize,
    pages,
    pagedItems: pagedMembers,
    currentPage,
    setCurrentPage,
    toggleSort,
    handlePageSizeChange,
  } = useSortedPager<AdminMemberRow, SortKey | "comment">(
    filteredMembers,
    "member_id",
    "desc",
    getSortValue
  )

  const commentActive = sortKey === "comment"
  const handleCommentSort = () => {
    if (!commentActive) {
      toggleSort("comment")
    }
  }

  useEffect(() => {
    setCurrentPage(0)
  }, [filteredMembers.length, pageSize, setCurrentPage, sortDirection, sortKey])

  const toggleFilter = (filter: OpenFilter) => {
    setOpenFilter((previous) => (previous === filter ? null : filter))
  }

  const toggleStatusFilter = (statusFilter: StatusFilter) => {
    setSelectedStatusFilters((previousStatusFilters) =>
      previousStatusFilters.includes(statusFilter)
        ? previousStatusFilters.filter((filter) => filter !== statusFilter)
        : [...previousStatusFilters, statusFilter]
    )
  }

  const clearOverFilter = () => {
    const params = new URLSearchParams(window.location.search)
    if (params.has("over")) {
      params.delete("over")
      const query = params.toString()
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${query ? `?${query}` : ""}`
      )
    }
    setOverIds([])
  }

  const togglePronounsFilter = (pronouns: string) => {
    // the parameter is only the arrival preselection: drop it without
    // navigating, so the other filters survive and the same count link works again
    const params = new URLSearchParams(window.location.search)
    if (params.has("pronouns")) {
      params.delete("pronouns")
      const query = params.toString()
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${query ? `?${query}` : ""}`
      )
    }

    setSelectedPronouns((previousPronouns) =>
      previousPronouns.includes(pronouns)
        ? previousPronouns.filter((filter) => filter !== pronouns)
        : [...previousPronouns, pronouns]
    )
  }

  const filters = [
    ...selectedGenreCategories,
    ...selectedGenres,
    ...selectedWorkFields,
    ...selectedContinents,
    ...selectedCountries,
    ...selectedCities,
  ]

  const removeFilter = (filter: string) => {
    const remove = (prev: string[]) => prev.filter((item) => item !== filter)
    setSelectedGenreCategories(remove)
    setSelectedGenres(remove)
    setSelectedWorkFields(remove)
    setSelectedContinents(remove)
    setSelectedCountries(remove)
    setSelectedCities(remove)
  }

  // the open member and its tab live in the url, so a reload reopens them —
  // shallow, like the filters above. panel is written for the account tab only
  const writePanelParams = (
    memberId: number | null,
    panel: SettingsPanel | null
  ) => {
    const params = new URLSearchParams(window.location.search)
    if (memberId === null) {
      params.delete("member")
    } else {
      params.set("member", String(memberId))
    }
    if (memberId !== null && panel === "account") {
      params.set("panel", "account")
    } else {
      params.delete("panel")
    }
    const query = params.toString()
    // every replaceState is a router update in next, so skip the ones that
    // would not change the url - a click in the table carries no params
    if (query === new URLSearchParams(window.location.search).toString()) {
      return
    }
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}`
    )
  }

  const loadMemberFailed = "could not load member"

  const handleRowSelect = async (
    memberId: number,
    panel: SettingsPanel = "profile"
  ) => {
    let lockResponse: Response
    try {
      lockResponse = await fetch(`/api/admin/member/${memberId}/lock`)
    } catch {
      writePanelParams(null, null)
      showError(lockCheckFailedError)
      return
    }
    if (!lockResponse.ok) {
      if (lockResponse.status === 401) {
        showError(sessionEndedError)
        return
      }
      const body = await lockResponse.json().catch(() => null)
      writePanelParams(null, null)
      showError(withReference(lockCheckFailedError, body))
      return
    }
    const { result: isLocked } = await lockResponse.json()
    if (isLocked) {
      // the table may have loaded before the other admin opened the record, so
      // say why nothing opens and reload it to show who holds the lock
      writePanelParams(null, null)
      showError(recordLockedError)
      router.refresh()
      return
    }

    setInitialPanel(panel)
    writePanelParams(memberId, panel)
    setSelectedMemberId(memberId)
    setSelectedMember(null)
    setLoadMemberError(null)
    setIsLoadingMember(true)

    const failed = (body?: { reference?: string } | null) => {
      setLoadMemberError(loadMemberFailed)
      showError(withReference(loadMemberFailed, body))
    }

    try {
      const response = await fetch(`/api/admin/member/${memberId}`)
      if (response.status === 404) {
        // deleted since the table loaded; closing releases the lock and
        // refreshes the table
        closeEditPanel()
        showError(memberDeletedDuringEditError)
        return
      }
      if (!response.ok) {
        failed(await response.json().catch(() => null))
        return
      }

      const result = await response.json()
      setSelectedMember(result.member)
    } catch {
      failed()
    } finally {
      setIsLoadingMember(false)
    }
  }

  const {
    flash,
    clearFlash,
    deleteSuccess,
    showError,
    showWarning,
    showUnsentMail,
  } = useFlash()

  const closeEditPanel = () => {
    writePanelParams(null, null)
    setSelectedMemberId(null)
    setSelectedMember(null)
    setLoadMemberError(null)
  }

  // after locking again: another admin may have changed or deleted the member
  // while the lock was lost, so the panel continues from what is stored now
  const reloadSelectedMember = async (memberId: number) => {
    const failed = (body?: { reference?: string } | null) => {
      closeEditPanel()
      showError(withReference(loadMemberFailed, body))
    }
    try {
      const response = await fetch(`/api/admin/member/${memberId}`)
      if (response.status === 404) {
        closeEditPanel()
        showError(memberDeletedDuringEditError)
        return
      }
      if (!response.ok) {
        failed(await response.json().catch(() => null))
        return
      }
      const result = await response.json()
      setSelectedMember(result.member)
      setPanelKey((key) => key + 1)
    } catch {
      failed()
    }
  }

  const {
    lockLost,
    lockTakenByOther,
    lockInOtherTab,
    relock,
    markLost: markLockLost,
    checkLock,
  } = useEditLock(selectedMemberId, {
    onLockedByOther: () => {
      closeEditPanel()
      showError(recordLockedError)
    },
    onError: showError,
    onClosedAndReleased: () => router.refresh(),
    onLockExpired: () => showWarning(lockExpiredMessage, 0),
    onTakenOver: () => showWarning(lockInOtherTabNote, 0),
    onRelocked: () => {
      if (selectedMemberId !== null) {
        void reloadSelectedMember(selectedMemberId)
      }
    },
    // the red bar replaces the button; the yellow warning would contradict it.
    // the table behind the panel is refreshed for the way back
    onLockTaken: () => {
      if (
        flash?.message === lockExpiredMessage ||
        flash?.message === lockInOtherTabNote
      ) {
        clearFlash()
      }
      router.refresh()
    },
    onLockFree: () => router.refresh(),
  })

  // reopen the member a reload left open, through the same lock check as a row
  // click. the ref keeps the dev double-run of effects from opening it twice.
  useEffect(() => {
    if (restoredFromUrl.current) {
      return
    }
    restoredFromUrl.current = true
    const memberParam = searchParams.get("member")
    if (!memberParam || !/^[1-9]\d*$/.test(memberParam)) {
      return
    }
    void handleRowSelect(
      Number(memberParam),
      searchParams.get("panel") === "account" ? "account" : "profile"
    ).finally(() => setIsRestoring(false))
  }, [])

  const handleMemberDeleted = () => {
    closeEditPanel()
    deleteSuccess("member deleted")
  }

  const handleInviteRevoked = (unsentMail?: UnsentMail) => {
    closeEditPanel()
    if (unsentMail) {
      showUnsentMail("invite revoked", unsentMail)
    } else {
      deleteSuccess("invite revoked")
    }
  }

  // yellow while "lock again" is possible, red while another admin holds it
  const showLockRefusal = (message: string) =>
    message === lockNotHeldError ? showWarning(message, 0) : showError(message)

  // a write refused for the lock, reported from inside the panel
  const refuseLock = (message: string) => {
    markLockLost()
    showLockRefusal(message)
  }

  // a form turned dirty: say now if the lock is gone, not on save
  const checkLockOnEdit = async () => {
    const state = await checkLock()
    if (state === "expired") {
      refuseLock(lockNotHeldError)
    } else if (state === "taken") {
      refuseLock(lockTakenError)
    }
  }

  return (
    <LockRefusalProvider value={refuseLock}>
      <LockCheckProvider value={() => void checkLockOnEdit()}>
        <div
          className={classnames(tableStyles.wrapper, tableStyles.wrapperRoomy)}
        >
          {selectedMemberId !== null ? (
            selectedMember ? (
              <AdminMemberEditPanel
                mediaDomains={mediaDomains}
                key={panelKey}
                member={selectedMember}
                availableGenres={availableGenres}
                availablePronouns={availablePronouns}
                availableWorkFields={availableWorkFields}
                maxCatalogLimits={maxCatalogLimits}
                slugChangeInterval={slugChangeInterval}
                inviteValidity={inviteValidity}
                adminStatuses={availableStatuses.admin}
                initialPanel={initialPanel}
                onPanelChange={(panel) => {
                  // a reload after locking again reopens the tab in use
                  setInitialPanel(panel)
                  writePanelParams(selectedMemberId, panel)
                }}
                onBack={closeEditPanel}
                onDeleted={handleMemberDeleted}
                onRevoked={handleInviteRevoked}
                lockLost={lockLost}
                lockTakenByOther={lockTakenByOther}
                lockInOtherTab={lockInOtherTab}
                onRelock={relock}
                onError={showError}
              />
            ) : (
              <div className={styles.editPanel}>
                <button
                  type="button"
                  className={styles.backButton}
                  onClick={closeEditPanel}
                >
                  back to member list
                </button>
                <p>{isLoadingMember ? "loading member..." : loadMemberError}</p>
              </div>
            )
          ) : isRestoring ? (
            <div className={styles.editPanel}>
              <p>loading member...</p>
            </div>
          ) : (
            <>
              <h1>admin members</h1>
              <div className={styles.searchControl}>
                <SearchInput
                  autoFocus
                  placeholder="search members by names, location, work field, genre, affiliation, member id, status, email…"
                  value={term}
                  onChange={setTerm}
                  type="full-width"
                />
              </div>

              <div
                className={classnames(
                  styles.filterGrid,
                  selectorStyles.noFocus
                )}
              >
                <LocationFilterTree
                  title="location"
                  isOpen={openFilter === "location"}
                  toggleOpen={() => toggleFilter("location")}
                  availableLocations={availableLocations}
                  selectedContinents={selectedContinents}
                  selectedCountries={selectedCountries}
                  selectedCities={selectedCities}
                  setSelectedContinents={setSelectedContinents}
                  setSelectedCountries={setSelectedCountries}
                  setSelectedCities={setSelectedCities}
                  resultCount={filteredMembers.length}
                />
                <FilterTree
                  title="work field"
                  isOpen={openFilter === "workfield"}
                  toggleOpen={() => toggleFilter("workfield")}
                  isParentSelectable={false}
                  availableFilters={availableWorkFields}
                  selectedParents={[]}
                  selectedChildren={selectedWorkFields}
                  setSelectedParents={() => undefined}
                  setSelectedChildren={setSelectedWorkFields}
                  resultCount={filteredMembers.length}
                />
                <FilterTree
                  title="music genre"
                  isOpen={openFilter === "genre"}
                  toggleOpen={() => toggleFilter("genre")}
                  isParentSelectable
                  availableFilters={availableGenres}
                  injectParentAsChildren
                  selectedParents={selectedGenreCategories}
                  selectedChildren={selectedGenres}
                  setSelectedParents={setSelectedGenreCategories}
                  setSelectedChildren={setSelectedGenres}
                  resultCount={filteredMembers.length}
                />
              </div>

              <div className={styles.controls}>
                <div className={styles.resultsSummary}>
                  <div>
                    {filteredMembers.length}{" "}
                    {filteredMembers.length === 1 ? "result" : "results"}
                  </div>
                  {(term ||
                    filters.length > 0 ||
                    selectedStatusFilters.length > 0 ||
                    selectedPronouns.length > 0 ||
                    overIds.length > 0) && (
                    <div className={styles.filterPills}>
                      {term && (
                        <div
                          className={classnames(
                            selectorStyles.tag,
                            selectorStyles.textTag
                          )}
                        >
                          <span>{term} </span>
                          <IconButton
                            label="clear search"
                            onClick={() => setTerm("")}
                          >
                            <MaskedIcon
                              src={clearSymbol}
                              className={selectorStyles.removeTagButton}
                              size={15}
                              color="black"
                            />
                          </IconButton>
                        </div>
                      )}
                      {filters.map((tag) => {
                        const isGenreCategory =
                          selectedGenreCategories.includes(tag)
                        const isGenre =
                          isGenreCategory || selectedGenres.includes(tag)
                        const isWorkField = selectedWorkFields.includes(tag)
                        const isCity = selectedCities.includes(tag)
                        const isCountry = selectedCountries.includes(tag)
                        const isContinent = selectedContinents.includes(tag)
                        const isLocation = isCity || isCountry || isContinent
                        const label = isCity
                          ? getCityName(availableLocations, tag) || tag
                          : isCountry
                            ? getCountryName(availableLocations, tag) || tag
                            : isContinent
                              ? getContinentName(availableLocations, tag) || tag
                              : isGenreCategory
                                ? `[${tag}]`
                                : tag

                        return (
                          <div
                            key={tag}
                            className={classnames(
                              selectorStyles.tag,
                              isGenre && selectorStyles.genreTag,
                              isWorkField && selectorStyles.workFieldTag,
                              isLocation && selectorStyles.locationTag
                            )}
                          >
                            <span>{label}</span>
                            <IconButton
                              label={`remove ${label}`}
                              onClick={() => removeFilter(tag)}
                            >
                              <MaskedIcon
                                src={clearSymbol}
                                className={selectorStyles.removeTagButton}
                                size={15}
                                color="black"
                              />
                            </IconButton>
                          </div>
                        )
                      })}
                      {selectedStatusFilters.map((statusFilter) => {
                        const [, statusValue] = statusFilter.split(":")
                        return (
                          <div
                            key={statusFilter}
                            className={selectorStyles.tag}
                          >
                            <span>{formatStatusLabel(statusValue)}</span>
                            <IconButton
                              label={`remove ${formatStatusLabel(statusValue)}`}
                              onClick={() => toggleStatusFilter(statusFilter)}
                            >
                              <MaskedIcon
                                src={checkboxXThin}
                                className={selectorStyles.removeTagButton}
                                size={16}
                                color="black"
                              />
                            </IconButton>
                          </div>
                        )
                      })}
                      {overIds.length > 0 && overLabel && (
                        <div className={selectorStyles.tag}>
                          <span>
                            over the {overLabelText(overLabel)} maximum
                          </span>
                          <IconButton
                            label={`remove over the ${overLabelText(overLabel)} maximum`}
                            onClick={clearOverFilter}
                          >
                            <MaskedIcon
                              src={checkboxXThin}
                              className={selectorStyles.removeTagButton}
                              size={16}
                              color="black"
                            />
                          </IconButton>
                        </div>
                      )}
                      {selectedPronouns.map((pronouns) => (
                        <div key={pronouns} className={selectorStyles.tag}>
                          <span>{pronouns}</span>
                          <IconButton
                            label={`remove ${pronouns}`}
                            onClick={() => togglePronounsFilter(pronouns)}
                          >
                            <MaskedIcon
                              src={checkboxXThin}
                              className={selectorStyles.removeTagButton}
                              size={16}
                              color="black"
                            />
                          </IconButton>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className={styles.controlSelectors}>
                  <StatusFilterSelector
                    selectedStatusFilters={selectedStatusFilters}
                    memberStatusFilters={memberStatusFilters}
                    adminStatusFilters={adminStatusFilters}
                    toggleStatusFilter={toggleStatusFilter}
                  />
                  <PronounsFilterSelector
                    availablePronouns={availablePronouns}
                    selectedPronouns={selectedPronouns}
                    togglePronounsFilter={togglePronounsFilter}
                  />
                  <PageSizeControl
                    pageSize={pageSize}
                    setPageSize={handlePageSizeChange}
                  />
                </div>
              </div>

              <div className={tableStyles.tableContainer}>
                <div
                  className={classnames(
                    tableStyles.tableHeader,
                    styles.tableHeader
                  )}
                >
                  {HEADERS.map((header) => (
                    <div
                      key={header.key}
                      className={classnames(
                        tableStyles.tableCell,
                        header.icon
                          ? tableStyles.headerIconCell
                          : tableStyles.headerCellWithSort
                      )}
                    >
                      {header.icon ? (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation()
                            handleCommentSort()
                          }}
                          className={tableStyles.sortIconButton}
                          aria-label="sort by comment"
                          aria-pressed={commentActive}
                        >
                          <MaskedIcon
                            src={commentIcon}
                            width={22}
                            height={22}
                            color={
                              commentActive ? "var(--fp-accent-text)" : "black"
                            }
                            alt=""
                          />
                        </button>
                      ) : header.sortable === false ? (
                        <span className={tableStyles.headerLabel}>
                          {header.label}
                        </span>
                      ) : (
                        <>
                          <span className={tableStyles.headerLabel}>
                            {header.label}
                          </span>
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation()
                              toggleSort(header.key as SortKey)
                            }}
                            className={tableStyles.sortIconButton}
                            aria-label={`sort by ${header.label}`}
                          >
                            <AdminSortIcon
                              active={sortKey === header.key}
                              direction={sortDirection}
                            />
                          </button>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <div className={tableStyles.tableBody}>
                  {pagedMembers.length === 0 && (
                    <div className={tableStyles.emptyState}>
                      no members found
                    </div>
                  )}
                  {pagedMembers.map((member) => {
                    const hasComment = !!(member.comment ?? "")

                    return (
                      <div
                        className={classnames(
                          tableStyles.tableRow,
                          styles.tableRow,
                          member.year_deceased != null && "deceased",
                          isLockedByOther(member) && [
                            tableStyles.tableRowLocked,
                            styles.tableRowLocked,
                          ]
                        )}
                        key={member.member_id}
                        onClick={() => void handleRowSelect(member.member_id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            void handleRowSelect(member.member_id)
                          }
                        }}
                      >
                        <div className={tableStyles.tableCell}>
                          {member.member_id}
                        </div>
                        <div className={tableStyles.tableCell}>
                          {member.profile_slug &&
                          PROFILE_STATUSES.includes(member.member_status) ? (
                            <Link
                              href={
                                (member.member_status === "admin_only"
                                  ? `/admin/p/${member.profile_slug}`
                                  : `/p/${member.profile_slug}`) as Route
                              }
                              className="clickLink"
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(event) => event.stopPropagation()}
                              onKeyDown={(event) => event.stopPropagation()}
                            >
                              {member.display_name ?? "-"}
                            </Link>
                          ) : (
                            (member.display_name ?? "-")
                          )}
                        </div>
                        <div className={tableStyles.tableCell}>
                          {member.name ?? "-"}
                        </div>
                        <div className={tableStyles.tableCell}>
                          {member.city ?? "-"}
                        </div>
                        <div className={tableStyles.tableCell}>
                          {member.country ?? "-"}
                        </div>
                        <div
                          className={classnames(
                            tableStyles.tableCell,
                            tableStyles.headerIconCell
                          )}
                        >
                          {hasComment ? (
                            <TableTooltip text={member.comment ?? ""} verbatim>
                              <Image
                                src={commentIcon}
                                alt="has comment"
                                width={22}
                                height={22}
                                className={tableStyles.commentIndicator}
                              />
                            </TableTooltip>
                          ) : null}
                        </div>
                        <div className={tableStyles.tableCell}>
                          <span className={styles.statusWithFlag}>
                            {formatStatusLabel(member.member_status)}
                            {member.invited && (
                              <AdminInfoBubble
                                variant="invited"
                                title={invitedNote(member) ?? undefined}
                              />
                            )}
                          </span>
                        </div>
                        <div className={tableStyles.tableCell}>
                          {member.locked_by && (
                            <TableTooltip text={member.locked_by} truncated>
                              {member.locked_by}
                            </TableTooltip>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <PaginationFooter
                pages={pages}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                pageSize={pageSize}
                onShowAll={() => handlePageSizeChange("all")}
              />
            </>
          )}

          <Flash flash={flash} onClear={clearFlash} />
        </div>
      </LockCheckProvider>
    </LockRefusalProvider>
  )
}

export default AdminMembersTable

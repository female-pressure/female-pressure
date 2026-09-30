"use client"

import classnames from "classnames"
import Link from "next/link"
import type { Route } from "next"
import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"

import type { AdminMemberSearchOption } from "@/interfaces/models/search"
import SearchInput from "@/components/search/SearchInput"
import { buildUrl } from "@/lib/app"
import { useClickOutside } from "@/hooks/useClickOutside"
import styles from "./MemberSearchField.module.scss"

type Props = {
  value: string
  selectedMember: AdminMemberSearchOption | null
  onChange: (value: string) => void
  onSelect: (member: AdminMemberSearchOption) => void
  onClearSelection: () => void
  id?: string
  name?: string
  placeholder?: string
  error?: boolean
  // the id of the message under the field, see fieldAria
  errorId?: string
  // node overlaid on the field's right border (e.g. an add button)
  trailing?: ReactNode
  // bump this to force a search of the current value and open the dropdown
  // even when the field is not focused (e.g. after a soundcloud fetch fills
  // the name). left undefined by callers that don't need it.
  searchToken?: number
  clearable?: boolean
}

const MemberSearchField = ({
  value,
  selectedMember,
  onChange,
  onSelect,
  onClearSelection,
  id = "recording_artist",
  name = "recording_artist",
  placeholder = "search members or enter an artist name",
  trailing,
  error = false,
  errorId,
  searchToken,
  clearable,
}: Props) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const requestRef = useRef<AbortController | null>(null)
  const focusedRef = useRef(false)
  const lastSearchTokenRef = useRef(searchToken)
  const [results, setResults] = useState<AdminMemberSearchOption[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [searchFailed, setSearchFailed] = useState(false)

  useEffect(() => {
    const term = value.trim()
    requestRef.current?.abort()

    const triggered =
      searchToken !== undefined && searchToken !== lastSearchTokenRef.current
    if (triggered) {
      lastSearchTokenRef.current = searchToken
    }

    if (
      term.length < 1 ||
      selectedMember ||
      (!focusedRef.current && !triggered)
    ) {
      setResults([])
      setIsLoading(false)
      setIsOpen(false)
      return
    }

    const controller = new AbortController()
    requestRef.current = controller
    setIsLoading(true)
    setIsOpen(true)

    const timeout = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/admin/member-search?term=${encodeURIComponent(term)}`,
          { signal: controller.signal }
        )
        // the status is checked before the body is read: a failing route can
        // answer with something that is not json, and an empty result list
        // would then be shown as "no matching members", which is a different
        // and untrue statement.
        if (!response.ok) {
          setResults([])
          setSearchFailed(true)
          return
        }
        const data = (await response.json()) as {
          results?: AdminMemberSearchOption[]
        }
        setResults(data.results ?? [])
        setSearchFailed(false)
        setActiveIndex(0)
      } catch (error) {
        if (!(error instanceof Error && error.name === "AbortError")) {
          setResults([])
          setSearchFailed(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }, 250)

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [selectedMember, value, searchToken])

  useClickOutside([containerRef], [() => setIsOpen(false)], [isOpen])

  const selectMember = (member: AdminMemberSearchOption) => {
    onSelect(member)
    setResults([])
    setIsOpen(false)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isOpen) {
      return
    }
    if (event.key === "Escape") {
      setIsOpen(false)
      return
    }
    if (results.length === 0) {
      return
    }
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((current) => Math.min(current + 1, results.length - 1))
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((current) => Math.max(current - 1, 0))
    } else if (event.key === "Enter") {
      event.preventDefault()
      selectMember(results[activeIndex])
    }
  }

  return (
    <div
      ref={containerRef}
      className={styles.memberSearch}
      onKeyDown={handleKeyDown}
    >
      <div
        className={classnames(styles.searchControl, {
          [styles.searchControlWithTrailing]: !!trailing,
          [styles.searchControlError]: error,
        })}
      >
        <SearchInput
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => {
            focusedRef.current = true
          }}
          onBlur={() => {
            focusedRef.current = false
          }}
          placeholder={placeholder}
          type="full-width"
          error={error}
          errorId={errorId}
          clearable={clearable}
        />
      </div>

      {trailing && <div className={styles.trailing}>{trailing}</div>}

      {selectedMember && (
        <div className={styles.selectedMember}>
          linked member:{" "}
          <Link
            className="clickLink"
            href={`/p/${selectedMember.slug}` as Route}
            title={buildUrl(`p/${selectedMember.slug}`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {selectedMember.display_name}
          </Link>
          <button
            type="button"
            className={styles.unlink}
            onClick={onClearSelection}
          >
            unlink
          </button>
        </div>
      )}

      {isOpen && !selectedMember && (
        <div className={styles.dropdown}>
          {isLoading ? (
            <div className={styles.status}>searching…</div>
          ) : searchFailed ? (
            <div className={styles.status}>
              the member search is not available right now
            </div>
          ) : results.length === 0 ? (
            <div className={styles.status}>no matching members</div>
          ) : (
            results.map((member, index) => (
              <button
                key={member.member_id}
                type="button"
                className={index === activeIndex ? styles.active : undefined}
                onMouseDown={(event) => {
                  event.preventDefault()
                  selectMember(member)
                }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <span>{member.display_name}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default MemberSearchField

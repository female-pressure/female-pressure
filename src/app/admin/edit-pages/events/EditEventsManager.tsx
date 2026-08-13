"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import type Events from "@/interfaces/models/events"
import EditEventsForm from "./EditEventsForm"
import ConfirmModal from "@/components/shared/ConfirmModal"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import SearchInput from "@/components/search/SearchInput"
import PageSizeControl from "@/components/admin/PageSizeControl"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import type { PageSize } from "@/interfaces/models/search"
import { buildUrl } from "@/lib/app"
import { COMING_SOON_INFO, COMING_SOON_LABEL } from "@/lib/events"
import styles from "./events.module.scss"

type Props = {
  events: Events[]
  intros: string[]
  connectors: string[]
}

const eventKey = (event: Pick<Events, "date" | "event" | "location">) =>
  `${event.date.slice(0, 10)}\u0000${event.event}\u0000${event.location}`

const eventMatchesTerm = (event: Events, term: string) =>
  event.event.toLowerCase().includes(term) ||
  event.location.toLowerCase().includes(term) ||
  (event.city ?? "").toLowerCase().includes(term) ||
  event.lineup.some((artist) => artist.artist.toLowerCase().includes(term))

const EditEventsManager = ({ events, intros, connectors }: Props) => {
  const router = useRouter()
  const { flash, clearFlash, showSuccess } = useFlash()
  const [items, setItems] = useState(events)
  const [eventToEdit, setEventToEdit] = useState<Events | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [eventToDelete, setEventToDelete] = useState<Events | null>(null)
  const [showPastEvents, setShowPastEvents] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [toggleBeforeSearch, setToggleBeforeSearch] = useState(false)
  const [pageSize, setPageSize] = useState<PageSize>(10)
  const [currentPage, setCurrentPage] = useState(0)
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const [highlightKey, setHighlightKey] = useState<string | null>(null)
  const highlightRowRef = useRef<HTMLDivElement>(null)
  const eventSectionRef = useRef<HTMLElement>(null)

  const handlePageSizeChange = (nextPageSize: PageSize) => {
    setPageSize(nextPageSize)
    setCurrentPage(0)
  }

  const handleSearchChange = (value: string) => {
    const wasActive = searchTerm.trim() !== ""
    const isActive = value.trim() !== ""
    // search reaches past events: on activating a search, remember the current
    // toggle and reveal past events so matches aren't hidden; on clearing it,
    // restore the toggle to what it was before the search
    if (!wasActive && isActive) {
      setToggleBeforeSearch(showPastEvents)
      setShowPastEvents(true)
    } else if (wasActive && !isActive) {
      setShowPastEvents(toggleBeforeSearch)
    }
    setSearchTerm(value)
    setCurrentPage(0)
  }

  const handlePagerChange = (page: number) => {
    setCurrentPage(page)
    requestAnimationFrame(() => {
      eventSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    })
  }

  useEffect(() => {
    setItems(events)
  }, [events])

  const handleEdit = (event: Events) => {
    setDeleteError(null)
    setEventToEdit(event)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  const requestDelete = (event: Events) => {
    setDeleteError(null)
    setEventToDelete(event)
  }

  const confirmDelete = async () => {
    if (!eventToDelete) {
      return
    }
    const key = eventKey(eventToDelete)
    setDeletingKey(key)
    setDeleteError(null)

    try {
      const response = await fetch("/api/admin/events", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: eventToDelete.date.slice(0, 10),
          event: eventToDelete.event,
          location: eventToDelete.location,
        }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setDeleteError(data.error ?? "failed to delete event")
        return
      }

      setItems((current) => current.filter((item) => eventKey(item) !== key))
      if (eventToEdit && eventKey(eventToEdit) === key) {
        setEventToEdit(null)
      }
      setEventToDelete(null)
      showSuccess("event deleted")
      router.refresh()
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : "failed to delete event"
      )
    } finally {
      setDeletingKey(null)
    }
  }

  const today = new Date().toISOString().slice(0, 10)

  const sortedEvents = [...items].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0
  )
  const upcomingEvents = sortedEvents.filter((event) => event.date >= today)
  const hasPastEvents = sortedEvents.length > upcomingEvents.length
  const baseEvents = showPastEvents ? sortedEvents : upcomingEvents
  const searchTermLower = searchTerm.trim().toLowerCase()
  const displayEvents =
    searchTermLower === ""
      ? baseEvents
      : baseEvents.filter((event) => eventMatchesTerm(event, searchTermLower))

  const pages =
    pageSize === "all" ? 0 : Math.ceil(displayEvents.length / pageSize)
  const pagedEvents =
    pageSize === "all"
      ? displayEvents
      : displayEvents.slice(
          currentPage * pageSize,
          currentPage * pageSize + pageSize
        )

  useEffect(() => {
    if (pages > 0 && currentPage > pages - 1) {
      setCurrentPage(pages - 1)
    }
  }, [currentPage, pages])

  // after a save, once the refreshed event is in the list, page to it and
  // highlight it so a just-saved (possibly past) event is never lost from view.
  useEffect(() => {
    if (!justSavedKey) {
      return
    }
    const index = displayEvents.findIndex(
      (event) => eventKey(event) === justSavedKey
    )
    if (index === -1) {
      return
    }
    if (pageSize !== "all") {
      setCurrentPage(Math.floor(index / pageSize))
    }
    setHighlightKey(justSavedKey)
    setJustSavedKey(null)
  }, [displayEvents, justSavedKey, pageSize])

  useEffect(() => {
    if (!highlightKey) {
      return
    }
    const frame = requestAnimationFrame(() => {
      highlightRowRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      })
    })
    const timer = setTimeout(() => setHighlightKey(null), 3000)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [highlightKey])

  const renderEventRows = (eventsToRender: Events[]) =>
    eventsToRender.map((event) => {
      const key = eventKey(event)
      const isEditing =
        !!eventToEdit && eventKey(eventToEdit) === eventKey(event)

      const isHighlight = highlightKey === key

      return (
        <div
          key={key}
          ref={isHighlight ? highlightRowRef : undefined}
          className={`${styles.eventTableRow} ${
            isEditing ? styles.eventTableRowEditing : ""
          } ${isHighlight ? styles.eventTableRowHighlight : ""}`}
        >
          <span className={styles.eventDate}>{event.date.slice(0, 10)}</span>
          <div className={styles.eventData}>
            <p>
              {event.event} @{" "}
              {event.loc_link ? (
                <Link
                  className="clickLink"
                  href={event.loc_link as Route}
                  title={event.loc_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {event.location}
                </Link>
              ) : (
                event.location
              )}
              {event.city ? `, ${event.city}` : null}
            </p>
            <p>
              [{event.start_word}{" "}
              {event.lineup.map((artist, index) => (
                <span key={`${artist.artist}-${index}`}>
                  {artist.slug ? (
                    <Link
                      className="clickLink"
                      href={`/p/${artist.slug}` as Route}
                      title={buildUrl(`p/${artist.slug}`)}
                    >
                      {artist.artist}
                    </Link>
                  ) : (
                    artist.artist
                  )}
                  {artist.delimiter}
                </span>
              ))}
              ]
            </p>
            {event.info === COMING_SOON_INFO ? (
              <p>{COMING_SOON_LABEL}</p>
            ) : event.info ? (
              <p>
                more info at:{" "}
                {event.info_link ? (
                  <Link
                    className="clickLink"
                    href={event.info_link as Route}
                    title={event.info_link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {event.info}
                  </Link>
                ) : (
                  event.info
                )}
              </p>
            ) : null}
          </div>
          <span className={styles.eventActions}>
            <button type="button" onClick={() => handleEdit(event)}>
              edit
            </button>
            <button type="button" onClick={() => requestDelete(event)}>
              delete
            </button>
          </span>
        </div>
      )
    })

  return (
    <>
      <div>
        <EditEventsForm
          intros={intros}
          connectors={connectors}
          eventToEdit={eventToEdit}
          onCancelEdit={() => setEventToEdit(null)}
          onSaved={(saved) => {
            setEventToEdit(null)
            setSearchTerm("")
            if (saved.date.slice(0, 10) < today) {
              setShowPastEvents(true)
            }
            setJustSavedKey(eventKey(saved))
          }}
        />
      </div>

      <section ref={eventSectionRef} className={styles.eventSection}>
        <Flash flash={flash} onClear={clearFlash} />
        <h2>{showPastEvents ? "all events" : "next events"}</h2>
        <div className={styles.searchRow}>
          <div className={styles.searchControl}>
            <SearchInput
              type="full-width"
              placeholder="search events by title, location, city or artist…"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </div>
          {searchTerm.trim() !== "" && (
            <div className={styles.searchCount}>
              showing {displayEvents.length} of {baseEvents.length}
            </div>
          )}
        </div>
        <PageSizeControl
          pageSize={pageSize}
          setPageSize={handlePageSizeChange}
          className={styles.pageSizeControlSpacing}
        />
        <div className={styles.eventTable}>
          {displayEvents.length > 0 ? (
            renderEventRows(pagedEvents)
          ) : (
            <div className={styles.emptyEventRow}>
              {searchTerm.trim() !== ""
                ? "no matching events…"
                : "nothing coming up..."}
            </div>
          )}
        </div>
        <PaginationFooter
          pages={pages}
          currentPage={currentPage}
          setCurrentPage={handlePagerChange}
          pageSize={pageSize}
          scrollToTopOnChange={false}
          onShowAll={() => {
            setCurrentPage(0)
            handlePageSizeChange("all")
          }}
        />
        {hasPastEvents && (
          <button
            type="button"
            className={styles.pastEventsButton}
            onClick={() => {
              setShowPastEvents((current) => !current)
              setCurrentPage(0)
            }}
          >
            {showPastEvents ? "hide past events" : "show past events"}
          </button>
        )}
      </section>

      {eventToDelete && (
        <ConfirmModal
          heading="delete event?"
          confirmLabel={deletingKey ? "deleting…" : "delete event"}
          error={deleteError}
          busy={deletingKey !== null}
          onConfirm={confirmDelete}
          onCancel={() => {
            setEventToDelete(null)
            setDeleteError(null)
          }}
        >
          this will permanently remove {eventToDelete.event} at{" "}
          {eventToDelete.location} on {eventToDelete.date.slice(0, 10)}.
        </ConfirmModal>
      )}
    </>
  )
}

export default EditEventsManager

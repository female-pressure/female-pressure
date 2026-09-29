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
import { useHighlightRow } from "@/hooks/useHighlightRow"
import { scrollToRef } from "@/lib/scroll"
import { useRowDelete } from "@/hooks/useRowDelete"
import { deleteJson } from "@/lib/http"
import SearchInput from "@/components/search/SearchInput"
import PageSizeControl from "@/components/admin/PageSizeControl"
import { PaginationFooter } from "@/components/admin/PaginationFooter"
import type { PageSize } from "@/interfaces/models/search"
import { buildUrl } from "@/lib/app"
import { COMING_SOON_INFO, COMING_SOON_LABEL } from "@/lib/events"
import { eventMatcher } from "@/lib/search"
import styles from "./events.module.scss"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

type Props = {
  events: Events[]
  intros: string[]
  connectors: string[]
  // set from ?term=, so a deep link can open the page already filtered
  initialSearchTerm?: string
  mediaDomains: MediaDomain[]
}

const eventKey = (event: Pick<Events, "date" | "event" | "location">) =>
  `${event.date.slice(0, 10)}\u0000${event.event}\u0000${event.location}`

const EditEventsManager = ({
  events,
  intros,
  connectors,
  initialSearchTerm = "",
  mediaDomains,
}: Props) => {
  const router = useRouter()
  const { flash, clearFlash, deleteSuccess } = useFlash()
  const [items, setItems] = useState(events)
  const [eventToEdit, setEventToEdit] = useState<Events | null>(null)
  const {
    itemToDelete: eventToDelete,
    deletingKey,
    deleteError,
    clearDeleteError,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useRowDelete<Events>({
    keyOf: eventKey,
    request: (item) =>
      deleteJson("/api/admin/events", {
        date: item.date.slice(0, 10),
        event: item.event,
        location: item.location,
      }),
    onDeleted: (item) => {
      const key = eventKey(item)
      setItems((current) => current.filter((row) => eventKey(row) !== key))
      if (eventToEdit && eventKey(eventToEdit) === key) {
        setEventToEdit(null)
      }
      deleteSuccess("event deleted")
      router.refresh()
    },
    errorMessage: "failed to delete event",
  })
  // an event arriving from ?term= is usually a past one, so a seeded search
  // starts with past events revealed, exactly as typing the term would
  const [showPastEvents, setShowPastEvents] = useState(
    initialSearchTerm.trim() !== ""
  )
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm)
  const [toggleBeforeSearch, setToggleBeforeSearch] = useState(false)
  const [pageSize, setPageSize] = useState<PageSize>(10)
  const [currentPage, setCurrentPage] = useState(0)
  const [justSavedKey, setJustSavedKey] = useState<string | null>(null)
  const { highlightKey, setHighlightKey, highlightRowRef } = useHighlightRow()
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
    scrollToRef(eventSectionRef)
  }

  useEffect(() => {
    setItems(events)
  }, [events])

  const handleEdit = (event: Events) => {
    clearDeleteError()
    setEventToEdit(event)
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    })
  }

  const today = new Date().toISOString().slice(0, 10)

  const sortedEvents = [...items].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : 0
  )
  const upcomingEvents = sortedEvents.filter((event) => event.date >= today)
  const hasPastEvents = sortedEvents.length > upcomingEvents.length
  const baseEvents = showPastEvents ? sortedEvents : upcomingEvents
  const trimmedSearch = searchTerm.trim()
  const displayEvents =
    trimmedSearch === ""
      ? baseEvents
      : baseEvents.filter(eventMatcher(trimmedSearch))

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
          mediaDomains={mediaDomains}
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
          onCancel={cancelDelete}
        >
          this will permanently remove {eventToDelete.event} at{" "}
          {eventToDelete.location} on {eventToDelete.date.slice(0, 10)}
        </ConfirmModal>
      )}
    </>
  )
}

export default EditEventsManager

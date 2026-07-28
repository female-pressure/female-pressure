"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import type Events from "@/interfaces/models/events"
import EditEventsForm from "./EditEventsForm"
import ConfirmModal from "@/components/shared/ConfirmModal"
import { buildUrl } from "@/lib/app"
import styles from "./events.module.scss"

type Props = {
  events: Events[]
  intros: string[]
  connectors: string[]
}

const eventKey = (event: Events) =>
  `${event.date.slice(0, 10)}\u0000${event.event}\u0000${event.location}`

const EditEventsManager = ({ events, intros, connectors }: Props) => {
  const router = useRouter()
  const editorRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState(events)
  const [eventToEdit, setEventToEdit] = useState<Events | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [eventToDelete, setEventToDelete] = useState<Events | null>(null)
  const [showPastEvents, setShowPastEvents] = useState(false)

  useEffect(() => {
    setItems(events)
  }, [events])

  const handleEdit = (event: Events) => {
    setDeleteError(null)
    setEventToEdit(event)
    requestAnimationFrame(() => {
      editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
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
  const currentEvents = items.filter((event) => event.date >= today)
  const pastEvents = items.filter((event) => event.date < today).reverse()

  const renderEventRows = (eventsToRender: Events[]) =>
    eventsToRender.map((event) => {
      const key = eventKey(event)
      const isEditing =
        !!eventToEdit && eventKey(eventToEdit) === eventKey(event)

      return (
        <div
          key={key}
          className={`${styles.eventTableRow} ${
            isEditing ? styles.eventTableRowEditing : ""
          }`}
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
            {event.info && (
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
            )}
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
      <div ref={editorRef}>
        <EditEventsForm
          intros={intros}
          connectors={connectors}
          eventToEdit={eventToEdit}
          onCancelEdit={() => setEventToEdit(null)}
          onSaved={() => setEventToEdit(null)}
        />
      </div>

      <section className={styles.eventSection}>
        <h2>next events</h2>
        <div className={styles.eventTable}>
          {currentEvents.length > 0 ? (
            renderEventRows(currentEvents)
          ) : (
            <div className={styles.emptyEventRow}>nothing coming up...</div>
          )}
          {showPastEvents && renderEventRows(pastEvents)}
        </div>
        {pastEvents.length > 0 && (
          <button
            type="button"
            className={styles.pastEventsButton}
            onClick={() => setShowPastEvents((current) => !current)}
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

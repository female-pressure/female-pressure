"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import type Events from "@/interfaces/models/events"
import AdminEventForm from "./AdminEventForm"
import styles from "./page.module.scss"

type Props = {
  events: Events[]
  intros: string[]
  connectors: string[]
}

const eventKey = (event: Events) =>
  `${event.date.slice(0, 10)}\u0000${event.event}\u0000${event.location}`

const AdminEventManager = ({ events, intros, connectors }: Props) => {
  const router = useRouter()
  const editorRef = useRef<HTMLDivElement>(null)
  const [items, setItems] = useState(events)
  const [eventToEdit, setEventToEdit] = useState<Events | null>(null)
  const [deletingKey, setDeletingKey] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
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

  const handleDelete = async (event: Events) => {
    if (
      !window.confirm(
        `delete ${event.event} at ${event.location} on ${event.date.slice(0, 10)}?`
      )
    ) {
      return
    }

    const key = eventKey(event)
    setDeletingKey(key)
    setDeleteError(null)

    try {
      const response = await fetch("/api/admin/events", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: event.date.slice(0, 10),
          event: event.event,
          location: event.location,
        }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        throw new Error(data.error ?? "failed to delete event")
      }

      setItems((current) => current.filter((item) => eventKey(item) !== key))
      if (eventToEdit && eventKey(eventToEdit) === key) {
        setEventToEdit(null)
      }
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
            <button
              type="button"
              onClick={() => handleDelete(event)}
              disabled={deletingKey === key}
            >
              {deletingKey === key ? "deleting…" : "delete"}
            </button>
          </span>
        </div>
      )
    })

  return (
    <>
      <div ref={editorRef}>
        <AdminEventForm
          intros={intros}
          connectors={connectors}
          eventToEdit={eventToEdit}
          onCancelEdit={() => setEventToEdit(null)}
          onSaved={() => setEventToEdit(null)}
        />
      </div>

      <section className={styles.eventSection}>
        <h2>current &amp; upcoming events</h2>
        <div className={styles.eventTable}>
          {currentEvents.length > 0 ? (
            renderEventRows(currentEvents)
          ) : (
            <div className={styles.emptyEventRow}>no current events</div>
          )}
          {showPastEvents && renderEventRows(pastEvents)}
        </div>
        {deleteError && <p className={styles.deleteError}>{deleteError}</p>}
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
    </>
  )
}

export default AdminEventManager

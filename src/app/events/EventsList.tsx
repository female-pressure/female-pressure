"use client"

import React, { useState } from "react"
import Link from "next/link"
import type { Route } from "next"

import { formatDate } from "@/lib/timeFormat"
import { buildUrl } from "@/lib/app"
import type Events from "@/interfaces/models/events"
import styles from "./events.module.scss"

const eventKey = (event: Events) =>
  `${event.date} ${event.event} ${event.location}`

const EventsList = ({ events }: { events: Events[] }) => {
  const [showPast, setShowPast] = useState(false)

  const today = new Date().toISOString().slice(0, 10)
  const upcoming = events.filter((event) => event.date >= today)
  const past = events.filter((event) => event.date < today).reverse()

  const renderEvent = (item: Events) => (
    <div className={styles.eventItem} key={eventKey(item)}>
      <div>
        <p className={styles.eventDate}>{formatDate(new Date(item.date))}</p>
      </div>
      <div className={styles.eventContent}>
        <p className={styles.eventTitle}>
          {item.event} @{" "}
          {item.loc_link ? (
            <Link
              className="clickLink"
              href={item.loc_link as Route}
              title={item.loc_link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.location}
            </Link>
          ) : (
            item.location
          )}
          {item.city ? `, ${item.city}` : null}
        </p>
        <p className={styles.eventDescription}>
          [{item.start_word}{" "}
          {item.lineup.map((artist, index) => (
            <React.Fragment key={`${artist.artist}-${index}`}>
              <Link
                className="clickLink"
                href={`/p/${artist.slug}` as Route}
                title={buildUrl(`p/${artist.slug}`)}
              >
                {artist.artist}
              </Link>
              {artist.delimiter}
            </React.Fragment>
          ))}
          ]
        </p>
        <p className={styles.eventInfo}>
          more info at:{" "}
          {item.info_link ? (
            <Link
              className="clickLink"
              href={item.info_link as Route}
              title={item.info_link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.info}
            </Link>
          ) : (
            item.info
          )}
        </p>
      </div>
    </div>
  )

  return (
    <>
      <div>
        {upcoming.length > 0 ? (
          upcoming.map(renderEvent)
        ) : (
          <p>no upcoming events</p>
        )}
        {showPast && past.map(renderEvent)}
      </div>
      {past.length > 0 && (
        <button
          type="button"
          className={styles.pastEventsButton}
          onClick={() => setShowPast((current) => !current)}
        >
          {showPast ? "hide past events" : "show past events"}
        </button>
      )}
    </>
  )
}

export default EventsList

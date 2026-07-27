import { connection } from "next/server"
import React from "react"
import Link from "next/link"

import { formatDate } from "@/lib/timeFormat"
import { getEvents } from "@/db/models/eventsModel"
import styles from "./events.module.scss"
import type { Route } from "next"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "next events",
  description: "info about the next female:pressure events.",
})

const EventsPage = async () => {
  await connection()
  const events = await getEvents()

  return (
    <>
      <h1>next events</h1>
      <div className="contentWidth">
        <div className={styles.eventWrapper}>
          {events.map((item, index) => (
            <div className={styles.eventItem} key={index}>
              <div>
                <p className={styles.eventDate}>
                  {formatDate(new Date(item.date))}
                </p>
              </div>
              <div className={styles.eventContent}>
                <p className={styles.eventTitle}>
                  {item.event} @{" "}
                  {item.loc_link ? (
                    <Link
                      className="clickLink"
                      href={item.loc_link as Route}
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
                    <React.Fragment key={index}>
                      <Link
                        key={index}
                        className="clickLink"
                        href={`/p/${artist.slug}`}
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
          ))}
        </div>
        <p style={{ marginTop: "40px" }}>
          we have{" "}
          <Link className="clickLink" href="/event-guidelines">
            event guidelines
          </Link>{" "}
          for members and collaborators who want to organize female:pressure
          events.
        </p>
      </div>
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default EventsPage

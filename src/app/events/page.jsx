import React from "react"
import Link from "next/link"
import Image from "next/image"
import { getEvents } from "@/db/models/eventsModel"
import styles from "./events.module.scss"
import "../globals.scss"
export const dynamic = "force-dynamic"

const EventsPage = async () => {
  const events = await getEvents()

  return (
    <section>
      <h1>next events</h1>
      <div className={styles.eventWrapper}>
        {events.map((item, index) => (
          <div className={styles.eventItem} key={index}>
            <div>
              <p className={styles.eventDate}>
                {new Date(item.date).toISOString().split("T")[0]}
              </p>
            </div>
            <div className={styles.eventContent}>
              <p className={styles.eventTitle}>
                {item.event} @{" "}
                <Link
                  className="clickLink"
                  href={item.loc_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.location}
                </Link>
                {item.city ? `, ${item.city}` : null}
              </p>
              <p className={styles.eventDescription}>
                [{item.start_word}
                {item.lineup.map((artist) => {
                  return (
                    <>
                      <Link
                        className="clickLink"
                        href={`/members/${artist.member_id}`}
                      >
                        {artist.artist}
                      </Link>{" "}
                      {artist.delimiter}
                    </>
                  )
                })}
                ]
              </p>
              <p className={styles.eventInfo}>
                more info at:{" "}
                <Link
                  className="clickLink"
                  href={item.info_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.info}
                </Link>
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
    </section>
  )
}

export default EventsPage

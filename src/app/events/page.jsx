import React from "react"
import Link from "next/link"
import Image from "next/image"
import { getEvents } from "@/db/models/eventsModel"
import styles from "./events.module.scss"
//import type Events from "../../interfaces/models/events"

export const dynamic = "force-dynamic"

const EventsPage = async () => {
  const events = await getEvents()
  const data = events[0]

  console.log("events test", data)

  return (
    <section>
      <h1>events</h1>
      <h2 style={{ fontWeight: "400" }}>next female:pressure events</h2>
      <div className={styles.eventWrapper}>
        {data.events.map((item, index) => (
          <div className={styles.eventItem} key={index}>
            <div className={styles.eventDate}>
              <p>{item.date}</p>
            </div>
            <div className={styles.eventContent}>
              <p className={styles.eventTitle}>
                {item.event} @ {item.location}{" "}
                {item.city ? ` ,${item.city}` : null}
              </p>
              <p className={styles.eventDescription}>{item.info}</p>
              <p className={styles.eventInfo}>
                more info at: <Link href={item.info_link}>{item.info}</Link>
              </p>
            </div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: "40px" }}>
        we have <Link href="/event-guidelines">event guidelines</Link> for
        members and collaborators who want to organize female:pressure events.
      </p>
    </section>
  )
}

export default EventsPage

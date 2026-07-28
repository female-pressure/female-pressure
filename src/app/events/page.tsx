import { connection } from "next/server"
import Link from "next/link"

import { getEvents } from "@/db/models/eventsModel"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import EventsList from "./EventsList"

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
        <EventsList events={events} />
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

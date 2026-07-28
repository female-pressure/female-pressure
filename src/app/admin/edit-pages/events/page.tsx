import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { getEventFormOptions, getEvents } from "@/db/models/eventsModel"
import EditEventsManager from "./EditEventsManager"

export const metadata: Metadata = GenerateMetaData({
  title: "admin events",
  description: "edit events page",
})

export default async function AdminEditPagesEventsPage() {
  await connection()
  const [{ intros, connectors }, events] = await Promise.all([
    getEventFormOptions(),
    getEvents(),
  ])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit events</h1>
      <EditEventsManager
        events={events}
        intros={intros}
        connectors={connectors}
      />
    </>
  )
}

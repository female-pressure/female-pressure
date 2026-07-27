import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { getEventFormOptions, getEvents } from "@/db/models/eventsModel"
import AdminEventManager from "./AdminEventManager"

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
      <h1>admin next events</h1>
      <AdminEventManager
        events={events}
        intros={intros}
        connectors={connectors}
      />
    </>
  )
}

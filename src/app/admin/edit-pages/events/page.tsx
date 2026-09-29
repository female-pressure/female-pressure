import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { getEventFormOptions, getEvents } from "@/db/models/eventsModel"
import EditEventsManager from "./EditEventsManager"
import { getMediaDomains } from "@/db/models/mediaModel"

export const metadata: Metadata = GenerateMetaData({
  title: "edit events",
  description: "edit events page",
})

// ?term= seeds the search box, so the link check page can send an admin
// straight to the event a broken link sits on
type Props = {
  searchParams: Promise<{ term?: string }>
}

export default async function AdminEditPagesEventsPage({
  searchParams,
}: Props) {
  await connection()
  const { term } = await searchParams
  const [{ intros, connectors }, events, mediaDomains] = await Promise.all([
    getEventFormOptions(),
    getEvents({ withVersion: true }),
    getMediaDomains(),
  ])

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit events</h1>
      <EditEventsManager
        key={term ?? ""}
        events={events}
        intros={intros}
        connectors={connectors}
        initialSearchTerm={term ?? ""}
        mediaDomains={mediaDomains}
      />
    </>
  )
}

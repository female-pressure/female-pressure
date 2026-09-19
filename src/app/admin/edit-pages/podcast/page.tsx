import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { podcastItems } from "@/db/models/podcastModel"
import EditPodcastManager from "./EditPodcastManager"

export const metadata: Metadata = GenerateMetaData({
  title: "edit podcasts",
  description: "edit podcast page",
})

// ?term= seeds the search box, so the link check page can send an admin
// straight to the episode a broken link sits on ["#12" finds episode 12]
type Props = {
  searchParams: Promise<{ term?: string }>
}

export default async function AdminEditPagesPodcastPage({
  searchParams,
}: Props) {
  await connection()
  const { term } = await searchParams
  const podcasts = await podcastItems({ withVersion: true })

  return (
    <>
      <ScrollToTopOnMount />
      <div className="contentWidth">
        <h1>edit podcasts</h1>
        <EditPodcastManager
          key={term ?? ""}
          podcasts={podcasts}
          initialSearchTerm={term ?? ""}
        />
      </div>
    </>
  )
}

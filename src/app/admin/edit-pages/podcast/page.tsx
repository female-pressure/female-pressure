import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { podcastItems } from "@/db/models/podcastModel"
import AdminPodcastManager from "./AdminPodcastManager"

export const metadata: Metadata = GenerateMetaData({
  title: "admin podcasts",
  description: "edit podcast page",
})

export default async function AdminEditPagesPodcastPage() {
  await connection()
  const podcasts = await podcastItems()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>admin podcast</h1>
      <AdminPodcastManager podcasts={podcasts} />
    </>
  )
}

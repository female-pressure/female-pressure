import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { musicGenreCatalog } from "@/db/models/fieldsGenresModel"
import MusicGenresManager from "./MusicGenresManager"

export const metadata: Metadata = GenerateMetaData({
  title: "edit music genres",
  description: "edit music genres catalog",
})

export default async function AdminEditCatalogsMusicGenresPage() {
  await connection()
  const categories = await musicGenreCatalog()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit music genres</h1>
      <MusicGenresManager categories={categories} />
    </>
  )
}

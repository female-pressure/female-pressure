import { connection } from "next/server"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { projectsAdminItems } from "@/db/models/projectsModel"
import EditProjectsManager from "./EditProjectsManager"

export const metadata: Metadata = GenerateMetaData({
  title: "edit projects page",
  description: "edit projects page",
})

export default async function AdminEditPagesProjectsPage() {
  await connection()
  const projects = await projectsAdminItems()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>edit projects page</h1>
      <EditProjectsManager projects={projects} />
    </>
  )
}

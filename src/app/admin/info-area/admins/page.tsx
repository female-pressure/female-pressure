import type { Metadata } from "next"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import AdminsTable from "./AdminsTable"
import { fetchAdminsByRole } from "@/db/models/adminInfoModel"

export const metadata: Metadata = GenerateMetaData({
  title: "admins",
  description: "list of all admins",
})

interface Props {
  searchParams: Promise<{ role?: string }>
}

export default async function AdminsPage({ searchParams }: Props) {
  const admins = await fetchAdminsByRole()
  const { role } = await searchParams
  const initialRole = role ?? "all"

  return (
    <>
      <ScrollToTopOnMount />
      <h1>admins</h1>
      <AdminsTable admins={admins} initialRole={initialRole} />
    </>
  )
}

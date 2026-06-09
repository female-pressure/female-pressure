import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import { fetchDeceasedMembers } from "@/db/models/adminInfoModel"
import DeceasedMembersTable from "./DeceasedMembersTable"

export const metadata: Metadata = GenerateMetaData({
  title: "deceased members",
  description: "list of deceased members",
})

export default async function DeceasedMembersPage() {
  const members = await fetchDeceasedMembers()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>deceased members</h1>
      <DeceasedMembersTable members={members} />
    </>
  )
}

import type { Metadata } from "next"
import { connection } from "next/server"

import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import InviteAdminOnlyForm from "./InviteAdminOnlyForm"

export const metadata: Metadata = GenerateMetaData({
  title: "invite admin_only",
})

const InviteAdminOnlyPage = async () => {
  await connection()
  return (
    <>
      <ScrollToTopOnMount />
      <h1>invite admin_only member</h1>
      <InviteAdminOnlyForm />
    </>
  )
}

export default InviteAdminOnlyPage

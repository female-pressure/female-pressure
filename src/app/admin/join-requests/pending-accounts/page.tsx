import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import React from "react"
import PendingAccountsTable from "./PendingAccountsTable"
import PendingAccountCards from "./PendingAccountCards"
import headerStyles from "@/components/header/Header.module.scss"
import { fetchPendingAccounts } from "@/db/models/memberApplicationModel"
import { auth } from "@/lib/auth-server"
import { canRevokeApproval } from "@/lib/auth-plugin"

export const metadata: Metadata = GenerateMetaData({
  title: "pending accounts",
  description: "view pending member accounts",
})

export default async function PendingAccountsPage() {
  const [pendingAccounts, session] = await Promise.all([
    fetchPendingAccounts(),
    auth(),
  ])
  const canRevoke = canRevokeApproval(session?.user?.role)

  return (
    <>
      <ScrollToTopOnMount />
      <h1>pending accounts</h1>
      <div className={headerStyles.desktopOnly}>
        <PendingAccountsTable
          accounts={pendingAccounts}
          canRevoke={canRevoke}
          adminMemberId={
            session?.user?.memberId ? String(session.user.memberId) : null
          }
        />
      </div>
      <div className={headerStyles.mobileOnly}>
        <PendingAccountCards accounts={pendingAccounts} />
      </div>
    </>
  )
}

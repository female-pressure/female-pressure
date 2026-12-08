import type { Metadata } from "next"
import { cookies } from "next/headers"
import { notFound } from "next/navigation"
import { connection } from "next/server"

import { auth } from "@/lib/auth-server"
import React from "react"

import FlowResult from "@/components/member/FlowResult"
import { linkStateResult } from "@/components/member/LinkStateResult"
import {
  accountLinkExpiredError,
  accountLinkInvalidError,
} from "@/lib/validation/errorMessages"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import SignOutAndReturn from "@/components/shared/SignOutAndReturn"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import CreateAccountForm from "./CreateAccountForm"
import Welcome from "./Welcome"

import { getWorkFields, getGenres } from "@/db/models/searchModel"
import {
  getMaxCatalog,
  getMaxCatalogInterval,
} from "@/db/models/maxCatalogModel"
import { formatDuration } from "@/lib/timeFormat"
import { getLinkState } from "@/db/models/authModel"
import { checkAccountHash } from "@/db/models/memberApplicationModel"
import { welcomeName } from "@/lib/welcomeCookie"

export const metadata: Metadata = GenerateMetaData({
  title: "create account",
})

interface Props {
  searchParams: Promise<{ token: string }>
}

const CreateAccountPage = async ({ searchParams }: Props) => {
  await connection()

  const cookieStore = await cookies()

  const { token } = await searchParams
  if (!token) {
    return notFound()
  }

  // set once the member is created; removed after the welcome has been shown,
  // which finally spends the token
  const name = welcomeName(cookieStore.get("welcome")?.value, token)
  if (name !== null) {
    return <Welcome name={name} />
  }

  const result = await checkAccountHash(token)
  if (result === null) {
    return (
      linkStateResult(await getLinkState(token, "account_hash"), "account") ?? (
        <FlowResult title="link invalid" status="error">
          {accountLinkInvalidError}
        </FlowResult>
      )
    )
  }

  const { expired } = result
  if (expired) {
    return (
      <FlowResult title="link expired" status="error">
        {accountLinkExpiredError}
      </FlowResult>
    )
  }

  // a logged-out flow (the token, not the session, authenticates it), so a
  // logged-in visitor is signed out and returned here. only for a working link,
  // so coming back to a spent one does not log the new member out again
  const session = await auth()
  if (session?.user?.memberId) {
    return <SignOutAndReturn to={`/create-account?token=${token}`} />
  }

  const { disclose, email, firstName, lastName, displayName, workfields } =
    result
  const availableWorkFields = await getWorkFields()
  const availableGenres = await getGenres()
  const maxCatalogLimits = await getMaxCatalog()
  const slugChangeInterval = formatDuration(
    await getMaxCatalogInterval("names", "slug_update")
  )

  return (
    <>
      <ScrollToTopOnMount />
      <CreateAccountForm
        initialWorkFields={workfields ?? []}
        availableWorkFields={availableWorkFields}
        availableGenres={availableGenres}
        maxCatalogLimits={maxCatalogLimits}
        slugChangeInterval={slugChangeInterval}
        token={token}
        email={email}
        firstName={firstName}
        lastName={lastName}
        displayName={displayName}
        disclose={disclose}
      />
    </>
  )
}

export default CreateAccountPage

import type { Metadata } from "next"
import { cookies } from "next/headers"
import { notFound } from "next/navigation"
import { connection } from "next/server"

import { auth } from "@/lib/auth-server"
import React from "react"

import FlowResult from "@/components/member/FlowResult"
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
import { checkAccountHash } from "@/db/models/memberApplicationModel"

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

  // the welcome cookie is set by the CreateAccountForm when all went down well
  // and the new member was created. when the welcome flow-result was
  // presumably read in the Welcome client-component, the cookie is removed and
  // the token becomes finally invalid
  const welcome = cookieStore.get("welcome")
  if (welcome) {
    const [checkToken, name] = welcome.value.split("-", 2)
    if (checkToken === token) {
      return <Welcome name={name} />
    }
  }

  const result = await checkAccountHash(token)
  if (result === null) {
    return (
      <FlowResult title="link invalid" status="error">
        {accountLinkInvalidError}
      </FlowResult>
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

  // a create-account link is a logged-out flow: sign a logged-in visitor out
  // and return them here so they complete it logged out (the token, not the
  // session, authenticates this page). only for a link that still works, so
  // coming back to a spent one does not log the new member out again
  const session = await auth()
  if (session?.user?.memberId) {
    return <SignOutAndReturn to={`/create-account?token=${token}`} />
  }

  const {
    memberId,
    disclose,
    email,
    firstName,
    lastName,
    displayName,
    workfields,
  } = result
  const availableWorkFields = await getWorkFields()
  const availableGenres = await getGenres()
  const maxCatalogLimits = await getMaxCatalog()
  const slugChangeInterval = formatDuration(
    await getMaxCatalogInterval("names", "slug_update")
  )

  return (
    <>
      <ScrollToTopOnMount />
      <h1>create account</h1>
      <CreateAccountForm
        initialWorkFields={workfields ?? []}
        availableWorkFields={availableWorkFields}
        availableGenres={availableGenres}
        maxCatalogLimits={maxCatalogLimits}
        slugChangeInterval={slugChangeInterval}
        token={token}
        memberId={memberId}
        email={email}
        firstName={firstName}
        lastName={lastName}
        displayName={displayName}
        disclose={disclose}
      />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default CreateAccountPage

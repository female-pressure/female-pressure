import type { Metadata } from "next"
import { cookies } from "next/headers"
import { notFound } from "next/navigation"
import { connection } from "next/server"

import { auth } from "@/lib/auth-server"
import React from "react"

import FlowResult from "@/components/member/FlowResult"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import SignOutAndReturn from "@/components/shared/SignOutAndReturn"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import CreateAccountForm from "./CreateAccountForm"
import Welcome from "./Welcome"

import { getWorkFields, getGenres } from "@/db/models/searchModel"
import { getPronouns } from "@/db/models/pronounsCatalogModel"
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

  // a create-account link is a logged-out flow: sign a logged-in visitor out
  // and return them here so they complete it logged out (the token, not the
  // session, authenticates this page)
  const session = await auth()
  const isLoggedIn = !!session?.user?.memberId

  const cookieStore = await cookies()

  const { token } = await searchParams
  if (!token) {
    return notFound()
  }
  if (isLoggedIn) {
    return <SignOutAndReturn to={`/create-account?token=${token}`} />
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
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  const { expired } = result
  if (expired) {
    return (
      <FlowResult title="link expired" status="error">
        sorry, the link you have clicked has expired.
      </FlowResult>
    )
  }
  const {
    member_id,
    disclose,
    email,
    first_name,
    last_name,
    display_name,
    workfields,
  } = result
  const availableWorkFields = await getWorkFields()
  const availableGenres = await getGenres()
  const availablePronouns = await getPronouns()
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
        availablePronouns={availablePronouns}
        maxCatalogLimits={maxCatalogLimits}
        slugChangeInterval={slugChangeInterval}
        token={token}
        memberId={member_id}
        email={email}
        first_name={first_name}
        last_name={last_name}
        display_name={display_name}
        disclose={disclose}
      />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default CreateAccountPage

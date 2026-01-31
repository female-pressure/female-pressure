import { connection } from "next/server"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import React from "react"

import FlowResult from "@/components/member/FlowResult"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import CreateAccountForm from "./CreateAccountForm"

import { getWorkFields, getGenres } from "@/db/models/searchModel"
import { getPronouns } from "@/db/models/pronounsCatalogModel"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"
import { checkAccountHash } from "@/db/models/memberApplicationModel"

export const metadata: Metadata = GenerateMetaData({
  title: "create account",
})

interface Props {
  searchParams: Promise<{ token: string }>
}

const CreateAccountPage = async ({ searchParams }: Props) => {
  await connection()

  const { token } = await searchParams
  if (!token) {
    return notFound()
  }

  const results = await checkAccountHash(token)
  if (results.length === 0) {
    return (
      <FlowResult title="link invalid" status="error">
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  const { expired } = results[0]
  if (expired) {
    return (
      <FlowResult title="link expired" status="error">
        sorry, the link you have clicked has expired.
      </FlowResult>
    )
  }
  const { email, display_name } = results[0]
  const availableWorkFields = await getWorkFields()
  const availableGenres = await getGenres()
  const availablePronouns = await getPronouns()
  const maxCatalogLimits = await getMaxCatalog()

  return (
    <>
      <ScrollToTopOnMount />
      <h1>create account</h1>
      <CreateAccountForm
        availableWorkFields={availableWorkFields}
        availableGenres={availableGenres}
        availablePronouns={availablePronouns}
        maxCatalogLimits={maxCatalogLimits}
        token={token}
        email={email}
        display_name={display_name}
      />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default CreateAccountPage

import { connection } from "next/server"
import type { Metadata } from "next"

import React from "react"
import redirectIfNotLoggedIn from "@/components/shared/redirectIfNotLoggedIn"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import CreateAccountForm from "./CreateAccountForm"

import { getWorkFields, getGenres } from "@/db/models/searchModel"
import { getPronouns } from "@/db/models/pronounsCatalogModel"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"

export const metadata: Metadata = GenerateMetaData({
  title: "create account",
})

interface Props {
  searchParams: Promise<{ email?: string }>
}

const CreateAccountPage = async ({ searchParams }: Props) => {
  await connection()
  await redirectIfNotLoggedIn()

  const { email } = await searchParams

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
        email={email}
      />
    </>
  )
}

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default CreateAccountPage

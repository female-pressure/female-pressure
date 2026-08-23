import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import JoinFlow from "./JoinFlow"
import { getWorkFields } from "@/db/models/searchModel"
import { getMaxCatalog } from "@/db/models/maxCatalogModel"

export const metadata: Metadata = GenerateMetaData({
  title: "join",
})

const JoinPage = async () => {
  const availableWorkFields = await getWorkFields()
  const maxCatalogLimits = await getMaxCatalog()
  return (
    <JoinFlow
      availableWorkFields={availableWorkFields}
      maxCatalogLimits={maxCatalogLimits}
    />
  )
}

export default JoinPage

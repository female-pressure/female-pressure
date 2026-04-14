import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import JoinFlow from "./JoinFlow"
import { getWorkFields } from "@/db/models/searchModel"

export const metadata: Metadata = GenerateMetaData({
  title: "join",
})

const JoinPage = async () => {
  const availableWorkFields = await getWorkFields()
  return <JoinFlow availableWorkFields={availableWorkFields} />
}

export default JoinPage

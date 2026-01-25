import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import JoinFlow from "./JoinFlow"

export const metadata: Metadata = GenerateMetaData({
  title: "join",
})

// JoinFlow is the client component
const JoinPage = () => <JoinFlow />

export default JoinPage

import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"
import JoinClient from "./JoinClient"

export const metadata: Metadata = GenerateMetaData({
  title: "join",
})

export default function JoinPage() {
  return <JoinClient />
}

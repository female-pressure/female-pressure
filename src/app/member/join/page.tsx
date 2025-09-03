import GenerateMetaData from "@/app/components/shared/GenerateMetaData"
import JoinClient from "./JoinClient"

export const metadata = GenerateMetaData({
  title: "join",
})

export default function JoinPage() {
  return <JoinClient />
}

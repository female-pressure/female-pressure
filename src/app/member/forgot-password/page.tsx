import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"
import ForgotPasswordClient from "./ForgotPasswordClient"

export const metadata: Metadata = GenerateMetaData({
  title: "forgot password",
})

export default function ForgotPasswordPage() {
  return <ForgotPasswordClient />
}

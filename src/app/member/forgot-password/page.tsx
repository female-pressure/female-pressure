import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ForgotPasswordClient from "./ForgotPasswordClient"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

export const metadata: Metadata = GenerateMetaData({
  title: "forgot password",
})

export default function ForgotPasswordPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <ForgotPasswordClient />
    </>
  )
}

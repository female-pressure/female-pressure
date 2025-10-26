import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { auth } from "@/app/auth"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ForgotPasswordClient from "./ForgotPasswordClient"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

export const metadata: Metadata = GenerateMetaData({
  title: "forgot password",
})

export default async function ForgotPasswordPage() {
  const session = await auth()
  if (session?.user) {
    redirect("/")
  }

  return (
    <>
      <ScrollToTopOnMount />
      <ForgotPasswordClient />
    </>
  )
}

import { connection } from "next/server"
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth-server"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ForgotPassword from "./ForgotPassword"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

export const metadata: Metadata = GenerateMetaData({
  title: "forgot password",
})

export default async function ForgotPasswordPage() {
  await connection()
  const session = await auth()
  if (session?.user) {
    redirect("/")
  }

  return (
    <>
      <ScrollToTopOnMount />
      <ForgotPassword />
    </>
  )
}

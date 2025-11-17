import { connection } from "next/server"
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { auth } from "@/app/auth"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ForgotPasswordClient from "./ForgotPasswordClient"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

export const metadata: Metadata = GenerateMetaData({
  title: "forgot password",
})

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default async function ForgotPasswordPage() {
  await connection()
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

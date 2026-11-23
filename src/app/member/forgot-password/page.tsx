import { connection } from "next/server"
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth-server"
import { hasOldLogin } from "@/db/models/authModel"
import { decodeMemberToken } from "@/lib/verifyToken"
import { accountLinkInvalidError } from "@/lib/validation/errorMessages"
import FlowResult from "@/components/member/FlowResult"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import ForgotPassword from "./ForgotPassword"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

export const metadata: Metadata = GenerateMetaData({
  title: "forgot password",
})

interface Props {
  searchParams: Promise<{ "old-login"?: string }>
}

export default async function ForgotPasswordPage({ searchParams }: Props) {
  await connection()
  const session = await auth()
  if (session?.user) {
    redirect("/")
  }
  const { "old-login": oldLoginResetPasswordToken } = await searchParams

  if (oldLoginResetPasswordToken !== undefined) {
    const memberId = decodeMemberToken(
      oldLoginResetPasswordToken,
      "old_login_reset_password"
    )
    // invalid, expired, or her email is verified by now
    if (!memberId || !(await hasOldLogin(memberId))) {
      return (
        <FlowResult status="error" title="link invalid">
          {accountLinkInvalidError}
        </FlowResult>
      )
    }
  }

  return (
    <>
      <ScrollToTopOnMount />
      <ForgotPassword oldLoginResetPasswordToken={oldLoginResetPasswordToken} />
    </>
  )
}

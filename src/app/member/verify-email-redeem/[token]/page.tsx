import type { Metadata } from "next"

import React from "react"
import Link from "next/link"
import { connection } from "next/server"

import { auth } from "@/lib/auth-server"
import { databaseErrorResult } from "@/lib/validation/databaseErrors"
import {
  accountLinkInvalidError,
  emailNotVerifiedWithReference,
  emailTakenError,
} from "@/lib/validation/errorMessages"
import {
  checkVerifyEmailHash,
  getLinkState,
  redeemVerifyEmailHash,
} from "@/db/models/authModel"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"
import { unlockAllRecordsOfAdmin } from "@/db/models/memberModel"
import ClientRedirect from "./ClientRedirect"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"
import { linkStateResult } from "@/components/member/LinkStateResult"
import LoginForm from "@/components/member/LoginForm"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/components/shared/GenerateMetaData"
import SignOut from "@/components/shared/SignOut"

import styles from "@/components/member/LoginWrapper.module.scss"
import { logError } from "@/lib/log"

export const metadata: Metadata = GenerateMetaData({
  title: "verify email",
})

interface Props {
  params: Promise<{ token: string }>
}

const VerifyEmailRedeem = async ({ params }: Props) => {
  await connection()

  const { token } = await params

  const result = await checkVerifyEmailHash(token)
  if (!result) {
    return (
      linkStateResult(
        await getLinkState(token, "email_verify_hash"),
        "verify"
      ) ?? (
        <FlowResult status="error" title="link invalid">
          {accountLinkInvalidError}
        </FlowResult>
      )
    )
  }

  // an invited member with a verified email is 'approved' and goes straight to
  // the create-account form: re-redeeming would fail on the trigger, and the
  // form re-checks the account_until window itself
  if (result.invited && result.member_status === "approved") {
    return <ClientRedirect to={`/create-account-invite/${token}`} />
  }

  if (result.expired) {
    return (
      <FlowResult status="error" title="link expired">
        {result.invited ? (
          "sorry, this invitation has expired. please ask the admin who invited you for a new one."
        ) : result.member_status === "applicant" ? (
          <>
            sorry, the link you have clicked has expired. you&apos;re welcome to{" "}
            <Link href="/join" className="errorLink">
              apply again
            </Link>
            .
          </>
        ) : (
          <>
            sorry, the link you have clicked has expired. please{" "}
            <Link href="/member/login" className="errorLink">
              log in
            </Link>{" "}
            with your previous email address and change it again in your account
            settings.
          </>
        )}
      </FlowResult>
    )
  }

  try {
    if (!(await redeemVerifyEmailHash(token))) {
      return (
        <FlowResult status="error" title="database error">
          {emailNotVerifiedWithReference(
            databaseErrorResult(new Error("verify-email redeem updated no row"))
              .reference
          )}
        </FlowResult>
      )
    }
  } catch (e: unknown) {
    // another account took the address between request and redeem: copying
    // email_tobe into email hits the unique constraint. otherwise nothing
    // changed, so the link still works
    const message =
      (e as { constraint?: string }).constraint === "members_email_key"
        ? emailTakenError
        : emailNotVerifiedWithReference(databaseErrorResult(e).reference, true)
    return (
      <FlowResult status="error" title="update failed">
        {message}
      </FlowResult>
    )
  }

  // the invite verify just approved her: on to the create-account form
  if (result.invited) {
    return <ClientRedirect to={`/create-account-invite/${token}`} />
  }

  // looked up only here, so the invite path skips the query. logged in means an
  // email change, so the screens below ask for a fresh login
  const session = await auth()
  const memberId = session?.user?.memberId
  const isLoggedIn = !!memberId

  // an email change invalidates every session, not just this device: <SignOut />
  // drops only the current one
  if (memberId) {
    // with every session gone nothing would release the locks she holds as an
    // admin; a failure only leaves them to expire
    await unlockAllRecordsOfAdmin(memberId).catch(logError)
    await deleteAllSessionsForMember(memberId)
  }

  return (
    <>
      {isLoggedIn && <SignOut />}
      <ScrollToTopOnMount />
      {result.member_status === "applicant" ? (
        <FlowNode className={styles.formWrapper}>
          <h1>email verified</h1>
          <p>thank you! your application has been received.</p>
          <p>
            our team will review it and contact you by email within the next few
            days.
          </p>
          <p>
            if your application is approved, you will need to create your
            account to become a member.
          </p>
        </FlowNode>
      ) : (
        <FlowNode className={styles.formWrapper}>
          <h1>email verified</h1>
          <p>
            {isLoggedIn
              ? "please log in with your new email address."
              : "please only use this email address for future logins."}
          </p>
          <LoginForm redirectTo="/" acceptsUsername={false} />
          <Link
            href="/member/forgot-password"
            className={styles.forgotPassword}
          >
            forgot password?
          </Link>
        </FlowNode>
      )}
    </>
  )
}

export default VerifyEmailRedeem

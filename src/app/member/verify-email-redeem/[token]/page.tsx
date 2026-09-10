import type { Metadata } from "next"
import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"

import React from "react"
import Link from "next/link"
import { connection } from "next/server"

import { auth } from "@/lib/auth-server"
import { decodeToken } from "@/lib/verifyToken"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"
import {
  checkVerifyEmailHash,
  redeemVerifyEmailHash,
} from "@/db/models/authModel"
import { deleteAllSessionsForMember } from "@/db/models/sessionModel"
import { unlockAllRecordsOfAdmin } from "@/db/models/memberModel"
import ClientRedirect from "./ClientRedirect"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"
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

  let decrypted: VerifyEmailMember | null
  try {
    decrypted = decodeToken<VerifyEmailMember>(token)
  } catch (error) {
    logError(error)
    decrypted = null
  }
  if (!decrypted) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  const result = await checkVerifyEmailHash(decrypted)
  if (!result) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  if (!result.has_verify_hash) {
    return (
      <FlowResult status="error" title="link invalid">
        sorry, the link you have clicked is invalid.
      </FlowResult>
    )
  }

  if (!result.matched) {
    return (
      <FlowResult status="error" title="link invalid">
        {result.invited
          ? "sorry, the link you have clicked has become invalid. please check your inbox for a more recent invitation email, or ask the admin who invited you to send a new one."
          : "sorry, the link you have clicked has become invalid. please check your inbox for a more recent verification link email or start the process again."}
      </FlowResult>
    )
  }

  // an invited member whose email is already verified is 'approved'; send them
  // straight to the create-account form. do NOT re-redeem (email_tobe is now
  // null, which the trigger rejects) and skip the email_verify_until check —
  // the form re-checks the account_until window.
  if (result.invited && result.member_status === "approved") {
    return <ClientRedirect to={`/create-account-invite/${token}`} />
  }

  if (result.expired) {
    return (
      <FlowResult status="error" title="link expired">
        {result.invited
          ? "sorry, the link you have clicked has expired. please ask the admin who invited you to send a new one."
          : "sorry, the link you have clicked has expired. please start the process again."}
      </FlowResult>
    )
  }

  try {
    if (!(await redeemVerifyEmailHash(decrypted.randomString))) {
      return (
        <FlowResult status="error" title="database error">
          sorry, that just did not work. please start the process again.
        </FlowResult>
      )
    }
  } catch (e: unknown) {
    const message = (e as Error).message.startsWith(
      "duplicate key value violates unique constraint"
    )
      ? "this email address already exists. please choose another one."
      : genericDatabaseError(e)
    return (
      <FlowResult status="error" title="update failed">
        {message}
      </FlowResult>
    )
  }

  // first-time invite verify just advanced applicant -> approved; go to the
  // create-account form to finish onboarding
  if (result.invited) {
    return <ClientRedirect to={`/create-account-invite/${token}`} />
  }

  // every invited member has already been redirected above, so only non-invite
  // verifications reach this point. the session is looked up here rather than at
  // the top so the invite path skips this query entirely.
  //
  // being logged in here is the email-change case: an existing member verifying a
  // new address they set in account settings. that's why the screens below sign
  // them out and ask them to log in again with the new email.
  const session = await auth()
  const memberId = session?.user?.memberId
  const isLoggedIn = !!memberId

  // an email change invalidates every existing session, not just this device:
  // <SignOut /> below only drops the current one, so other devices would stay
  // logged in on the changed account. the screens below ask for a fresh login
  // with the new address anyway.
  if (memberId) {
    // with every session gone nothing could release the locks this member holds
    // as an admin; a failure only leaves them to expire, so it is logged and
    // does not stop the rest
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
        </FlowNode>
      ) : (
        <FlowNode className={styles.formWrapper}>
          <h1>email verified</h1>
          <p>
            {isLoggedIn
              ? "please log in with your new email address."
              : "please only use this email address for future logins."}
          </p>
          <LoginForm redirectTo="/" acceptsUsername={false} disableAutofill />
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

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default VerifyEmailRedeem

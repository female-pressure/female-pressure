"use server"

import React from "react"
import { notFound } from "next/navigation"
import { decryptObject } from "@/lib/crypto"
import {
  checkVerifyEmailHash,
  redeemVerifyEmailHash,
} from "@/db/models/authModel"
import LoginForm from "@/app/components/member/LoginForm"

import styles from "@/app/components/member/LoginForm.module.scss"

const VerifyEmailRedeem = async ({ params }: { params: { token: string } }) => {
  const { token } = params
  let decrypted
  try {
    decrypted = decryptObject<{ memberId: string; randomString: string }>(
      atob(token)
    )
    if (!decrypted) {
      throw new Error("invalid member object")
    }
  } catch (error) {
    notFound()
    return
  }

  const checkResult = await checkVerifyEmailHash(decrypted)
  if (!checkResult || checkResult.email_verified || !checkResult.matched) {
    if (checkResult && checkResult.email_verified) {
      console.log(`member ${decrypted.memberId} already verified`)
    }
    if (checkResult && !checkResult.matched) {
      console.log(`member ${decrypted.memberId} hash not matched`)
    }
    notFound()
    return
  }

  if (checkResult && checkResult.expired) {
    return (
      <section className="errorPage">
        <h1>link expired</h1>
        <p>sorry, the link you have clicked has expired.</p>
        <p>please start the process again.</p>
      </section>
    )
  }

  const result = await redeemVerifyEmailHash(decrypted.randomString)
  return (
    <section>
      <h1>email verified</h1>
      <p className={styles.loginText}>
        please only use your email address for future logins.
      </p>
      <LoginForm />
    </section>
  )
}

export default VerifyEmailRedeem

"use server"
import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"

import React from "react"
import { notFound } from "next/navigation"
import { decryptObject } from "@/lib/crypto"
import {
  checkVerifyEmailHash,
  redeemVerifyEmailHash,
} from "@/db/models/authModel"
import LoginForm from "@/app/components/member/LoginForm"

import styles from "@/app/components/member/LoginWrapper.module.scss"
import formStyles from "@/app/components/member/LoginForm.module.scss"

interface Props {
  params: Promise<{ token: string }>
}

const VerifyEmailRedeem = async ({ params }: Props) => {
  const { token } = await params
  let decrypted
  try {
    const decoded = Buffer.from(token, "base64").toString("ascii")
    decrypted = decryptObject<VerifyEmailMember>(decoded)
    if (!decrypted) {
      throw new Error("invalid member object")
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    notFound()
    return
  }

  const checkResult = await checkVerifyEmailHash(decrypted)
  if (!checkResult || checkResult.email_verified || !checkResult.matched) {
    if (checkResult && checkResult.email_verified) {
      // eslint-disable-next-line no-console
      console.log(`member ${decrypted.memberId} already verified`)
    }
    if (checkResult && !checkResult.matched) {
      // eslint-disable-next-line no-console
      console.log(`member ${decrypted.memberId} hash not matched`)
    }
    notFound()
    return
  }

  if (checkResult && checkResult.expired) {
    return (
      <section className="errorPage">
        <h1>link expired</h1>
        <p>
          sorry, the link you have clicked has expired. please start the process
          again.
        </p>
      </section>
    )
  }

  const result = await redeemVerifyEmailHash(decrypted.randomString)
  return (
    <div className={styles.formWrapper}>
      <h1>email verified</h1>
      <p className={formStyles.loginText}>
        please only use your email address for future logins.
      </p>
      <LoginForm redirectTo="/home" acceptsUsername={false} />
    </div>
  )
}

export default VerifyEmailRedeem

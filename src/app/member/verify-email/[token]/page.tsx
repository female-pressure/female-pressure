import type VerifyEmailMember from "@/interfaces/VerifyEmailMember"

import React from "react"
import { notFound } from "next/navigation"
import { checkVerifyEmailHash } from "@/db/models/authModel"
import { decryptObject } from "@/lib/crypto"
import VerifyEmailProcess from "./VerifyEmailProcess"
import styles from "../../../components/member/LoginForm.module.scss"

export const dynamic = "force-dynamic"

const VerifyEmail = async ({ params }: { params: { token: string } }) => {
  const { token } = params

  let decrypted
  try {
    const decoded = Buffer.from(token, "base64").toString("ascii")
    decrypted = decryptObject<VerifyEmailMember>(decoded)
    if (!decrypted) {
      throw new Error("invalid member object")
    }
  } catch (error) {
    notFound()
    return
  }

  const result = await checkVerifyEmailHash(decrypted)
  if (!result) {
    notFound()
    return
  }

  if (result && result.email_verified) {
    return (
      <section>
        <h1>nothing to do</h1>
        <p className={styles.loginText}>
          your email address is already verified. proceed to login.
        </p>
      </section>
    )
  }

  return (
    <VerifyEmailProcess
      token={token}
      suggestedEmail={result.email_tobe || ""}
    />
  )
}

export default VerifyEmail

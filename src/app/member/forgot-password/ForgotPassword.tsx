"use client"

import type { ZodError } from "zod"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { fromZodError } from "@/lib/validation"
import { passwordForgotSchema } from "@/lib/validation/schemas"
import {
  invalidTokenError,
  multipleRecordsFoundError,
  internalServerError,
  tooManyAttemptsError,
} from "@/lib/validation/errorMessages"
import ForgotPasswordForm from "@/components/member/ForgotPasswordForm"
import LegacyUsernameForm from "@/components/member/LegacyUsernameForm"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"
import UserNotFoundError from "./UserNotFoundError"

type ForgotPasswordErrorCode =
  | "email-not-found"
  | "username-not-found"
  | "multiple-records-found"
  | "internal-server-error"
  | "invalid-token"
  | "too-many-requests"

enum FlowState {
  Initiated,
  Success,
}

// from the link in the legacy reset mail
const ForgotPassword = ({
  oldLoginResetPasswordToken,
}: {
  oldLoginResetPasswordToken?: string
}) => {
  const [email, setEmail] = useState("")
  const [oldLogin, setOldLogin] = useState("")
  const [errors, setErrors] = useState<React.ReactNode[] | undefined>()
  const [flowState, setFlowState] = useState<FlowState | undefined>()
  const router = useRouter()

  useEffect(() => {
    if (errors && errors.length > 0) {
      window.scrollTo(0, 0)
    }
  }, [errors])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [flowState])

  useEffect(() => setErrors(undefined), [email, oldLogin])

  function getError(code: ForgotPasswordErrorCode) {
    switch (code) {
      case "username-not-found":
        return <UserNotFoundError mode="username" />
      case "email-not-found":
        return <UserNotFoundError mode="email address" />
      case "invalid-token":
        return invalidTokenError
      case "multiple-records-found":
        return multipleRecordsFoundError
      case "internal-server-error":
        return internalServerError
      case "too-many-requests":
        return tooManyAttemptsError
    }
  }

  async function handleEmailSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    let data
    try {
      data = passwordForgotSchema.parse({ email })
    } catch (e: unknown) {
      const error = fromZodError(e as ZodError)
      setErrors(error.email)
      return
    }

    // the fetch can reject, and a response that is not json (a proxy's error
    // page) rejects the parse: uncaught, either would leave the form silent
    let response
    try {
      response = await fetch("/api/auth/reset-password-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email }),
      })
    } catch {
      setErrors([internalServerError])
      return
    }

    const result = await response.json().catch(() => null)

    if (response.ok && result?.nextState === "success") {
      setFlowState(FlowState.Success)
      setEmail(data.email)
    } else {
      if (result?.errors) {
        setErrors(
          result.errors.map((code: ForgotPasswordErrorCode) => getError(code))
        )
      } else {
        setErrors([internalServerError])
      }
    }
  }

  async function handleOldLoginSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    let response
    try {
      response = await fetch("/api/auth/old-login-reset-password-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldLogin, token: oldLoginResetPasswordToken }),
      })
    } catch {
      setErrors([internalServerError])
      return
    }

    const result = await response.json().catch(() => null)

    if (response.ok && result?.redirectTo) {
      router.push(result.redirectTo)
      return
    }

    if (result?.errors) {
      setErrors(
        result.errors.map((code: ForgotPasswordErrorCode) => getError(code))
      )
    } else {
      setErrors([internalServerError])
    }
  }

  return flowState === FlowState.Success ? (
    <FlowResult title="email sent">
      we sent an email to {email} with the next step.
      <br />
      <br />
      check your spam or junk folder if you can’t find it.
    </FlowResult>
  ) : oldLoginResetPasswordToken ? (
    <FlowNode title="forgot password?">
      <p>please verify your identity by entering your old username.</p>
      <LegacyUsernameForm
        oldLogin={oldLogin}
        setOldLogin={setOldLogin}
        errors={errors}
        handleSubmit={handleOldLoginSubmit}
      />
    </FlowNode>
  ) : (
    <FlowNode title="forgot password?">
      <p>we’ll send you an email with the next step.</p>
      <ForgotPasswordForm
        email={email}
        setEmail={setEmail}
        errors={errors}
        handleSubmit={handleEmailSubmit}
      />
    </FlowNode>
  )
}

export default ForgotPassword

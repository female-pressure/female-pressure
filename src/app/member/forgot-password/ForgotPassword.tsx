"use client"

import type { ZodError } from "zod"

import React, { useEffect, useState } from "react"
import { fromZodError } from "@/lib/validation"
import { passwordForgotSchema } from "@/lib/validation/schemas"
import {
  internalServerError,
  tooManyAttemptsError,
} from "@/lib/validation/errorMessages"
import ForgotPasswordForm from "@/components/member/ForgotPasswordForm"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"
import Flash from "@/components/shared/Flash"
import { useFlash } from "@/hooks/useFlash"
import UserNotFoundError from "./UserNotFoundError"

type FieldErrorCode = "email-not-found" | "too-many-requests"

enum FlowState {
  Initiated,
  Success,
}

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<React.ReactNode[] | undefined>()
  const [flowState, setFlowState] = useState<FlowState | undefined>()
  // faults, not a wrong address: a flash, not the field's error
  const { flash, clearFlash, showError } = useFlash()

  useEffect(() => {
    if (errors && errors.length > 0) {
      window.scrollTo(0, 0)
    }
  }, [errors])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [flowState])

  useEffect(() => setErrors(undefined), [email])

  function getError(code: FieldErrorCode) {
    switch (code) {
      case "email-not-found":
        return <UserNotFoundError mode="email address" />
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
      showError(internalServerError)
      return
    }

    const result = await response.json().catch(() => null)

    if (response.ok && result?.nextState === "success") {
      setFlowState(FlowState.Success)
      setEmail(data.email)
    } else if (response.status < 500 && result?.errors) {
      setErrors(result.errors.map((code: FieldErrorCode) => getError(code)))
    } else {
      showError(
        result?.errors?.includes("email-not-sent")
          ? "the email could not be sent. please try again later."
          : internalServerError
      )
    }
  }

  return flowState === FlowState.Success ? (
    <FlowResult title="email sent">
      we sent an email to {email} with the next step.
      <br />
      <br />
      check your spam or junk folder if you can’t find it.
    </FlowResult>
  ) : (
    <FlowNode title="forgot password?">
      <Flash flash={flash} onClear={clearFlash} />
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

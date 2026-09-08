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

enum FlowState {
  Initiated,
  Member,
  LegacyMember,
  Applicant,
  Approved,
  Success,
}

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const [oldLogin, setOldLogin] = useState("")
  const [errors, setErrors] = useState<React.ReactNode[] | undefined>()
  const [flowState, setFlowState] = useState<FlowState | undefined>()
  const [token, setToken] = useState<string | undefined>()
  const [linkValidity, setLinkValidity] = useState<string | undefined>(
    undefined
  )
  const router = useRouter()

  // scroll to top when flow state or errors change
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

    // the fetch can reject outright, and a response that is not json - a
    // proxy's own error page, or anything thrown outside the route's own catch
    // - used to reject the parse below with nothing to catch it, leaving the
    // form silent.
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

    if (response.ok) {
      if (result?.nextState === "success") {
        setFlowState(FlowState.Success)
        setEmail(data.email)
        setLinkValidity(result.linkValidity)
      } else if (result?.nextState === "old-member") {
        setFlowState(FlowState.LegacyMember)
        setToken(result.token)
      } else if (result?.nextState === "approved") {
        setFlowState(FlowState.Approved)
      } else if (result?.nextState === "applicant") {
        setFlowState(FlowState.Applicant)
      } else {
        setFlowState(FlowState.Member)
      }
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
        body: JSON.stringify({ oldLogin, token }),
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
    <FlowResult title="reset link sent">
      we sent an email to {email} with a link to reset your password. the link
      will be valid for {linkValidity}.
      <br />
      <br />
      if it doesn’t arrive shortly, please check your spam or junk folder.
    </FlowResult>
  ) : flowState === FlowState.Applicant ? (
    <FlowResult status="error">
      please finish your application by clicking the link we sent to verify your
      email address.
      <br />
      <br />
      check your spam or junk folder if you can’t find the email.
    </FlowResult>
  ) : flowState === FlowState.Approved ? (
    <FlowResult status="error">
      please create your account first using the link we sent you.
      <br />
      <br />
      check your spam or junk folder if you can’t find the email.
    </FlowResult>
  ) : flowState === FlowState.Member ? (
    <FlowResult status="error">
      please verify your new email address using the link we sent you, or
      continue with your previous email address.
      <br />
      <br />
      check your spam or junk folder if you can’t find the email.
    </FlowResult>
  ) : flowState === FlowState.LegacyMember && token ? (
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
      <p>we will send a password reset link to your address.</p>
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

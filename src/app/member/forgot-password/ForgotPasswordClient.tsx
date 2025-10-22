"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { fromZodError } from "@/lib/validation"
import { passwordForgotSchema } from "@/lib/zod"
import ForgotPasswordForm from "@/components/member/ForgotPasswordForm"
import OldLoginForm from "@/components/member/OldLoginForm"
import FlowNode from "@/components/member/FlowNode"
import FlowResult from "@/components/member/FlowResult"

import type { ZodError } from "zod"

enum FlowState {
  Initiated,
  Member,
  OldMember,
  Applicant,
  Approved,
  Success,
}

const errorMessages: Record<string, React.ReactNode> = {
  email_not_found: (
    <>
      sorry, we cannot find this email address. please try another.
      <br />
      <br />
      if you can't remember the email used for your account, please contact{" "}
      <a href="mailto:info@femalepressure.net" className="errorLink">
        info@femalepressure.net
      </a>{" "}
      for help.
    </>
  ),
  old_login_not_found: (
    <>
      sorry, we cannot find this username. please try another.
      <br />
      <br />
      if you can't remember the username used for your account, please contact{" "}
      <a href="mailto:info@femalepressure.net" className="errorLink">
        info@femalepressure.net
      </a>{" "}
      for help.
    </>
  ),
  invalid_token: "invalid token. please start the process again.",
  multiple_records_found: "multiple records found for your request.",
  internal_server_error:
    "an unexpected error occurred. please try again later.",
}

const ForgotPasswordClient: React.FC = () => {
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<React.ReactNode[] | undefined>(undefined)
  const [flowState, setFlowState] = useState<FlowState | undefined>(undefined)
  const [oldLogin, setOldLogin] = useState("")
  const [token, setToken] = useState<string | undefined>(undefined)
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

    const response = await fetch("/api/auth/reset-password-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.email }),
    })

    const result = await response.json()

    if (response.ok) {
      if (result.nextState === "success") {
        setFlowState(FlowState.Success)
        setEmail(data.email)
      } else if (result.nextState === "old-member") {
        setFlowState(FlowState.OldMember)
        setToken(result.token)
      } else if (result.nextState === "approved") {
        setFlowState(FlowState.Approved)
      } else if (result.nextState === "applicant") {
        setFlowState(FlowState.Applicant)
      } else {
        setFlowState(FlowState.Member)
      }
    } else {
      if (result.errors) {
        setErrors(
          result.errors.map((code: string) => errorMessages[code] || code)
        )
      } else {
        setErrors(["unknown error"])
      }
    }
  }

  async function handleOldLoginSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const response = await fetch("/api/auth/old-login-reset-password-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ oldLogin, token }),
    })

    const result = await response.json()

    if (response.ok && result.redirectTo) {
      router.push(result.redirectTo)
      return
    }

    if (Array.isArray(result.errors)) {
      setErrors(
        result.errors.map((code: string) => errorMessages[code] || code)
      )
    } else if (typeof result.errors === "string") {
      setErrors([errorMessages[result.errors] || result.errors])
    } else {
      setErrors(["an unknown error occurred."])
    }
  }

  return flowState === FlowState.Success ? (
    <FlowResult title="reset link sent">
      we sent an email to {email} with a link to reset your password. the link
      will be valid for 15 minutes. if it doesn’t arrive shortly, please check
      your spam or junk folder.
    </FlowResult>
  ) : flowState === FlowState.Applicant ? (
    <FlowResult status="error">
      please wait for the email from our admins regarding your application. if
      you don't see the email, please check your spam or junk folder.
    </FlowResult>
  ) : flowState === FlowState.Approved ? (
    <FlowResult status="error">
      please create your account first by clicking the create account link we
      sent you. if you don't see the email, please check your spam or junk
      folder.
    </FlowResult>
  ) : flowState === FlowState.Member ? (
    <FlowResult status="error">
      please verify your new email address first by clicking the verification
      link we sent you or use your old email address. if you don't see the
      email, please check your spam or junk folder.
    </FlowResult>
  ) : flowState === FlowState.OldMember && token ? (
    <FlowNode title="forgot password?">
      <>
        <p>please verify your identity by entering your old username.</p>
        <OldLoginForm
          oldLogin={oldLogin}
          setOldLogin={setOldLogin}
          errors={errors}
          handleSubmit={handleOldLoginSubmit}
        />
      </>
    </FlowNode>
  ) : (
    <FlowNode title="forgot password?">
      <>
        <p>
          we will send a password reset link to your address. if it won’t arrive
          shortly, please check your spam or junk folder.
        </p>
        <ForgotPasswordForm
          email={email}
          setEmail={setEmail}
          errors={errors}
          handleSubmit={handleEmailSubmit}
        />
      </>
    </FlowNode>
  )
}

export default ForgotPasswordClient

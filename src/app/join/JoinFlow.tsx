"use client"

import { useState, useEffect, useLayoutEffect } from "react"
import { unstable_isUnrecognizedActionError } from "next/navigation"
import type { MemberApplication } from "@/lib/validation/schemas"
import { staleDeploymentError } from "@/lib/validation/errorMessages"
import { reload } from "@/lib/navigate"
import Step1 from "./Step1"
import Step2 from "./Step2"
import Step3 from "./Step3"
import { submitJoinForm } from "./actions"

import type { WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

// a form sent from a page opened before a deploy is kept here over the reload
const restoreKey = "join-form-restore"

interface Props {
  availableWorkFields: WorkFields
  maxCatalogLimits: MaxCatalogLimits
}

export default function JoinFlow({
  availableWorkFields,
  maxCatalogLimits,
}: Props) {
  const [step, setStep] = useState<number>(1)
  const [email, setEmail] = useState<string>()
  const [pending, setPending] = useState(false)
  // a text is shown under its field, an empty list only outlines it
  const [serverErrors, setServerErrors] = useState<{
    [key: string]: string | string[]
  }>()
  const [linkValidity, setLinkValidity] = useState<string>("")
  const [refusedRow, setRefusedRow] = useState<Record<string, number>>()
  const [restored, setRestored] = useState<MemberApplication>()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  // before the browser paints, so step 1 shows no longer than until hydration
  useLayoutEffect(() => {
    let saved: MemberApplication | undefined
    try {
      const stored = window.sessionStorage.getItem(restoreKey)
      window.sessionStorage.removeItem(restoreKey)
      saved = stored ? JSON.parse(stored) : undefined
    } catch {
      return
    }
    if (saved) {
      setRestored(saved)
      setServerErrors({
        general:
          "the site was just updated while you were filling in the form. please send it again",
      })
      setStep(2)
    }
  }, [])

  const handleStep1Submit = () => {
    setStep(2)
  }

  const handleStep2Submit = async (data: MemberApplication) => {
    setPending(true)
    setServerErrors(undefined)
    try {
      const result = await submitJoinForm(data)
      if (result.success) {
        setEmail(data.email)
        setLinkValidity(result.linkValidity!)
        setStep(3)
      } else {
        // a refused save carries both: the reference for the flash, and the
        // fields to outline
        setServerErrors({
          ...result.errors,
          ...(result.error && { general: result.error }),
        })
        setRefusedRow("refusedRow" in result ? result.refusedRow : undefined)
      }
    } catch (error) {
      // a restored form fails the same way only if something else is wrong, so
      // no second reload
      if (unstable_isUnrecognizedActionError(error) && !restored) {
        try {
          window.sessionStorage.setItem(restoreKey, JSON.stringify(data))
          reload()
          return
        } catch {
          // no storage: the message below asks for the reload
        }
      }
      setServerErrors({
        general: unstable_isUnrecognizedActionError(error)
          ? staleDeploymentError
          : "an unexpected error occurred. please try again.",
      })
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <div>
        {step === 1 && <Step1 onNext={handleStep1Submit} />}
        {step === 2 && (
          <Step2
            availableWorkFields={availableWorkFields}
            maxCatalogLimits={maxCatalogLimits}
            initialData={restored}
            onSubmit={handleStep2Submit}
            pending={pending}
            serverErrors={serverErrors}
            refusedRow={refusedRow}
          />
        )}
        {step === 3 && <Step3 email={email!} linkValidity={linkValidity} />}
      </div>
    </>
  )
}

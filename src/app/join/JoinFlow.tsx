"use client"

import { useState, useEffect } from "react"
import type { MemberApplication } from "@/lib/validation/schemas"
import Step1 from "./Step1"
import Step2 from "./Step2"
import Step3 from "./Step3"
import { submitJoinForm } from "./actions"

import type { WorkFields } from "@/interfaces/models/search"
import type { MaxCatalogLimits } from "@/interfaces/models/maxCatalog"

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

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  const handleStep1Submit = () => {
    setStep(2)
  }

  const handleStep2Submit = async (data: MemberApplication) => {
    setPending(true)
    setServerErrors(undefined) // Clear previous errors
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
    } catch {
      setServerErrors({
        general: "an unexpected error occurred. please try again.",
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

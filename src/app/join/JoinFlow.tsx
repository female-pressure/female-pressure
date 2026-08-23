"use client"

import { z } from "zod"
import { useState, useEffect } from "react"
import { joinFormSchema } from "@/lib/validation/schemas"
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

type MemberApplication = z.infer<typeof joinFormSchema>

export default function JoinFlow({
  availableWorkFields,
  maxCatalogLimits,
}: Props) {
  const [step, setStep] = useState<number>(1)
  const [email, setEmail] = useState<string>()
  const [pending, setPending] = useState(false)
  const [serverErrors, setServerErrors] = useState<{ [key: string]: string }>()
  const [linkValidity, setLinkValidity] = useState<string>("")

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
        setServerErrors(
          result.error ? { general: result.error } : result.errors
        )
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
          />
        )}
        {step === 3 && <Step3 email={email!} linkValidity={linkValidity} />}
      </div>
    </>
  )
}

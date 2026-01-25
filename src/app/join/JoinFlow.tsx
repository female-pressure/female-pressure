"use client"

import { z } from "zod"
import { useState } from "react"
import { joinFormSchema } from "@/lib/validation/schemas"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Step1 from "./Step1"
import Step2 from "./Step2"
import Step3 from "./Step3"
import { submitJoinForm } from "./actions"

type MemberApplication = z.infer<typeof joinFormSchema>

export default function JoinFlow() {
  const [step, setStep] = useState<number>(1)
  const [form2Data, setForm2Data] = useState({ email: "" })
  const [pending, setPending] = useState(false)
  const [serverErrors, setServerErrors] = useState<{ [key: string]: string }>()

  const handleStep1Submit = () => {
    setStep(2)
  }

  const handleStep2Submit = async (data: MemberApplication) => {
    setPending(true)
    setServerErrors(undefined) // Clear previous errors
    try {
      const result = await submitJoinForm(data)
      if (result.success) {
        setForm2Data(data)
        setStep(3)
      } else {
        setServerErrors(
          result.error ? { general: result.error } : result.errors
        )
        // Stay on step 2 to show errors
      }
    } catch {
      setServerErrors({
        general: "an unexpected error occurred. please try again.",
      })
      // Stay on step 2 to show errors
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      <ScrollToTopOnMount />
      <div>
        {step === 1 && <Step1 onNext={handleStep1Submit} />}
        {step === 2 && (
          <Step2
            onSubmit={handleStep2Submit}
            pending={pending}
            serverErrors={serverErrors}
          />
        )}
        {step === 3 && <Step3 email={form2Data.email} />}
      </div>
    </>
  )
}

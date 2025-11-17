"use client"
import { useSearchParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import Step1 from "./Step1"
import Step2 from "./Step2"
import Step3 from "./Step3"
import { submitJoinForm } from "./actions"

const JoinClient: React.FC = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [step, setStep] = useState<number>(1)
  const [form2Data, setForm2Data] = useState({ email: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serverErrors, setServerErrors] = useState<{ [key: string]: string }>(
    {}
  )

  useEffect(() => {
    const stepParam = searchParams.get("step")
    const stepNumber = stepParam ? parseInt(stepParam, 10) : 1
    if (stepNumber >= 1 && stepNumber <= 3) {
      setStep(stepNumber)
    } else {
      // If invalid step, go to step 1 with no query param
      router.replace("/join", { scroll: false })
    }
  }, [searchParams, router])

  const handleStep1Submit = () => {
    router.push("/join?step=2", { scroll: false })
  }

  const handleStep2Submit = async (data: { email: string }) => {
    setIsSubmitting(true)
    setServerErrors({}) // Clear previous errors
    try {
      const result = await submitJoinForm(data)
      if (result.success) {
        setForm2Data(data)
        router.push("/join?step=3", { scroll: false })
      } else {
        // Handle errors by setting them in state
        setServerErrors(result.errors || {})
        // Stay on step 2 to show errors
      }
    } catch {
      setServerErrors({
        general: "an unexpected error occurred. please try again.",
      })
      // Stay on step 2 to show errors
    } finally {
      setIsSubmitting(false)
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
            isSubmitting={isSubmitting}
            serverErrors={serverErrors}
          />
        )}
        {step === 3 && <Step3 email={form2Data.email} />}
      </div>
    </>
  )
}

export default JoinClient

"use client"

import { useState } from "react"
import ScrollToTopOnMount from "../../components/shared/ScrollToTopOnMount"
import Step1 from "./Step1"
import Step2 from "./Step2"
import Step3 from "./Step3"
// import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

// export const metadata = GenerateMetaData({
//   title: "join",
// })
const SequentialFormWrapper: React.FC = () => {
  const [step, setStep] = useState<number>(1)
  const [form2Data, setForm2Data] = useState({ email: "" })

  const handleStep1Submit = () => {
    setStep(2)
  }

  const handleStep2Submit = (data: { email: string }) => {
    setForm2Data(data)
    setStep(3)
  }

  return (
    <>
      <ScrollToTopOnMount />
      <div>
        {step === 1 && <Step1 onNext={handleStep1Submit} />}
        {step === 2 && <Step2 onSubmit={handleStep2Submit} />}
        {step === 3 && <Step3 email={form2Data.email} />}
      </div>
    </>
  )
}

export default SequentialFormWrapper

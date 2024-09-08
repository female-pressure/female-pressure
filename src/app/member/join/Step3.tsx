import React from "react"

interface Step3Props {
  email: string // Email address from Step 2
}

const Step3: React.FC<Step3Props> = ({ email }) => {
  return (
    <>
      <h1>verify email</h1>
      <p>to complete your application, please verify your email address.</p>
      <p>we sent an email to {email} with a verification link.</p>
    </>
  )
}

export default Step3

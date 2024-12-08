import React, { useState } from "react"
import LoginForm from "./LoginForm"
import ForgotPassword from "./ForgotPassword"
import PasswordSent from "./PasswordSent"

const LoginWrapper: React.FC = () => {
  const [state, setState] = useState<
    "login" | "forgotPassword" | "passwordSent"
  >("login")

  const handleBackToLogin = () => {
    setState("login")
  }

  const handlePasswordSent = () => {
    setState("passwordSent")
  }

  return (
    <div className="auth-dropdown" style={{ padding: "5% 10% 5% 10%" }}>
      {state === "login" && <LoginForm acceptsUsername={true} />}
      {state === "forgotPassword" && (
        <ForgotPassword
          onBackToLogin={handleBackToLogin}
          onPasswordSent={handlePasswordSent}
        />
      )}
      {state === "passwordSent" && (
        <PasswordSent onBackToLogin={handleBackToLogin} />
      )}
    </div>
  )
}

export default LoginWrapper

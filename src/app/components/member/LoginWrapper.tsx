import React, { useState } from "react"
import LoginForm from "./LoginForm"
import ForgotPassword from "./ForgotPassword"
import PasswordSent from "./PasswordSent"

const LoginWrapper: React.FC = () => {
  const [state, setState] = useState<
    "login" | "forgotPassword" | "passwordSent"
  >("login")

  const handleForgotPassword = () => {
    setState("forgotPassword")
  }

  const handleBackToLogin = () => {
    setState("login")
  }

  const handlePasswordSent = () => {
    setState("passwordSent")
  }

  return (
    <div className="auth-dropdown">
      {state === "login" && (
        <LoginForm onForgotPassword={handleForgotPassword} />
      )}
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

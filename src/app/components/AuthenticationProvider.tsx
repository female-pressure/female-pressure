import type { ReactNode } from "react"
import type { Authentication, Action } from "@/interfaces/Authentication"

import React, { useReducer } from "react"
import { useSession, SessionProvider } from "next-auth/react"
import { AuthenticationContext } from "@/context/authentication"
import authenticationReducer from "@/reducers/authenticationReducer"

interface Props {
  children: ReactNode
}

const AuthenticationProvider = ({ children }: Props) => {
  const session = useSession()
  return <SessionProvider>{children}</SessionProvider>
}

export default AuthenticationProvider

"use client"

import type { ReactNode } from "react"
import type Authentication from "@/interfaces/Authentication"
import { Action, SessionData } from "@/interfaces/session"
import { defaultSession, useSession, SessionContext } from "@/lib/session"

interface Props {
  children: ReactNode
}

function authenticationReducer(
  state: SessionData["authentication"],
  action: Action
): SessionData["authentication"] {
  if (action.type === "LOGIN" && action.payload) {
    const authentication = action.payload
    return authentication
  }

  if (action.type === "LOGOUT") {
    return { ...defaultSession.authentication }
  }

  return { ...state }
}

const AuthenticationProvider = ({ children }: Props) => {
  const [authentication, dispatch, clear] = useSession<
    SessionData["authentication"],
    Action
  >(authenticationReducer, defaultSession.authentication, "authentication")

  return (
    <SessionContext.Provider value={{ authentication, dispatch, clear }}>
      {children}
    </SessionContext.Provider>
  )
}

export default AuthenticationProvider

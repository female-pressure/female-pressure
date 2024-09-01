import React, { useContext } from "react"
import type { Authentication, Action } from "@/interfaces/Authentication"

export const AuthenticationContext = React.createContext<{
  authentication: Authentication | null
  dispatch: React.Dispatch<Action>
}>({
  authentication: null,
  dispatch: (action: Action) => {},
})

export function useAuthentication() {
  return useContext(AuthenticationContext)
}

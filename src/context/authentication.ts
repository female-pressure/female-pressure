import type { Authentication, Action } from "@/interfaces/Authentication"
import type { Dispatch } from "react"

import { createContext, useContext, useEffect } from "react"

const key = "authentication"

export const AuthenticationContext = createContext<{
  authentication: Authentication | null
  dispatch: Dispatch<Action>
}>({
  authentication: null,
  dispatch: (action: Action) => {},
})

export function initAuthentication(initalValue: Authentication | null) {
  if (typeof window.sessionStorage === "undefined") {
    return null
  }

  const stored = window.sessionStorage.getItem(key)

  if (!stored) {
    return null
  }

  return JSON.parse(stored)
}

export function useAuthentication() {
  const { authentication, dispatch } = useContext(AuthenticationContext)

  useEffect(() => {
    window.sessionStorage.setItem(key, JSON.stringify(authentication))
  }, [authentication])

  return { authentication, dispatch }
}

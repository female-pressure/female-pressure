import type ClientSession from "@/interfaces/ClientSession"
import type { Dispatch } from "react"

import { createContext, useContext, useEffect } from "react"

export const ClientSessionContext = createContext<{
  session: ClientSession | null
  dispatch: Dispatch<{ session: object }>
}>({
  session: null,
  dispatch: () => {},
})

export function initClientSession() {
  if (typeof sessionStorage === "undefined") {
    return null
  }
  const stored = sessionStorage.getItem("session")

  if (!stored) {
    return null
  }

  return JSON.parse(stored)
}

export function useClientSession() {
  const { session, dispatch } = useContext(ClientSessionContext)

  useEffect(() => {
    window.sessionStorage.setItem("session", JSON.stringify(session))
  }, [session])

  return { session, dispatch }
}

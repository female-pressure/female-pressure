"use client"

import { createContext, useContext } from "react"

// a write refused for the edit lock: the page marks the lock lost, so the
// panel offers "lock again", and shows the message in the flash
const LockRefusalContext = createContext<(message: string) => void>(() => {})

export const LockRefusalProvider = LockRefusalContext.Provider
export const useLockRefusal = () => useContext(LockRefusalContext)

"use client"

import { createContext, useContext, useEffect, useRef } from "react"

// a write refused for the edit lock: the page marks the lock lost, so the
// panel offers "lock again", and shows the message in the flash
const LockRefusalContext = createContext<(message: string) => void>(() => {})

export const LockRefusalProvider = LockRefusalContext.Provider
export const useLockRefusal = () => useContext(LockRefusalContext)

// asks the server whether her lock still holds; a lost one is reported like a
// refusal
const LockCheckContext = createContext<() => void>(() => {})

export const LockCheckProvider = LockCheckContext.Provider

// checks each time a form turns dirty, so a lost lock shows before the work
// rather than on save
export function useLockCheckWhenDirty(dirty: boolean) {
  const check = useContext(LockCheckContext)
  const checkRef = useRef(check)
  checkRef.current = check
  useEffect(() => {
    if (dirty) {
      checkRef.current()
    }
  }, [dirty])
}

"use client"

import { useEffect, useRef } from "react"
import { lockCheckFailedError } from "@/lib/validation/errorMessages"
import { redirectAfterSessionEnded } from "@/lib/sessionEnded"

type Callbacks = {
  // another admin holds the record: close the panel and say so
  onLockedByOther: () => void
  // a lock request failed: say so
  onError: (message: string) => void
  // the panel was closed and its lock released: reload, so "locked by" is current
  onClosedAndReleased: () => void
  // the lock ran out while the panel is still open: say so
  onLockExpired: () => void
}

// a release still on its way for a record; a lock for the same record waits
// for it, because dev strict mode and next's <Activity> run cleanup and effect
// back to back, and a POST that overtakes the DELETE locks nothing
const pendingReleases = new Map<number, Promise<unknown>>()

/*
 * holds the admin edit lock on the open record for as long as the table shows it.
 * the lock is taken in an effect and released in that effect's cleanup, so it
 * follows the panel through everything that can end it: closing or switching
 * the row, unmounting, leaving the page, and next's hidden <Activity>, which
 * runs the cleanup when the page is hidden and the effect again when back
 * brings it back. a failed release keeps the other admins out until the lock
 * expires, so errors are reported in both directions.
 */
export function useEditLock(memberId: number | null, callbacks: Callbacks) {
  const callbacksRef = useRef(callbacks)
  callbacksRef.current = callbacks
  const openIdRef = useRef(memberId)
  openIdRef.current = memberId

  useEffect(() => {
    if (memberId === null) {
      return
    }
    const url = `/api/admin/member/${memberId}/lock`
    let active = true
    let expiryTimer: ReturnType<typeof setTimeout> | undefined

    // a 401 means the session is gone: the login page says so, so there is no
    // message to show here
    const failureMessage = async (response: Response, message: string) => {
      if (response.status === 401) {
        redirectAfterSessionEnded()
        return null
      }
      const body = (await response.json().catch(() => null)) as {
        reference?: string
      } | null
      return body?.reference ? `${message} [code ${body.reference}]` : message
    }

    const lock = async () => {
      const failure = "this record could not be locked for editing"
      try {
        await pendingReleases.get(memberId)
        if (!active) {
          return
        }
        const response = await fetch(url, { method: "POST" })
        if (!active) {
          return
        }
        if (!response.ok) {
          const message = await failureMessage(response, failure)
          if (message) {
            callbacksRef.current.onError(message)
          }
          return
        }
        const { result, secondsLeft } = await response.json()
        if (!active) {
          return
        }
        if (typeof secondsLeft === "number") {
          // the seconds come from the database, so the computer's clock does not
          // matter; a background tab may run the timer late, never early
          clearTimeout(expiryTimer)
          expiryTimer = setTimeout(() => {
            if (active) {
              callbacksRef.current.onLockExpired()
            }
          }, secondsLeft * 1000)
          return
        }
        if (result) {
          return
        }
        // nothing was locked: either this admin already holds it, or another
        // admin took it in the meantime - only the check can tell
        const check = await fetch(url)
        if (!active) {
          return
        }
        if (!check.ok) {
          const message = await failureMessage(check, lockCheckFailedError)
          if (message) {
            callbacksRef.current.onError(message)
          }
          return
        }
        const { result: isLocked } = await check.json()
        if (active && isLocked) {
          callbacksRef.current.onLockedByOther()
        }
      } catch {
        if (active) {
          callbacksRef.current.onError(failure)
        }
      }
    }

    const release = () => {
      const pending = fetch(url, { method: "DELETE", keepalive: true })
        .then(async (response) => {
          if (!response.ok) {
            const message = await failureMessage(
              response,
              "the edit lock on this record could not be released"
            )
            if (message) {
              callbacksRef.current.onError(message)
            }
          } else if (openIdRef.current === null) {
            callbacksRef.current.onClosedAndReleased()
          }
        })
        .catch(() => {})
        .finally(() => {
          if (pendingReleases.get(memberId) === pending) {
            pendingReleases.delete(memberId)
          }
        })
      pendingReleases.set(memberId, pending)
      return pending
    }

    // a page restored from the browser's back/forward cache runs no effects
    const relockAfterRestore = (event: PageTransitionEvent) => {
      if (event.persisted) {
        void lock()
      }
    }

    void lock()
    window.addEventListener("pagehide", release)
    window.addEventListener("pageshow", relockAfterRestore)
    return () => {
      active = false
      clearTimeout(expiryTimer)
      window.removeEventListener("pagehide", release)
      window.removeEventListener("pageshow", relockAfterRestore)
      void release()
    }
  }, [memberId])
}

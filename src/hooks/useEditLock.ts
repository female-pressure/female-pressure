"use client"

import { useEffect, useRef, useState } from "react"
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
  // "lock again" worked: reload the record, another admin may have changed it
  // while the lock was lost
  onRelocked: () => void
  // while the lock is lost, another admin has taken the record (found by the
  // check or by a refused "lock again"): reload so "locked by" shows her
  onLockTaken: () => void
  // ... and has let it go again: "lock again" is possible, reload
  onLockFree: () => void
}

// how often a lost lock is checked for another admin while the tab is visible
const LOST_LOCK_CHECK_SECONDS = 30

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
 *
 * once the lock has run out (or a write was refused for it) lockLost is true and
 * the panel is read-only. nothing locks again until relock(), the "lock again"
 * button: not back navigation, not a page restored from the cache. while the
 * lock is lost the record is checked every LOST_LOCK_CHECK_SECONDS and when the
 * tab becomes visible again; lockTakenByOther says whether another admin holds
 * it, and the button is only offered when nobody does.
 */
export function useEditLock(memberId: number | null, callbacks: Callbacks) {
  const callbacksRef = useRef(callbacks)
  callbacksRef.current = callbacks
  const openIdRef = useRef(memberId)
  openIdRef.current = memberId
  // the record whose lock is lost; another record opened is not lost
  const [lostId, setLostId] = useState<number | null>(null)
  const lostIdRef = useRef(lostId)
  lostIdRef.current = lostId
  // bumped by relock(), so the effect releases and locks again
  const [attempt, setAttempt] = useState(0)
  // set by relock(), cleared once the attempt has an answer; a ref rather than
  // the attempt count so dev strict mode's second effect run still sees it
  const relockRequestedRef = useRef(false)
  // the lost record another admin holds now
  const [takenId, setTakenId] = useState<number | null>(null)
  const takenIdRef = useRef(takenId)
  takenIdRef.current = takenId

  // records who holds a lost lock; the callbacks only run when that changes
  const markTaken = (id: number, taken: boolean) => {
    if ((takenIdRef.current === id) === taken) {
      return
    }
    takenIdRef.current = taken ? id : null
    setTakenId(taken ? id : null)
    if (taken) {
      callbacksRef.current.onLockTaken()
    } else {
      callbacksRef.current.onLockFree()
    }
  }

  // the lock is no longer lost: regained, or the panel closed or switched. the
  // refs too, for an effect that runs before the next render
  const clearLost = () => {
    lostIdRef.current = null
    takenIdRef.current = null
    relockRequestedRef.current = false
    setLostId(null)
    setTakenId(null)
  }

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
      const failure = "this record could not be locked"
      const isRelock = lostIdRef.current === memberId
      if (isRelock && !relockRequestedRef.current) {
        return
      }
      // the lock is this admin's again: the panel becomes editable and reloads
      const regained = () => {
        if (isRelock) {
          clearLost()
          callbacksRef.current.onRelocked()
        }
      }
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
          relockRequestedRef.current = false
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
          // matter; a background tab may run the timer late, never early. a
          // write refused in the meantime has already marked the lock lost
          clearTimeout(expiryTimer)
          expiryTimer = setTimeout(() => {
            if (active && lostIdRef.current !== memberId) {
              setLostId(memberId)
              callbacksRef.current.onLockExpired()
            }
          }, secondsLeft * 1000)
          regained()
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
          relockRequestedRef.current = false
          const message = await failureMessage(check, lockCheckFailedError)
          if (message) {
            callbacksRef.current.onError(message)
          }
          return
        }
        const { result: isLocked } = await check.json()
        if (!active) {
          return
        }
        if (!isLocked) {
          // nobody holds it and nothing was locked: a row deleted meanwhile,
          // which the reload finds
          regained()
          return
        }
        if (isRelock) {
          // another admin took it between the last check and the click
          relockRequestedRef.current = false
          markTaken(memberId, true)
          return
        }
        callbacksRef.current.onLockedByOther()
      } catch {
        if (active) {
          relockRequestedRef.current = false
          callbacksRef.current.onError(failure)
        }
      }
    }

    const release = () => {
      const releaseFailure = "the lock on this record could not be released"
      const pending = fetch(url, { method: "DELETE", keepalive: true })
        .then(async (response) => {
          if (!response.ok) {
            const message = await failureMessage(response, releaseFailure)
            if (message) {
              callbacksRef.current.onError(message)
            }
          } else if (openIdRef.current === null) {
            callbacksRef.current.onClosedAndReleased()
          }
        })
        .catch(() => {
          // offline or no connection: only worth saying when the panel was
          // closed; leaving the page or switching rows has nothing left to
          // show it on
          if (openIdRef.current === null) {
            callbacksRef.current.onError(releaseFailure)
          }
        })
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
      // closed or switched to another record: reopening it starts with a fresh
      // lock
      if (openIdRef.current !== memberId) {
        clearLost()
      }
    }
  }, [memberId, attempt])

  const lockLost = memberId !== null && lostId === memberId

  // while the lock is lost: does another admin hold the record now
  useEffect(() => {
    if (!lockLost || memberId === null) {
      return
    }
    const url = `/api/admin/member/${memberId}/lock`
    let active = true

    const check = async () => {
      if (document.visibilityState !== "visible") {
        return
      }
      try {
        const response = await fetch(url)
        if (!active) {
          return
        }
        if (response.status === 401) {
          redirectAfterSessionEnded()
          return
        }
        // a failed check is not worth a message every half minute; the next
        // one may work, and a click on "lock again" still reports its own
        if (!response.ok) {
          return
        }
        const { result } = await response.json()
        if (active && lostIdRef.current === memberId) {
          markTaken(memberId, !!result)
        }
      } catch {
        // as above
      }
    }

    void check()
    const interval = setInterval(check, LOST_LOCK_CHECK_SECONDS * 1000)
    document.addEventListener("visibilitychange", check)
    return () => {
      active = false
      clearInterval(interval)
      document.removeEventListener("visibilitychange", check)
    }
  }, [memberId, lockLost])

  return {
    lockLost,
    lockTakenByOther: lockLost && takenId === memberId,
    // the "lock again" button
    relock: () => {
      relockRequestedRef.current = true
      setAttempt((count) => count + 1)
    },
    // a write was refused because the lock is gone
    markLost: () => setLostId(memberId),
  }
}

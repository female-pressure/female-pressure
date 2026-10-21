"use client"

import { useEffect, useRef, useState } from "react"
import {
  lockCheckFailedError,
  sessionEndedError,
  withReference,
} from "@/lib/validation/errorMessages"

type Callbacks = {
  // another admin holds the record: close the panel and say so
  onLockedByOther: () => void
  // a lock request failed: say so
  onError: (message: string) => void
  // the panel was closed and its lock released: reload, so "locked by" is current
  onClosedAndReleased: () => void
  // the lock ran out while the panel is still open: say so
  onLockExpired: () => void
  // another tab or window of hers opened the record and took the lock: say so
  onTakenOver: () => void
  // "lock again" worked: reload, another admin may have changed the record
  onRelocked: () => void
  // while the lock is lost, another admin has taken the record: reload so
  // "locked by" shows her
  onLockTaken: () => void
  // ... and has let it go again: "lock again" is possible, reload
  onLockFree: () => void
}

// how often a lost lock is checked for another admin while the tab is visible
const LOST_LOCK_CHECK_SECONDS = 30

// tabs of this browser tell each other which lock they took; the tab with the
// older lock on the same record becomes read-only
const LOCK_CHANNEL = "fp-edit-lock"
type LockMessage = { memberId: number; token: string }

// a release still in flight; a new lock for that record waits for it, because
// cleanup and effect run back to back in strict mode and under <Activity>, and
// a POST overtaking the DELETE locks nothing
const pendingReleases = new Map<number, Promise<unknown>>()

/*
 * Holds the edit lock exactly while the panel shows the record, releasing it
 * whenever the panel goes (closed, row switched, page left, hidden by
 * <Activity>). A failed release keeps other admins out until the lock expires,
 * so failures are reported both ways.
 *
 * Once the lock runs out, a write is refused for it or another tab of hers
 * opens the record, the panel is read-only and only relock() locks again, not
 * back navigation or a cached page. A release only frees the lock this page
 * took (its token), never a newer one of another tab or of the reloaded page.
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
  // the lost record another tab of hers has taken over
  const [otherTabId, setOtherTabId] = useState<number | null>(null)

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

  // no longer lost (regained, closed or switched); refs too, for an effect
  // that runs before the next render
  const clearLost = () => {
    lostIdRef.current = null
    takenIdRef.current = null
    relockRequestedRef.current = false
    setLostId(null)
    setTakenId(null)
    setOtherTabId(null)
  }

  useEffect(() => {
    if (memberId === null) {
      return
    }
    const url = `/api/admin/member/${memberId}/lock`
    let active = true
    let expiryTimer: ReturnType<typeof setTimeout> | undefined
    // the lock this page holds; null when it holds none, so nothing to release
    let token: string | null = null
    const channel =
      typeof BroadcastChannel === "undefined"
        ? null
        : new BroadcastChannel(LOCK_CHANNEL)

    // another tab took a newer lock on this record: read-only, and this page's
    // release would match nothing anyway
    const takenOver = () => {
      token = null
      clearTimeout(expiryTimer)
      setOtherTabId(memberId)
      setLostId(memberId)
      callbacksRef.current.onTakenOver()
    }

    if (channel) {
      channel.onmessage = (event: MessageEvent<LockMessage>) => {
        const message = event.data
        if (
          active &&
          token !== null &&
          message.memberId === memberId &&
          BigInt(message.token) > BigInt(token)
        ) {
          takenOver()
        }
      }
    }

    const failureMessage = async (response: Response, message: string) =>
      response.status === 401
        ? sessionEndedError
        : withReference(message, await response.json().catch(() => null))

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
          callbacksRef.current.onError(await failureMessage(response, failure))
          return
        }
        const { result, secondsLeft, token: newToken } = await response.json()
        if (!active) {
          return
        }
        if (typeof secondsLeft === "number") {
          token = newToken
          channel?.postMessage({ memberId, token: newToken } as LockMessage)
          // the seconds come from the database, so the local clock does not
          // matter; a background tab runs the timer late, never early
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
        // nothing was locked (her own lock would have been renewed): another
        // admin holds it, or the row is gone - only the check can tell
        const check = await fetch(url)
        if (!active) {
          return
        }
        if (!check.ok) {
          relockRequestedRef.current = false
          callbacksRef.current.onError(
            await failureMessage(check, lockCheckFailedError)
          )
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
      if (token === null) {
        // nothing of this page's to free; a closed panel still reloads
        return Promise.resolve().then(() => {
          if (openIdRef.current === null) {
            callbacksRef.current.onClosedAndReleased()
          }
        })
      }
      const releaseUrl = `${url}?token=${token}`
      token = null
      const pending = fetch(releaseUrl, { method: "DELETE", keepalive: true })
        .then(async (response) => {
          if (!response.ok) {
            callbacksRef.current.onError(
              await failureMessage(response, releaseFailure)
            )
          } else if (openIdRef.current === null) {
            callbacksRef.current.onClosedAndReleased()
          }
        })
        .catch(() => {
          // only worth saying when the panel was closed: leaving the page or
          // switching rows has nothing left to show it on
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
      channel?.close()
      window.removeEventListener("pagehide", release)
      window.removeEventListener("pageshow", relockAfterRestore)
      void release()
      // closed or switched: reopening the record starts with a fresh lock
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
        // silent: the header's login tab shows it
        if (response.status === 401) {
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
    lockInOtherTab: lockLost && otherTabId === memberId,
    // the "lock again" button
    relock: () => {
      relockRequestedRef.current = true
      setAttempt((count) => count + 1)
    },
    // a write was refused because the lock is gone
    markLost: () => setLostId(memberId),
    // whether her lock still holds; null when lost already, closed or the
    // check failed
    checkLock: async (): Promise<"held" | "taken" | "expired" | null> => {
      if (memberId === null || lostIdRef.current === memberId) {
        return null
      }
      try {
        const response = await fetch(`/api/admin/member/${memberId}/lock?own=1`)
        if (!response.ok) {
          return null
        }
        const { state } = await response.json()
        return openIdRef.current === memberId ? state : null
      } catch {
        return null
      }
    },
  }
}

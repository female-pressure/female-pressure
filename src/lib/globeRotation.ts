import { useSyncExternalStore } from "react"

import { prefersReducedMotion } from "./motion"

/** shared: the button sits in the content grid, the globe in its own layer
 *  behind it */
let rotating: boolean | null = null

const listeners = new Set<() => void>()

function getSnapshot(): boolean {
  if (rotating === null) {
    // first read, in the browser: follow the os setting
    rotating = !prefersReducedMotion()
  }

  return rotating
}

function getServerSnapshot(): boolean {
  return true
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

export function setGlobeRotating(next: boolean): void {
  if (next === rotating) {
    return
  }

  rotating = next
  listeners.forEach((listener) => listener())
}

export function useGlobeRotation(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

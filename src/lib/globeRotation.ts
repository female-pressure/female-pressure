import { useSyncExternalStore } from "react"

import { prefersReducedMotion } from "./motion"

/** Whether the home page globe is turning. Shared because the control and the
 *  globe live in different parts of the tree: the button sits in the content
 *  grid, the globe in its own layer behind it. */
let rotating: boolean | null = null

const listeners = new Set<() => void>()

function getSnapshot(): boolean {
  if (rotating === null) {
    // First read in the browser: follow the OS setting.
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

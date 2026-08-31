"use client"

import React, { useEffect, useState } from "react"
import classNames from "classnames"

import { setGlobeRotating, useGlobeRotation } from "@/lib/globeRotation"

import styles from "./home.module.scss"

/** Pause/resume the home page globe (WCAG 2.2.2: motion that starts on its
 *  own needs a way to stop it). */
export default function GlobeRotationToggle({
  className,
}: {
  className?: string
}) {
  const rotating = useGlobeRotation()

  // Client-only: the label depends on a browser setting the server cannot
  // know, so rendering after mount avoids a hydration mismatch.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return null
  }

  return (
    <button
      type="button"
      className={classNames(styles.rotationToggle, className)}
      onClick={() => setGlobeRotating(!rotating)}
      aria-label={rotating ? "pause globe rotation" : "resume globe rotation"}
    >
      {rotating ? (
        <svg width="14" height="16" viewBox="0 0 12 14" aria-hidden="true">
          <rect x="2.5" y="1" width="1.8" height="12" fill="currentColor" />
          <rect x="7.7" y="1" width="1.8" height="12" fill="currentColor" />
        </svg>
      ) : (
        <svg width="14" height="16" viewBox="0 0 12 14" aria-hidden="true">
          <path d="M1.5 1 11 7l-9.5 6z" fill="currentColor" />
        </svg>
      )}
    </button>
  )
}

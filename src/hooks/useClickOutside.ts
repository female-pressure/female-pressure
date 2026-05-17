import { useEffect } from "react"
import React from "react"

export function useClickOutside(
  refs: React.RefObject<HTMLElement | null>[],
  handlers: (() => void)[],
  active: boolean[]
) {
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      refs.forEach((ref, i) => {
        if (ref.current && !ref.current.contains(event.target as Node)) {
          handlers[i]()
        }
      })
    }
    if (active.some(Boolean)) {
      document.addEventListener("mousedown", handleClickOutside)
    } else {
      document.removeEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, active)
}

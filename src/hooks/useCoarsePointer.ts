import { useEffect, useState } from "react"

// True where the primary pointer is a fingertip. Starts false so the server
// render and the first client render agree.
export function useCoarsePointer() {
  const [isCoarsePointer, setIsCoarsePointer] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(pointer: coarse)")
    const update = () => setIsCoarsePointer(query.matches)

    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return isCoarsePointer
}

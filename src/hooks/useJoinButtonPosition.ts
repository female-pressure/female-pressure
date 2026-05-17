import { useEffect, useRef, useState } from "react"

export function useJoinButtonPosition() {
  const ref = useRef<HTMLDivElement>(null)
  const [joinButtonPosition, setJoinButtonPosition] = useState<{
    left: number
    width: number
  } | null>(null)

  useEffect(() => {
    function updatePosition() {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        setJoinButtonPosition({ left: centerX - 40, width: rect.width }) // 40 = radius of JoinButton
      }
    }

    updatePosition()
    window.addEventListener("resize", updatePosition)
    return () => window.removeEventListener("resize", updatePosition)
  }, [])

  return { ref, joinButtonPosition }
}

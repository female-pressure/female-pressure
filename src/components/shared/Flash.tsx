"use client"

import FlashMessage from "./FlashMessage"
import type { FlashState } from "@/hooks/useFlash"

interface Props {
  flash: FlashState
  onClear: () => void
}

/**
 * Renders a useFlash() message and clears the owning state on dismiss/timeout,
 * so a dismissed message doesn't replay on navigation. Pair with useFlash:
 *
 *   const { flash, clearFlash, showSuccess } = useFlash()
 *   <Flash flash={flash} onClear={clearFlash} />
 */
const Flash = ({ flash, onClear }: Props) => (
  <FlashMessage
    isVisible={flash !== null}
    variant={flash?.variant}
    duration={flash?.duration}
    callback={onClear}
  >
    {flash?.message ?? ""}
  </FlashMessage>
)

export default Flash

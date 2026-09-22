"use client"

import FlashMessage from "./FlashMessage"
import type { FlashState } from "@/hooks/useFlash"

interface Props {
  flash: FlashState
  onClear: () => void
}

/**
 * Shows a useFlash() message and clears it on dismiss or timeout, so it does
 * not come back on the next navigation:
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

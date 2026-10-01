"use client"

import FlashMessage from "./FlashMessage"
import type { FlashState } from "@/hooks/useFlash"

interface Props {
  flash: FlashState
  onClear: () => void
}

/** clears the message on dismiss or timeout, so it does not come back */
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

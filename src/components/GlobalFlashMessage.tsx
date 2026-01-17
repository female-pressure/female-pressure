"use client"

import { getGlobalFlashMessage, clearGlobalFlashMessage } from "@/lib/flash"
import FlashMessage from "@/components/shared/FlashMessage"

export default function GlobalFlashMessage() {
  const flashMessage = getGlobalFlashMessage()
  return !!flashMessage ? (
    <FlashMessage
      isVisible={true}
      duration={7}
      callback={clearGlobalFlashMessage}
    >
      {flashMessage}
    </FlashMessage>
  ) : null
}

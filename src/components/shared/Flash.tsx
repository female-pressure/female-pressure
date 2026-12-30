"use client"

import FlashMessage from "./FlashMessage"
import type { FlashState } from "@/hooks/useFlash"
import { mailtoHref } from "@/lib/mailtoHref"
import type UnsentMail from "@/interfaces/UnsentMail"

interface Props {
  flash: FlashState
  onClear: () => void
}

const withMailLink = (message: string, mail: UnsentMail) => {
  const [before, after] = message.split(mail.to)
  return (
    <>
      {before}
      <a href={mailtoHref(mail)}>{mail.to}</a>
      {after}
    </>
  )
}

/** clears the message on dismiss or timeout, so it does not come back */
const Flash = ({ flash, onClear }: Props) => (
  <FlashMessage
    isVisible={flash !== null}
    variant={flash?.variant}
    duration={flash?.duration}
    callback={onClear}
  >
    {flash?.mail
      ? withMailLink(flash.message, flash.mail)
      : (flash?.message ?? "")}
  </FlashMessage>
)

export default Flash

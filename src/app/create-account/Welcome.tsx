"use client"

import Cookies from "js-cookie"
import FlowResult from "@/components/member/FlowResult"

interface Props {
  name: string
}

export default function Welcome({ name }: Props) {
  // the cookie can only be unset in a client component
  Cookies.remove("welcome")
  return (
    <FlowResult title="welcome">
      In our network, {name}, it's great to have you on board!
      <br />
      <br />
      your account has been created. you can now log in and update your
      settings.
    </FlowResult>
  )
}

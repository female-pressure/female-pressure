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
      it’s great to have you on board, {name}!
      <br />
      <br />
      your account has been created. you can now log in to explore the network
      and update your settings.
    </FlowResult>
  )
}

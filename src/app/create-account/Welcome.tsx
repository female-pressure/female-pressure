"use client"

import Link from "next/link"
import Cookies from "js-cookie"
import FlowResult from "@/components/member/FlowResult"

interface Props {
  name: string
}

export default function Welcome({ name }: Props) {
  Cookies.remove("welcome")
  return (
    <FlowResult title="welcome">
      it's great to have you on board, {name}!
      <br />
      <br />
      your account has been created. you can now{" "}
      <Link href="/member/login" className="clicklink">
        log in
      </Link>{" "}
      to explore the network and update your settings.
    </FlowResult>
  )
}

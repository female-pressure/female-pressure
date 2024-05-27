import React from "react"
import Link from "next/link"

interface Props {
  clearSession: () => void
}

const MemberAreaMenu = ({ clearSession }: Props) => (
  <menu>
    <li>
      <Link href="/my-profile">My Profile</Link>
    </li>
    <li>
      <Link href="/settings">Settings</Link>
    </li>
    <li>
      <a onClick={clearSession}>Logout</a>
    </li>
  </menu>
)

export default MemberAreaMenu

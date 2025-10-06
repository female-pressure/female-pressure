import React from "react"
import Image from "next/image"
import Link from "next/link"
import { type MenuItem } from "./menuItems"
import fpLogo from "../../../../public/fp-main-logo-outline.svg"
import type { Route } from "next"

interface Props {
  headerStyles: {
    menuButton: string
    menuLabel: string
    logo: string
  }
  item: MenuItem
  idx: number
}

const DesktopMenuButton = ({ headerStyles, item, idx }: Props) => (
  <Link
    key={item.id + idx}
    className={headerStyles.menuButton}
    href={("/" + item.id) as Route}
    passHref
  >
    <span className={headerStyles.menuLabel}>{item.label}</span>
    {item.id === "home" ? (
      <Image
        src={fpLogo}
        className={headerStyles.logo}
        alt={"female pressure logo"}
      />
    ) : null}
  </Link>
)

export default DesktopMenuButton

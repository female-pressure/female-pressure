import React from "react"
import headerStyles from "./Header-desktop.module.scss"
import "../../styles/variable.module.sass"
import Link from "next/link"
import Image from "next/image"
import fpLogo from "../../../../public/fp-main-logo-outline.svg"

const menuItems = [
  { id: "", name: "" },
  { id: "search", name: "Search" },
  { id: "projects", name: "Projects" },
  { id: "events", name: "Events" },
  { id: "links", name: "Links" },
  { id: "about", name: "About" },
  { id: "login", name: "Login" },
]

export default function Header() {
  console.log(headerStyles.menuButton)

  return (
    <div className={headerStyles.header}>
      {menuItems.map((item, idx) => (
        <div className={headerStyles.buttonWrapper}>
          <Link
            key={item.id + idx}
            className={
              headerStyles.menuButton + ` menu${idx + 1} ${item.id}_nav`
            }
            href={"/" + item.id}
            passHref
          >
            <span className={headerStyles.menuContent}>{item.name}</span>
            {item.id === "" ? (
              <Image
                src={fpLogo}
                className={headerStyles.logo}
                alt={"female pressure logo"}
              />
            ) : null}
          </Link>

          {item.id === "login" ? (
            <Link passHref href="/join" className={headerStyles.circle}>
              <span className={headerStyles.menuContent}>join</span>
            </Link>
          ) : null}
        </div>
      ))}
    </div>
  )
}

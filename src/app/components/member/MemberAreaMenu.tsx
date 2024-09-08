import React, { useContext } from "react"
import Link from "next/link"

import { useAuthentication } from "@/context/authentication"
import { signOut } from "next-auth/react"

import "../../styles/variable.module.sass"
import styles from "./MemberAreaMenu.module.scss"

interface Props {
  isAdmin: boolean
}

interface MenuItem {
  action: string | (() => void)
  name: string
  hoverColor: string
  adminOnly: boolean
}

const UserMenu = ({ isAdmin }: Props) => {
  const { dispatch } = useAuthentication()
  const menuItems: MenuItem[] = [
    {
      action: "member/settings",
      name: "Settings",
      hoverColor: "#4D9BAF",
      adminOnly: false,
    },
    {
      action: "member/saved-profiles",
      name: "Saved profiles",
      hoverColor: "#6AB4BF",
      adminOnly: false,
    },
    {
      action: "member/view-profile",
      name: "View your profile",
      hoverColor: "#88C6CF",
      adminOnly: false,
    },
    {
      action: "admin/home",
      name: "Admin area",
      hoverColor: "#A0D4DC",
      adminOnly: true,
    },
    {
      action: signOut,
      name: "Logout",
      hoverColor: "#B8E2E8",
      adminOnly: false,
    },
  ]

  return (
    <menu>
      {menuItems
        .filter(({ adminOnly }) => !adminOnly || (adminOnly && isAdmin))
        .map((item, idx) => (
          <div
            key={`item-${idx}`}
            className={styles.dropdownButtonWrapper}
            style={
              {
                backgroundColor: "#D8F2F6",
                "--hover-color": item.hoverColor,
              } as React.CSSProperties
            }
          >
            <Link
              className={styles.dropdownButton}
              href={
                typeof item.action === "string"
                  ? `/${item.action}`
                  : window.location
              }
              onClick={
                typeof item.action === "function" ? item.action : undefined
              }
              passHref
            >
              <span className={styles.dropdownText}>{item.name}</span>
            </Link>
          </div>
        ))}
    </menu>
  )
}

export default UserMenu

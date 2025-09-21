import React from "react"
import Link from "next/link"
import type { Route } from "next"

import { signOut } from "next-auth/react"

import "../../styles/variables.module.scss"
import styles from "./MemberAreaMenu.module.scss"

interface Props {
  isAdmin: boolean
  profileUrl: string
  setOpen: (open: boolean) => void
}

interface MenuItem {
  action: string | (() => void)
  name: string
  hoverColor: string
  adminOnly: boolean
}

const UserMenu = ({ isAdmin, profileUrl, setOpen }: Props) => {
  const menuItems = (profileUrl: string): MenuItem[] => [
    {
      action: "member/profile-settings",
      name: "Profile settings",
      hoverColor: "#4D9BAF",
      adminOnly: false,
    },
    {
      action: "member/account-settings",
      name: "Account settings",
      hoverColor: "#6AB4BF",
      adminOnly: false,
    },
    {
      action: "member/saved-profiles",
      name: "Saved profiles",
      hoverColor: "#88C6CF",
      adminOnly: false,
    },
    {
      action: profileUrl,
      name: "View your profile",
      hoverColor: "#A0D4DC",
      adminOnly: false,
    },
    {
      action: "admin/home",
      name: "Admin area",
      hoverColor: "#B8E2E8",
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
      {menuItems(profileUrl)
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
                (typeof item.action === "string"
                  ? `/${item.action}`
                  : "") as Route
              }
              onClick={(e) => {
                if (typeof item.action === "function") {
                  e.preventDefault()
                  item.action()
                }
                setOpen(false)
              }}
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

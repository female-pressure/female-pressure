import React from "react"
import Link from "next/link"
import type { Route } from "next"

import { signOut } from "next-auth/react"

import "@/styles/variables.module.scss"
import styles from "./MemberAreaMenu.module.scss"

interface Props {
  isAdmin: boolean
  setOpen: (open: boolean) => void
}

const UserMenu = ({ isAdmin, setOpen }: Props) => {
  interface MenuItem {
    action: Route | (() => void)
    name: string
    hoverColor: string
    adminOnly: boolean
  }

  const menuItems = (): MenuItem[] => [
    {
      action: "/member/profile-settings",
      name: "profile settings",
      hoverColor: "#4D9BAF",
      adminOnly: false,
    },
    {
      action: "/member/account-settings",
      name: "account settings",
      hoverColor: "#6AB4BF",
      adminOnly: false,
    },
    {
      action: "/member/saved-profiles",
      name: "saved profiles",
      hoverColor: "#88C6CF",
      adminOnly: false,
    },
    {
      action: "/member/view-profile",
      name: "view your profile",
      hoverColor: "#A0D4DC",
      adminOnly: false,
    },
    ...(process.env.NODE_ENV !== "production" && !isAdmin
      ? ([
          {
            action: () => {
              document.cookie = "fp_force_admin=true; path=/"
              setOpen(false)
              window.location.href = "/member/admin"
            },
            name: "enable admin test mode",
            hoverColor: "#B8E2E8",
            adminOnly: false,
          },
        ] as MenuItem[])
      : []),
    {
      action: "/member/admin",
      name: "admin area",
      hoverColor: "#B8E2E8",
      adminOnly: true,
    },
    {
      action: () => signOut(), // wrap in function to match () => void
      name: "log out",
      hoverColor: isAdmin ? "#C8ECF2" : "#B8E2E8",
      adminOnly: false,
    },
  ]

  return (
    <menu>
      {menuItems()
        .filter(({ adminOnly }) => !adminOnly || (adminOnly && isAdmin))
        .map((item, idx) =>
          typeof item.action === "function" ? (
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
              <button
                className={styles.logoutButton}
                onClick={() => {
                  if (typeof item.action === "function") {
                    item.action()
                    setOpen(false)
                  }
                }}
              >
                <div className={styles.dropdownTextWrapper}>
                  <span className={styles.dropdownText}>{item.name}</span>
                </div>
              </button>
            </div>
          ) : (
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
                href={item.action as Route}
                onClick={() => setOpen(false)}
              >
                <div className={styles.dropdownTextWrapper}>
                  <span className={styles.dropdownText}>{item.name}</span>
                </div>
              </Link>
            </div>
          )
        )}
    </menu>
  )
}

export default UserMenu

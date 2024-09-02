import React, { useContext } from "react"

import { useAuthentication } from "@/context/authentication"
import "../../styles/variable.module.sass"
import styles from "./MemberAreaMenu.module.scss"
import Link from "next/link"

interface Props {
  isAdmin: boolean
}

interface MenuItem {
  id: string
  name: string
  hoverColor: string
  adminOnly: boolean
}

const menuItems: MenuItem[] = [
  {
    id: "member/settings",
    name: "Settings",
    hoverColor: "#4D9BAF",
    adminOnly: false,
  },
  {
    id: "member/saved-profiles",
    name: "Saved profiles",
    hoverColor: "#6AB4BF",
    adminOnly: false,
  },
  {
    id: "member/view-profile",
    name: "View your profile",
    hoverColor: "#88C6CF",
    adminOnly: false,
  },
  {
    id: "admin/home",
    name: "Admin area",
    hoverColor: "#A0D4DC",
    adminOnly: true,
  },
  { id: "logout", name: "Logout", hoverColor: "#B8E2E8", adminOnly: false },
]

const UserMenu = ({ isAdmin }: Props) => {
  const { dispatch } = useAuthentication()
  const logout = (ev: React.MouseEvent) => {
    ev.preventDefault()
    dispatch({ type: "LOGOUT" })
  }
  return (
    <menu>
      {menuItems
        .filter(({ adminOnly }) => !adminOnly || (adminOnly && isAdmin))
        .map((item, idx) => (
          <div
            key={item.id + idx}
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
              href={"/" + item.id}
              onClick={item.id === "logout" ? logout : undefined}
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

import React, { useContext } from "react"
import { SessionContext } from "@/lib/session"

import "../../styles/variable.module.sass"
import styles from "./MemberAreaMenu.module.scss"
import Link from "next/link"

interface UserMenuProps {
  isAdmin: boolean
}

interface MenuItem {
  id: string
  name: string
  hoverColor: string
  adminOnly: boolean
}

const menuItems: MenuItem[] = [
  { id: "settings", name: "Settings", hoverColor: "#4D9BAF", adminOnly: false },
  {
    id: "saved-profiles",
    name: "Saved profiles",
    hoverColor: "#6AB4BF",
    adminOnly: false,
  },
  {
    id: "view-profile",
    name: "View your profile",
    hoverColor: "#88C6CF",
    adminOnly: false,
  },
  {
    id: "admin-area",
    name: "Admin area",
    hoverColor: "#A0D4DC",
    adminOnly: true,
  },
  { id: "logout", name: "Logout", hoverColor: "#B8E2E8", adminOnly: false },
]

const UserMenu: React.FC<UserMenuProps> = ({ isAdmin }) => {
  const { dispatch } = useContext(SessionContext)
  const logout = () => dispatch(null)
  return (
    <>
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
    </>
  )
}

export default UserMenu

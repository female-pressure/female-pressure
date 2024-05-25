import React from "react"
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

const usermenueItems: MenuItem[] = [
  { id: "settings", name: "Settings", hoverColor: "#4D9BAF", adminOnly: false },
  {
    id: "savedprofiles",
    name: "Saved profiles",
    hoverColor: "#6AB4BF",
    adminOnly: false,
  },
  {
    id: "viewprofile",
    name: "View your profile",
    hoverColor: "#88C6CF",
    adminOnly: false,
  },
  {
    id: "adminarea",
    name: "Admin area",
    hoverColor: "#A0D4DC",
    adminOnly: true,
  },
  { id: "logout", name: "Logout", hoverColor: "#B8E2E8", adminOnly: false },
]

const UserMenu: React.FC<UserMenuProps> = ({ isAdmin }) => {
  const filteredUserMenu = isAdmin
    ? usermenueItems
    : usermenueItems.filter((item) => !item.adminOnly)

  return (
    <>
      {filteredUserMenu.map((item, idx) => (
        <div
          key={`${item}-${idx}`}
          className={styles.dropdownButtonWrapper}
          style={
            {
              backgroundColor: "#D8F2F6",
              "--hover-color": item.hoverColor,
            } as React.CSSProperties
          }
        >
          <Link
            key={item.id + idx}
            className={styles.dropdownButton}
            href={"/" + item.id}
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

import React, { useState } from "react"
import Link from "next/link"
import MemberArea from "../member/MemberArea"
import DesktopMenuButton from "./DesktopMenuButton"
import { menuItems } from "./menuItems"
import headerStyles from "./HeaderDesktop.module.scss"
import "../../styles/variable.module.sass"

const Header: React.FC = () => {
  const [memberAreaExpanded, setMemberAreaExpanded] = useState<boolean>(false)
  return (
    <div className={headerStyles.header}>
      {menuItems.map((item, idx) => (
        <div
          key={`${item}-${idx}`}
          className={headerStyles.buttonWrapper}
          style={{ backgroundColor: item.color }}
        >
          {item.id === "login" ? (
            <>
              <MemberArea
                expanded={memberAreaExpanded}
                toggleExpanded={() =>
                  setMemberAreaExpanded(!memberAreaExpanded)
                }
              />
            </>
          ) : (
            <DesktopMenuButton
              headerStyles={headerStyles as any}
              item={item}
              idx={idx}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default Header

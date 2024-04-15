import React from "react"
import { useState } from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../styles/variable.module.sass"
import Link from "next/link"
import Image from "next/image"
import fpLogo from "../../../../public/fp-main-logo-outline.svg"
import loginSymbol from "../../../../public/symbols/login-symbol.svg"

import { Fade as Hamburger } from "hamburger-react"

interface MenuItem {
  id: string
  name: string
  color: string
}

const menuItems: MenuItem[] = [
  { id: "dropdown", name: "", color: "#409FAD" },
  { id: "home", name: "", color: "#89C7C6" },
  { id: "login", name: "Login", color: "#D8F2F6" },
]

const dropdownItems: MenuItem[] = [
  { id: "search", name: "Search", color: "#409FAD" },
  { id: "projects", name: "Projects", color: "#3BC0A3" },
  { id: "events", name: "Events", color: "#00FE77" },
  { id: "links", name: "Links", color: "#00FFC5" },
  { id: "about", name: "About", color: "#00FFFD" },
]

const HeaderMobile: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
    console.log("PUSHED")
  }

  return (
    <>
      <div className={headerStyles.header}>
        <div className={headerStyles.menuWrapper}>
          <div
            className={headerStyles.buttonWrapper}
            onClick={toggleDropdown}
            style={{ cursor: "pointer", backgroundColor: "#00FE77" }}
          >
            <Hamburger
              distance="sm"
              size={25}
              toggle={setIsDropdownOpen}
              toggled={isDropdownOpen}
            />
          </div>

          <div
            className={headerStyles.buttonWrapper}
            style={{ backgroundColor: "#89C7C6" }}
          >
            <Link className={headerStyles.menuButton} href={"/"}>
              <Image
                src={fpLogo}
                className={
                  headerStyles.logo +
                  ` ${isDropdownOpen ? headerStyles.hide : ""}`
                }
                alt={"female pressure logo"}
              />
            </Link>
          </div>
          <div
            className={headerStyles.buttonWrapper}
            style={{ backgroundColor: "#D8F2F6" }}
          >
            <Link className={headerStyles.menuButton} href={"/login"}>
              {isLoggedIn ? (
                <Image src={loginSymbol} alt={"login symbol"} />
              ) : (
                <span className={headerStyles.menuContent}>login</span>
              )}
            </Link>
          </div>
        </div>

        {/* DROPDOWN */}
        <div
          className={
            headerStyles.dropdownWrapper +
            ` ` +
            headerStyles.dropdown +
            ` ${isDropdownOpen ? headerStyles.open : ""}`
          }
        >
          <div
            className={headerStyles.buttonWrapper}
            style={{
              backgroundColor: "#D8F2F6",
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Hamburger
              distance="sm"
              size={25}
              toggle={setIsDropdownOpen}
              toggled={isDropdownOpen}
            />
            <Link
              key="login"
              className={headerStyles.menuButton}
              style={{ paddingRight: "24px", marginLeft: "85%" }}
              href={"/login"}
              passHref
            >
              <span className={headerStyles.menuContent}>login</span>
            </Link>
          </div>

          {dropdownItems.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className={
                headerStyles.buttonWrapper + " " + headerStyles.addHover
              }
              style={{
                backgroundColor: item.color,
              }}
            >
              <Link
                key={item.id + idx}
                className={headerStyles.menuButton}
                href={"/" + item.id}
                passHref
              >
                <span className={headerStyles.menuContent}>{item.name}</span>
              </Link>
            </div>
          ))}
          <Link
            href="/join"
            className={
              headerStyles.circle +
              ` ${isDropdownOpen ? "" : headerStyles.hide}`
            }
          >
            <span className={headerStyles.menuContent}>join</span>
          </Link>
        </div>
      </div>
    </>
  )
}

export default HeaderMobile

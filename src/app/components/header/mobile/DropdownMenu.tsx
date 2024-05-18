import React from "react"
import { useState } from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"
import Link from "next/link"
import Image from "next/image"

import fpLogo from "../../../../../public/fp-main-logo-outline.svg"
import loginSymbol from "../../../../../public/symbols/login-symbol.svg"

interface HamburgerProps {

    toggle: () => void;
}

interface MenuItem {
  id: string
  name: string
  color: string
}

const dropdownItems: MenuItem[] = [
  { id: "search", name: "Search", color: "#409FAD"},
  { id: "projects", name: "Projects", color: "#3BC0A3"},
  { id: "events", name: "Events", color: "#00FE77"},
  { id: "links", name: "Links", color: "#00FFC5"},
  { id: "about", name: "About", color: "#00FFFD"},
]

const HamburgerProps : React.FC<HamburgerProps> = ({ toggle }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <>
<div
          className={
            headerStyles.dropdownWrapper +
            ` ` +
            headerStyles.dropdown +
            ` ${isMenuOpen ? headerStyles.open : ""}`
          }
        >
          <div
            className={headerStyles.buttonWrapper}
            style={{
              backgroundColor: "#D8F2F6",
            }}
          >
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
              headerStyles.circle + ` ${isMenuOpen ? "" : headerStyles.hide}`
            }
          >
            <span className={headerStyles.menuContent}>join</span>
          </Link>
        </div>
  </>
  );
};

export default HamburgerProps;

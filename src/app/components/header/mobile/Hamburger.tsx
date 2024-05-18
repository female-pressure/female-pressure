// components/Hamburger.tsx
import React from 'react';
import styles from './Hamburger.module.scss';
import { useState } from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"
import Link from "next/link"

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

const Hamburger: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenuOpen = () => {
    setIsMenuOpen(!isMenuOpen)    
  }

  return (
    <>
    <div className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`} onClick={toggleMenuOpen}>
      <div className={styles.line}></div>
      <div className={styles.line}></div>
      <div className={styles.line}></div>
    </div>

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

export default Hamburger;

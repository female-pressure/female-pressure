import React from "react"
import { useState } from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"
import Link from "next/link"
import Image from "next/image"

import Hamburger from "./Hamburger"
import LoginButton from "./LoginButton"
import fpLogo from "../../../../../public/fp-main-logo-outline.svg"
import loginSymbol from "../../../../../public/symbols/login-symbol.svg"

interface MenuItem {
  id: string
  name: string
  color: string
  adminOnly: boolean
}



const HeaderMobile: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }
  

  return (
    <>
      <div className={headerStyles.header}>
        {/*Mobile header menu*/}
        <div className={headerStyles.menuWrapper}>
          {/*Hamburger menu*/}
          <div className={headerStyles.buttonWrapper}>
            <Hamburger/>
          </div>
          {/*F:P logo*/}

          {/*F:P Login button*/}
          <LoginButton isLoggedIn={isLoggedIn} isAdmin={isAdmin}/>
        </div>
      </div>
    </>
  )
}

export default HeaderMobile

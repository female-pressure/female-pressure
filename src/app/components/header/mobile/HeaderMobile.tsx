import React from "react"
import { useState, useEffect } from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"
import User from "@/interfaces/User"
import Hamburger from "./Hamburger"
import FPLogo from "./FPLogo"
import MemberArea from "../../member/MemberArea"

interface Props {
  isLoggedIn: boolean
  isAdmin: boolean
  user: User | null
}

const HeaderMobile: React.FC<Props> = ({ user, isLoggedIn, isAdmin }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isAnythingOpen, setIsAnythingOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
    setIsLoginOpen(false)
  }

  const toggleLogin = () => {
    setIsLoginOpen(!isLoginOpen)
    setIsMenuOpen(false)
  }

  useEffect(() => {
    if (isMenuOpen || isLoginOpen) {
      setIsAnythingOpen(true)
    }
    if (!isMenuOpen && !isLoginOpen) {
      setIsAnythingOpen(false)
    }
    return () => {}
  }, [isLoginOpen, isMenuOpen])

  return (
    <>
      <div className={headerStyles.header}>
        {/*Mobile header menu*/}
        <div className={headerStyles.menuWrapper}>
          {/*Hamburger menu*/}
          <div className={headerStyles.buttonWrapper} onClick={toggleMenu}>
            <Hamburger
              isMenuOpen={isMenuOpen}
              isLoggedIn={isLoggedIn}
              isLoginOpen={isLoginOpen}
            />
          </div>
          {/*F:P logo*/}
          <div className={headerStyles.buttonWrapper}>
            <FPLogo anythingOpen={isAnythingOpen} />
          </div>
          {/*F:P Login button*/}
          <div className={headerStyles.buttonWrapper} onClick={toggleLogin}>
            <MemberArea
              user={user}
              isMenuOpen={isMenuOpen}
              isLoggedIn={isLoggedIn}
              isAdmin={isAdmin}
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default HeaderMobile

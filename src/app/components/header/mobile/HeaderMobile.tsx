import React from "react"
import { useState , useEffect} from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"

import Hamburger from "./Hamburger"
import FPLogo from "./FPLogo"
import LoginButton from "./LoginButton"

interface MenuItem {
  id: string
  name: string
  color: string
  adminOnly: boolean
}

interface HeaderProps {
  isLoggedIn: boolean
  isAdmin: boolean
}

const HeaderMobile: React.FC<HeaderProps> = ({isLoggedIn,isAdmin}) => {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAnythingOpen, setIsAnythingOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsLoginOpen(false);
  }

  const toggleLogin = () => {
    setIsLoginOpen(!isLoginOpen)
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (isMenuOpen||isLoginOpen){
      setIsAnythingOpen(true)
    }
    if (!isMenuOpen&&!isLoginOpen){
      setIsAnythingOpen(false)
    }  
    return () => {
    }
  }, [isLoginOpen, isMenuOpen])

  return (
    <>
      <div className={headerStyles.header}>
        {/*Mobile header menu*/}
        <div className={headerStyles.menuWrapper}>
          {/*Hamburger menu*/}
          <div className={headerStyles.buttonWrapper} onClick={toggleMenu}>
            <Hamburger isMenuOpen={isMenuOpen}/>
          </div>
          {/*F:P logo*/}
          <div className={headerStyles.buttonWrapper}>
            <FPLogo anythingOpen={isAnythingOpen}/>
          </div>
          {/*F:P Login button*/}
          <div className={headerStyles.buttonWrapper} onClick={toggleLogin}>
            <LoginButton isLoggedIn={isLoggedIn} isAdmin={isAdmin} isLoginOpen={isLoginOpen}/>
          </div>
        </div>
      </div>
    </>
  )
}

export default HeaderMobile

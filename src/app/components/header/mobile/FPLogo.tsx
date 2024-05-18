// components/Hamburger.tsx
import React from 'react';
import styles from './Hamburger.module.scss';
import { useState } from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"
import Link from "next/link"
import Image from "next/image"
import fpLogo from "../../../../../public/fp-main-logo-outline.svg"

interface HamburgerProps {
    toggle: () => void;
  }

const FPLogo: React.FC<FPLogoProps> = ({anythingOpen}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenuOpen = () => {
    setIsMenuOpen(!isMenuOpen)    
  }

  return (
    <div
    className={headerStyles.buttonWrapper}
  >
    <Link className={headerStyles.menuButton} href={"/"}>
      <Image
        src={fpLogo}
        className={
          headerStyles.logo + ` ${isMenuOpen ? headerStyles.hide : ""}`
        }
        alt={"female pressure logo"}
      />
    </Link>
  </div>
  );
};

export default FPLogo;

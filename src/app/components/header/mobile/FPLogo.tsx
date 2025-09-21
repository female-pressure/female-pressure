import React from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variables.module.scss"
import Link from "next/link"
import Image from "next/image"
import fpLogo from "../../../../../public/fp-main-logo.svg"

interface FPLogoProps {
  anythingOpen: boolean
}

const FPLogo: React.FC<FPLogoProps> = ({ anythingOpen }) => {
  return (
    <div className={headerStyles.buttonWrapper}>
      <Link className={headerStyles.menuButton} href={"/"}>
        <Image
          src={fpLogo}
          className={
            headerStyles.logo + ` ${anythingOpen ? headerStyles.logoHide : ""}`
          }
          alt={"female pressure logo"}
        />
      </Link>
    </div>
  )
}

export default FPLogo

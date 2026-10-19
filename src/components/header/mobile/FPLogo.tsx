import React from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "@/styles/variables.module.scss"
import Link from "next/link"
import Image from "next/image"
import fpLogo from "../../../../public/fp-main-logo.svg"

interface FPLogoProps {
  anythingOpen: boolean
}

const FPLogo: React.FC<FPLogoProps> = ({ anythingOpen }) => {
  return (
    <div className={headerStyles.buttonWrapper}>
      <Link
        className={`${headerStyles.menuButton} ${headerStyles.logoLink}`}
        href={"/"}
        // the logo fades out while the menu or member area is open
        inert={anythingOpen}
      >
        <Image
          src={fpLogo}
          width={100}
          height={100}
          className={
            headerStyles.logo + ` ${anythingOpen ? headerStyles.logoHide : ""}`
          }
          alt={"female pressure logo"}
          priority
        />
      </Link>
    </div>
  )
}

export default FPLogo

import React from "react"
import headerStyles from "./HeaderMobile.module.scss"
import "../../../styles/variable.module.sass"
import Link from "next/link"
import Image from "next/image"
import loginSymbol from "../../../../../public/symbols/login-symbol.svg"

interface LoginButtonProps {
    isLoggedIn: boolean;
    isAdmin: boolean;
    isLoginOpen: boolean;
}

interface MenuItem {
  id: string
  name: string
  color: string
  adminOnly: boolean
}

const usermenueItems: MenuItem[] = [
  { id: "settings", name: "Settings", color: "#4D9BAF", adminOnly:false},
  { id: "savedprofiles", name: "Saved profiles", color: "#6AB4BF", adminOnly:false},
  { id: "viewprofile", name: "View your profile", color: "#88C6CF", adminOnly:false},
  { id: "adminarea", name: "Admin area", color: "#A0D4DC", adminOnly:true},
  { id: "logout", name: "Logout", color: "#B8E2E8", adminOnly:false},
]

const LoginButton: React.FC<LoginButtonProps> = ({ isLoggedIn, isAdmin, isLoginOpen}) => {

  const filteredUserMenu = isAdmin
  ? usermenueItems
  : usermenueItems.filter(item => !item.adminOnly);


  return (
    <>
    <div
      className={headerStyles.buttonWrapper}
    >
      {isLoggedIn ?
          <Image
            className={headerStyles.loginSymbol}
            src={loginSymbol}
            alt={"login symbol"}
          />
          :
          <Link className={headerStyles.menuButton} href={"/login"}>
            <span className={headerStyles.login}>login</span>
          </Link>
      }
    </div>
    <div
    className={
      headerStyles.dropdownWrapper +
      ` ` +
      headerStyles.loginDropdown +
      ` ${isLoginOpen ? headerStyles.open : ""}`
    }
  >
    <div
      className={headerStyles.buttonWrapper}
      style={{
        backgroundColor: "#D8F2F6",
      }}
    >
    </div>

    {filteredUserMenu.map((item, idx) => (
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
        headerStyles.circle + ` ${isLoginOpen ? "" : headerStyles.hide}`
      }
    >
      <span className={headerStyles.menuContent}>join</span>
    </Link>
  </div>
  </>
  );
};

export default LoginButton;

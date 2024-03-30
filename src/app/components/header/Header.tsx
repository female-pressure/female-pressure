import React from "react"
import headerStyles from "./Header.module.scss"
import variables from "../../styles/variable.module.sass"
import MemberArea from "../member/MemberArea"
import Link from 'next/link'

const menuItems = [
  { id: "home", name: ""},
  { id: "search", name: "Search"},
  { id: "projects", name: "Projects"},
  { id: "events", name: "Events"},
  { id: "links", name: "Links"},
  { id: "about", name: "About"},
  { id: "login", name: "Login"},
]

export default function Header (){

  console.log(headerStyles.menuButton);
  
    return (
      <div className={headerStyles.header}>
        {menuItems.map((item, idx) => (
          <>
          <Link
            key={item.id + idx}
            className={headerStyles.menuButton + ` menu-button menu-link link-padding menu${idx+1} ${item.id}_nav`}
            href={"/"+item.id}
          >

          <span className="text-lowercase">{item.name}</span>

          </Link>
          {item.id==="login"? (
            <span>
            <Link href="/join" className={headerStyles.circle}>join</Link>
            </span>
          ):(null)}
          {console.log(item.id)}
          
          {item.id==="home"? (
            <span className={headerStyles.logo}>
            <Link href="/" >
              <img src= "./assets/fp-main-logo-outline.svg" className={headerStyles.logo} alt="" />
            </Link>
            </span>
          ):(null)}
        </>))}
      </div>
      
    )
  }
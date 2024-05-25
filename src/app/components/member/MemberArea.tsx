"use client"
import React, { useState, useEffect } from "react"
import User from "@/interfaces/User"
import MemberAreaMenu from "./MemberAreaMenu"
import LoginButton from "./LoginButton"
import LoginForm from "./LoginForm"
import styles from "./MemberArea.module.scss"

interface Props {
  user: User | null
  isAdmin: boolean
  isLoggedIn: boolean
}

const MemberArea: React.FC<Props> = ({ isLoggedIn, isAdmin }) => {
  const [open, setOpen] = useState<boolean>(false)

  const handleKeyDown = (event: KeyboardEvent) => {
    console.log(event)

    if (event.metaKey && event.shiftKey) {
      if (event.key === ";") {
        setOpen((prev) => !prev)
      }
    }
  }

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  return (
    <div className={styles.memberArea} onClick={() => setOpen(!open)}>
      <LoginButton isLoggedIn={isLoggedIn} />
      <div className={styles.dropdownWrapper + ` ${open ? styles.open : ""}`}>
        {isLoggedIn ? <MemberAreaMenu isAdmin={isAdmin} /> : <LoginForm />}
      </div>
    </div>
  )
}

export default MemberArea

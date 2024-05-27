"use client"

import React, { useState } from "react"
import { useSession } from "@/lib/session"
import User from "@/interfaces/User"
import MemberAreaMenu from "./MemberAreaMenu"
import LoginButton from "./LoginButton"
import LoginForm from "./LoginForm"
import styles from "./MemberArea.module.scss"

interface Props {
  expanded: boolean
  toggleExpanded: () => void
}

const MemberArea = (props: Props) => {
  const [session, setSession] = useSession()
  const clearSession = () =>
    setSession({
      authentication: {
        user: undefined,
        authenticated: false,
        token: undefined,
      },
    })

  return (
    <div className={styles.MemberArea}>
      <LoginButton onClick={props.toggleExpanded} />
      {props.expanded && (
        <div className={styles.dropDown}>
          {session.authentication.authenticated ? (
            <MemberAreaMenu clearSession={clearSession} />
          ) : (
            <LoginForm />
          )}
        </div>
      )}
    </div>
  )
}

export default MemberArea

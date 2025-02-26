import React from "react"
import styles from "./JoinButton.module.scss"
import Link from "next/link"

interface Props {
  isLoggedIn: boolean
}

const JoinButton: React.FC<Props> = ({ isLoggedIn }) => (
  <>
    {/*if not logged in, add circle to the menu */}
    {!isLoggedIn ? (
      <Link passHref href="/member/join" className={styles.circle}>
        <span className={""}>join</span>
      </Link>
    ) : null}
  </>
)

export default JoinButton

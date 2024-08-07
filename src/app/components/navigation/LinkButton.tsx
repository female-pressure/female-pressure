import React from "react"
import Link from "next/link"
import styles from "./LinkButton.module.scss"

const LinkButton = (props: { href: string; children: React.ReactNode }) => (
  <Link href={props.href} className={styles.linkButton}>
    {props.children}
  </Link>
)

export default LinkButton

import React from "react"
import Link from "next/link"
import styles from "./LinkButton.module.scss"
import type { Route } from "next"

const LinkButton = (props: { href: string; children: React.ReactNode }) => (
  <Link href={props.href as Route} className={styles.linkButton}>
    {props.children}
  </Link>
)

export default LinkButton

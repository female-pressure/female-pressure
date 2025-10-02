import React from "react"
import Link from "next/link"
import styles from "./LinkButton.module.scss"
import type { Route } from "next"

const LinkButton = ({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) => (
  <Link href={href as Route} className={styles.linkButton}>
    {children}
  </Link>
)

export default LinkButton

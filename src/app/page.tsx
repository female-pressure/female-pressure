import React from "react"
import Link from "next/link"
import LinkButton from "../app/components/navigation/LinkButton"
import "../app/globals.scss"
import styles from "./page.module.css"

export default function Home() {
  return (
    <div className={styles.main}>
      <section>
        <h1>female pressure</h1>
        <p className={styles.grid}>
          <LinkButton href="/search">member search</LinkButton>
          <LinkButton href="/explore">intercative map</LinkButton>
        </p>
      </section>
    </div>
  )
}

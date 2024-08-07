import React from "react"
import Link from "next/link"
import LinkButton from "../components/navigation/LinkButton"
import "../globals.scss"
import styles from "../page.module.css"

export default function Home() {
  console.log("homepage")
  return (
    <div className={styles.main}>
      <section>
        <h1>female pressure</h1>
        <p className={styles.grid}>
          <LinkButton href="/search">member search</LinkButton>
          <LinkButton href="/interactive-map">interactive map</LinkButton>
        </p>
      </section>
    </div>
  )
}

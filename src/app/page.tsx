import React from "react"
import Link from "next/link"
import LinkButton from "../app/components/navigation/LinkButton"
import "../app/globals.scss"
//import styles from "./page.module.css"
import styles from "./home.module.scss"


export default function Home() {
  return (
      <section>
        <h1 style={{marginBottom:"0px"}}>female:pressure</h1>
        <h3>database of people operating in electronic music <span style={{float:"right"}}>current members:<b>XXXX</b></span></h3>
        <div className={styles.homeContainer}>
          <div className={styles.buttonContainer}>
            <LinkButton href="/search">member search</LinkButton>
            <LinkButton href="/explore">intercative map</LinkButton>
          </div>
          <div></div>
          <div className={styles.homeBox}>
            <h3>randomly featured artist <span style={{float:"right"}}>↻</span></h3>
          </div>
          <div className={styles.homeBox}>
          <h3>current female:pressure project <span style={{float:"right"}}>↻</span></h3>
          </div>
        </div>
      </section>
  )
}

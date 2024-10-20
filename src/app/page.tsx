import React from "react"
import Link from "next/link"
import LinkButton from "../app/components/navigation/LinkButton"
import "../app/globals.scss"
import styles from "./page.module.css"

export default function Home() {
  return (
      <section>
        <h1 style={{marginBottom:"0px"}}>female:pressure</h1>
        <h3>database of people operating in electronic music</h3>
        <h3 style={{fontWeight:"400"}}>current members:<b>XXXX</b></h3>
        <p>
          <LinkButton href="/search">member search</LinkButton>
          <LinkButton href="/explore">intercative map</LinkButton>
        </p>
      </section>
  )
}

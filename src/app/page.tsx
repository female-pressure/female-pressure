import React from "react"
import Link from "next/link"
import Image from "next/image"
import ProjectComponent from "./components/home/CurrentProjects"
import { getProjects } from "@/db/models/projectsModel"
import type Project from "../interfaces/models/projects"
import LinkButton from "../app/components/navigation/LinkButton"
import "../app/globals.scss"
//import styles from "./page.module.css"
import styles from "./home.module.scss"
import cardStyles from "./projects/projects.module.scss"

export const dynamic = "force-dynamic"

export default async function Home() {
  const projects: Project[] = await getProjects()
  const currentProjects = projects.filter((item) => item.current === true)
  console.log(currentProjects)

  return (
    <section>
      <h1 style={{ marginBottom: "0px" }}>female:pressure</h1>
      <h3>
        database of people operating in electronic music{" "}
        {/* <span style={{float:"right"}}>current members:<b>XXXX</b></span>*/}
      </h3>
      <div className={styles.homeContainer}>
        <div className={styles.buttonContainer}>
          <LinkButton href="/search">member search</LinkButton>
          <LinkButton href="/explore">intercative map</LinkButton>
        </div>
        <div className={styles.empty}></div>
        <div className={styles.homeBox}>
          <h3>
            randomly featured artist <span style={{ float: "right" }}>↻</span>
          </h3>
        </div>
        <div className={styles.homeBox}>
          <ProjectComponent data={currentProjects} />
        </div>
      </div>
    </section>
  )
}

import React from "react"
import ProjectComponent from "./components/home/CurrentProjects"
import { getProjects } from "@/db/models/projectsModel"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"
import type Project from "../interfaces/models/projects"
import LinkButton from "../app/components/navigation/LinkButton"
import WorldMap from "./components/explore/WorldMap"
import "../app/globals.scss"
import styles from "./home.module.scss"
import Image from "next/image"

export const dynamic = "force-dynamic"

export default async function Home() {
  const projects: Project[] = await getProjects()
  const currentProjects = projects.filter((item) => item.current === true)
  const memberCount = await getMemberCount()
  const data = await getMembersPerCountry()

  return (
    <section>
      <h1 style={{ marginBottom: "0px" }}>female:pressure</h1>
      <h3>
        database of people operating in electronic music{" "}
        <span className={styles.mobileHide} style={{ float: "right" }}>
          current members:
          <b style={{ fontSize: "18px" }}>{" " + memberCount}</b>
        </span>
      </h3>
      <div className={styles.homeContainer}>
        <div className={styles.buttonContainer}>
          <LinkButton href="/search">member search</LinkButton>
          <LinkButton href="/interactive-map">interactive map</LinkButton>
        </div>
        <div className={styles.empty}></div>
        <div className={styles.homeBox}>
          <h3
            style={{
              alignItems: "center",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            randomly featured artist{" "}
            <Image
              src={`/symbols/refresh-arrow.png`}
              alt={"refresh arrow"}
              width={16}
              height={15}
              style={{ margin: 0, float: "right", cursor: "pointer" }}
              //onClick={incrementCounter}
            />
          </h3>
        </div>
        <div className={styles.homeBox}>
          <ProjectComponent data={currentProjects} />
        </div>
        <h3 className={styles.mobileShow}>
          current members:
          <b style={{ fontSize: "18px" }}>{" " + memberCount}</b>
        </h3>
        <div className={styles.mapContainer}>
          <WorldMap data={data} />
        </div>
      </div>
    </section>
  )
}

import type Project from "../../../interfaces/models/projects"

import Image from "next/image"
import { getProjects } from "@/db/models/projectsModel"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"
import ProjectComponent from "./CurrentProjects"
import LinkButton from "../navigation/LinkButton"
import WorldMap from "../map/WorldMap"
import MemberCount from "../shared/MemberCount"

import "../../globals.scss"
import styles from "../../home.module.scss"

export const dynamic = "force-dynamic"

export default async function Home() {
  const projects = await getProjects()
  const currentProjects = projects.filter((item) => item.current === true)
  const memberCount = await getMemberCount()
  const data = await getMembersPerCountry()
  const mapOpts = {
    showControls: false,
    delayAnimation: false,
    interactiveCountries: false,
    initialZoomLevel: 1,
  }

  return (
    <section className={styles.homePage}>
      <h1 style={{ marginBottom: "0px" }}>female:pressure</h1>
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
        }}
      >
        <h3>database of people operating in electronic music </h3>
        <MemberCount memberCount={memberCount} />
      </div>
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
          <WorldMap data={data} opts={mapOpts} />
        </div>
      </div>
    </section>
  )
}

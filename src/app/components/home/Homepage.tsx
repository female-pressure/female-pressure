import type Project from "../../../interfaces/models/projects"

import Image from "next/image"
import { getProjects } from "@/db/models/projectsModel"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"
import CurrentProject from "./CurrentProjects"
import FeaturedArtist from "./FeaturedArtist"
import Heading from "./Heading"
import HomeBox from "./HomeBox"
import LinkButton from "../navigation/LinkButton"
import WorldMap from "../map/WorldMap"
import MemberCount from "../shared/MemberCount"

import "../../globals.scss"
import styles from "./home.module.scss"

export const dynamic = "force-dynamic"

export default async function Home() {
  const projects = await getProjects()
  const currentProjects = projects.filter((item) => item.current === "true")
  const memberCount = await getMemberCount()
  const data = await getMembersPerCountry()
  const mapOpts = {
    showControls: false,
    delayAnimation: false,
    userInteraction: false,
    initialZoomLevel: 2,
    graticuleTransparency: 0.05,
    height: "800px",
  }
  const artistData = [
    {
      name: "emily j electric",
      city: "sheffield",
      country: "united kingdom",
      genres: [
        "trance",
        "techno",
        "tech house",
        "minimal techno",
        "funky techno",
        "minimal",
        "drum & bass",
        "viking folk",
        "bardcore",
      ],
      field: ["dj", "live performer", "instrumentalist", "sound artist"],
      aka: ["served level", "apollo slice"],
      link: "test.femalepressure.net",
    },
  ]

  return (
    <>
      <section className={styles.homePage}>
        <Heading>
          <MemberCount
            memberCount={memberCount}
            className={styles.mobileHide}
          />
        </Heading>
        <div className={styles.homeContainer}>
          <div className={styles.buttonContainer}>
            <LinkButton href="/search">member search</LinkButton>
            <LinkButton href="/interactive-map">interactive map</LinkButton>
          </div>
          <HomeBox>
            <FeaturedArtist data={artistData} />
          </HomeBox>
          <HomeBox>
            <CurrentProject data={currentProjects} />
          </HomeBox>
          <MemberCount
            memberCount={memberCount}
            className={styles.mobileShow}
          />
        </div>
        <div className={styles.empty}></div>
      </section>
      <div className={styles.mapContainer}>
        <div>
          <WorldMap data={data} opts={mapOpts} />
        </div>
      </div>
    </>
  )
}

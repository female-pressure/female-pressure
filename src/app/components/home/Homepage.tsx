import { getCurrentProjects } from "../../../db/models/projectsModel"
import { getRandomMember } from "../../../db/models/randomMemberModel"
import {
  getMemberCount,
  getMembersPerCountry,
} from "../../../db/models/searchModel"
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
  const currentProjects = await getCurrentProjects()
  const randomMember = await getRandomMember()
  const memberCount = await getMemberCount()
  const mapData = await getMembersPerCountry()
  const mapOpts = {
    delayAnimation: false,
    userInteraction: false,
    initialZoomLevel: 2,
    graticuleTransparency: 0.05,
    height: "800px",
  }
  const initialProjectIndex = Math.floor(Math.random() * currentProjects.length)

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
            <FeaturedArtist data={randomMember} />
          </HomeBox>
          <HomeBox>
            <CurrentProject
              data={currentProjects}
              initialIndex={initialProjectIndex}
            />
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
          <WorldMap data={mapData} opts={mapOpts} />
        </div>
      </div>
    </>
  )
}

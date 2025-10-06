import { getCurrentProjects } from "@/db/models/projectsModel"
import { getRandomMember } from "@/db/models/randomMemberModel"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"
import CurrentProject from "./CurrentProject"
import FeaturedArtist from "./FeaturedArtist"
import Heading from "./Heading"
import HomeBox from "./HomeBox"
import LinkButton from "./LinkButton"
import GlobeHome from "../globe/GlobeHomeWrapper"
import MemberCount from "../shared/MemberCount"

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
      <section>
        <Heading>
          <MemberCount
            memberCount={memberCount}
            className={styles.mobileHide}
          />
        </Heading>
        <div className={styles.homeContainer}>
          <div className={styles.buttonContainer}>
            <LinkButton href="/search">member search</LinkButton>
            <LinkButton href="/interactive-globe">interactive globe</LinkButton>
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
          <GlobeHome data={mapData} {...mapOpts} />
        </div>
      </div>
    </>
  )
}

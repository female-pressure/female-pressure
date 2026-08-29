import { getCurrentProjects } from "@/db/models/projectsModel"
import { getRandomMember } from "@/db/models/randomMemberModel"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"

import CurrentProject from "./CurrentProject"
import FeaturedArtist from "./FeaturedArtist"
import Heading from "./Heading"
import HomeBox from "./HomeBox"
import LinkButton from "./LinkButton"
import HomeGlobe from "./HomeGlobe"
import GlobeRotationToggle from "./GlobeRotationToggle"
import MemberCount from "../shared/MemberCount"
import HomeClientWrapper from "./HomeClientWrapper" // New client-only component
import classNames from "classnames"

import styles from "./home.module.scss"

export default async function Home() {
  const currentProjects = await getCurrentProjects()
  const randomMember = await getRandomMember()
  const memberCount = await getMemberCount()
  const mapData = await getMembersPerCountry()
  const initialProjectIndex = Math.floor(Math.random() * currentProjects.length)

  return (
    <>
      <section>
        <Heading>
          <MemberCount
            memberCount={memberCount}
            className={classNames(styles.mobileHide, styles.memberCountDesktop)}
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

          <div className={styles.memberCountRow}>
            <MemberCount
              memberCount={memberCount}
              className={classNames(
                styles.mobileShow,
                styles.memberCountRowItem
              )}
            />
            <GlobeRotationToggle className={styles.toggleInRow} />
          </div>

          {/* Only visible on mobile and if user is NOT logged in */}
          <HomeClientWrapper />
        </div>

        <div className={styles.empty}></div>
      </section>

      <div className={styles.mapContainer}>
        <HomeGlobe data={mapData} />
        <GlobeRotationToggle className={styles.toggleFloating} />
      </div>
    </>
  )
}

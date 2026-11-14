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
import HomeClientWrapper from "./HomeClientWrapper"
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
      <section className={styles.homeSection}>
        <Heading>
          <MemberCount
            memberCount={memberCount}
            className={classNames(styles.mobileHide, styles.memberCountDesktop)}
          />
        </Heading>
        <div className={styles.homeContainer}>
          <div className={styles.buttonContainer}>
            <LinkButton href="/search">member search</LinkButton>
            <LinkButton href="/projects/facts-2024">FACTS</LinkButton>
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

          <p className={styles.about}>
            a transnational, feminist, anti-racist network and database of women
            and gender non-conforming people in electronic music, sound
            practice, and related visual arts. raising visibility since 1998.
          </p>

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

          {/* only on mobile, and only when logged out */}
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

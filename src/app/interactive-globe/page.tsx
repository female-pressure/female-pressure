import { connection } from "next/server"
import React from "react"
import {
  getMemberCount,
  getMembersPerCity,
  getMembersPerCountry,
} from "@/db/models/searchModel"
import Globe from "@/components/globe/Globe"
import MemberCount from "@/components/shared/MemberCount"
import styles from "./interactive.module.scss"

import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "interactive globe",
  description:
    "play with our interactive globe and find female:pressure members in 90 countries around the world.",
})

export default async function InteractiveGlobePage() {
  await connection()
  const memberCount = await getMemberCount()
  const data = await getMembersPerCountry()
  const cities = await getMembersPerCity()
  return (
    <>
      <ScrollToTopOnMount />
      <h1>interactive globe</h1>
      <div className={styles.mapSection}>
        <MemberCount memberCount={memberCount} />
        <div className={styles.mapWrapper}>
          <Globe data={data} cities={cities} variant="interactive" />
        </div>
      </div>

      <div className={styles.exploreText}>
        explore our members around the world! you can rotate and zoom the globe
        to see how many female:pressure members live in each country. tap or
        click on a country to view a list of its members. tap or click on a dot
        to see the members in that place.
      </div>
    </>
  )
}

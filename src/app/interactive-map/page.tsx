import React from "react"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"
import WorldMap from "../components/map/WorldMap"
import MemberCount from "../components/shared/MemberCount"

import "../page.module.css"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "interactive map",
  description:
    "play with our interactive globe and find female:pressure members in 90 countries around the world.",
})
export const dynamic = "force-dynamic"

export default async function ExplorePage() {
  const memberCount = await getMemberCount()
  const data = await getMembersPerCountry()
  return (
    <>
      <ScrollToTopOnMount />
      <h1>interactive map</h1>
      <MemberCount memberCount={memberCount} />
      <WorldMap data={data} />
      <p style={{ marginTop: "40px" }}>
        explore our members around the world! you can zoom in and out, turn the
        globe, and see how many f:p members reside in a country by moving the
        mouse over the map. on click you will get a list of the members from a
        specific country.
      </p>
    </>
  )
}

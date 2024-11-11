import React from "react"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"
import WorldMap from "../components/map/WorldMap"
import MemberCount from "../components/shared/MemberCount"
import "../page.module.css"

export const dynamic = "force-dynamic"

export default async function ExplorePage() {
  const memberCount = await getMemberCount()
  const data = await getMembersPerCountry()
  return (
    <div>
      <h1>interactive map</h1>
      <MemberCount memberCount={memberCount} />
      <WorldMap data={data} />
    </div>
  )
}

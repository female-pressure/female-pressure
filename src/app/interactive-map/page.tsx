import React from "react"
import { getMemberCount, getMembersPerCountry } from "@/db/models/searchModel"
import WorldMap from "../components/map/WorldMap"
import "../page.module.css"

export const dynamic = "force-dynamic"

export default async function ExplorePage() {
  const memberCount = await getMemberCount()
  const data = await getMembersPerCountry()
  return (
    <div className="mb-4">
      <h3>interactive map</h3>
      <div>member count: {memberCount}</div>
      <WorldMap data={data} showControls={true} />
    </div>
  )
}

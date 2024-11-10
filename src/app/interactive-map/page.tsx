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
      <h1>interactive map</h1>
      <h3>
        current members:<b style={{ fontSize: "18px" }}>{memberCount}</b>
      </h3>
      <WorldMap data={data} />
    </div>
  )
}

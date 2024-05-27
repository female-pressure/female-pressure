import React from "react"
import { getMemberCount } from "@/db/models/searchModel"
import WorldMap from "../components/explore/WorldMap"
import "../page.module.css"

export default async function ExplorePage() {
  const memberCount = await getMemberCount()
  return (
    <div className="mb-4">
      <h3>explore members</h3>
      <div>member count: {memberCount}</div>
      <WorldMap />
    </div>
  )
}

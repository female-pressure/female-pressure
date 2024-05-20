import React from "react"
import WorldMap from "../components/explore/WorldMap"
import "../page.module.css"

export default function ExplorePage() {
  return (
    <div>
      <div className="mb-4">
        <h3>explore members</h3>
        <WorldMap />
      </div>
    </div>
  )
}

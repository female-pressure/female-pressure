"use client"

import React from "react"

import Globe from "../globe/Globe"
import { CountryData } from "@/lib/createAm5Globe"
import { useGlobeRotation } from "@/lib/globeRotation"

import styles from "./home.module.scss"

type HomeGlobeProps = {
  data: CountryData[]
}

/** The home page's background globe. Its pause control lives in the content
 *  grid (GlobeRotationToggle) rather than here, because this layer is
 *  z-index -1 and sits behind the page content. */
export default function HomeGlobe({ data }: HomeGlobeProps) {
  const rotating = useGlobeRotation()

  return (
    <div className={styles.globeLayer}>
      <Globe data={data} variant="home" height="800px" rotating={rotating} />
    </div>
  )
}

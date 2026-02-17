"use client"

import React, { useEffect, useRef } from "react"
import { useAm5Globe, CountryData } from "@/hooks/useAm5Globe"
import styles from "./Globe.module.scss"

interface GlobeHomeProps {
  data: CountryData[]
  initialZoomLevel?: number
  graticuleTransparency?: number
  delayAnimation?: boolean
  height?: string
}

export default function GlobeHome({
  data,
  initialZoomLevel = 2,
  graticuleTransparency = 0.05,
  delayAnimation = false,
  height = "800px",
}: GlobeHomeProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const { dispose } = useAm5Globe({
      rootElement: chartRef.current,
      data,
      interactive: false,
      zoomLevel: initialZoomLevel,
      graticuleOpacity: graticuleTransparency,
      delayAnimation,
    })

    return () => dispose()
  }, [data, initialZoomLevel, graticuleTransparency, delayAnimation])

  return (
    <div
      ref={chartRef}
      className={`${styles.mapContainer} ${styles.homeGlobe}`}
      style={{ minHeight: height }}
    />
  )
}

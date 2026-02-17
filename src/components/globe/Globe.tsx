"use client"

import React, { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useAm5Globe, CountryData } from "@/hooks/useAm5Globe"
import styles from "./Globe.module.scss"

interface GlobeOpts {
  delayAnimation?: boolean
  userInteraction?: boolean
  initialZoomLevel?: number
  graticuleTransparency?: number
  height?: string
}

interface GlobeProps {
  data: CountryData[]
  opts?: GlobeOpts
}

export default function Globe({ data, opts }: GlobeProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const router = useRouter()

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const { dispose } = useAm5Globe({
      rootElement: chartRef.current,
      data,
      interactive: opts?.userInteraction ?? true,
      zoomLevel: opts?.initialZoomLevel ?? 2,
      graticuleOpacity: opts?.graticuleTransparency ?? 0.07,
      delayAnimation: opts?.delayAnimation ?? true,
      onCountryClick: (id) => {
        router.push(`/search?countries=${id}`)
      },
    })

    return () => dispose()
  }, [data, opts, router])

  return (
    <div
      ref={chartRef}
      className={`${styles.mapContainer} ${
        opts?.height === "interactiveGlobe" ? styles.interactiveGlobe : ""
      }`}
    />
  )
}

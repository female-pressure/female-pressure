"use client"

import React, { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { initAm5Globe, CountryData } from "@/lib/initAm5Globe"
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
  className?: string
}

export default function Globe({ data, opts, className }: GlobeProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const router = useRouter()
  const dataRef = useRef(data)
  const optsRef = useRef(opts)
  const routerRef = useRef(router)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const { dispose } = initAm5Globe({
      rootElement: chartRef.current,
      data: dataRef.current,
      interactive: optsRef.current?.userInteraction ?? true,
      zoomLevel: optsRef.current?.initialZoomLevel ?? 2,
      graticuleOpacity: optsRef.current?.graticuleTransparency ?? 0.07,
      delayAnimation: optsRef.current?.delayAnimation ?? true,
      onCountryClick: (id) => {
        routerRef.current.push(`/search?countries=${id}`)
      },
    })

    return () => dispose()
  }, [])

  return (
    <div
      ref={chartRef}
      className={`${styles.mapContainer} ${className ?? ""}`}
    />
  )
}

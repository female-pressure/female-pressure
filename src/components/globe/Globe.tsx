"use client"

import React, { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { createAm5Globe, CountryData } from "@/lib/createAm5Globe"
import styles from "./Globe.module.scss"

type GlobeVariant = "home" | "interactive"

interface GlobeProps {
  data: CountryData[]
  /** "home" = transparent background globe, "interactive" = clickable/zoomable */
  variant?: GlobeVariant
  zoomLevel?: number
  graticuleOpacity?: number
  delayAnimation?: boolean
  /** Only used by the "home" variant (sets minHeight). */
  height?: string
}

export default function Globe({
  data,
  variant = "interactive",
  zoomLevel = variant === "interactive" ? 1 : 2,
  graticuleOpacity = variant === "interactive" ? 0.07 : 0.05,
  delayAnimation = variant !== "home",
  height,
}: GlobeProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const router = useRouter()

  // Keep the latest router without making it an effect dependency, so the
  // globe is never rebuilt just because router identity changed.
  const onCountryClick = useRef((id: string) => {
    router.push(`/search?countries=${id}`)
  })
  onCountryClick.current = (id: string) => {
    router.push(`/search?countries=${id}`)
  }

  const interactive = variant === "interactive"

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const { dispose } = createAm5Globe({
      rootElement: chartRef.current,
      data,
      interactive,
      zoomLevel,
      graticuleOpacity,
      delayAnimation,
      // home: stay transparent over the gradient, cull the far side instead.
      // interactive: solid page, so use the opaque sphere.
      showBackgroundSphere: variant === "interactive",
      cullBackface: variant === "home",
      onCountryClick: interactive
        ? (id) => onCountryClick.current(id)
        : undefined,
    })

    return () => dispose()
    // Depend on primitives + data only — never on a freshly-built `opts` object.
  }, [data, variant, interactive, zoomLevel, graticuleOpacity, delayAnimation])

  const className = [
    styles.mapContainer,
    variant === "home" ? styles.homeGlobe : styles.interactiveGlobe,
  ].join(" ")

  return (
    <div
      ref={chartRef}
      className={className}
      style={height ? { minHeight: height } : undefined}
    />
  )
}

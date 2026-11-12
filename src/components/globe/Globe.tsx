"use client"

import React, { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { createAm5Globe, CityData, CountryData } from "@/lib/createAm5Globe"
import { prefersReducedMotion } from "@/lib/motion"
import styles from "./Globe.module.scss"

type GlobeVariant = "home" | "interactive"

interface GlobeProps {
  data: CountryData[]
  /** member dots, only drawn on the "interactive" variant */
  cities?: CityData[]
  /** "home" = transparent background globe, "interactive" = clickable/zoomable */
  variant?: GlobeVariant
  zoomLevel?: number
  graticuleOpacity?: number
  delayAnimation?: boolean
  /** only used by the "home" variant (sets minHeight) */
  height?: string
  /** undefined: the globe auto-rotates unless the os asks for reduced motion */
  rotating?: boolean
}

export default function Globe({
  data,
  cities,
  variant = "interactive",
  zoomLevel = variant === "interactive" ? 1 : 2,
  graticuleOpacity = variant === "interactive" ? 0.07 : 0.05,
  delayAnimation = variant !== "home",
  height,
  rotating,
}: GlobeProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const router = useRouter()

  // so the globe can pause and resume without being rebuilt
  const controlsRef = useRef<{
    startRotation: () => void
    pauseRotation: () => void
  } | null>(null)

  // a ref, not an effect dependency: a pause must not rebuild the globe
  const rotatingRef = useRef(rotating)
  rotatingRef.current = rotating

  // a ref, so a new router identity never rebuilds the globe
  const onCountryClick = useRef((id: string) => {
    router.push(`/search?countries=${id}`)
  })
  onCountryClick.current = (id: string) => {
    router.push(`/search?countries=${id}`)
  }

  const onCityClick = useRef((geoId: string) => {
    router.push(`/search?cities=${geoId}`)
  })
  onCityClick.current = (geoId: string) => {
    router.push(`/search?cities=${geoId}`)
  }

  const interactive = variant === "interactive"

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    // uncontrolled: follow the os setting. controlled: follow the prop
    const autoRotate =
      rotatingRef.current === undefined
        ? !prefersReducedMotion()
        : rotatingRef.current

    const { dispose, startRotation, pauseRotation } = createAm5Globe({
      rootElement: chartRef.current,
      data,
      interactive,
      zoomLevel,
      graticuleOpacity,
      delayAnimation,
      autoRotate,
      // home: transparent over the gradient, so cull the far side instead.
      // interactive: solid page, so the opaque sphere
      showBackgroundSphere: variant === "interactive",
      cullBackface: variant === "home",
      onCountryClick: interactive
        ? (id) => onCountryClick.current(id)
        : undefined,
      cities,
      onCityClick: interactive
        ? (geoId) => onCityClick.current(geoId)
        : undefined,
    })

    controlsRef.current = { startRotation, pauseRotation }

    return () => {
      controlsRef.current = null
      dispose()
    }
    // primitives and data only, never a freshly built options object
  }, [
    data,
    cities,
    variant,
    interactive,
    zoomLevel,
    graticuleOpacity,
    delayAnimation,
  ])

  useEffect(() => {
    if (rotating === undefined) {
      return
    }

    if (rotating) {
      controlsRef.current?.startRotation()
    } else {
      controlsRef.current?.pauseRotation()
    }
  }, [rotating])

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

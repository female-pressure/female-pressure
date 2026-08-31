"use client"

import React, { useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { createAm5Globe, CountryData } from "@/lib/createAm5Globe"
import { prefersReducedMotion } from "@/lib/motion"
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
  /** Controlled rotation. Leave undefined and the globe manages itself:
   *  it auto-rotates unless the OS asks for reduced motion. */
  rotating?: boolean
}

export default function Globe({
  data,
  variant = "interactive",
  zoomLevel = variant === "interactive" ? 1 : 2,
  graticuleOpacity = variant === "interactive" ? 0.07 : 0.05,
  delayAnimation = variant !== "home",
  height,
  rotating,
}: GlobeProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const router = useRouter()

  // Rotation controls of the live chart, so the globe can be paused and
  // resumed without being rebuilt.
  const controlsRef = useRef<{
    startRotation: () => void
    pauseRotation: () => void
  } | null>(null)

  // Keep the latest `rotating` without making it an effect dependency — a
  // pause must not tear down and rebuild the globe.
  const rotatingRef = useRef(rotating)
  rotatingRef.current = rotating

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

    // Uncontrolled: follow the OS setting. Controlled: follow the prop.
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
      // home: stay transparent over the gradient, cull the far side instead.
      // interactive: solid page, so use the opaque sphere.
      showBackgroundSphere: variant === "interactive",
      cullBackface: variant === "home",
      onCountryClick: interactive
        ? (id) => onCountryClick.current(id)
        : undefined,
    })

    controlsRef.current = { startRotation, pauseRotation }

    return () => {
      controlsRef.current = null
      dispose()
    }
    // Depend on primitives + data only — never on a freshly-built `opts` object.
  }, [data, variant, interactive, zoomLevel, graticuleOpacity, delayAnimation])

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

"use client"

import React, { useEffect, useRef } from "react"
import * as am5 from "@amcharts/amcharts5"
import * as am5map from "@amcharts/amcharts5/map"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"
import geodata from "@amcharts/amcharts5-geodata/worldLow"

import { fillColor } from "@/lib/chart"
import styles from "./Globe.module.scss"

interface Props {
  data: Array<{ id: string; value: number }>
  height?: string
  initialZoomLevel?: number
  graticuleTransparency?: number
}

const backgroundColor = am5.color(0xf0f0f0)

export default function GlobeHome({
  data,
  height = "800px", // Default height is now centralized here
  initialZoomLevel,
  graticuleTransparency,
}: Props) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const rootRef = useRef<am5.Root | null>(null)
  const polygonSeriesRef = useRef<am5map.MapPolygonSeries | undefined>(
    undefined
  )

  useEffect(() => {
    if (!chartRef.current) return

    // Use internal defaults if props are undefined
    const resolvedZoomLevel = initialZoomLevel ?? 2
    const resolvedGraticuleOpacity = graticuleTransparency ?? 0.05

    const root = am5.Root.new(chartRef.current)
    rootRef.current = root

    root.setThemes([am5themes_animated.new(root)])

    const chart = root.container.children.push(
      am5map.MapChart.new(root, {
        projection: am5map.geoOrthographic(),
        homeZoomLevel: resolvedZoomLevel,
        rotationY: -20,
        rotationX: -100,
        panX: "none",
        panY: "none",
        wheelX: "none",
        wheelY: "none",
      })
    )

    const polygonSeries = chart.series.push(
      am5map.MapPolygonSeries.new(root, {
        geoJSON: geodata,
        valueField: "value",
        calculateAggregates: true,
        fill: backgroundColor,
      })
    )
    polygonSeriesRef.current = polygonSeries

    polygonSeries.mapPolygons.template.setAll({
      interactive: false,
    })

    polygonSeries.set("heatRules", [
      {
        target: polygonSeries.mapPolygons.template,
        dataField: "value",
        customFunction: (sprite: am5.Sprite, min, max, value) => {
          if (value === undefined) return
          ;(sprite as am5.Graphics).set("fill", fillColor(value))
        },
      },
    ])

    const graticuleSeries = chart.series.unshift(
      am5map.GraticuleSeries.new(root, {})
    )

    graticuleSeries.mapLines.template.setAll({
      stroke: am5.color(0x000000),
      strokeOpacity: resolvedGraticuleOpacity,
    })

    chart.animate({
      key: "rotationX",
      from: -100,
      to: 260,
      duration: 50_000,
      loops: Infinity,
    })

    return () => {
      root.dispose()
      rootRef.current = null
      polygonSeriesRef.current = undefined
    }
  }, [initialZoomLevel, graticuleTransparency])

  // Efficient data update without chart reinitialization
  useEffect(() => {
    if (polygonSeriesRef.current) {
      polygonSeriesRef.current.data.setAll(data)
    }
  }, [data])

  return (
    <div
      ref={chartRef}
      className={`${styles.mapContainer} ${styles.homeGlobe}`}
      style={{ minHeight: height }}
    />
  )
}

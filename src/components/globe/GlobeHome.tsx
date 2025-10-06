"use client"

import React, { useLayoutEffect, useRef, useState, useEffect } from "react"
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

const defaultMaxHeight = "450px"
const backgroundColor = am5.color(0xf0f0f0)

export default function GlobeHome({
  data,
  height,
  initialZoomLevel = 2,
  graticuleTransparency = 0.05,
}: Props) {
  const chartRef = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useLayoutEffect(() => {
    if (!chartRef.current) return

    const root = am5.Root.new(chartRef.current)
    root.setThemes([am5themes_animated.new(root)])

    const chart = root.container.children.push(
      am5map.MapChart.new(root, {
        projection: am5map.geoOrthographic(),
        homeZoomLevel: initialZoomLevel,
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

    polygonSeries.mapPolygons.template.setAll({
      interactive: false,
    })

    polygonSeries.data.setAll(data)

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
      strokeOpacity: graticuleTransparency,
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
    }
  }, [data, initialZoomLevel, graticuleTransparency])

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <div
      ref={chartRef}
      className={`${styles.mapContainer} ${visible ? styles.visible : ""}`}
      style={height ? { minHeight: height } : { maxHeight: defaultMaxHeight }}
    />
  )
}

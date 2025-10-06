"use client"

import React, { useLayoutEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import type { Route } from "next"

import * as am5 from "@amcharts/amcharts5"
import * as am5map from "@amcharts/amcharts5/map"
import geodata from "@amcharts/amcharts5-geodata/worldLow"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"

import { fillColor } from "@/lib/chart"
import { type IMapChartSettings } from "@amcharts/amcharts5/map"
import styles from "./Globe.module.scss"

interface DataContext {
  id: string
  value?: number
}

interface Opts {
  delayAnimation: boolean
  userInteraction: boolean
  initialZoomLevel: number
  graticuleTransparency: number
  height?: string
}

interface Props {
  data: Array<{ id: string; value: number }>
  opts?: Opts
}

type AnimationHandle = {
  stop: () => void
}

const maxHeight = "450px"
const hoverColor = am5.color(0xadff29)
const backgroundColor = am5.color(0xf0f0f0)

export default function Globe(props: Props) {
  const { data, opts } = props
  const height = opts?.height
  const router = useRouter()
  const chartRef = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    if (!chartRef.current) return

    const opts = props.opts || {
      delayAnimation: true,
      userInteraction: true,
      initialZoomLevel: 2,
      graticuleTransparency: 0.07,
    }

    const settings = getSettings(opts)
    const root = am5.Root.new(chartRef.current)

    const chart = am5map.MapChart.new(root, settings)
    root.container.children.push(chart)

    const polygonSeries = setupWorldMap(root, chart, opts, (url) =>
      router.push(url as Route)
    )

    root.setThemes([am5themes_animated.new(root)])
    polygonSeries.data.setAll(data)

    return () => {
      root.dispose()
    }
  }, [data, props.opts])

  return (
    <div
      ref={chartRef}
      className={styles.mapContainer}
      style={height === undefined ? { maxHeight } : { minHeight: height }}
    />
  )
}

function getSettings(opts: Opts): IMapChartSettings {
  return {
    projection: am5map.geoOrthographic(),
    homeZoomLevel: opts.initialZoomLevel,
    rotationY: -20,
    rotationX: -100,
    ...(opts.userInteraction
      ? {
          exportable: true,
          panX: "rotateX",
          panY: "rotateY",
          wheelY: "zoom",
          zoomStep: 1.025,
        }
      : {
          panX: "none",
          panY: "none",
          wheelX: "none",
          wheelY: "none",
        }),
  }
}

function setupWorldMap(
  root: am5.Root,
  chart: am5map.MapChart,
  opts: Opts,
  redirectTo: (url: string) => void
): am5map.MapPolygonSeries {
  const polygonSeries = am5map.MapPolygonSeries.new(root, {
    geoJSON: geodata,
    valueField: "value",
    calculateAggregates: true,
    fill: backgroundColor,
  })

  if (opts.userInteraction) {
    polygonSeries.mapPolygons.template.setAll({
      tooltipHTML:
        '<span style="text-transform: lowercase">{name}</span> {value}',
      interactive: true,
    })
    polygonSeries.mapPolygons.template.states.create("hover", {
      fill: hoverColor,
      opacity: 1.0,
    })

    polygonSeries.mapPolygons.template.events.on("click", ({ target }) => {
      if (!target.dataItem) return
      const dataContext = target.dataItem.dataContext as DataContext
      if (dataContext.value === undefined) return

      const url = `/search?countries=${dataContext.id}`
      redirectTo(url)
    })
  }

  chart.series.push(polygonSeries)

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
    strokeOpacity: opts.graticuleTransparency,
  })

  let animation: AnimationHandle | undefined

  if (opts.delayAnimation) {
    setTimeout(() => {
      animation = startAnimation(chart)
    }, 3000)
  } else {
    animation = startAnimation(chart)
  }

  chart.events.on("click", () => {
    animation?.stop()
  })

  return polygonSeries
}

function startAnimation(chart: am5map.MapChart): AnimationHandle {
  return chart.animate({
    key: "rotationX",
    from: -100,
    to: 260,
    duration: 50_000,
    loops: Infinity,
  }) as unknown as AnimationHandle
}

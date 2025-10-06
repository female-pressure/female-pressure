"use client"

import { type IMapChartSettings } from "@amcharts/amcharts5/map"

import React from "react"
import { useLayoutEffect } from "react"
import { useRouter } from "next/navigation"
import { fillColor } from "@/lib/chart"
import type { Route } from "next"

import * as am5 from "@amcharts/amcharts5"
import * as am5map from "@amcharts/amcharts5/map"
import geodata from "@amcharts/amcharts5-geodata/worldLow"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"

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

const maxHeight = "450px"
const hoverColor = am5.color(0xadff29)
const backgroundColor = am5.color(0xf0f0f0)

export default function Globe(props: Props) {
  const { data, opts } = props
  const height = opts && opts.height ? opts.height : undefined
  const router = useRouter()

  useLayoutEffect(() => {
    const opts = props.opts || {
      delayAnimation: true,
      userInteraction: true,
      initialZoomLevel: 2,
      graticuleTransparency: 0.07,
    }
    const settings = getSettings(opts)
    const root = am5.Root.new("chartdiv")
    const chart = root.container.children.push(
      am5map.MapChart.new(root, settings)
    )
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
      id="chartdiv"
      className={styles.mapContainer}
      style={height === undefined ? { maxHeight } : { minHeight: height }}
    ></div>
  )
}

function getSettings(opts: Opts): IMapChartSettings {
  return {
    ...{
      projection: am5map.geoOrthographic(),
      homeZoomLevel: opts.initialZoomLevel,
      rotationY: -20,
      rotationX: -100,
    },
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
    polygonSeries.mapPolygons.template.events.on(
      "click",
      function ({ target }) {
        if (!target.dataItem) {
          return
        }
        const dataContext = target.dataItem.dataContext as DataContext
        if (dataContext.value === undefined) {
          return
        }
        const url = `/search?countries=${dataContext.id}`
        redirectTo(url)
      }
    )
  }
  chart.series.push(polygonSeries)

  polygonSeries.set("heatRules", [
    {
      target: polygonSeries.mapPolygons.template,
      dataField: "value",
      customFunction: function (sprite: am5.Sprite, min, max, value) {
        if (value === undefined) {
          return
        }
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

  let animation: unknown

  if (opts.delayAnimation) {
    setTimeout(() => startAnimation(chart), 3000)
  } else {
    startAnimation(chart)
  }

  chart.events.on("click", function () {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (animation && typeof (animation as any).stop === "function") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(animation as any).stop()
    }
  })
  return polygonSeries
}

function startAnimation(chart: am5map.MapChart): unknown {
  return chart.animate({
    key: "rotationX",
    to: 260,
    duration: 50_000,
    loops: Infinity,
  })
}

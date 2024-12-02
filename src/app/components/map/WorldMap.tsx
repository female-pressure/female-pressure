"use client"

import { type IMapChartSettings } from "@amcharts/amcharts5/map"

import React from "react"
import { useLayoutEffect, useRef } from "react"
import { fillColor } from "@/lib/chart"

import * as am5 from "@amcharts/amcharts5"
import * as am5xy from "@amcharts/amcharts5/xy"
import * as am5map from "@amcharts/amcharts5/map"
import geodata from "@amcharts/amcharts5-geodata/worldLow"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"

import styles from "./WorldMap.module.scss"

interface Opts {
  showControls: boolean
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

const hoverColor = am5.color(0xadff29)
const backgroundColor = am5.color(0xf0f0f0)

export default function WorldMap(props: Props) {
  const { data } = props
  const height = props.opts && props.opts.height ? props.opts.height : undefined

  useLayoutEffect(() => {
    const opts = props.opts || {
      showControls: true,
      delayAnimation: true,
      userInteraction: true,
      initialZoomLevel: 2,
      graticuleTransparency: 0.1,
    }
    const settings = getSettings(opts)
    const root = am5.Root.new("chartdiv")
    const chart = root.container.children.push(
      am5map.MapChart.new(root, settings)
    )
    const polygonSeries = setupWorldMap(root, chart, opts)

    root.setThemes([am5themes_animated.new(root)])
    polygonSeries.data.setAll(data)

    return () => {
      root.dispose()
    }
  }, [data, props.opts])

  return (
    <div
      id="chartdiv"
      style={{ minHeight: height }}
      className={styles.mapContainer}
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
  opts: Opts
): am5map.MapPolygonSeries {
  if (opts.showControls) {
    const zoomControl = chart.set(
      "zoomControl",
      am5map.ZoomControl.new(root, {})
    )
    zoomControl.homeButton.set("visible", true)
  }

  const polygonSeries = am5map.MapPolygonSeries.new(root, {
    geoJSON: geodata,
    valueField: "value",
    calculateAggregates: true,
    fill: backgroundColor,
  })
  if (opts.userInteraction) {
    polygonSeries.mapPolygons.template.setAll({
      tooltipText: "{name} {value}",
      interactive: true,
    })
    polygonSeries.mapPolygons.template.states.create("hover", {
      fill: hoverColor,
      opacity: 1.0,
    })
    polygonSeries.mapPolygons.template.events.on(
      "click",
      function ({ type, target }) {
        // eslint-disable-next-line no-console
        console.log(target.dataItem && target.dataItem.dataContext)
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

  let graticuleSeries = chart.series.unshift(
    am5map.GraticuleSeries.new(root, {})
  )

  graticuleSeries.mapLines.template.setAll({
    stroke: am5.color(0x000000),
    strokeOpacity: opts.graticuleTransparency,
  })

  let animation: any
  if (opts.delayAnimation) {
    setTimeout(() => startAnimation(chart, animation), 3000)
  } else {
    startAnimation(chart, animation)
  }

  chart.events.on("click", function () {
    if (animation) {
      animation.stop()
    }
  })

  return polygonSeries
}

function startAnimation(chart: am5map.MapChart, animation: unknown) {
  animation = chart.animate({
    key: "rotationX",
    to: 260,
    duration: 50_000,
    loops: Infinity,
  })
}

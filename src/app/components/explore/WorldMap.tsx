"use client"

import React from "react"
import { useLayoutEffect, useRef } from "react"
import { fillColor } from "@/lib/chart"

import * as am5 from "@amcharts/amcharts5"
import * as am5xy from "@amcharts/amcharts5/xy"
import * as am5map from "@amcharts/amcharts5/map"
import geodata from "@amcharts/amcharts5-geodata/worldLow"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"

import styles from "./WorldMap.module.scss"

interface Props {
  data: Array<{ id: string; value: number }>
}

const hoverColor = am5.color(0xadff29)
const backgroundColor = am5.color(0xf0f0f0)

export default function WorldMap({ data }: Props) {
  useLayoutEffect(() => {
    let root = am5.Root.new("chartdiv")

    root.setThemes([am5themes_animated.new(root)])

    let chart = root.container.children.push(
      am5map.MapChart.new(root, {
        projection: am5map.geoOrthographic(),
        exportable: true,
        panX: "rotateX",
        panY: "rotateY",
        rotationY: -20,
        rotationX: -100,
        wheelY: "zoom",
        zoomStep: 1.25,
      })
    )

    const polygonSeries = setupWorldMap(root, chart)
    polygonSeries.data.setAll(data)

    return () => {
      root.dispose()
    }
  }, [data])

  return <div id="chartdiv" className={styles.mapContainer}></div>
}

function setupWorldMap(
  root: am5.Root,
  chart: am5map.MapChart
): am5map.MapPolygonSeries {
  const colorSet = am5.ColorSet.new(root, {})

  let zoomControl = chart.set("zoomControl", am5map.ZoomControl.new(root, {}))
  zoomControl.homeButton.set("visible", true)

  let polygonSeries = am5map.MapPolygonSeries.new(root, {
    geoJSON: geodata,
    valueField: "value",
    calculateAggregates: true,
    fill: backgroundColor,
  })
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
      console.log(target.dataItem && target.dataItem.dataContext)
    }
  )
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
    strokeOpacity: 0.1,
  })

  let animation: any
  setTimeout(function () {
    animation = chart.animate({
      key: "rotationX",
      to: 260,
      duration: 50000,
      loops: Infinity,
    })
  }, 3000)

  chart.events.on("click", function () {
    if (animation) {
      animation.stop()
    }
  })

  return polygonSeries
}

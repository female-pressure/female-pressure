"use client"

import React from "react"
import { useLayoutEffect, useRef } from "react"
import { fillColor } from "@/lib/chart"

import * as am5 from "@amcharts/amcharts5"
import * as am5xy from "@amcharts/amcharts5/xy"
import * as am5map from "@amcharts/amcharts5/map"
import geodata from "@amcharts/amcharts5-geodata/worldLow"
// is causing
// Module not found: Can't resolve '@amcharts/amcharts5/themes/animated'
// with github actions and the vercel deploy
// import am5themes_animated from "@amcharts/amcharts5/themes/animated"

export default function WorldMap() {
  useLayoutEffect(() => {
    let root = am5.Root.new("chartdiv")

    //  root.setThemes([am5themes_animated.new(root)])

    let chart = root.container.children.push(
      am5map.MapChart.new(root, {
        projection: am5map.geoOrthographic(),
        exportable: true,
        panX: "rotateX",
        panY: "rotateY",
        rotationY: -20,
        rotationX: -100,
      })
    )

    setupWorldMap(root, chart)

    return () => {
      root.dispose()
    }
  }, [])

  return <div id="chartdiv" style={{ width: "500px", height: "500px" }}></div>
}

function setupWorldMap(root: am5.Root, chart: am5map.MapChart) {
  let homeButton = am5.Button.new(root, {
    label: am5.Label.new(root, {
      text: "⌂",
    }),
  })
  homeButton.events.on("click", function () {
    chart.goHome()
  })
  root.container.children.push(homeButton)

  // limits vertical rotation
  /*
  chart.adapter.add('deltaLatitude', function (delatLatitude) {
    return am5.math.fitToRange(delatLatitude, -90, 90);
  });
  */
  const colorSet = am5.ColorSet.new(root, {})

  // Create map polygon series
  let polygonSeries = am5map.MapPolygonSeries.new(root, {
    geoJSON: geodata,
    valueField: "value",
    calculateAggregates: true,
    fill: am5.color(0xf0f0f0),
  })
  polygonSeries.mapPolygons.template.setAll({
    tooltipText: "{name} {value}",
    interactive: true,
  })
  polygonSeries.mapPolygons.template.states.create("hover", {
    fill: colorSet.getIndex(1),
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

  polygonSeries.data.setAll(
    countryMemberCounts.map(({ id, value }) => ({
      id,
      value: parseInt(value, 10),
    }))
  )
}

const countryMemberCounts = [
  { id: "AE", value: "2" },
  { id: "AM", value: "2" },
  { id: "AR", value: "32" },
  { id: "AT", value: "233" },
  { id: "AU", value: "56" },
  { id: "BA", value: "1" },
  { id: "BE", value: "41" },
  { id: "BG", value: "3" },
  { id: "BR", value: "17" },
  { id: "BY", value: "3" },
  { id: "CA", value: "81" },
  { id: "CH", value: "71" },
  { id: "CL", value: "10" },
  { id: "CN", value: "6" },
  { id: "CO", value: "13" },
  { id: "CR", value: "2" },
  { id: "CZ", value: "20" },
  { id: "DE", value: "1120" },
  { id: "DK", value: "15" },
  { id: "DO", value: "1" },
  { id: "EC", value: "4" },
  { id: "EE", value: "1" },
  { id: "EG", value: "4" },
  { id: "ES", value: "114" },
  { id: "ET", value: "1" },
  { id: "FI", value: "7" },
  { id: "FR", value: "155" },
  { id: "GB", value: "267" },
  { id: "GE", value: "10" },
  { id: "GH", value: "1" },
  { id: "GR", value: "12" },
  { id: "GT", value: "2" },
  { id: "HK", value: "1" },
  { id: "HN", value: "1" },
  { id: "HR", value: "9" },
  { id: "HU", value: "13" },
  { id: "ID", value: "3" },
  { id: "IE", value: "15" },
  { id: "IL", value: "10" },
  { id: "IN", value: "16" },
  { id: "IR", value: "2" },
  { id: "IS", value: "1" },
  { id: "IT", value: "52" },
  { id: "JP", value: "20" },
  { id: "KE", value: "4" },
  { id: "KR", value: "3" },
  { id: "KZ", value: "2" },
  { id: "LB", value: "5" },
  { id: "LK", value: "1" },
  { id: "LT", value: "6" },
  { id: "LU", value: "3" },
  { id: "LV", value: "4" },
  { id: "MA", value: "1" },
  { id: "MC", value: "1" },
  { id: "MK", value: "6" },
  { id: "MT", value: "3" },
  { id: "MX", value: "29" },
  { id: "MY", value: "1" },
  { id: "NG", value: "4" },
  { id: "NI", value: "1" },
  { id: "NL", value: "61" },
  { id: "NO", value: "10" },
  { id: "NZ", value: "6" },
  { id: "PE", value: "5" },
  { id: "PH", value: "1" },
  { id: "PL", value: "23" },
  { id: "PT", value: "27" },
  { id: "RE", value: "1" },
  { id: "RO", value: "7" },
  { id: "RS", value: "11" },
  { id: "RU", value: "20" },
  { id: "SA", value: "1" },
  { id: "SE", value: "56" },
  { id: "SG", value: "6" },
  { id: "SI", value: "19" },
  { id: "SK", value: "5" },
  { id: "TH", value: "1" },
  { id: "TJ", value: "1" },
  { id: "TN", value: "3" },
  { id: "TR", value: "16" },
  { id: "TW", value: "2" },
  { id: "UA", value: "6" },
  { id: "US", value: "403" },
  { id: "UY", value: "5" },
  { id: "VE", value: "2" },
  { id: "VN", value: "3" },
  { id: "XK", value: "1" },
  { id: "ZA", value: "10" },
  { id: "ZM", value: "3" },
]

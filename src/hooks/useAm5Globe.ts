"use client"

import * as am5 from "@amcharts/amcharts5"
import * as am5map from "@amcharts/amcharts5/map"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"
import geodata from "@amcharts/amcharts5-geodata/worldLow"
import { fillColor } from "@/lib/chart"

export interface CountryData {
  id: string
  value?: number
}

export interface GlobeOptions {
  rootElement: HTMLElement
  data: CountryData[]
  interactive?: boolean
  zoomLevel?: number
  graticuleOpacity?: number
  delayAnimation?: boolean
  onCountryClick?: (id: string) => void
}

export function useAm5Globe(opts: GlobeOptions) {
  const root = am5.Root.new(opts.rootElement)
  root.setThemes([am5themes_animated.new(root)])

  // Create MapChart
  const chart = root.container.children.push(
    am5map.MapChart.new(root, {
      projection: am5map.geoOrthographic(),
      homeZoomLevel: opts.zoomLevel ?? 2,
      rotationY: -20,
      rotationX: -100,
      ...(opts.interactive
        ? { panX: "rotateX", panY: "rotateY", wheelY: "zoom" }
        : { panX: "none", panY: "none", wheelX: "none", wheelY: "none" }),
    })
  )

  // Polygon series (countries)
  const polygonSeries = chart.series.push(
    am5map.MapPolygonSeries.new(root, {
      geoJSON: geodata,
      valueField: "value",
      calculateAggregates: true,
      fill: am5.color(0xf0f0f0),
    })
  )

  // Heatmap rules
  polygonSeries.set("heatRules", [
    {
      target: polygonSeries.mapPolygons.template,
      dataField: "value",
      customFunction: (sprite, _min, _max, value) => {
        if (value !== undefined) {
          ;(sprite as am5.Graphics).set("fill", fillColor(value))
        }
      },
    },
  ])

  // Interactive behavior
  if (opts.interactive && opts.onCountryClick) {
    const hoverColor = am5.color(0xadff29)
    polygonSeries.mapPolygons.template.setAll({
      interactive: true,
      tooltipHTML:
        '<span style="text-transform: lowercase">{name}</span> {value}',
    })

    polygonSeries.mapPolygons.template.states.create("hover", {
      fill: hoverColor,
      opacity: 1.0,
    })

    polygonSeries.mapPolygons.template.events.on("click", ({ target }) => {
      const dataContext = target.dataItem?.dataContext as
        | CountryData
        | undefined
      if (dataContext?.id) opts.onCountryClick!(dataContext.id)
    })
  }

  // Set country data
  polygonSeries.data.setAll(opts.data)

  // Graticule lines
  const graticuleSeries = chart.series.unshift(
    am5map.GraticuleSeries.new(root, {})
  )
  graticuleSeries.mapLines.template.setAll({
    stroke: am5.color(0x000000),
    strokeOpacity: opts.graticuleOpacity ?? 0.05,
  })

  // Rotation animation
  const startRotation = () =>
    chart.animate({
      key: "rotationX",
      from: -100,
      to: 260,
      duration: 50_000,
      loops: Infinity,
    })

  if (opts.delayAnimation) {
    setTimeout(startRotation, 3000)
  } else {
    startRotation()
  }

  // Cleanup function
  const dispose = () => {
    root.dispose()
  }

  return { root, chart, polygonSeries, dispose }
}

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

  // Fine-tune zoom & pan behavior
  if (opts.interactive) {
    chart.setAll({
      wheelY: "zoom",
      wheelSensitivity: 0.3, // lower = less aggressive zoom
    })
  }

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

  // Animation reference
  let rotationAnimation: ReturnType<typeof chart.animate> | undefined

  // Interactive behavior
  if (opts.interactive && opts.onCountryClick) {
    const hoverColor = am5.color(0xadff29)

    polygonSeries.mapPolygons.template.setAll({
      interactive: true,
      tooltipHTML:
        '<span style="text-transform: lowercase">{name}</span> {value}',
    })

    // Conditional hover behavior
    polygonSeries.mapPolygons.template.events.on("pointerover", (ev) => {
      const polygon = ev.target
      const data = polygon.dataItem?.dataContext as CountryData | undefined

      if (data?.value) {
        // Has members → bright hover
        polygon.set("fill", hoverColor)
      } else {
        // No members → pale hover
        polygon.set("fill", am5.color(0xebffca))
      }
    })

    polygonSeries.mapPolygons.template.events.on("pointerout", (ev) => {
      const polygon = ev.target
      const data = polygon.dataItem?.dataContext as CountryData | undefined

      if (data?.value !== undefined) {
        polygon.set("fill", fillColor(data.value))
      } else {
        polygon.set("fill", am5.color(0xf0f0f0))
      }
    })

    // Click only active for countries with members
    polygonSeries.mapPolygons.template.events.on("click", ({ target }) => {
      const dataContext = target.dataItem?.dataContext as
        | CountryData
        | undefined
      if (dataContext?.id && dataContext.value !== undefined) {
        rotationAnimation?.stop()
        opts.onCountryClick!(dataContext.id)
      }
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
  const startRotation = () => {
    rotationAnimation = chart.animate({
      key: "rotationX",
      from: -100,
      to: 259.9,
      duration: 30000,
      loops: Infinity,
      easing: am5.ease.linear,
    })
  }

  if (opts.delayAnimation) {
    setTimeout(startRotation, 3000)
  } else {
    startRotation()
  }

  // Cleanup
  const dispose = () => {
    root.dispose()
  }

  return { root, chart, polygonSeries, dispose }
}

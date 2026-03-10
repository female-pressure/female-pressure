"use client"

import React, { useEffect, useRef } from "react"
import * as am5 from "@amcharts/amcharts5"
import * as am5xy from "@amcharts/amcharts5/xy"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"

interface JoinRequestsChartProps {
  data: {
    label: string
    count: number
  }[]
  variant: "bar" | "line"
}

export default function JoinRequestsChart({
  data,
  variant,
}: JoinRequestsChartProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const root = am5.Root.new(chartRef.current)
    root.setThemes([am5themes_animated.new(root)])

    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: false,
        panY: false,
        wheelX: "none",
        wheelY: "none",
        pinchZoomX: false,
        pinchZoomY: false,
      })
    )

    const xRenderer = am5xy.AxisRendererX.new(root, {
      minGridDistance: 30,
      inversed: true,
    })
    xRenderer.labels.template.setAll({
      oversizedBehavior: "truncate",
      maxWidth: 100,
      fontSize: 11,
    })
    xRenderer.grid.template.setAll({ strokeOpacity: 0.08 })
    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: "label",
        renderer: xRenderer,
      })
    )
    xAxis.data.setAll(data)

    const yRenderer = am5xy.AxisRendererY.new(root, {})
    yRenderer.labels.template.setAll({ fontSize: 11 })
    yRenderer.grid.template.setAll({ strokeOpacity: 0.08 })
    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        min: 0,
        renderer: yRenderer,
      })
    )

    if (variant === "bar") {
      const columnSeries = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: "join requests",
          xAxis,
          yAxis,
          categoryXField: "label",
          valueYField: "count",
        })
      )
      const primaryBarColor = am5.color(0x0083a5)
      const secondaryBarColor = am5.color(0x50e0e5)
      columnSeries.columns.template.setAll({
        templateField: "columnSettings",
        width: am5.percent(55),
        cornerRadiusTL: 4,
        cornerRadiusTR: 4,
        tooltipText: "",
        interactive: false,
      })
      columnSeries.columns.template.states.create("hover", {})
      columnSeries.data.setAll(
        data.map((item, index) => ({
          ...item,
          columnSettings: {
            fill: index % 2 === 0 ? secondaryBarColor : primaryBarColor,
            stroke: index % 2 === 0 ? secondaryBarColor : primaryBarColor,
          },
        }))
      )
      columnSeries.appear(700)
    } else {
      const lineSeries = chart.series.push(
        am5xy.LineSeries.new(root, {
          name: "join requests",
          xAxis,
          yAxis,
          categoryXField: "label",
          valueYField: "count",
          stroke: am5.color(0x0083a5),
          fill: am5.color(0x0083a5),
        })
      )
      lineSeries.strokes.template.setAll({
        strokeWidth: 2.5,
        interactive: false,
      })
      lineSeries.strokes.template.states.create("hover", {
        stroke: am5.color(0x0083a5),
        strokeWidth: 2.5,
      })
      lineSeries.setAll({ tooltip: undefined })
      lineSeries.bullets.push(() =>
        am5.Bullet.new(root, {
          sprite: am5.Circle.new(root, {
            radius: 4,
            fill: am5.color(0x0083a5),
            stroke: am5.color(0x0083a5),
            tooltipText: "",
            interactive: false,
          }),
        })
      )
      lineSeries.data.setAll(data)
      lineSeries.appear(700)
    }
    chart.appear(700, 100)

    return () => {
      root.dispose()
    }
  }, [data, variant])

  return <div ref={chartRef} style={{ width: "100%", height: "220px" }} />
}

"use client"

import React, { useEffect, useRef } from "react"
import * as am5 from "@amcharts/amcharts5"
import * as am5xy from "@amcharts/amcharts5/xy"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"

export type ChartColorVar =
  | "--admin-chart-join-requests"
  | "--admin-chart-deleted-profiles"
  | "--admin-chart-new-profiles"

interface TrendChartProps {
  data: {
    label: string
    count: number
    fullLabel?: string
  }[]
  variant: "bar" | "line"
  colorVar: ChartColorVar
}

export default function TrendChart({
  data,
  variant,
  colorVar,
}: TrendChartProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const seriesColor = am5.color(
      getComputedStyle(chartRef.current).getPropertyValue(colorVar).trim()
    )

    const root = am5.Root.new(chartRef.current)
    root.setThemes([am5themes_animated.new(root)])
    root.numberFormatter.set("numberFormat", "#")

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

    chart.zoomOutButton.set("forceHidden", true)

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
    const chartData = data.map((point) => ({
      ...point,
      fullLabel: point.fullLabel ?? point.label,
    }))

    xAxis.data.setAll(chartData)

    const yRenderer = am5xy.AxisRendererY.new(root, {})
    yRenderer.labels.template.setAll({ fontSize: 11 })
    yRenderer.grid.template.setAll({ strokeOpacity: 0.08 })
    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        min: 0,
        maxPrecision: 0,
        renderer: yRenderer,
      })
    )

    // Shared tooltip factory, styled like OverviewTrendChart's tooltips.
    const makeTooltip = () => {
      const tooltip = am5.Tooltip.new(root, {
        labelText: "{fullLabel}: {valueY}",
      })
      tooltip.label.setAll({ fontSize: 11 })
      ;(tooltip.get("background") as am5.PointedRectangle).setAll({
        cornerRadius: 0,
        strokeOpacity: 0,
      })
      return tooltip
    }

    if (variant === "bar") {
      const columnSeries = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: "trend",
          xAxis,
          yAxis,
          categoryXField: "label",
          valueYField: "count",
          tooltip: makeTooltip(),
        })
      )
      columnSeries.columns.template.setAll({
        width: am5.percent(55),
        cornerRadiusTL: 0,
        cornerRadiusTR: 0,
        fill: seriesColor,
        stroke: seriesColor,
      })
      columnSeries.data.setAll(chartData)
      columnSeries.appear(700)
    } else {
      const lineSeries = chart.series.push(
        am5xy.LineSeries.new(root, {
          name: "trend",
          xAxis,
          yAxis,
          categoryXField: "label",
          valueYField: "count",
          stroke: seriesColor,
          fill: seriesColor,
          tooltip: makeTooltip(),
        })
      )
      lineSeries.strokes.template.setAll({ strokeWidth: 2.5 })
      lineSeries.bullets.push(() =>
        am5.Bullet.new(root, {
          sprite: am5.Circle.new(root, {
            radius: 4,
            fill: seriesColor,
            stroke: seriesColor,
          }),
        })
      )
      lineSeries.data.setAll(chartData)
      lineSeries.appear(700)
    }

    // The cursor is what actually surfaces the tooltips on hover.
    const cursor = chart.set(
      "cursor",
      am5xy.XYCursor.new(root, { behavior: "none", xAxis })
    )
    cursor.lineX.set("visible", false)
    cursor.lineY.set("visible", false)

    chart.appear(700, 100)

    return () => {
      root.dispose()
    }
  }, [data, variant, colorVar])

  return <div ref={chartRef} style={{ width: "100%", height: "165px" }} />
}

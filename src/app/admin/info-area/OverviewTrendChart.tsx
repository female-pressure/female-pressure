"use client"

import React, { useEffect, useRef } from "react"
import * as am5 from "@amcharts/amcharts5"
import * as am5xy from "@amcharts/amcharts5/xy"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"
import type { TrendSeriesPoint } from "@/db/models/adminInfoModel"

interface OverviewTrendChartProps {
  data: TrendSeriesPoint[]
}

export default function OverviewTrendChart({ data }: OverviewTrendChartProps) {
  const chartRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!chartRef.current) {
      return
    }

    const styles = getComputedStyle(chartRef.current)
    const deletedColor = am5.color(
      styles.getPropertyValue("--admin-chart-deleted-profiles").trim()
    )
    const newColor = am5.color(
      styles.getPropertyValue("--admin-chart-new-profiles").trim()
    )

    const root = am5.Root.new(chartRef.current)
    root.setThemes([am5themes_animated.new(root)])
    root.numberFormatter.set("numberFormat", "#")

    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: true,
        panY: false,
        wheelX: "none",
        wheelY: "none",
        pinchZoomX: true,
        layout: root.verticalLayout,
      })
    )

    chart.zoomOutButton.set("forceHidden", true)

    const xRenderer = am5xy.AxisRendererX.new(root, { minGridDistance: 50 })
    xRenderer.labels.template.setAll({ fontSize: 11 })
    xRenderer.grid.template.setAll({ strokeOpacity: 0.08 })
    xRenderer.labels.template.adapters.add("text", (text) =>
      text ? text.toLowerCase() : text
    )

    const xAxis = chart.xAxes.push(
      am5xy.DateAxis.new(root, {
        groupData: true,
        groupCount: 100,
        baseInterval: { timeUnit: "day", count: 1 },
        groupIntervals: [
          { timeUnit: "day", count: 1 },
          { timeUnit: "week", count: 1 },
          { timeUnit: "month", count: 1 },
          { timeUnit: "year", count: 1 },
        ],
        renderer: xRenderer,
        tooltipDateFormats: {
          day: "yyyy-MM-dd",
          week: "yyyy-MM-dd",
          month: "yyyy-MM",
          year: "yyyy",
        },
      })
    )

    const dateTooltip = am5.Tooltip.new(root, {})
    dateTooltip.label.setAll({ fontSize: 11 })
    ;(dateTooltip.get("background") as am5.PointedRectangle).setAll({
      cornerRadius: 0,
      strokeOpacity: 0,
    })
    xAxis.set("tooltip", dateTooltip)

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

    const makeSeries = (name: string, field: string, color: am5.Color) => {
      const tooltip = am5.Tooltip.new(root, { labelText: "{name}: {valueY}" })
      tooltip.label.setAll({ fontSize: 11 })
      ;(tooltip.get("background") as am5.PointedRectangle).setAll({
        cornerRadius: 0,
        strokeOpacity: 0,
      })

      const series = chart.series.push(
        am5xy.LineSeries.new(root, {
          name,
          xAxis,
          yAxis,
          valueYField: field,
          valueXField: "date",
          valueYGrouped: "sum",
          stroke: color,
          fill: color,
          tooltip,
        })
      )
      series.strokes.template.setAll({ strokeWidth: 2.5 })

      series.bullets.push(() =>
        am5.Bullet.new(root, {
          sprite: am5.Circle.new(root, {
            radius: 4,
            fill: color,
            stroke: color,
          }),
        })
      )

      series.data.setAll(data)
      series.appear(700)
      return series
    }

    makeSeries("deleted profiles", "account_deleted", deletedColor)
    makeSeries("new profiles", "account_created", newColor)

    const cursor = chart.set(
      "cursor",
      am5xy.XYCursor.new(root, { behavior: "none", xAxis })
    )
    cursor.lineY.set("visible", false)

    const legend = chart.children.push(
      am5.Legend.new(root, { centerX: am5.percent(50), x: am5.percent(50) })
    )
    legend.labels.template.setAll({ fontSize: 11 })
    legend.data.setAll(chart.series.values)

    const scrollbar = am5xy.XYChartScrollbar.new(root, {
      orientation: "horizontal",
      height: 20,
      marginTop: -4,
      marginBottom: 40,
    })
    chart.set("scrollbarX", scrollbar)

    scrollbar.startGrip.get("background")?.setAll({ strokeOpacity: 0 })
    scrollbar.endGrip.get("background")?.setAll({ strokeOpacity: 0 })

    const sbDateAxis = scrollbar.chart.xAxes.push(
      am5xy.DateAxis.new(root, {
        groupData: true,
        baseInterval: { timeUnit: "day", count: 1 },
        groupIntervals: [{ timeUnit: "year", count: 1 }],
        renderer: am5xy.AxisRendererX.new(root, { strokeOpacity: 0 }),
      })
    )
    const sbValueAxis = scrollbar.chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererY.new(root, {}),
      })
    )
    const sbSeries = scrollbar.chart.series.push(
      am5xy.LineSeries.new(root, {
        xAxis: sbDateAxis,
        yAxis: sbValueAxis,
        valueYField: "account_created",
        valueXField: "date",
      })
    )
    sbSeries.data.setAll(data)

    sbSeries.set("fill", newColor)
    sbSeries.set("stroke", newColor)
    sbSeries.strokes.template.setAll({ strokeWidth: 1, strokeOpacity: 0.5 })
    sbSeries.fills.template.setAll({ fillOpacity: 0.15, visible: true })

    chart.appear(700, 100)

    return () => {
      root.dispose()
    }
  }, [data])

  return <div ref={chartRef} style={{ width: "100%", height: "330px" }} />
}

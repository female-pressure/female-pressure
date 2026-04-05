import * as am5 from "@amcharts/amcharts5"
import * as am5map from "@amcharts/amcharts5/map"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"
import geodata from "@amcharts/amcharts5-geodata/worldLow"
import { fillColor } from "@/lib/chart"
import type { FeatureCollection } from "geojson"

function getMidnightLongitude(): number {
  const now = new Date()
  const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60
  const midnightLongitude = -utcHours * 15
  return midnightLongitude < -180 ? midnightLongitude + 360 : midnightLongitude
}

interface CountryCentroid {
  id: string
  longitude: number
  latitude: number
}

function getCountryCentroids(geoJSON: FeatureCollection): CountryCentroid[] {
  const centroids: CountryCentroid[] = []

  for (const feature of geoJSON.features) {
    if (!feature.properties?.id) {
      continue
    }

    const coords: number[][] = []
    const geometry = feature.geometry

    if (geometry.type === "Polygon") {
      for (const ring of geometry.coordinates) {
        coords.push(...(ring as number[][]))
      }
    } else if (geometry.type === "MultiPolygon") {
      for (const polygon of geometry.coordinates) {
        for (const ring of polygon) {
          coords.push(...(ring as number[][]))
        }
      }
    }

    if (coords.length === 0) {
      continue
    }

    let minLon = Infinity,
      maxLon = -Infinity
    let minLat = Infinity,
      maxLat = -Infinity

    for (const [lon, lat] of coords) {
      minLon = Math.min(minLon, lon)
      maxLon = Math.max(maxLon, lon)
      minLat = Math.min(minLat, lat)
      maxLat = Math.max(maxLat, lat)
    }

    centroids.push({
      id: feature.properties.id as string,
      longitude: (minLon + maxLon) / 2,
      latitude: (minLat + maxLat) / 2,
    })
  }

  return centroids
}

function findNearestCountryToMidnight(
  countriesWithData: Set<string>,
  centroids: CountryCentroid[],
  midnightLongitude: number
): CountryCentroid | null {
  let nearest: CountryCentroid | null = null
  let minDistance = Infinity

  for (const centroid of centroids) {
    if (!countriesWithData.has(centroid.id)) {
      continue
    }

    let lonDiff = Math.abs(centroid.longitude - midnightLongitude)
    if (lonDiff > 180) {
      lonDiff = 360 - lonDiff
    }

    if (lonDiff < minDistance) {
      minDistance = lonDiff
      nearest = centroid
    }
  }

  return nearest
}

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

export function initAm5Globe(opts: GlobeOptions): { dispose: () => void } {
  const root = am5.Root.new(opts.rootElement)
  root.setThemes([am5themes_animated.new(root)])

  const midnightLongitude = getMidnightLongitude()
  const countriesWithData = new Set(
    opts.data
      .filter((d) => d.value != null && Number(d.value) > 0)
      .map((d) => d.id)
  )

  const geoFeatureCollection = geodata as unknown as FeatureCollection

  const centroids =
    geoFeatureCollection.features?.length > 0
      ? getCountryCentroids(geoFeatureCollection)
      : []

  const nearestCountry =
    centroids.length > 0
      ? findNearestCountryToMidnight(
          countriesWithData,
          centroids,
          midnightLongitude
        )
      : null

  const initialRotationX = nearestCountry
    ? -nearestCountry.longitude
    : -midnightLongitude
  const initialRotationY = -20

  const chart = root.container.children.push(
    am5map.MapChart.new(root, {
      projection: am5map.geoOrthographic(),
      homeZoomLevel: opts.zoomLevel ?? 2,
      rotationY: initialRotationY,
      rotationX: initialRotationX,
      ...(opts.interactive
        ? { panX: "rotateX", panY: "rotateY", wheelY: "zoom" }
        : { panX: "none", panY: "none", wheelX: "none", wheelY: "none" }),
    })
  )

  if (opts.interactive) {
    chart.setAll({
      wheelY: "zoom",
      wheelSensitivity: 0.3,
    })
  }

  const polygonSeries = chart.series.push(
    am5map.MapPolygonSeries.new(root, {
      geoJSON: geodata,
      fill: am5.color(0xf0f0f0),
    })
  )

  let rotationAnimation: ReturnType<typeof chart.animate> | undefined

  if (opts.interactive && opts.onCountryClick) {
    const hoverColor = am5.color(0xadff29)

    polygonSeries.mapPolygons.template.setAll({
      interactive: true,
      tooltipHTML:
        '<span style="text-transform: lowercase">{name}</span> {value}',
    })

    polygonSeries.mapPolygons.template.events.on("pointerover", (ev) => {
      const polygon = ev.target
      const data = polygon.dataItem?.dataContext as CountryData | undefined
      polygon.set("fill", data?.value ? hoverColor : am5.color(0xebffca))
    })

    polygonSeries.mapPolygons.template.events.on("pointerout", (ev) => {
      const polygon = ev.target
      const data = polygon.dataItem?.dataContext as CountryData | undefined
      polygon.set(
        "fill",
        data?.value !== undefined ? fillColor(data.value) : am5.color(0xf0f0f0)
      )
    })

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

  polygonSeries.events.on("datavalidated", () => {
    polygonSeries.mapPolygons.each((polygon) => {
      const data = polygon.dataItem?.dataContext as CountryData | undefined
      polygon.set(
        "fill",
        data?.value !== undefined ? fillColor(data.value) : am5.color(0xf0f0f0)
      )
    })
  })

  polygonSeries.data.setAll(opts.data)

  const graticuleSeries = chart.series.unshift(
    am5map.GraticuleSeries.new(root, {})
  )
  graticuleSeries.mapLines.template.setAll({
    stroke: am5.color(0x000000),
    strokeOpacity: opts.graticuleOpacity ?? 0.05,
  })

  let animationTimeout: ReturnType<typeof setTimeout> | undefined

  const startRotation = () => {
    const currentX = chart.get("rotationX") ?? initialRotationX
    rotationAnimation = chart.animate({
      key: "rotationX",
      from: currentX,
      to: currentX + 360,
      duration: 50000,
      loops: Infinity,
      easing: am5.ease.linear,
    })
  }

  if (opts.delayAnimation) {
    animationTimeout = setTimeout(startRotation, 3000)
  } else {
    startRotation()
  }

  const dispose = () => {
    if (animationTimeout !== undefined) {
      clearTimeout(animationTimeout)
    }
    rotationAnimation?.stop()
    root.dispose()
  }

  return { dispose }
}

"use client"

import * as am5 from "@amcharts/amcharts5"
import * as am5map from "@amcharts/amcharts5/map"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"
import geodata from "@amcharts/amcharts5-geodata/worldLow"
import { fillColor } from "@/lib/chart"

/**
 * Calculate the longitude where it's currently midnight.
 * At UTC 0:00, midnight is at longitude 0° (prime meridian)
 * At UTC 12:00, midnight is at longitude 180°/-180° (date line)
 * Midnight moves westward at 15° per hour as Earth rotates eastward
 */
function getMidnightLongitude(): number {
  const now = new Date()
  const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60
  // Midnight longitude = -UTC hours * 15° (moves west)
  // At UTC 0:00 → 0°, at UTC 12:00 → -180°
  const midnightLongitude = -utcHours * 15
  // Convert to -180 to 180 range
  return midnightLongitude < -180 ? midnightLongitude + 360 : midnightLongitude
}

interface CountryCentroid {
  id: string
  longitude: number
  latitude: number
}

/**
 * Extract approximate centroids from GeoJSON features.
 * Uses bounding box center as a simple approximation.
 */
function getCountryCentroids(
  geoJSON: GeoJSON.FeatureCollection
): CountryCentroid[] {
  const centroids: CountryCentroid[] = []

  for (const feature of geoJSON.features) {
    if (!feature.properties?.id) {
      continue
    }

    const coords: number[][] = []
    const geometry = feature.geometry

    // Collect all coordinates from the geometry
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

    // Calculate bounding box center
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

/**
 * Find the country with data that is closest to the midnight longitude.
 */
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

    // Calculate longitude distance (handle wraparound)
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

export function useAm5Globe(opts: GlobeOptions) {
  const root = am5.Root.new(opts.rootElement)
  root.setThemes([am5themes_animated.new(root)])

  // Calculate initial rotation based on midnight and nearest country with data
  const midnightLongitude = getMidnightLongitude()
  // Countries with data have a value > 0 (handle both number and string from DB)
  const countriesWithData = new Set(
    opts.data
      .filter((d) => d.value != null && Number(d.value) > 0)
      .map((d) => d.id)
  )

  // geodata is imported as a GeoJSON FeatureCollection
  const geoFeatureCollection = geodata as unknown as GeoJSON.FeatureCollection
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

  // Center on nearest country with data, or fall back to midnight longitude
  const initialRotationX = nearestCountry
    ? -nearestCountry.longitude
    : -midnightLongitude
  const initialRotationY = -20

  // Create MapChart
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
      from: initialRotationX,
      to: initialRotationX + 360,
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

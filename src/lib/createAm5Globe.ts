import * as am5 from "@amcharts/amcharts5"
import * as am5map from "@amcharts/amcharts5/map"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"
import geodata from "@amcharts/amcharts5-geodata/worldHigh"
import { fillColor } from "@/lib/chart"
import type { FeatureCollection } from "geojson"

const ROTATION_PERIOD_MS = 90000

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
function getCountryCentroids(geoJSON: FeatureCollection): CountryCentroid[] {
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

interface GlobeOptions {
  rootElement: HTMLElement
  data: CountryData[]
  interactive?: boolean
  zoomLevel?: number
  graticuleOpacity?: number
  delayAnimation?: boolean
  /** Draw an opaque sphere behind the countries (kills rotation flicker, but
   *  blocks anything behind the globe). Use for solid-background pages. */
  showBackgroundSphere?: boolean
  /** Color of the opaque sphere when showBackgroundSphere is true. */
  oceanColor?: number
  /** Instead of an opaque sphere, hide the far-side countries as the globe
   *  rotates. Keeps the globe transparent so a page gradient shows through. */
  cullBackface?: boolean
  /** Start rotating on its own. Defaults to true. */
  autoRotate?: boolean
  onCountryClick?: (id: string) => void
}

export function createAm5Globe(opts: GlobeOptions) {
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
        ? {
            panX: "rotateX",
            panY: "rotateY",
            wheelY: "zoom",
            wheelSensitivity: 0.3, // lower = less aggressive zoom
          }
        : { panX: "none", panY: "none", wheelX: "none", wheelY: "none" }),
    })
  )

  // --- Series draw in creation order (index 0 = back): ---
  //   1. (optional) opaque background sphere
  //   2. graticule
  //   3. country polygons

  // 1. Opaque "ocean" sphere — only for solid-background pages. It stops the
  //    far-side polygons bleeding through during rotation, but it also hides
  //    whatever is behind the globe, so it's off for the gradient home page
  //    (which uses cullBackface instead).
  if (opts.showBackgroundSphere) {
    const backgroundSeries = chart.series.push(
      am5map.MapPolygonSeries.new(root, {})
    )
    backgroundSeries.mapPolygons.template.setAll({
      fill: am5.color(opts.oceanColor ?? 0xffffff),
      fillOpacity: 1,
      strokeOpacity: 0,
    })
    backgroundSeries.data.push({
      geometry: am5map.getGeoRectangle(90, 180, -90, -180),
    })
  }

  // 2. Graticule
  const graticuleSeries = chart.series.push(
    am5map.GraticuleSeries.new(root, {})
  )
  graticuleSeries.mapLines.template.setAll({
    stroke: am5.color(0x000000),
    strokeOpacity: opts.graticuleOpacity ?? 0.05,
  })

  // 3. Country polygons
  const polygonSeries = chart.series.push(
    am5map.MapPolygonSeries.new(root, {
      geoJSON: geodata,
      valueField: "value",
      calculateAggregates: true,
      fill: am5.color(0xf0f0f0),
    })
  )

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

  // Handle to the rotation animation (so it can be stopped on click / dispose).
  let rotationAnimation: ReturnType<typeof chart.animate> | undefined

  const stopRotation = () => {
    rotationAnimation?.stop()
  }

  if (opts.interactive && opts.onCountryClick) {
    const hoverColor = am5.color(0xadff29)

    polygonSeries.mapPolygons.template.setAll({
      interactive: true,
      tooltipHTML:
        '<span style="text-transform: lowercase">{name}</span> {value}',
    })

    const tooltip = polygonSeries.set("tooltip", am5.Tooltip.new(root, {}))
    const tooltipBg = tooltip.get("background") as am5.PointedRectangle
    tooltipBg.setAll({ cornerRadius: 0 })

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
        stopRotation()
        opts.onCountryClick!(dataContext.id)
      }
    })
  }

  polygonSeries.data.setAll(opts.data)

  // Backface culling — hide countries on the far side so a transparent globe
  // doesn't shimmer / show ghost countries through the ocean as it rotates.
  let cullRaf: number | undefined

  if (opts.cullBackface) {
    const toRad = Math.PI / 180

    const updateVisibility = () => {
      const lon0 = -(chart.get("rotationX") ?? 0)
      const lat0 = -(chart.get("rotationY") ?? 0)
      const sinLat0 = Math.sin(lat0 * toRad)
      const cosLat0 = Math.cos(lat0 * toRad)

      polygonSeries.mapPolygons.each((polygon) => {
        const c = polygon.geoCentroid()
        if (!c) {
          return
        }
        const cosC =
          Math.sin(c.latitude * toRad) * sinLat0 +
          Math.cos(c.latitude * toRad) *
            cosLat0 *
            Math.cos((c.longitude - lon0) * toRad)

        // Fade across a band near the horizon instead of a hard on/off.
        const band = 0.15
        const opacity = Math.max(0, Math.min(1, (cosC + band) / (2 * band)))

        polygon.set("forceHidden", opacity <= 0)
        polygon.set("fillOpacity", opacity)
      })
    }

    let cullScheduled = false
    const schedule = () => {
      if (cullScheduled) {
        return
      }
      cullScheduled = true
      cullRaf = requestAnimationFrame(() => {
        cullScheduled = false
        updateVisibility()
      })
    }

    chart.on("rotationX", schedule)
    chart.on("rotationY", schedule)
    updateVisibility() // initial pass
  }

  // Native amCharts rotation (the approach used by all their globe demos).
  const startRotation = () => {
    // Safe to call when already rotating: the running animation is dropped
    // and a new one starts from the current position.
    stopRotation()

    // Resume from wherever the globe is now: it may have been dragged, or
    // paused part-way round. Starting from initialRotationX would snap it back.
    const currentRotationX = chart.get("rotationX") ?? initialRotationX

    rotationAnimation = chart.animate({
      key: "rotationX",
      from: currentRotationX,
      to: currentRotationX + 360,
      duration: ROTATION_PERIOD_MS,
      loops: Infinity,
      easing: am5.ease.linear,
    })
  }

  // Auto-rotation is opt-out. The caller decides (it reads the OS "reduce
  // motion" setting and any pause control), so this module stays free of
  // browser preferences.
  const autoRotate = opts.autoRotate !== false

  let rotationTimeout =
    autoRotate && opts.delayAnimation
      ? setTimeout(startRotation, 3000)
      : undefined

  if (autoRotate && !opts.delayAnimation) {
    startRotation()
  }

  // Stop rotating, and cancel a start that has not fired yet.
  const pauseRotation = () => {
    if (rotationTimeout !== undefined) {
      clearTimeout(rotationTimeout)
      rotationTimeout = undefined
    }
    stopRotation()
  }

  // Zoom controls (+/−) — interactive globe only. The native amCharts control
  // ships with just plus and minus; its home button is hidden by the default
  // theme and we leave it that way (a page reload is the "zoom out fully").
  if (opts.interactive) {
    const zoomControl = am5map.ZoomControl.new(root, {})
    chart.set("zoomControl", zoomControl)

    // Pin to the bottom-right of the globe with a small inset (vertical +/−).
    zoomControl.setAll({
      x: am5.p100,
      centerX: am5.p100,
      y: am5.p100,
      centerY: am5.p100,
      dx: -12,
      dy: -12,
    })

    // Zooming stops the auto-spin — and cancels the pending start if the user
    // zooms during the initial 3s delay before rotation kicks in.
    zoomControl.plusButton.events.on("click", pauseRotation)
    zoomControl.minusButton.events.on("click", pauseRotation)

    // Styling: white square buttons with a teal glyph and a soft drop shadow;
    // press inverts to a teal fill with a white glyph and tightens the shadow.
    // Disabled buttons fade to 50% opacity (non-interactive).
    const white = am5.color(0xffffff)
    const black = am5.color(0x000000)
    const teal = am5.color(0x3bc0a3) // press — the h1 / globe menu tab ($teal)

    const styleButton = (button: am5.Button) => {
      button.setAll({
        setStateOnChildren: true,
        width: 30,
        height: 30,
      })
      // When disabled (e.g. − at min zoom): a faded, non-interactive version
      // of the active button rather than a grey square.
      button.states.create("disabled", { opacity: 0.5, forceInactive: true })

      // White button, teal glyph, with a soft drop shadow tuned to the site's
      // save buttons (0 4px 10px @ 0.1) so it lifts off the white globe.
      const bg = button.get("background") as am5.RoundedRectangle
      bg.setAll({
        fill: white,
        fillOpacity: 1,
        strokeOpacity: 0,
        cornerRadiusTL: 0,
        cornerRadiusTR: 0,
        cornerRadiusBL: 0,
        cornerRadiusBR: 0,
        shadowColor: black,
        shadowOpacity: 0.1,
        shadowBlur: 10,
        shadowOffsetX: 0,
        shadowOffsetY: 4,
      })
      // Pin hover to the resting white so amCharts' native hover colour is
      // overridden and hovering shows no change. On press: teal fill and a
      // slight shadow tighten (0 2px 5px).
      bg.states.create("hover", { fill: white })
      bg.states.create("down", { fill: teal, shadowBlur: 5, shadowOffsetY: 2 })
      // Keep the active white fill when disabled — the fade comes from the
      // button's opacity state above, not a grey swap.
      bg.states.create("disabled", { fill: white })

      const icon = button.get("icon") as am5.Graphics
      icon.set("stroke", teal)
      icon.set("scale", 2) // enlarge the +/− glyph (drawn small by default)
      icon.states.create("hover", { stroke: teal })
      icon.states.create("down", { stroke: white })
      icon.states.create("disabled", { stroke: teal })
    }

    styleButton(zoomControl.plusButton)
    styleButton(zoomControl.minusButton)
  }

  const dispose = () => {
    if (rotationTimeout !== undefined) {
      clearTimeout(rotationTimeout)
    }
    stopRotation()
    if (cullRaf !== undefined) {
      cancelAnimationFrame(cullRaf)
    }
    root.dispose()
  }

  return { root, chart, polygonSeries, dispose, startRotation, pauseRotation }
}

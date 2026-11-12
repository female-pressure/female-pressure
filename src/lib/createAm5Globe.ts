import * as am5 from "@amcharts/amcharts5"
import * as am5map from "@amcharts/amcharts5/map"
import am5themes_animated from "@amcharts/amcharts5/themes/Animated"
import geodata from "@amcharts/amcharts5-geodata/worldHigh"
import { fillColor } from "@/lib/chart"
import type { FeatureCollection } from "geojson"

const ROTATION_PERIOD_MS = 90000
// 0: dots keep their size, 1: they grow with the zoom
const DOT_ZOOM_GROWTH = 0.3

function getMidnightLongitude(): number {
  const now = new Date()
  const utcHours = now.getUTCHours() + now.getUTCMinutes() / 60
  // midnight moves 15° west per hour, from 0° at 00:00 utc
  const midnightLongitude = -utcHours * 15
  return midnightLongitude < -180 ? midnightLongitude + 360 : midnightLongitude
}

interface CountryCentroid {
  id: string
  longitude: number
  latitude: number
}

/** approximate centroids: bounding-box centres */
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

    // longitude wraps at ±180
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

export interface CityData {
  geo_id: string
  name: string
  latitude: number
  longitude: number
  value: number
}

interface GlobeOptions {
  rootElement: HTMLElement
  data: CountryData[]
  interactive?: boolean
  zoomLevel?: number
  graticuleOpacity?: number
  delayAnimation?: boolean
  /** opaque sphere behind the countries: stops rotation flicker but hides
   *  whatever is behind the globe, so for solid-background pages only */
  showBackgroundSphere?: boolean
  oceanColor?: number
  /** hide far-side countries instead, so a page gradient shows through */
  cullBackface?: boolean
  /** defaults to true */
  autoRotate?: boolean
  onCountryClick?: (id: string) => void
  /** member dots, interactive globe only */
  cities?: CityData[]
  onCityClick?: (geoId: string) => void
}

export function createAm5Globe(opts: GlobeOptions) {
  const root = am5.Root.new(opts.rootElement)
  root.setThemes([am5themes_animated.new(root)])

  // start facing the country with members nearest to midnight
  const midnightLongitude = getMidnightLongitude()
  // value may arrive from the db as a string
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
            wheelSensitivity: 0.3,
          }
        : { panX: "none", panY: "none", wheelX: "none", wheelY: "none" }),
    })
  )

  // series draw in creation order: background sphere, graticule, polygons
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

  const graticuleSeries = chart.series.push(
    am5map.GraticuleSeries.new(root, {})
  )
  graticuleSeries.mapLines.template.setAll({
    stroke: am5.color(0x000000),
    strokeOpacity: opts.graticuleOpacity ?? 0.05,
  })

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
        polygon.set("fill", hoverColor)
      } else {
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

  if (opts.interactive && opts.cities?.length) {
    const pointSeries = chart.series.push(
      am5map.MapPointSeries.new(root, {
        latitudeField: "latitude",
        longitudeField: "longitude",
        valueField: "value",
        calculateAggregates: true,
      })
    )

    const tooltip = pointSeries.set("tooltip", am5.Tooltip.new(root, {}))
    const tooltipBg = tooltip.get("background") as am5.PointedRectangle
    tooltipBg.setAll({ cornerRadius: 0 })

    // the heat rule sizes the dots through this shared template
    const circleTemplate = am5.Template.new<am5.Circle>({})

    pointSeries.bullets.push((root, _series, dataItem) => {
      const circle = am5.Circle.new(
        root,
        {
          fill: am5.color(0x3bc0a3), // scss $teal
          fillOpacity: 0.7,
          stroke: am5.color(0xffffff),
          strokeWidth: 1,
          interactive: true,
          cursorOverStyle: "pointer",
          tooltipHTML:
            '<span style="text-transform: lowercase">{name}</span> {value}',
        },
        circleTemplate
      )
      circle.states.create("hover", { fill: am5.color(0xadff29) })
      circle.events.on("click", () => {
        const city = dataItem.dataContext as CityData
        stopRotation()
        opts.onCityClick?.(city.geo_id)
      })
      return am5.Bullet.new(root, { sprite: circle })
    })

    // logarithmic, so a few big cities don't dwarf the rest
    pointSeries.set("heatRules", [
      {
        target: circleTemplate,
        dataField: "value",
        key: "radius",
        min: 3,
        max: 12,
        logarithmic: true,
      },
    ])

    pointSeries.data.setAll(opts.cities)

    // dots grow slower than the zoom: easier to hit when zoomed in, but
    // neighbours still separate. stroke stays 1px
    const homeZoom = chart.get("homeZoomLevel", 1)
    chart.on("zoomLevel", (zoomLevel) => {
      const scale = Math.pow(
        (zoomLevel ?? homeZoom) / homeZoom,
        DOT_ZOOM_GROWTH
      )
      pointSeries.dataItems.forEach((dataItem) => {
        dataItem.bullets?.forEach((bullet) => {
          ;(bullet.get("sprite") as am5.Circle | undefined)?.setAll({
            scale,
            strokeWidth: 1 / scale,
          })
        })
      })
    })
  }

  // hide far-side countries, else they show through a transparent globe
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

        // fade near the horizon rather than pop on/off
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
    updateVisibility()
  }

  // amCharts' own rotation, as in their globe demos
  const startRotation = () => {
    // safe while already rotating: restarts from the current position
    stopRotation()

    // resume where it was dragged or paused; initialRotationX would snap back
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

  // auto-rotation is opt-out: the caller reads "reduce motion" and any pause
  // control, so this module stays free of browser preferences
  const autoRotate = opts.autoRotate !== false

  let rotationTimeout =
    autoRotate && opts.delayAnimation
      ? setTimeout(startRotation, 3000)
      : undefined

  if (autoRotate && !opts.delayAnimation) {
    startRotation()
  }

  const pauseRotation = () => {
    if (rotationTimeout !== undefined) {
      clearTimeout(rotationTimeout)
      rotationTimeout = undefined
    }
    stopRotation()
  }

  // amCharts' home button stays hidden (theme default): a reload zooms out

  if (opts.interactive) {
    const zoomControl = am5map.ZoomControl.new(root, {})
    chart.set("zoomControl", zoomControl)

    zoomControl.setAll({
      x: am5.p100,
      centerX: am5.p100,
      y: am5.p100,
      centerY: am5.p100,
      dx: -12,
      dy: -12,
    })

    // zooming stops the spin, and cancels a start still in its 3s delay
    zoomControl.plusButton.events.on("click", pauseRotation)
    zoomControl.minusButton.events.on("click", pauseRotation)

    const white = am5.color(0xffffff)
    const black = am5.color(0x000000)
    const teal = am5.color(0x3bc0a3) // scss $teal

    const styleButton = (button: am5.Button) => {
      button.setAll({
        setStateOnChildren: true,
        width: 30,
        height: 30,
      })
      // disabled (− at min zoom) fades rather than turning grey
      button.states.create("disabled", { opacity: 0.5, forceInactive: true })

      // shadow matches the site's save buttons, to lift off the white globe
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
      // overrides amCharts' hover tint
      bg.states.create("hover", { fill: white })
      bg.states.create("down", { fill: teal, shadowBlur: 5, shadowOffsetY: 2 })
      // no grey swap: the fade is the button's opacity state
      bg.states.create("disabled", { fill: white })

      const icon = button.get("icon") as am5.Graphics
      icon.set("stroke", teal)
      icon.set("scale", 2) // the glyph is drawn small by default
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

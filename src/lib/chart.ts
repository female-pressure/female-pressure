import { Color, color } from "@amcharts/amcharts5"
import { mapRange } from "./math"

const fadeToWhite = (color: Color, alpha: number): Color =>
  Color.fromRGB(
    color.r * alpha + 0xff * (1 - alpha),
    color.g * alpha + 0xff * (1 - alpha),
    color.b * alpha + 0xff * (1 - alpha)
  )

export function fillColor(value: number): Color {
  let rgbColor
  const opacity = fillOpacity(value)
  console.log(opacity)
  if (value > 1000) {
    rgbColor = Color.fromString("#209690")
  } else if (value > 30 && value <= 1000) {
    rgbColor = Color.fromString("#1CD182")
  } else if (value > 10 && value <= 30) {
    rgbColor = Color.fromString("#3BC0A3")
  } else if (value > 0) {
    rgbColor = Color.fromString("#D8F2F6")
  } else {
    rgbColor = Color.fromString("#000000")
  }
  return fadeToWhite(rgbColor, opacity)
}

function fillOpacity(value: number): number {
  if (value > 1000) {
    return mapRange(1000, 2000, 0.76, 1, value)
  } else if (value > 30 && value <= 1000) {
    return mapRange(30, 1000, 0.4, 1, value)
  } else if (value > 10 && value <= 30) {
    return mapRange(10, 30, 0.2, 0.4, value)
  } else if (value > 0) {
    return mapRange(1, 10, 0.66, 1, value)
  }
  return 0.04
}

import { type Color, color } from "@amcharts/amcharts5"
import { mapRange } from "./math"

export function fillColor(value: number): Color {
  if (value > 1000 && value < 2000) {
    return color("#209690")
  } else if (value > 30 && value <= 1000) {
    return color("#1CD182")
  } else if (value > 10 && value <= 30) {
    return color("#3BC0A3")
  } else if (value > 0) {
    return color("#D8F2F6")
  }
  return color("#000000")
}

export function fillOpacity(value: number): number {
  if (value > 1000 && value < 2000) {
    return mapRange(1000, 2000, 0.76, 1, value)
  } else if (value > 30 && value <= 1000) {
    return mapRange(30, 1000, 0.64, 1, value)
  } else if (value > 10 && value <= 30) {
    return mapRange(10, 30, 0.2, 0.4, value)
  } else if (value > 0) {
    return mapRange(1, 10, 0.66, 1, value)
  }
  return 0.04
}

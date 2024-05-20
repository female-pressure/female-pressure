const mapRange = (
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  value: number
) => outMin + (value * (outMax - outMin)) / (inMax - inMin) - (outMax - outMin)

export { mapRange }

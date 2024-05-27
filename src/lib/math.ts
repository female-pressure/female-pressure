const mapRange = (
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  value: number
) => outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin)

export { mapRange }

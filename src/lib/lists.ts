export const range = (start: number, end: number, step = 1): number[] =>
  Array(Math.ceil((end - start) / step))
    .fill(start)
    .map((x, y) => x + y * step)

export const parseTuple = (tuple: string) => tuple.split(",")

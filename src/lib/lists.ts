export const range = (start: number, end: number, step = 1): number[] =>
  Array(Math.ceil((end - start) / step))
    .fill(start)
    .map((x, y) => x + y * step)

// add the item if the list lacks it, remove it if it has it. the accordions use
// it for their open categories; the component keeps its own setState.
export const toggle = <T>(list: T[], item: T): T[] =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item]

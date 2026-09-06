export type EditionRange = {
  label: string
  min: number
  max: number
}

const RANGE_SIZE = 50

const rangeAt = (upperBound: number): EditionRange => {
  const lowerBound = upperBound - RANGE_SIZE + 1
  return {
    label: `${lowerBound}–${upperBound}`,
    min: lowerBound,
    max: upperBound,
  }
}

export const buildEditionRanges = (numbers: number[]): EditionRange[] => {
  if (numbers.length === 0) {
    return []
  }

  const lowest = Math.min(...numbers)
  const highest = Math.max(...numbers)
  const ranges: EditionRange[] = []

  for (
    let upperBound = Math.ceil(highest / RANGE_SIZE) * RANGE_SIZE;
    upperBound > lowest - RANGE_SIZE;
    upperBound -= RANGE_SIZE
  ) {
    const range = rangeAt(upperBound)
    if (numbers.some((number) => number >= range.min && number <= range.max)) {
      ranges.push(range)
    }
  }

  return ranges
}

// the range a single episode belongs to, whether or not it holds any others
export const editionRangeFor = (number: number): EditionRange =>
  rangeAt(Math.ceil(number / RANGE_SIZE) * RANGE_SIZE)

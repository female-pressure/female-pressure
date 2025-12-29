const isoDateFormat = (date: Date): string =>
  date.toISOString().substring(0, 10)

export { isoDateFormat }

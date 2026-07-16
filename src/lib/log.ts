export function log(...args: Parameters<typeof console.log>) {
  if (!process.env.DEBUG) {
    return
  }

  // eslint-disable-next-line no-console
  console.log(args)
}

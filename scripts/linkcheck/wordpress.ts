import type { Hop } from "./rule.ts"

// shared by the two wordpress rules

export const wordpressShape = /^https?:\/\/([^./]+)\.wordpress\.com(\/|$)/

// a blog that does not exist is sent to the typo page, which answers 200
export const sentToTypo = (hops: Hop[]) =>
  hops.some((hop) =>
    hop.location?.startsWith("https://wordpress.com/typo/?subdomain=")
  )

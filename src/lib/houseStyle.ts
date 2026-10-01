/*
 * square brackets for round ones, a plain hyphen for every dash; visible text
 * only, so a url inside a tag keeps its parentheses
 */
const TAG = /(<[^<>]*>)/

// U+2010 to U+2015, typed or written as an entity
const DASH =
  /[‐-―]|&(?:dash|hyphen|ndash|mdash|horbar);|&#82(?:0[89]|1[0-3]);|&#x201[0-5];/gi

export const applyHouseStyle = (html: string): string =>
  html
    .split(TAG)
    .map((part) =>
      TAG.test(part)
        ? part
        : part.replace(/\(/g, "[").replace(/\)/g, "]").replace(DASH, "-")
    )
    .join("")

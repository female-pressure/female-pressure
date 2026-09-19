/*
 * The house style for podcast descriptions and tracklists: square brackets
 * instead of round ones, and a plain hyphen for every kind of dash. Only the
 * visible text changes. Anything inside <...> is left alone, so a link such as
 * href="…/Foo_(band)" keeps working. Linked text between <a> and </a> is text,
 * so it is converted too. Spacing around a dash is kept as it is.
 */
const TAG = /(<[^<>]*>)/

// U+2010 to U+2015: hyphen, non-breaking hyphen, figure dash, en dash, em dash
// and horizontal bar, typed or written as an entity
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

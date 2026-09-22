/*
 * The house style for podcast descriptions and tracklists: square brackets for
 * round ones, a plain hyphen for every kind of dash. Only visible text is
 * touched — anything inside <...> is left alone, so href="…/Foo_(band)" keeps
 * working, while linked text is converted like any other. Spacing stays.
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

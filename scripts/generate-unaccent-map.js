#!/usr/bin/env node
/* eslint-disable no-console */

/**
 * Generate src/lib/unaccentMap.generated.ts from the database's own unaccent
 * extension, so the browser folds the same characters fp_admin.lt_unaccent
 * folds in SQL. Without it a search in an admin table finds fewer rows than
 * the same search on the server: the browser folds accents by stripping
 * combining marks (NFD), which cannot touch the letters Unicode treats as
 * indivisible - the sharp s, the slashed o, the ash, the barred l. Postgres's
 * unaccent dictionary has entries for those. This script reads them out.
 *
 * Only letters are collected, and only the ones NFD cannot already fold, so
 * the file stays small: punctuation and symbol rules (the copyright sign,
 * vulgar fractions, roman numerals) are left out deliberately - they never
 * appear in a name, and flattenForSearch removes them on both sides anyway.
 *
 * Uses environment variables for database connection (PGHOST, PGUSER,
 * PGDATABASE, PGOPTIONS) and .pgpass for password authentication.
 *
 * Usage: node scripts/generate-unaccent-map.js
 *        node scripts/generate-unaccent-map.js --check
 *
 * --check regenerates in memory and exits 1 if the committed file differs,
 * writing nothing. That is the drift check for CI once CI has a database.
 * Until then it is worth running by hand with PGHOST pointed at the server,
 * to confirm the local postgres and the server still fold alike.
 */

import pg from "pg"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const { Pool } = pg
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUTPUT_FILE = path.join(
  __dirname,
  "..",
  "src",
  "lib",
  "unaccentMap.generated.ts"
)

// chr() rejects the surrogate range, so ask for the two halves around it
const QUERY = `
   SELECT chr(i) AS source
        , fp_admin.lt_unaccent(chr(i)) AS folded
     FROM (
            SELECT generate_series(161, 55295) AS i
             UNION ALL
            SELECT generate_series(57344, 65533)
          ) codepoints
    WHERE chr(i) ~ '[[:alpha:]]'
      AND fp_admin.lt_unaccent(chr(i)) <> lower(chr(i))
 ORDER BY i
`

/** what src/lib/search.ts can already do without any map */
function nfdFold(value) {
  return value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
}

/** the same pipeline with the map applied, i.e. what search.ts will do */
function mappedFold(value, map, pattern) {
  return value
    .trim()
    .toLowerCase()
    .replace(pattern, (character) => map[character] ?? character)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
}

function buildMap(rows) {
  const map = {}
  for (const { source, folded } of rows) {
    if (nfdFold(source) === folded) {
      continue
    }
    // search.ts lower-cases before it maps, so the key is the lower-case form
    const key = source.toLowerCase()
    if ([...key].length !== 1) {
      // e.g. the dotted capital I, whose lower case is two code points; the
      // NFD strip handles those, which is why they never reach this branch
      continue
    }
    if (map[key] !== undefined && map[key] !== folded) {
      throw new Error(
        `conflicting rules for ${JSON.stringify(key)}: ` +
          `${JSON.stringify(map[key])} and ${JSON.stringify(folded)}`
      )
    }
    map[key] = folded
  }
  return map
}

/**
 * The map is only worth committing if it actually closes the gap, so check it
 * against every row postgres returned, not only the ones that went in.
 */
function verify(rows, map) {
  const pattern = new RegExp(`[${Object.keys(map).join("")}]`, "gu")
  const wrong = rows.filter(
    ({ source, folded }) => mappedFold(source, map, pattern) !== folded
  )
  if (wrong.length > 0) {
    const sample = wrong
      .slice(0, 10)
      .map(({ source, folded }) => `${source} -> ${folded}`)
      .join(", ")
    throw new Error(
      `${wrong.length} characters still fold differently in the browser: ${sample}`
    )
  }
}

// the pairs live in a template literal, so anything that would end it early or
// start an interpolation has to be escaped on the way out
function escapeForTemplate(value) {
  return value.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$")
}

function render(map, serverVersion) {
  const lines = Object.entries(map)
    .sort((a, b) => a[0].codePointAt(0) - b[0].codePointAt(0))
    .map(
      ([key, value]) => `${escapeForTemplate(key)} ${escapeForTemplate(value)}`
    )
    .join("\n")

  return `// GENERATED FILE - do not edit by hand.
// Rebuild with \`yarn generate-unaccent-map\`.
//
// The browser has to fold the same characters \`fp_admin.lt_unaccent\` folds in
// SQL, or the same term finds fewer rows in an admin table than it does in the
// member search. NFD normalisation covers the accented letters, because an
// accent is a separate combining mark it can strip. It cannot cover the letters
// Unicode treats as indivisible - the postgres unaccent dictionary maps those,
// NFD leaves them alone. This file is exactly that set, read out of the
// database.
//
// Source: PostgreSQL ${serverVersion}
// Entries: ${Object.keys(map).length}

// one pair per line: the character, a space, what it folds to
const RAW = \`
${lines}
\`

export const UNACCENT_MAP: Record<string, string> = Object.fromEntries(
  RAW.trim()
    .split("\\n")
    .map((line) => [line[0], line.slice(2)])
)
`
}

async function main() {
  const check = process.argv.includes("--check")
  const pool = new Pool()
  let rows
  let serverVersion
  try {
    serverVersion = (await pool.query("SHOW server_version")).rows[0]
      .server_version
    rows = (await pool.query(QUERY)).rows
  } finally {
    await pool.end()
  }

  const map = buildMap(rows)
  verify(rows, map)
  const rendered = render(map, serverVersion)

  console.log(
    `PostgreSQL ${serverVersion}: ${rows.length} letters unaccent changes, ` +
      `${Object.keys(map).length} the browser cannot fold on its own`
  )

  if (!check) {
    fs.writeFileSync(OUTPUT_FILE, rendered)
    console.log("Written: src/lib/unaccentMap.generated.ts")
    return
  }

  const committed = fs.existsSync(OUTPUT_FILE)
    ? fs.readFileSync(OUTPUT_FILE, "utf8")
    : ""
  if (committed === rendered) {
    console.log("Check: committed file matches this database.")
    return
  }
  // the header carries the server version, so a version bump alone shows up
  // here too; compare the pairs to see whether the rules themselves moved
  const pairs = (text) => text.slice(text.indexOf("const RAW"))
  console.error(
    pairs(committed) === pairs(rendered)
      ? "Check: the rules match, only the recorded server version differs."
      : "Check: this database folds differently than the committed file."
  )
  console.error("Run `yarn generate-unaccent-map` to update it.")
  process.exit(1)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})

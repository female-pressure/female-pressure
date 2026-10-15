#!/usr/bin/env node
/* eslint-disable no-console */

/**
 * Check that every medium in media_catalog has its icon: the app shows
 * public/icons/<name>.svg for a link of that medium [ServiceIcon], and an
 * empty spot where the file is missing. Run after adding a medium.
 *
 * Fails for a medium without an icon; an icon without a medium is only listed,
 * web.svg is one on purpose [links of no known medium].
 *
 * Connection from PGHOST, PGUSER, PGDATABASE, PGOPTIONS and .pgpass.
 * Usage: node scripts-dev/check-media-icons.js
 */

import pg from "pg"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ICONS_DIR = path.join(__dirname, "..", "public", "icons")

// not a medium, the icon for everything else
const FALLBACK = "web"

async function checkMediaIcons() {
  const pool = new pg.Pool()
  try {
    const { rows } = await pool.query(`
      SELECT name
        FROM fp_admin.media_catalog
    ORDER BY name
    `)
    const media = rows.map(({ name }) => name)
    const icons = fs
      .readdirSync(ICONS_DIR)
      .filter((file) => file.endsWith(".svg"))
      .map((file) => file.slice(0, -".svg".length))

    const missing = media.filter((name) => !icons.includes(name))
    const unused = icons.filter(
      (name) => name !== FALLBACK && !media.includes(name)
    )

    for (const name of missing) {
      console.error(`missing icon: public/icons/${name}.svg`)
    }
    for (const name of unused) {
      console.log(`icon without a medium: public/icons/${name}.svg`)
    }
    if (missing.length > 0) {
      process.exitCode = 1
    } else {
      console.log(`all ${media.length} media have their icon`)
    }
  } catch (error) {
    console.error("Error checking media icons:", error.message)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

checkMediaIcons()

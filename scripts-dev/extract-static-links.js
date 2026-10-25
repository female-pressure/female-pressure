#!/usr/bin/env node
/* eslint-disable no-console */

/**
 * The static links of the app's pages, for the link check to check along with
 * the database ones. One line per link and file, however often it occurs there:
 *     <url><TAB><path><TAB><count>
 *
 * Usage: node scripts-dev/extract-static-links.js [--all] > staticlinks.txt
 *        --all   also read app/admin, app/api and db [default: skipped]
 */

import path from "path"

import { scanStaticLinks } from "./static-links.js"

// the command: the list on stdout, the summary on stderr, non-zero when a url
// would not pass the link domain
const report = ({ root, all }) => {
  const { places, refused, malformed, unmatchedTitles, assembled, files } =
    scanStaticLinks({
      root,
      all,
    })
  const urls = [...places.keys()].sort()
  let occurrences = 0
  let rows = 0
  for (const url of urls) {
    // a place is <path>:<line>; the line is dropped, the file counted instead
    const counts = new Map()
    for (const place of places.get(url)) {
      const file = place.slice(0, place.lastIndexOf(":"))
      counts.set(file, (counts.get(file) ?? 0) + 1)
      occurrences += 1
    }
    for (const file of [...counts.keys()].sort()) {
      console.log(`${url}\t${file}\t${counts.get(file)}`)
      rows += 1
    }
  }

  const hosts = new Map()
  for (const url of urls) {
    const host = new URL(url).hostname.replace(/^www\./, "")
    hosts.set(host, (hosts.get(host) ?? 0) + 1)
  }
  const top = [...hosts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 12)

  console.error(
    `${urls.length} distinct urls in ${occurrences} places, ${rows} rows, ` +
      `read from ${files} files${all ? " (including admin, api and db)" : ""}`
  )
  console.error(`${hosts.size} distinct hosts, the most frequent:`)
  for (const [host, count] of top) {
    console.error(`  ${String(count).padStart(4)}  ${host}`)
  }
  if (assembled > 0) {
    console.error(
      `${assembled} urls are built in code and cannot be read from the source`
    )
  }
  if (malformed.length > 0) {
    console.error(
      `${malformed.length} href${malformed.length === 1 ? " is" : "s are"} not a` +
        ` link at all - fix in the code:`
    )
    for (const line of malformed) {
      console.error(`  ${line}`)
    }
    process.exitCode = 1
  }
  if (unmatchedTitles.length > 0) {
    console.error(
      `${unmatchedTitles.length} title${unmatchedTitles.length === 1 ? " holds" : "s hold"}` +
        ` a url its link does not [title, href, place] - fix in the code:`
    )
    for (const line of unmatchedTitles) {
      console.error(`  ${line}`)
    }
    process.exitCode = 1
  }
  if (refused.length > 0) {
    console.error(
      `${refused.length} urls are left out: the link domain would refuse them,` +
        ` so fix them in the code`
    )
    for (const line of refused) {
      console.error(`  ${line}`)
    }
    process.exitCode = 1
  }
}

report({
  root: path.join(path.dirname(process.argv[1]), ".."),
  all: process.argv.includes("--all"),
})

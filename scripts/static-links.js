/**
 * The static links: external links written into the app's pages instead of
 * coming from the database. The one scan, so the command the deploy runs and
 * the test that checks the urls read the same code. The repo root is a
 * parameter rather than import.meta.url, which jest's transform does not
 * carry.
 */

import fs from "fs"
import path from "path"

// a path, not @/: this file is also run by node, which has no alias
import { matchesLinkDomain } from "../src/lib/validation/linkDomain.js"

// code only the team sees: links there are tooling and documentation
const SKIP_DIRS = ["app/admin", "app/api", "db"]
const EXTENSIONS = [".ts", ".tsx", ".js", ".jsx"]

// our own site under any subdomain
const OWN = /(^|\.)femalepressure\.net$/

// markup vocabulary and placeholders, not links anybody can follow
const NOT_A_LINK = [
  /(^|\.)w3\.org$/,
  /(^|\.)schema\.org$/,
  /(^|\.)example\.com$/,
  /^localhost$/,
  /^127\.0\.0\.1$/,
]

// a url ends at whitespace, a quote, a bracket or a backslash
const URL_RE = /https?:\/\/[^\s"'`<>()[\]{}\\]+/g
// trailing punctuation belongs to the sentence around it, not to the link
const TRAILING = /[.,;:!?]+$/
// copies of a link's target: its title, a label, its visible text
const COPY = /(?:title|label)(?:=\{?|:\s*)["'`]$/
const OPEN = /<(Link|a)\b/
const CLOSE = /<\/(Link|a)>/

// every href value, however written: href="x", href={"x"}, href={`x`}. the
// text scan above only sees things that already look like urls, so a typo in
// the scheme is invisible to it - this is what catches those
const HREF_RE = /href=\{?["'`]([^"'`]*)["'`]/g
// an href the site owns or the browser resolves itself: a path, an anchor, a
// query, a mail or tel link. anything else should be a url
const INTERNAL = /^([/#?]|mailto:|tel:)/
// a title repeats its link's target: that url exactly, or no url at all. the
// text scan skips titles, so anything else is a url nothing ever checks
const TITLE_RE = /title=\{?["'`]([^"'`]*)["'`]/g

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      yield* walk(full)
    } else if (EXTENSIONS.includes(path.extname(entry.name))) {
      yield full
    }
  }
}

function skipped(src, file) {
  const rel = path.relative(src, file)
  return SKIP_DIRS.some((dir) => rel === dir || rel.startsWith(dir + path.sep))
}

// returns { places, refused, malformed, unmatchedTitles, assembled, files }
const scanStaticLinks = ({ root, all = false }) => {
  const src = path.join(root, "src")
  const places = new Map()
  const refused = []
  // an href that is not a url at all: a typo in the scheme, a protocol-relative
  // //host, a bare domain. the text scan cannot see these
  const malformed = []
  // a url in a title its link's href does not carry
  const unmatchedTitles = []
  let assembled = 0
  let files = 0

  for (const file of walk(src)) {
    if (!all && skipped(src, file)) {
      continue
    }
    files += 1
    const rel = path.relative(root, file)
    const lines = fs.readFileSync(file, "utf8").split("\n")
    let inLink = false
    // the href of the element being read, to hold its title against. reset at
    // the opening tag: a self-closing <Link /> never matches CLOSE
    let linkHref = null
    lines.forEach((line, index) => {
      if (OPEN.test(line)) {
        inLink = true
        linkHref = null
      }
      for (const match of line.matchAll(URL_RE)) {
        const before = line.slice(0, match.index)
        if (COPY.test(before) || (inLink && before.trim() === "")) {
          continue
        }
        const url = match[0].replace(TRAILING, "")
        // a url built from a template literal: only a fragment is readable
        if (url.includes("$")) {
          assembled += 1
          continue
        }
        let host
        try {
          host = new URL(url).hostname
        } catch {
          continue
        }
        if (OWN.test(host) || NOT_A_LINK.some((re) => re.test(host))) {
          continue
        }
        const place = `${rel}:${index + 1}`
        if (!matchesLinkDomain(url)) {
          refused.push(`${url}\t${place}`)
          continue
        }
        const seen = places.get(url) ?? []
        if (!seen.includes(place)) {
          seen.push(place)
        }
        places.set(url, seen)
      }
      for (const match of line.matchAll(HREF_RE)) {
        const value = match[1]
        linkHref = value
        if (value === "" || value.includes("$") || INTERNAL.test(value)) {
          continue
        }
        // the text scan has it already, or it is one of ours or a placeholder
        if (URL_RE.test(value)) {
          URL_RE.lastIndex = 0
          continue
        }
        URL_RE.lastIndex = 0
        malformed.push(`${value}\t${rel}:${index + 1}`)
      }
      for (const match of line.matchAll(TITLE_RE)) {
        const value = match[1]
        if (!URL_RE.test(value)) {
          URL_RE.lastIndex = 0
          continue
        }
        URL_RE.lastIndex = 0
        if (value !== linkHref) {
          unmatchedTitles.push(
            `${value}\t${linkHref ?? "-"}\t${rel}:${index + 1}`
          )
        }
      }
      if (CLOSE.test(line)) {
        inLink = false
      }
    })
  }

  return { places, refused, malformed, unmatchedTitles, assembled, files }
}

export { scanStaticLinks }

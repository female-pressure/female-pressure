#!/usr/bin/env node
/* eslint-disable no-console */

/**
 * Detect the likely content language of every link in fp_admin.links and write
 * a review CSV. This NEVER writes to the database -- it only reads links and
 * proposes a language code for you to review, then hand-copy the ones you
 * accept into your set-links-language.sql override list.
 *
 * How it decides (best-effort, in priority order):
 *   1. hreflang alternates  -> if a site advertises >= 2 languages, propose the
 *      slash-joined set (e.g. "de/en") and flag it multilingual.
 *   2. country-code TLD      -> .de/.at -> de, .fr -> fr, .es -> es, .se -> sv ...
 *      (vanity/ambiguous TLDs like .fm .me .so .co .ch .be are ignored).
 *   3. <html lang="..">      -> used on real sites (skipped on social platforms,
 *      where the tag reflects the viewer's UI language, not the org's).
 *   4. og:locale meta        -> weakest fallback.
 * Links on shared platforms (instagram, facebook, soundcloud, linktr.ee,
 * wordpress.com, tumblr, substack, ...) get NO page-derived guess (blank
 * proposed, never flagged changed) -- their page language is the viewer's, not
 * the org's. A failed/blocked fetch is treated the same. Trust your own
 * knowledge there. A structural ccTLD (.de/.fr/...) still counts in both cases.
 *
 * Connection: uses the same env vars as scripts/export-db-functions.js
 * (PGHOST, PGUSER, PGDATABASE, PGOPTIONS) + .pgpass. Set DATABASE_URL to override.
 *
 * Usage:
 *   node detect-links-language.js [output.csv]
 *     (default output: links-language-proposals.csv in the current directory)
 *
 * Review the CSV sorted by "changed" then "confidence": eyeball every row where
 * proposed differs from current, trusting high-confidence rows and scrutinising
 * low-confidence / platform ones. Blank "proposed" = no signal found; keep the
 * current value.
 */

import pg from "pg"
import fs from "fs"

const OUTPUT = process.argv[2] || "links-language-proposals.csv"
const CONCURRENCY = 8
const TIMEOUT_MS = 15000
// an hreflang list longer than this is treated as a language-switcher artifact
// (Instagram/Facebook advertise ~50) and ignored rather than proposed verbatim
const MAX_HREFLANG_LANGS = 6

// country-code TLD -> ISO2 language (only reasonably unambiguous ones)
const CCTLD_LANG = {
  at: "de",
  de: "de",
  fr: "fr",
  es: "es",
  it: "it",
  pt: "pt",
  nl: "nl",
  se: "sv",
  no: "no",
  dk: "da",
  fi: "fi",
  is: "is",
  pl: "pl",
  cz: "cs",
  sk: "sk",
  hu: "hu",
  ro: "ro",
  bg: "bg",
  gr: "el",
  hr: "hr",
  si: "sl",
  rs: "sr",
  ba: "bs",
  tr: "tr",
  ru: "ru",
  ua: "uk",
  lt: "lt",
  lv: "lv",
  ee: "et",
  jp: "ja",
  cn: "zh",
  br: "pt",
  mx: "es",
  ar: "es",
  cl: "es",
  uy: "es",
  pe: "es",
  ie: "en",
  uk: "en",
  au: "en",
  nz: "en",
}
// 2-letter TLDs commonly used as vanity domains -> not a language signal
const VANITY_TLD = new Set([
  "io",
  "co",
  "me",
  "tv",
  "fm",
  "so",
  "gg",
  "ly",
  "to",
  "cc",
  "ai",
  "gl",
  "gs",
  "sh",
  "st",
  "am",
  "im",
])
// ccTLDs whose country has several official languages -> skip as a hint
const AMBIGUOUS_TLD = new Set(["ch", "be", "lu", "ca", "za", "sg", "hk"])
// hosts whose page language reflects the viewer, not the org
const PLATFORM_HOSTS = [
  "instagram.com",
  "facebook.com",
  "soundcloud.com",
  "mixcloud.com",
  "linktr.ee",
  "linktree.com",
  "tumblr.com",
  "wordpress.com",
  "substack.com",
  "wixsite.com",
  "wix.com",
  "youtube.com",
  "youtu.be",
  "bandcamp.com",
  "medium.com",
  "blogspot.com",
  "noblogs.org",
  "docs.google.com",
  "drive.google.com",
  "poemproducer.com",
  "notion.site",
  "carrd.co",
  "beacons.ai",
  "hotglue.me",
  "cargocollective.com",
]

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./i, "").toLowerCase()
  } catch {
    return ""
  }
}
function tldOf(host) {
  const parts = host.split(".")
  return parts[parts.length - 1] || ""
}
function isPlatform(host) {
  return PLATFORM_HOSTS.some((h) => host === h || host.endsWith("." + h))
}
// normalise "en-US" / "de_DE" / "x-default" -> "en" / "de" / ""
function iso2(code) {
  if (!code) {
    return ""
  }
  const c = code.toLowerCase().replace(/_/g, "-").split("-")[0]
  return /^[a-z]{2}$/.test(c) ? c : ""
}
function unique(arr) {
  return [...new Set(arr)]
}

async function fetchSignals(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; fp-link-language-detector/1.0)",
        accept: "text/html,application/xhtml+xml",
      },
    })
    const type = res.headers.get("content-type") || ""
    if (!type.includes("html")) {
      return { status: res.status, htmlLang: "", ogLocale: "", hreflangs: [] }
    }
    const html = (await res.text()).slice(0, 250000)
    const htmlLang =
      (html.match(/<html[^>]*\blang\s*=\s*["']?\s*([a-z-]{2,})/i) || [])[1] ||
      ""
    const ogLocale =
      (html.match(/property=["']og:locale["'][^>]*content=["']([a-z_-]+)/i) ||
        [])[1] || ""
    const hreflangs = [
      ...html.matchAll(/hreflang\s*=\s*["']([a-z-]+)["']/gi),
    ].map((m) => m[1])
    return { status: res.status, htmlLang, ogLocale, hreflangs }
  } catch (e) {
    return {
      error: e.name === "AbortError" ? "timeout" : String(e.message || e),
    }
  } finally {
    clearTimeout(timer)
  }
}

function derive(row, sig) {
  const host = hostOf(row.url)
  const tld = tldOf(host)
  const platform = isPlatform(host)
  const fetchFailed = Boolean(sig.error) || (sig.status && sig.status >= 400)
  const cc =
    !platform &&
    CCTLD_LANG[tld] &&
    !VANITY_TLD.has(tld) &&
    !AMBIGUOUS_TLD.has(tld)
      ? CCTLD_LANG[tld]
      : ""

  // Page-derived signals (html lang / og:locale / hreflang) are only trusted on
  // a real site we actually reached: NOT on a shared platform (its page language
  // is the viewer's, and it ships a big hreflang switcher) and NOT on a
  // failed/blocked fetch. A ccTLD is structural, so it survives both.
  const usePage = !platform && !fetchFailed
  const hl = usePage ? iso2(sig.htmlLang) : ""
  const og = usePage ? iso2(sig.ogLocale) : ""
  let href = usePage
    ? unique((sig.hreflangs || []).map(iso2).filter(Boolean))
    : []
  let switcher = false
  if (href.length > MAX_HREFLANG_LANGS) {
    switcher = true
    href = []
  }

  let proposed = ""
  let confidence = "low"
  const reasons = []

  if (href.length >= 2) {
    proposed = href.slice().sort().join("/")
    confidence = "medium"
    reasons.push("hreflang:" + href.join(","))
  } else if (cc) {
    proposed = cc
    confidence = "high"
    reasons.push("tld:" + tld)
  } else if (hl) {
    proposed = hl
    confidence = "medium"
    reasons.push("html:" + hl)
  } else if (og) {
    proposed = og
    confidence = "medium"
    reasons.push("og:" + og)
  } else if (href.length === 1) {
    proposed = href[0]
    confidence = "medium"
    reasons.push("hreflang:" + href[0])
  }

  if (cc && hl && cc === hl) {
    confidence = "high"
    if (!reasons.includes("html:" + hl)) {
      reasons.push("html:" + hl)
    }
  }
  if (platform) {
    reasons.push("platform(" + host + ")")
  }
  if (switcher) {
    reasons.push("hreflang-switcher-ignored")
  }
  if (sig.error) {
    reasons.push("fetch:" + sig.error)
  } else if (sig.status && sig.status >= 400) {
    reasons.push("http:" + sig.status)
  }

  const current = row.current || ""
  const changed = proposed !== "" && proposed !== current
  return { proposed, confidence, changed, signals: reasons.join("; ") }
}

function csvField(v) {
  const s = v === null || v === undefined ? "" : String(v)
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s
}

async function runPool(items, worker) {
  const results = new Array(items.length)
  let i = 0
  let done = 0
  async function next() {
    const idx = i++
    if (idx >= items.length) {
      return
    }
    results[idx] = await worker(items[idx], idx)
    done++
    if (done % 20 === 0 || done === items.length) {
      process.stderr.write(`  ...${done}/${items.length}\n`)
    }
    return next()
  }
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, items.length) }, next)
  )
  return results
}

async function main() {
  const { Pool } = pg
  const pool = process.env.DATABASE_URL
    ? new Pool({ connectionString: process.env.DATABASE_URL })
    : new Pool()

  console.error("Reading links from fp_admin.links ...")
  const { rows } = await pool.query(
    `SELECT category, link_name, link::text AS url, language AS current
       FROM fp_admin.links
      ORDER BY category, link_name`
  )
  console.error(
    `Fetching ${rows.length} links (concurrency ${CONCURRENCY}) ...`
  )

  const enriched = await runPool(rows, async (row) => {
    const sig = await fetchSignals(row.url)
    return { ...row, ...derive(row, sig) }
  })

  await pool.end()

  const order = { low: 0, medium: 1, high: 2 }
  enriched.sort((a, b) => {
    if (a.changed !== b.changed) {
      return a.changed ? -1 : 1
    }
    if (order[a.confidence] !== order[b.confidence]) {
      return order[a.confidence] - order[b.confidence]
    }
    return (
      a.category.localeCompare(b.category) ||
      a.link_name.localeCompare(b.link_name)
    )
  })

  const header = [
    "category",
    "link_name",
    "url",
    "current",
    "proposed",
    "confidence",
    "changed",
    "signals",
  ]
  const lines = [header.join(",")]
  for (const r of enriched) {
    lines.push(
      [
        r.category,
        r.link_name,
        r.url,
        r.current,
        r.proposed,
        r.confidence,
        r.changed ? "yes" : "",
        r.signals,
      ]
        .map(csvField)
        .join(",")
    )
  }
  // Prepend a BOM so Excel opens the UTF-8 accents (nótt, an.schläge) correctly.
  fs.writeFileSync(OUTPUT, "﻿" + lines.join("\n") + "\n")

  const changed = enriched.filter((r) => r.changed).length
  const lowChanged = enriched.filter(
    (r) => r.changed && r.confidence === "low"
  ).length
  console.error(
    `\nWrote ${OUTPUT}: ${enriched.length} links, ${changed} with a different proposed language ` +
      `(${lowChanged} of those low-confidence -- check by hand).`
  )
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})

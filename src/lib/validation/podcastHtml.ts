import { z } from "zod"

import { matchesLinkDomain } from "./validators"

/*
 * The html allowed in a podcast description and in tracklist items. Both are
 * rendered with dangerouslySetInnerHTML, so whatever passes here reaches the
 * page as markup rather than as text.
 *
 * The importer only ever emits <a> and <br>; <i> is here for emphasis added by
 * hand. Keep the list this short: every tag added is one more thing that can be
 * pasted into an admin field and rendered.
 */
const ALLOWED_TAGS = new Set(["a", "br", "i"])
const VOID_TAGS = new Set(["br"])
const ALLOWED_ATTRIBUTES = new Map([["a", ["href", "title", "target", "rel"]]])

// a tag, with quoted attribute values allowed to hold > themselves
const TAG = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|[^<>"])*?)(\/?)>/g
const ATTRIBUTE = /^([a-zA-Z-]+)\s*=\s*"([^"]*)"\s*/
// &#8211; &#x2013; and &amp; are entities; a bare & is only ambiguous when what
// follows it could have been meant as one
const ENTITY_START = /^&[a-zA-Z#]/
const WHOLE_ENTITY = /^&(?:#\d+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/

/*
 * A ">" whose "<" was lost, such as the "br>" left behind when the bracket is
 * deleted. A bare ">" in text is legal and common ("3 > 2", "a > b", "u.s. >
 * mexico"), so this only fires when an allowed tag name sits directly in front
 * of it, bare or with quoted attributes.
 *
 * Two alternatives, because the two cases differ in what may precede the name.
 * A closing tag keeps its slash ("alias/i>"), and a letter before that slash is
 * ordinary text. An opening tag has no slash, so a letter before the name means
 * this is the tail of a word ("hi>") rather than a tag.
 */
const LOST_BRACKET = new RegExp(
  `(?<!<)(/(?:${[...ALLOWED_TAGS].join("|")}))>` +
    "|" +
    `(?<![A-Za-z0-9</])((?:${[...ALLOWED_TAGS].join("|")})(?:\\s+[a-zA-Z-]+\\s*=\\s*"[^"]*")*(?:\\s*/)?)>`,
  "g"
)

/*
 * A tag left open is usually what caused everything reported after it, so it is
 * said first however late it is found. Then the rest of the tag problems, then
 * the ones about the text between them.
 */
const UNCLOSED = 0
const TAG_PROBLEM = 1
const TEXT_PROBLEM = 2

type Problem = { rank: number; message: string }

const tagList = "<a>, <br> and <i>"

const readableList = (values: string[]) =>
  values.length < 2
    ? values.join("")
    : `${values.slice(0, -1).join(", ")} and ${values[values.length - 1]}`

const parseAttributes = (
  raw: string
): { attributes: string[] } | { error: string } => {
  const attributes: string[] = []
  let rest = raw.trim()
  while (rest.length > 0) {
    const match = rest.match(ATTRIBUTE)
    if (!match) {
      return { error: `"${rest.slice(0, 20)}" cannot be read` }
    }
    attributes.push(match[1].toLowerCase())
    rest = rest.slice(match[0].length)
  }
  return { attributes }
}

const attributeValue = (raw: string, name: string): string | undefined =>
  raw.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*"([^"]*)"`, "i"))?.[1]

// the database stores a link as the fp_admin.link domain, and the trigger checks
// every href in a description against it. use the same rule here, so the app and
// the database refuse the same links. a site-internal path is not a link domain
// value and is allowed on its own terms.
const hrefProblem = (href: string): string | null => {
  if (href.startsWith("/")) {
    return href.startsWith("//")
      ? `"${href}" is not a link, a path starts with a single /`
      : null
  }
  return matchesLinkDomain(href.replaceAll("&amp;", "&"))
    ? null
    : `"${href}" is not a valid link, it must start with http:// or https://, or be a path starting with /`
}

// what lies between two tags is text: no < belongs there, and an & that could be
// read as an entity has to be written out
const textProblems = (text: string): Problem[] => {
  const problems: Problem[] = []
  if (text.includes("<")) {
    problems.push({
      rank: TEXT_PROBLEM,
      message: 'a "<" that does not start a tag must be written as &lt;',
    })
  }
  for (const match of text.matchAll(LOST_BRACKET)) {
    const found = match[1] ?? match[2]
    problems.push({
      rank: TAG_PROBLEM,
      message: `"${found}>" is missing its "<", write <${found}>`,
    })
  }
  for (
    let index = text.indexOf("&");
    index !== -1;
    index = text.indexOf("&", index + 1)
  ) {
    const rest = text.slice(index)
    if (ENTITY_START.test(rest) && !WHOLE_ENTITY.test(rest)) {
      const shown = rest.slice(0, 12).split(/\s/)[0]
      problems.push({
        rank: TEXT_PROBLEM,
        message: `"${shown}" looks like an html entity, write &amp; for a plain &`,
      })
    }
  }
  return problems
}

/*
 * Every problem with the value, or an empty list when it is valid. All of them,
 * not the first: fixing one, saving, and discovering the next is a poor way to
 * spend an afternoon.
 */
const validatePodcastHtml = (value: string): string[] => {
  const problems: Problem[] = []
  const open: string[] = []
  let cursor = 0
  let match: RegExpExecArray | null

  const tagProblem = (message: string) =>
    problems.push({ rank: TAG_PROBLEM, message })

  TAG.lastIndex = 0
  while ((match = TAG.exec(value)) !== null) {
    problems.push(...textProblems(value.slice(cursor, match.index)))
    cursor = TAG.lastIndex

    const [, closing, rawName, rawAttributes, selfClosing] = match
    const name = rawName.toLowerCase()

    if (!ALLOWED_TAGS.has(name)) {
      tagProblem(`<${name}> is not allowed, only ${tagList} can be used`)
      continue
    }

    if (closing) {
      if (VOID_TAGS.has(name)) {
        tagProblem(`</${name}> is not a tag, <${name}> never closes`)
        continue
      }
      const last = open.pop()
      if (last === undefined) {
        tagProblem(`</${name}> has no opening <${name}>`)
      } else if (last !== name) {
        tagProblem(
          `</${name}> closes while <${last}> is still open, close <${last}> first`
        )
        open.push(last)
      }
      continue
    }

    const parsed = parseAttributes(rawAttributes)
    if ("error" in parsed) {
      tagProblem(`the attributes of <${name}> are broken: ${parsed.error}`)
    } else {
      const allowed = ALLOWED_ATTRIBUTES.get(name) ?? []
      for (const attribute of parsed.attributes) {
        if (allowed.includes(attribute)) {
          continue
        }
        tagProblem(
          allowed.length === 0
            ? `<${name}> takes no attributes, found "${attribute}"`
            : `"${attribute}" is not allowed on <${name}>, only ${readableList(allowed)} can be used`
        )
      }
      if (name === "a") {
        const href = attributeValue(rawAttributes, "href")
        if (href === undefined) {
          tagProblem(`<${name}> needs an href`)
        } else {
          const problem = hrefProblem(href)
          if (problem) {
            tagProblem(problem)
          }
        }
      }
    }

    if (VOID_TAGS.has(name)) {
      continue
    }
    if (selfClosing) {
      tagProblem(`<${name}/> does not close itself, write <${name}></${name}>`)
      continue
    }
    open.push(name)
  }

  problems.push(...textProblems(value.slice(cursor)))
  for (const name of [...open].reverse()) {
    problems.push({
      rank: UNCLOSED,
      message: `<${name}> is never closed, add </${name}>`,
    })
  }

  return [
    ...new Set(
      problems
        .sort((left, right) => left.rank - right.rank)
        .map((problem) => problem.message)
    ),
  ]
}

// the description field: non-empty html within the allow-list. one issue per
// problem, so the form can put each on its own line under the field. the field
// names itself by where the message is rendered, so no label is prefixed.
const podcastHtmlField = () =>
  z
    .string()
    .trim()
    .min(1)
    .superRefine((value, ctx) => {
      for (const problem of validatePodcastHtml(value)) {
        ctx.addIssue({ code: "custom", message: problem })
      }
    })

// the tracklist, named line by line so a problem points at the line to fix
const podcastTracklistField = () =>
  z
    .array(z.string().trim().min(1))
    .min(1)
    .superRefine((lines, ctx) => {
      lines.forEach((line, index) => {
        for (const problem of validatePodcastHtml(line)) {
          ctx.addIssue({
            code: "custom",
            message: `tracklist line ${index + 1}: ${problem}`,
          })
        }
      })
    })

export { validatePodcastHtml, podcastHtmlField, podcastTracklistField }

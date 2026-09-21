import { nullable, string } from "zod"
import {
  credentialsInUrlError,
  invalidEmailError,
  invalidUrlError,
  linkDomainTooLongError,
  multipleFragmentsError,
} from "./errorMessages"

// verbatim copies of the two constraints on the fp_admin.link domain, so the app
// refuses exactly what the database refuses. keep them byte for byte in step with
// the domain. two translations only: postgres's [^[:ascii:]] as [^\x00-\x7F], and
// its . as [\s\S], since a javascript . stops at a line break and a postgres one
// does not (the s flag would say the same, but the typescript target predates
// it). the u flag makes lengths count characters, as postgres does.
//
// link_check1_auth_puny: scheme, no user:password, a : / ? # or the end within
// 253 characters (so a domain of at most 253), labels of 1 to 63 characters that
// neither start with a hyphen or xn-- nor end with a hyphen, an optional port.
const linkCheck1Regex =
  /^https?:\/\/(?=[\s\S]{4,253}([:/?#]|$))(?:(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^\x00-\x7F]){1,63})(?<!-)\.)+(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^\x00-\x7F]){1,63})(?<!-)(?::[0-9]{1,5})?(?:[/?#]|$)/u
// link_check2_percentdecode, a !~* in the domain: no bare bracket, no percent
// escape outside the reserved set, no second #.
const linkCheck2Regex =
  /([\][]|%(?!(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F))|#[^#]*#)/i

// whether the database would store this value, as it stands. no exceptions:
// this is the domain and nothing else.
const matchesLinkDomain = (value: string) =>
  linkCheck1Regex.test(value) && !linkCheck2Regex.test(value)

// a label only the server can decode (see webLinkForStorage), counted as if it
// were decoded. the prefix is swapped for one of the same length, so the label
// keeps its encoded length, which is never shorter than the decoded one.
const withEncodedLabelsAsDecoded = (link: string) =>
  link.replace(
    /^(https?:\/\/)([^/?#]*)/i,
    (_, scheme: string, authority: string) =>
      scheme + authority.replace(/(^|\.)xn--/gi, "$1xn00")
  )

// the domain allows any five digits as a port, but a port above 65535 is not a
// link anyone can open: the url parser refuses it outright.
const hasImpossiblePort = (link: string) => {
  const port = link.match(/^https?:\/\/[^/?#]*:([0-9]+)(?:[/?#]|$)/i)?.[1]
  return port !== undefined && Number(port) > 65535
}

const domainOf = (link: string) =>
  link.replace(/^https?:\/\//i, "").split(/[:/?#]/)[0]

// the value is normalised first (see normalizeWebLink), so what is checked is
// what gets written. two deliberate differences from the domain, each above:
// a pasted xn-- label passes, because the server decodes it before the write,
// and an impossible port does not. the database stays the last word on the
// decoded value.
const urlValidator = string()
  .trim()
  .transform((value) => normalizeWebLink(value))
  .superRefine((value, ctx) => {
    // RFC 3986 allows user:password@ before the host. link_check1_auth_puny
    // leaves that alternative out, so the domain refuses it anyway; the message
    // says why, because it is the url-spoofing trick and profile links are
    // public and clickable.
    if (/^https?:\/\/[^/?#]*@/i.test(value)) {
      ctx.addIssue({ code: "custom", message: credentialsInUrlError })
      return
    }
    const checked = withEncodedLabelsAsDecoded(value)
    if (!linkCheck1Regex.test(checked) || hasImpossiblePort(value)) {
      ctx.addIssue({
        code: "custom",
        message:
          domainOf(checked).length > 253
            ? linkDomainTooLongError
            : invalidUrlError,
      })
      return
    }
    // bare brackets and a lone % are repaired on blur, so the one thing left for
    // this check to refuse in practice is a second #
    if (linkCheck2Regex.test(value)) {
      ctx.addIssue({ code: "custom", message: multipleFragmentsError })
    }
  })

// two characters a member can only have meant one way, repaired on blur rather
// than refused: a lone % (one not introducing an escape) has to be written %25,
// and a bare square bracket %5B or %5D, or link_check2_percentdecode rejects the value.
// telling someone to type %5B is asking too much; there is exactly one thing
// they meant. a second # is not repaired, because which one is the fragment is
// a real choice.
const encodeReservedLiterals = (value: string) =>
  value
    .replace(/%(?![0-9a-f]{2})/gi, "%25")
    .replace(/\[/g, "%5B")
    .replace(/]/g, "%5D")

// the value a web link field shows on blur, and the value that ends up in the
// database. the two are the same string, which is the point.
//
// three things happen here. encodeReservedLiterals repairs the two characters a
// member can only have meant one way. the url parser normalises, which
// lowercases the host, resolves the path and adds the trailing slash. then both
// of the parser's own encodings are undone: the punycoded host, by putting back
// the host the member typed, and the percent escapes, by decodeWebLink.
//
// undoing them is not cosmetic. the model writes decodeWebLink(host-decoded),
// so a field that stopped at the normalised form was showing an encoding round
// that the write path immediately reverses: type /a b, watch it become /a%20b,
// save, reload, and read /a b again.
//
// no decoder is involved and a browser has none: the readable host is the one
// the member just typed, and new URL() encodes, so the two can be compared
// without ever going the other way. a pasted xn-- host is therefore left as it
// is here and decoded server-side at the write, which is the one case where the
// field and the stored value differ until the next reload.
const normalizeWebLink = (value: string) => {
  const normalized = parsedWebLink(encodeReservedLiterals(value))
  if (normalized === null) {
    return value
  }
  const typed = value.trim().match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]*)/i)?.[1]
  return decodeWebLink(typed ? withTypedHost(normalized, typed) : normalized)
}

// the url parser's normalised form of an http or https link, or null. this is the
// browser's own WHATWG parser, the same one zod's url() used underneath.
const parsedWebLink = (value: string): string | null => {
  try {
    const parsed = new URL(value.trim())
    return parsed.protocol === "http:" || parsed.protocol === "https:"
      ? parsed.href
      : null
  } catch {
    return null
  }
}

// the normalised url with its host spelled the way the member typed it, when
// that spelling encodes to the same host. anything else is left alone.
const withTypedHost = (normalized: string, typed: string) => {
  try {
    const normalizedHost = new URL(normalized).host
    if (new URL(`https://${typed}`).host !== normalizedHost) {
      return normalized
    }
    const at = normalized.indexOf(normalizedHost)
    return at < 0
      ? normalized
      : normalized.slice(0, at) +
          typed.toLowerCase() +
          normalized.slice(at + normalizedHost.length)
  } catch {
    return normalized
  }
}

// the key the forms group links by: two entries are the same link when their
// urlKey matches.
//
// deliberately more aggressive than the stored value. the database's
// UNIQUE (member_id, name_type, web_link) index compares the stored string, so
// it can only catch what normalisation already folds together — host case,
// punycode, an empty path. it structurally cannot catch example.com against
// www.example.com, which is the duplicate members actually add. this catches
// those; the index stays as the second line of defence.
//
// the scheme is ignored (http and https are one site), a leading www. is
// dropped, and a trailing / or a lone ? is dropped. everything else is
// significant: path, query, fragment, port, and any other subdomain.
//
// a value that is not a valid url is compared as a lowercased string, so two
// identical half-typed links still count as one.
const urlKey = (url: string | null | undefined) => {
  const trimmed = (url ?? "").trim()
  if (!trimmed) {
    return ""
  }
  const parsed = parsedWebLink(trimmed)
  if (parsed === null) {
    return trimmed.toLowerCase()
  }
  const { host, pathname, search, hash } = new URL(parsed)
  const path = pathname.replace(/\/$/, "")
  const query = search === "?" ? "" : search
  return host.replace(/^www\./, "") + path + query + hash
}

// the percent-escapes the fp_admin.link domain permits to survive: RFC 3986
// section 2.2's reserved set (gen-delims and sub-delims) plus % itself. the rule
// is that reserved characters may stay encoded, because decoding them would
// change what the url means, and everything else is stored decoded.
const reservedEscapes = new Set([
  "25",
  "21",
  "23",
  "24",
  "26",
  "27",
  "28",
  "29",
  "2A",
  "2B",
  "2C",
  "2F",
  "3A",
  "3B",
  "3D",
  "3F",
  "40",
  "5B",
  "5D",
])

// decode a url into the form the database expects.
//
// javascript's decodeURI cannot be used for this: its reserved set is RFC
// 2396's, which RFC 3986 superseded in 2005, so it also decodes ! ' ( ) * [ ]
// and % itself. those are exactly the escapes link_check2_percentdecode permits, so
// decodeURI produces values the domain then refuses. a url containing a percent
// sign could not be saved at all.
//
// escapes are decoded in runs so a multi-byte sequence (%C3%BC) decodes as one
// character rather than two invalid halves.
const decodeWebLink = (value: string) =>
  value.replace(/(?:%[0-9a-f]{2})+/gi, (run) => {
    let out = ""
    let pending = ""
    const flush = () => {
      if (!pending) {
        return
      }
      try {
        out += decodeURIComponent(pending)
      } catch {
        out += pending
      }
      pending = ""
    }
    for (const escape of run.match(/%[0-9a-f]{2}/gi) ?? []) {
      if (reservedEscapes.has(escape.slice(1).toUpperCase())) {
        flush()
        out += escape
      } else {
        pending += escape
      }
    }
    flush()
    return out
  })

const phoneValidator = string()
  .transform((val) => (val?.trim() === "" ? null : val))
  .superRefine((val, ctx) => {
    if (!val) {
      return
    } // allow null

    // mirrors the tel_check constraint on the fp_admin.tel domain in the
    // database. keep the two identical: a value the app accepts and the
    // domain rejects fails on write with a constraint error rather than a
    // message on the field.
    const formatOk = /^\+[0-9]+(?:[ -]?[0-9]+)*$/.test(val)
    if (!formatOk) {
      ctx.addIssue({
        code: "custom",
        message:
          "please start with + and country code, then use only digits, spaces and hyphens [-]",
      })
      return
    }

    const digits = val.replace(/\D/g, "")
    if (digits.length < 8 || digits.length > 15) {
      ctx.addIssue({
        code: "custom",
        message: "please enter a valid phone number with 8-15 digits",
      })
    }
  })

// the value phoneValidator will store, applied on blur so the field shows what
// will be saved.
//
// the repairs here are the ones with exactly one possible intent, so they are
// made silently. anything with a real choice behind it stays an error: "+43 -
// 664" is not touched, because dropping the hyphen and dropping the spaces are
// both plausible and guessing would be wrong.
//
// nobody types the look-alike dashes, they arrive by paste from a website, a
// contact card or a document (word and google docs autocorrect "-" into an en
// dash). a member cannot tell them apart from a hyphen by looking, and the soft
// hyphen is invisible even then, so rejecting them would mean an error message
// about a character the member cannot see. between digits they can only ever
// have meant a hyphen.
const softHyphen = /\u00AD/g
// U+2010 hyphen, U+2011 non-breaking hyphen, U+2012 figure dash, U+2013 en
// dash, U+2014 em dash, U+2015 horizontal bar, U+2212 minus sign
const dashLookAlikes = /[\u2010-\u2015\u2212]/g

const normalizePhone = (value: string) =>
  value
    .replace(softHyphen, "")
    .replace(dashLookAlikes, "-")
    .trim()
    // \s covers the non-breaking space, which pasted numbers often carry
    .replace(/\s+/g, " ")
    // a space between the + and the country code is never meaningful
    .replace(/^\+\s/, "+")

// members.year_deceased is checked in the database as
// (year_deceased >= 1990) AND (year_deceased <= EXTRACT(year FROM CURRENT_DATE)).
// mirrored here so an admin gets a message on the field rather than a constraint
// error. the upper bound moves with the year, so it is computed, not fixed.
const firstYearDeceased = 1990
const latestYearDeceased = () => new Date().getFullYear()

// empty is valid: it means the member is not marked as deceased
const isYearDeceasedValid = (value: string) => {
  const year = value.trim()
  if (year === "") {
    return true
  }
  if (!/^\d{4}$/.test(year)) {
    return false
  }
  return (
    Number(year) >= firstYearDeceased && Number(year) <= latestYearDeceased()
  )
}

// a yyyy-mm-dd the calendar actually has: the regex alone accepts 2026-02-30.
// built in UTC so the round-trip cannot be shifted by the browser's timezone,
// which is only about checking the value here — the date itself is stored and
// displayed as the string, never as a Date.
const isValidDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }
  const [year, month, day] = value.split("-").map(Number)
  const parsed = new Date(Date.UTC(year, month - 1, day))
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  )
}

const yearDeceasedError = () =>
  `please enter a year between ${firstYearDeceased} and ${latestYearDeceased()}, or leave it empty`

const stringMax = (max = 50) =>
  string().trim().max(max, `the maximum length is ${max} characters`)
const bookingRegionValidator = nullable(stringMax(50))
const bookingNameValidator = nullable(stringMax(50))
const displayNameValidator = stringMax(50).min(
  1,
  "please enter a display name / artist name"
)
const slugValidator = string().regex(
  /^[a-z0-9](-?[a-z0-9]+)*$/,
  "allowed characters are lowercase letters, digits and single hyphens [-], not at the start or end"
)
const slugCountValidator = string()
  .transform((val) => {
    const trimmed = val.trim().toLowerCase()
    return trimmed === "" || trimmed === "null" ? null : Number(trimmed)
  })
  .superRefine((val, ctx) => {
    if (val !== null && !Number.isInteger(val)) {
      ctx.addIssue({
        code: "custom",
        message: "slug count must be an integer or empty",
      })
    }
  })
const passwordValidator = string().min(
  8,
  "minimum password length is 8 characters"
)
// mirrors the mail_check constraint on the fp_admin.mail domain in the database,
// so the app can never accept an address postgres will refuse.
// the regex is deliberately case-insensitive and nothing here lowercases: an
// address is stored the way it was typed. the domain's base type is citext, so
// uniqueness and every comparison in the database fold case anyway.
const dbMailRegex =
  /^(?=.{6,254}$)(?=[^@]{1,64}@)(?!\.)(?:[a-z0-9_+'-]|\.(?!\.))+(?<!\.)@(?=.{4,253}$)(?:(?!-)[a-z0-9-]{1,63}(?<!-)\.)+(?!-)[a-z0-9-]{2,63}(?<![0-9-])$/i

const localPartMaxOctets = 64

// deliberately no zod .email() here. its only rule the domain lacks is "no digit
// in the tld", which also refuses every punycoded idn tld: example.xn--p1ai
// (.rf) and example.xn--fiqs8s (.zhongguo) are real and the domain accepts them.
// what it caught in exchange was a typo'd tld, which never becomes an account
// anyway because the verification email cannot be delivered. so the rule costs
// members in 86 countries and buys nothing. dbMailRegex is the whole rule; the
// checks above it exist only to give a kinder message than a generic rejection.
const emailAddressValidator = string()
  .trim()
  .min(1, { message: "please enter an email address" })
  .max(254, {
    message: "the email address can not be longer than 254 characters",
  })
  .superRefine((value, ctx) => {
    const [localPart] = value.split("@")
    if (localPart?.length && localPart.length > localPartMaxOctets) {
      ctx.addIssue({
        code: "custom",
        message: `the part before the @ sign can not be longer than ${localPartMaxOctets} characters`,
      })
      return
    }
    if (!dbMailRegex.test(value)) {
      ctx.addIssue({ code: "custom", message: invalidEmailError })
    }
  })
// a booking contact may use a link or phone instead of an email, so this field
// accepts null and "" - anything else has to pass emailAddressValidator
const optionalEmailAddressValidator = nullable(
  string()
    .trim()
    .transform((val) => (val === "" ? null : val))
    .superRefine((val, ctx) => {
      if (!val) {
        return
      }
      // pass the real message through rather than flattening every failure to
      // "invalid email address": the apostrophe case has something useful to say
      const result = emailAddressValidator.safeParse(val)
      if (!result.success) {
        ctx.addIssue({
          code: "custom",
          message: result.error.issues[0]?.message ?? invalidEmailError,
        })
      }
    })
)
const profileSettingsValidators = {
  affiliation: stringMax(50),
  alias: stringMax(50),
  bandName: stringMax(50),
}

export {
  bookingNameValidator,
  bookingRegionValidator,
  displayNameValidator,
  emailAddressValidator,
  decodeWebLink,
  firstYearDeceased,
  isYearDeceasedValid,
  isValidDate,
  latestYearDeceased,
  matchesLinkDomain,
  normalizePhone,
  normalizeWebLink,
  optionalEmailAddressValidator,
  passwordValidator,
  phoneValidator,
  profileSettingsValidators,
  slugCountValidator,
  slugValidator,
  stringMax,
  urlKey,
  urlValidator,
  yearDeceasedError,
}

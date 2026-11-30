import { nullable, string } from "zod"
import {
  linkCheck1Regex,
  linkCheck2Regex,
  matchesLinkDomain,
} from "./linkDomain.js"
import {
  credentialsInUrlError,
  invalidEmailError,
  invalidUrlError,
  linkDomainTooLongError,
  multipleFragmentsError,
} from "./errorMessages"

// a label only the server can decode (webLinkForStorage), counted as decoded:
// the prefix swap keeps the encoded length, never shorter than the decoded.
const withEncodedLabelsAsDecoded = (link: string) =>
  link.replace(
    /^(https?:\/\/)([^/?#]*)/i,
    (_, scheme: string, authority: string) =>
      scheme + authority.replace(/(^|\.)xn--/gi, "$1xn00")
  )

// the domain allows any five digits, but a port above 65535 opens nothing: the
// url parser refuses it outright.
const hasImpossiblePort = (link: string) => {
  const port = link.match(/^https?:\/\/[^/?#]*:([0-9]+)(?:[/?#]|$)/i)?.[1]
  return port !== undefined && Number(port) > 65535
}

const domainOf = (link: string) =>
  link.replace(/^https?:\/\//i, "").split(/[:/?#]/)[0]

// normalised first, so what is checked is what gets written. two deliberate
// differences from the domain: a pasted xn-- label passes (the server decodes
// it before the write), an impossible port does not. the database decides.
const urlValidator = string()
  .trim()
  .transform((value) => normalizeWebLink(value))
  .superRefine((value, ctx) => {
    // the domain refuses user:password@ anyway; the message says why, because
    // it is the url-spoofing trick and profile links are public and clickable.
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
    // brackets and a lone % are repaired on blur, so in practice only a second
    // # is left to refuse
    if (linkCheck2Regex.test(value)) {
      ctx.addIssue({ code: "custom", message: multipleFragmentsError })
    }
  })

// repaired on blur rather than refused, as each has only one meaning: a lone %
// must be %25 and a bare bracket %5B or %5D, or link_check2_percentdecode
// rejects it. a second # is left alone: which one is the fragment is a choice.
const encodeReservedLiterals = (value: string) =>
  value
    .replace(/%(?![0-9a-f]{2})/gi, "%25")
    .replace(/\[/g, "%5B")
    .replace(/]/g, "%5D")

// what the field shows on blur is what the database stores. the url parser's
// two encodings are undone (punycoded host back to as typed, escapes by
// decodeWebLink), since the write path decodes them anyway and the field would
// otherwise change on reload. a pasted xn-- host is decoded server-side: the
// one case where field and stored value differ until the next reload.
const normalizeWebLink = (value: string) => {
  const parsed = parsedWebLink(encodeReservedLiterals(value))
  if (parsed === null) {
    return value
  }
  const normalized = withoutTracking(parsed)
  const typed = value.trim().match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]*)/i)?.[1]
  return decodeWebLink(typed ? withTypedHost(normalized, typed) : normalized)
}

const trackingParams =
  /^(utm_\w+|fbclid|gclid|igsh|igshid|mibextid|mc_cid|mc_eid)$/i

const trackingParamsByHost: [RegExp, RegExp][] = [
  [/^((www|m|music)\.)?youtube\.com$|^youtu\.be$/i, /^(si|feature)$/i],
  [/^open\.spotify\.com$/i, /^si$/i],
  [/^((www|m|on)\.)?soundcloud\.com$/i, /^(si|ref|p|c)$/i],
  [/^(www\.)?tiktok\.com$/i, /^(_t|_r|is_from_webapp|sender_device)$/i],
]

// share tracking; on instagram any query opens a follow popup. the rest of the
// query is kept as typed: searchParams would re-encode it.
const withoutTracking = (href: string) => {
  const url = new URL(href)
  if (/^(www\.)?instagram\.com$/i.test(url.hostname)) {
    url.search = ""
    return url.href
  }
  if (!url.search) {
    return href
  }
  const hostParams = trackingParamsByHost.find(([host]) =>
    host.test(url.hostname)
  )?.[1]
  url.search = url.search
    .slice(1)
    .split("&")
    .filter((pair) => {
      const key = pair.split("=")[0]
      return !trackingParams.test(key) && !hostParams?.test(key)
    })
    .join("&")
  return url.href
}

// the WHATWG parser, the one zod's url() used underneath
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

// puts back the host as typed, only when it encodes to the same host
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

// the key the forms group links by. deliberately looser than the unique index,
// which compares stored strings and misses example.com vs www.example.com, the
// duplicate members actually add; the index stays the second line of defence.
// an invalid url is compared lowercased, so identical half-typed links match.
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

// the escapes fp_admin.link lets survive: RFC 3986 §2.2's reserved set plus %.
// decoding these would change what the url means; all else is stored decoded.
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

// not decodeURI: its RFC 2396 reserved set also decodes ! ' ( ) * [ ] and %,
// escapes link_check2_percentdecode permits, leaving a url with a % unsavable.
// runs decode together, so a multi-byte character is not split in two.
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
    }

    // mirrors tel_check on fp_admin.tel: a value the app accepts and the
    // domain rejects fails on write instead of on the field.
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

// what phoneValidator will store, applied on blur. only one-intent repairs are
// silent: "+43 - 664" stays an error (drop the hyphen, or the spaces?).
// look-alike dashes arrive by paste (autocorrect) and the soft hyphen is
// invisible, so refusing them would be an error the member cannot see.
const softHyphen = /\u00AD/g
// hyphen, non-breaking hyphen, figure dash, en and em dash, horizontal bar,
// minus sign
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

// mirrors the members.year_deceased check so an admin gets a message on the
// field; the upper bound is the current year, so it is computed.
const firstYearDeceased = 1990
const latestYearDeceased = () => new Date().getFullYear()

// a yyyy-mm-dd the calendar actually has: the regex alone accepts 2026-02-30.
// built in UTC so the browser's timezone cannot shift the round-trip; the date
// itself is stored and shown as a string, never as a Date.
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

const maxLengthMessage = (max: number) =>
  `the maximum length is ${max} characters`
const stringMax = (max = 50) => string().trim().max(max, maxLengthMessage(max))
// not trimmed: for text whose spaces count
const untrimmedStringMax = (max: number) =>
  string().max(max, maxLengthMessage(max))
const displayNameMaxLength = 50
const bookingRegionValidator = nullable(stringMax(50))
const bookingNameValidator = nullable(stringMax(50))
const displayNameValidator = stringMax(displayNameMaxLength).min(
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
// mirrors mail_check on fp_admin.mail, so the app cannot accept an address
// postgres refuses. case-insensitive, and nothing lowercases: the address is
// stored as typed, and citext folds case in the database anyway.
const dbMailRegex =
  /^(?=.{6,254}$)(?=[^@]{1,64}@)(?!\.)(?:[a-z0-9_+'-]|\.(?!\.))+(?<!\.)@(?=.{4,253}$)(?:(?!-)[a-z0-9-]{1,63}(?<!-)\.)+(?!-)[a-z0-9-]{2,63}(?<![0-9-])$/i

const localPartMaxOctets = 64
const emailAddressMaxLength = 254

// deliberately no zod .email(): its one extra rule, "no digit in the tld",
// refuses every punycoded idn tld, and otherwise only caught typo'd tlds, whose
// verification mail never arrives anyway. dbMailRegex is the whole rule; the
// checks before it only give a kinder message.
const emailAddressValidator = string()
  .trim()
  .min(1, { message: "please enter an email address" })
  .max(emailAddressMaxLength, maxLengthMessage(emailAddressMaxLength))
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
// a booking contact may use a link or phone instead, so null and "" pass;
// anything else has to pass emailAddressValidator
const optionalEmailAddressValidator = nullable(
  string()
    .trim()
    .transform((val) => (val === "" ? null : val))
    .superRefine((val, ctx) => {
      if (!val) {
        return
      }
      // pass the real message through: the apostrophe case has something to say
      const result = emailAddressValidator.safeParse(val)
      if (!result.success) {
        ctx.addIssue({
          code: "custom",
          message: result.error.issues[0]?.message ?? invalidEmailError,
        })
      }
    })
)
export {
  bookingNameValidator,
  bookingRegionValidator,
  displayNameMaxLength,
  displayNameValidator,
  emailAddressValidator,
  decodeWebLink,
  firstYearDeceased,
  isValidDate,
  latestYearDeceased,
  matchesLinkDomain,
  normalizePhone,
  normalizeWebLink,
  optionalEmailAddressValidator,
  passwordValidator,
  phoneValidator,
  slugCountValidator,
  slugValidator,
  stringMax,
  untrimmedStringMax,
  urlKey,
  urlValidator,
  yearDeceasedError,
}

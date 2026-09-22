import { nullable, string } from "zod"
import {
  credentialsInUrlError,
  invalidEmailError,
  invalidUrlError,
  linkDomainTooLongError,
  multipleFragmentsError,
} from "./errorMessages"

// verbatim copies of the two fp_admin.link constraints, so the app refuses
// exactly what the database refuses — keep them in step. two translations:
// postgres [^[:ascii:]] as [^\x00-\x7F], and its . as [\s\S], a javascript .
// stopping at line breaks; the u flag counts characters, as postgres does.
//
// link_check1_auth_puny: scheme, no user:password, a : / ? # or the end within
// 253 characters, labels of 1 to 63 that neither start with a hyphen or xn--
// nor end with one, an optional port.
const linkCheck1Regex =
  /^https?:\/\/(?=[\s\S]{4,253}([:/?#]|$))(?:(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^\x00-\x7F]){1,63})(?<!-)\.)+(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^\x00-\x7F]){1,63})(?<!-)(?::[0-9]{1,5})?(?:[/?#]|$)/u
// link_check2_percentdecode: no bare bracket, no percent escape outside the
// reserved set, no second #.
const linkCheck2Regex =
  /([\][]|%(?!(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F))|#[^#]*#)/i

// whether the database would store this value: the domain, nothing else.
const matchesLinkDomain = (value: string) =>
  linkCheck1Regex.test(value) && !linkCheck2Regex.test(value)

// a label only the server can decode [webLinkForStorage], counted as decoded:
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

// normalised first [normalizeWebLink], so what is checked is what gets
// written. two deliberate differences from the domain: a pasted xn-- label
// passes, the server decodes it before the write, and an impossible port does
// not. the database stays the last word.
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

// two characters with only one possible meaning, repaired on blur rather than
// refused: a lone % has to be written %25 and a bare bracket %5B or %5D, or
// link_check2_percentdecode rejects the value. a second # is left alone —
// which one is the fragment is a real choice.
const encodeReservedLiterals = (value: string) =>
  value
    .replace(/%(?![0-9a-f]{2})/gi, "%25")
    .replace(/\[/g, "%5B")
    .replace(/]/g, "%5D")

// what a web link field shows on blur and what ends up in the database — the
// same string, which is the point.
//
// encodeReservedLiterals repairs the two characters above; the url parser
// lowercases the host, resolves the path, adds the trailing slash; then both of
// its encodings are undone, the punycoded host by putting back what the member
// typed, the escapes by decodeWebLink. not cosmetic: the model writes
// decodeWebLink[host-decoded], so stopping at the normalised form would show an
// encoding the write path reverses [type /a b, see /a%20b, save, reload, /a b].
//
// a pasted xn-- host is left as typed here and decoded server-side — the one
// case where field and stored value differ until the next reload.
const normalizeWebLink = (value: string) => {
  const normalized = parsedWebLink(encodeReservedLiterals(value))
  if (normalized === null) {
    return value
  }
  const typed = value.trim().match(/^[a-z][a-z0-9+.-]*:\/\/([^/?#]*)/i)?.[1]
  return decodeWebLink(typed ? withTypedHost(normalized, typed) : normalized)
}

// the normalised form of an http or https link, or null — the browser's WHATWG
// parser, the one zod's url() used underneath.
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

// the normalised url with the host spelled as typed, when that spelling
// encodes to the same host; anything else is left alone.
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

// the key the forms group links by: same urlKey, same link.
//
// deliberately more aggressive than the stored value. the UNIQUE
// (member_id, name_type, web_link) index compares the stored string, so it
// cannot catch example.com against www.example.com — the duplicate members
// actually add. the index stays the second line of defence.
//
// scheme ignored, leading www. dropped, trailing / or lone ? dropped; path,
// query, fragment, port and any other subdomain are significant. an invalid url
// is compared lowercased, so two identical half-typed links count as one.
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

// the escapes fp_admin.link lets survive: RFC 3986 §2.2's reserved set plus %
// itself. reserved characters may stay encoded, decoding them would change what
// the url means; everything else is stored decoded.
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

// decode a url into the form the database expects. decodeURI cannot do it: its
// reserved set is RFC 2396's, so it also decodes ! ' ( ) * [ ] and % — exactly
// the escapes link_check2_percentdecode permits, which would leave a url with a
// percent sign unsavable. runs are decoded together, so %C3%BC becomes one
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

// what phoneValidator will store, applied on blur. only repairs with one
// possible intent are silent: "+43 - 664" stays an error, dropping the hyphen
// and dropping the spaces are both plausible.
//
// the look-alike dashes arrive by paste [word and google docs autocorrect "-"
// into an en dash]. a member cannot see the difference, and the soft hyphen is
// invisible, so refusing them would mean an error about an invisible
// character. between digits they can only have meant a hyphen.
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

// mirrors the members.year_deceased check [>= 1990, <= the current year] so an
// admin gets a message on the field; the upper bound moves, so it is computed.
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
// mirrors mail_check on fp_admin.mail, so the app cannot accept an address
// postgres refuses. case-insensitive, and nothing lowercases: the address is
// stored as typed, and citext folds case in the database anyway.
const dbMailRegex =
  /^(?=.{6,254}$)(?=[^@]{1,64}@)(?!\.)(?:[a-z0-9_+'-]|\.(?!\.))+(?<!\.)@(?=.{4,253}$)(?:(?!-)[a-z0-9-]{1,63}(?<!-)\.)+(?!-)[a-z0-9-]{2,63}(?<![0-9-])$/i

const localPartMaxOctets = 64

// deliberately no zod .email(): its only extra rule, "no digit in the tld",
// refuses every punycoded idn tld [example.xn--p1ai is real], and what it caught
// instead was a typo'd tld, which never becomes an account anyway — the
// verification mail cannot be delivered. dbMailRegex is the whole rule; the
// checks above it only give a kinder message.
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

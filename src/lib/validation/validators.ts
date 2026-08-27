import { nullable, regexes, string, url } from "zod"
import {
  apostropheEmailError,
  invalidEmailError,
  invalidUrlError,
} from "./errorMessages"

const urlValidator = url({
  protocol: /^https?$/,
  hostname: regexes.domain,
  message: invalidUrlError,
  normalize: true,
})

// the value urlValidator would store, so a form can show it on blur instead of
// letting it appear after a save. returns the input untouched when it is not a
// valid url.
const normalizeUrlForStorage = (value: string) => {
  const parsed = urlValidator.safeParse(value)
  return parsed.success ? parsed.data : value
}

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
        message: "slug_count must be an integer or empty",
      })
    }
  })
const passwordValidator = string().min(
  8,
  "minimum password length is 8 characters"
)
// mirrors the mail_check1 constraint on the fp_admin.mail domain in the
// database, so the app can never accept an address postgres will refuse. that
// case would surface as a constraint error on save, which nothing handles: the
// member sees a generic failure and no one finds out why. the domain is citext,
// hence the i flag.
//
// two of its rules are narrower than the RFCs and are open with andreas
// (ticket: apostrophe + 64 octets). the local part forbids the apostrophe,
// which RFC 5322 section 3.2.3 allows in atext, and caps at 63 octets where
// RFC 5321 section 4.5.3.1.1 allows 64. when the domain changes, change this
// regex and localPartMaxOctets with it, in the same commit.
// the only deviation from the domain's text: ^ moved ahead of the first
// lookahead, which is equivalent because a lookahead is zero-width. the original
// ordering trips webstorm's anchor inspection.
const dbMailRegex =
  /^(?=[^@]{1,63}@)(?!\.)(?:[a-z0-9_+-]|\.(?!\.))+(?<!\.)@(?=.{4,253}$)(?:(?!-)[a-z0-9-]{1,63}(?<!-)\.)+(?!-)[a-z0-9-]{1,63}(?<![0-9-])$/i

const localPartMaxOctets = 63

// zod's .email() is kept alongside the mirror rather than replaced by it. the
// two are stricter in different places: the domain accepts a digit in the tld
// (user@example.c0m) where zod does not, and zod accepts a trailing hyphen in a
// label (user@example-.com) where the domain does not. requiring both means the
// app is never looser than the database on any axis.
const emailAddressValidator = string()
  .trim()
  .min(1, { message: "please enter an email address" })
  .max(320, {
    message: "the email address can not be longer than 320 characters",
  })
  .email(invalidEmailError)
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
      // if taking the apostrophes out would make it valid, the apostrophe is
      // the whole problem, and the member deserves to be told that rather than
      // "invalid email address" about an address they know is correct.
      const apostropheIsTheProblem =
        value.includes("'") && dbMailRegex.test(value.replace(/'/g, ""))
      ctx.addIssue({
        code: "custom",
        message: apostropheIsTheProblem
          ? apostropheEmailError
          : invalidEmailError,
      })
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
  normalizePhone,
  normalizeUrlForStorage,
  optionalEmailAddressValidator,
  passwordValidator,
  phoneValidator,
  profileSettingsValidators,
  slugCountValidator,
  slugValidator,
  stringMax,
  urlValidator,
}

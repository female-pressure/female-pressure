import { nullable, regexes, string, url } from "zod"
import {
  invalidEmailError,
  invalidUrlError,
  maximumLength50CharactersError,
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

    const formatOk = /^\+[0-9 ]+$/.test(val)
    if (!formatOk) {
      ctx.addIssue({
        code: "custom",
        message:
          "please start with + and country code and use only +, digits, and spaces",
      })
      return
    }

    const digits = val.replace(/\D/g, "")
    if (digits.length < 8 || digits.length > 15) {
      ctx.addIssue({
        code: "custom",
        message: "please enter a valid phone number with 8–15 digits",
      })
    }
  })

const stringMax = (max = 50) =>
  string().trim().max(max, maximumLength50CharactersError)
const bookingRegionValidator = nullable(stringMax(50))
const bookingNameValidator = nullable(stringMax(50))
const displayNameValidator = stringMax(50).min(
  1,
  "you must have a display name / artist name"
)
const slugValidator = string().regex(
  /^[a-z0-9](-?[a-z0-9]+)*$/,
  "allowed characters are lowercase letters, digits and single dashes, not at the start or end."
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
const emailAddressValidator = string()
  .trim()
  .min(1, { message: "your email is required" })
  .max(320, {
    message: "the email address can not be longer than 320 characters",
  })
  .email(invalidEmailError)
  .superRefine((value, ctx) => {
    const [localPart] = value.split("@")
    if (localPart?.length && localPart.length > 64) {
      ctx.addIssue({
        code: "custom",
        message:
          "the part before the @ sign can not be longer than 64 characters",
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
      if (!emailAddressValidator.safeParse(val).success) {
        ctx.addIssue({ code: "custom", message: invalidEmailError })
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

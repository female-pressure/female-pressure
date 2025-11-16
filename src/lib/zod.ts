import {
  array,
  boolean,
  literal,
  nullable,
  number,
  object,
  regexes,
  string,
  union,
  url,
} from "zod"

type Disclosure = "public" | "members" | "private"

const discloseValues: Disclosure[] = ["public", "private", "members"]

// export const e164Regex = /^\+(?:[0-9] ?){6,14}[0-9]$/

// error messages
const nameRequiredErrorMessage =
  "we need your name. if you don't want to disclose it, please set the value below to private."
const invalidEmailError = "please enter a valid email address."
const invalidPhoneNumberError = "please enter a valid phone number."
const invalidUrlError = "please enter a valid link including http."
const maximumLength50CharactersError = "the maximum length is 50 characters."
const stringMax50 = () => string().max(50, maximumLength50CharactersError)

export {
  invalidEmailError,
  invalidUrlError,
  invalidPhoneNumberError,
  phoneValidator,
}

// field validators - single source of truth for validation rules
const urlValidator = url({
  protocol: /^https?$/,
  hostname: regexes.domain,
  message: invalidUrlError,
  normalize: true,
})

const phoneValidator = nullable(
  string()
    .transform((val) => (val?.trim() === "" ? null : val))
    .superRefine((val, ctx) => {
      if (!val) return // allow null

      const formatOk = /^\+[0-9 ]+$/.test(val)
      if (!formatOk) {
        ctx.addIssue({
          code: "custom",
          message:
            "please start with + and country code. only +, digits, and spaces are allowed.",
        })
        return
      }

      const digits = val.replace(/\D/g, "")
      if (digits.length < 8 || digits.length > 15) {
        ctx.addIssue({
          code: "custom",
          message: "please enter a valid phone number with 8–15 digits.",
        })
      }
    })
)

const aliasValidator = stringMax50()
const bandNameValidator = stringMax50()
const affiliationValidator = stringMax50()

const bookingRegionValidator = nullable(stringMax50())

const bookingNameValidator = string()
  .min(1, "please enter the name of your agent or agency.")
  .max(50, maximumLength50CharactersError)

const displayNameValidator = string()
  .trim()
  .min(1, "you must have a display name / artist name.")
  .max(50, maximumLength50CharactersError)

export const passwordValidator = string().min(
  8,
  "minimum password length is 8 characters."
)

// Group validators for convenient import
const emailAddressValidator = string()
  .trim()
  .min(1, { message: "your email is required." })
  .email(invalidEmailError)

export { emailAddressValidator, urlValidator }

// bundled form schemas – tied to specific forms
export const fieldValidators = {
  alias: aliasValidator,
  bandName: bandNameValidator,
  affiliation: affiliationValidator,
  bookingRegion: bookingRegionValidator,
  bookingName: bookingNameValidator,
  displayName: displayNameValidator,
  url: urlValidator,
  password: passwordValidator,
}

export const signInSchema = object({
  email: string().trim().min(1, "email or username is required"),
  password: string().min(1, "password is required"),
})

export const verifyEmailSchema = object({
  email: emailAddressValidator,
  gdprConsent: boolean().refine(
    (c) => c === true,
    "please confirm that you consent with our GDPR privacy notice."
  ),
  token: string(),
})

export const subscribeToMailingListSchema = object({
  email: emailAddressValidator,
})

export const passwordForgotSchema = object({
  email: emailAddressValidator,
})

export const memberProfileSettingsSchema = object({
  first_name: string()
    .trim()
    .min(1, nameRequiredErrorMessage)
    .max(50, maximumLength50CharactersError),
  last_name: string()
    .trim()
    .min(1, nameRequiredErrorMessage)
    .max(50, maximumLength50CharactersError),
  nickname: nullable(string().trim().max(50, maximumLength50CharactersError)),
  pronouns: nullable(string()),
  blurb: nullable(
    string().max(303, "the maximum length of the blurb is 303 characters.")
  ),
  aliases: nullable(
    array(string().trim().max(50, maximumLength50CharactersError))
  ),
  affiliations: nullable(
    array(string().trim().max(50, maximumLength50CharactersError))
  ),
  bands: nullable(
    array(string().trim().max(50, maximumLength50CharactersError))
  ),
  locations: array(
    object({
      geo_id: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  )
    .min(1, "you must have at least one city associated with your profile.")
    .max(3, "you cannot have more than three locations."),
  workfields: array(string()).min(1, "please select at least one work field."),
  genres: nullable(array(string())),
  booking: nullable(
    array(
      object({
        region: bookingRegionValidator,
        name: bookingNameValidator,
        email: nullable(string().trim()),
        web_link: nullable(urlValidator),
        phone: phoneValidator,
      })
    )
  ),
  links: array(
    object({
      url: urlValidator,
      service: nullable(string()),
    })
  ).min(1, "please provide at least one link."),
  phone: phoneValidator,
  disclose: object({
    email: literal(discloseValues),
    firstName: literal(discloseValues),
    lastName: literal(discloseValues),
    phone: literal(discloseValues),
    pronouns: literal(discloseValues),
    blurb: literal(discloseValues),
    nickname: literal(discloseValues),
  }),
})

export const joinFormSchema = object({
  email: string()
    .trim()
    .min(1, "please provide your email address.")
    .email("please enter a valid email address."),
  first_name: string()
    .trim()
    .min(1, "please provide your first name.")
    .max(50, maximumLength50CharactersError),
  last_name: string()
    .trim()
    .min(1, "please provide your last name.")
    .max(50, maximumLength50CharactersError),
  website: urlValidator,
  joinMotive: string().trim().optional(),
  genderQuestion: string().min(
    1,
    "please answer the question by checking the yes or no box."
  ),
  genderDetail: string().trim().optional(),
  mailingList: boolean(),
  gdprAgreement: boolean().refine(
    (value) => value === true,
    "please agree to the GDPR privacy notice."
  ),
}).refine(
  (data) => {
    // If gender question is "no", genderDetail is required
    return !(data.genderQuestion === "no" && !data.genderDetail?.trim())
  },
  {
    message: "please provide some details about your response.",
    path: ["genderDetail"],
  }
)

export const joinStep1Schema = object({
  acceptedFAQ: boolean().refine(
    (value) => value === true,
    "please confirm that you read the faq."
  ),
  acceptedCodeOfConduct: boolean().refine(
    (value) => value === true,
    "please confirm that you read the code of conduct."
  ),
})

export const feedbackFormSchema = object({
  name: string().trim().min(1, { message: "please enter your name." }).max(200),
  email: emailAddressValidator.max(250, {
    message: "the email address cannot be longer than 250 characters.",
  }),
  subject: string()
    .trim()
    .min(1, { message: "please enter a subject." })
    .max(200, { message: "the subject cannot be longer than 200 characters." }),
  message: string().trim().min(10, {
    message: "please enter a message with at least 10 characters.",
  }),
})

export const changePasswordSchema = object({
  currentPassword: string(),
  newPassword: passwordValidator,
  confirmPassword: string(),
}).refine(
  ({ newPassword, confirmPassword }) => newPassword === confirmPassword,
  { message: "passwords don't match", path: ["confirmPassword"] }
)

export const createAccountSchema = object({
  first_name: string()
    .trim()
    .min(1, nameRequiredErrorMessage)
    .max(50, maximumLength50CharactersError),
  last_name: string()
    .trim()
    .min(1, nameRequiredErrorMessage)
    .max(50, maximumLength50CharactersError),
  nickname: nullable(string().trim().max(50, maximumLength50CharactersError)),
  display_name: displayNameValidator,
  email: string()
    .trim()
    .min(1, "your email is required.")
    .email(invalidEmailError),
  password: passwordValidator,
  confirmPassword: string(),
  locations: array(
    object({
      geo_id: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  )
    .min(1, "you must have at least one city associated with your profile.")
    .max(3, "you cannot have more than three locations."),
  workfields: array(string()).min(1, "please select at least one work field."),
  genres: nullable(array(string())),
  disclose: object({
    email: literal(discloseValues),
    firstName: literal(discloseValues),
    lastName: literal(discloseValues),
    nickname: literal(discloseValues),
  }),
}).refine(({ password, confirmPassword }) => password === confirmPassword, {
  message: "passwords don't match",
  path: ["confirmPassword"],
})

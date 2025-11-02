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
const nameRequiredErrorMessage =
  "we need your name. if you don't want to disclose it, please set the value below to private."
export const invalidUrlError = "please enter a valid link including http."

export const e164Regex = /^\+(?:[0-9] ?){6,14}[0-9]$/

// Reusable validators - single source of truth for validation rules
export const urlValidator = url({
  protocol: /^https?$/,
  hostname: regexes.domain,
  message: invalidUrlError,
  normalize: true,
})

export const aliasValidator = string().max(
  50,
  "the maximum length of alias is 50 characters including spaces."
)

export const bandNameValidator = string().max(
  50,
  "the maximum length of band name is 50 characters including spaces."
)

export const affiliationValidator = string().max(
  50,
  "the maximum length of affiliation is 50 characters including spaces."
)

export const bookingRegionValidator = nullable(
  string().max(
    50,
    "the maximum length of region/project is 50 characters including spaces."
  )
)

export const bookingNameValidator = string()
  .min(1, "please enter the name of your agent or agency.")
  .max(
    50,
    "the maximum length of booking contact name is 50 characters including spaces."
  )

export const displayNameValidator = string()
  .trim()
  .min(1, "you must have a display name / artist name.")
  .max(
    50,
    "the maximum length of display / artist name is 50 characters including spaces."
  )

// Group validators for convenient import
export const fieldValidators = {
  alias: aliasValidator,
  bandName: bandNameValidator,
  affiliation: affiliationValidator,
  bookingRegion: bookingRegionValidator,
  bookingName: bookingNameValidator,
  displayName: displayNameValidator,
  url: urlValidator,
}

export const signInSchema = object({
  email: string().trim().min(1, "email or username is required"),
  password: string().min(1, "password is required"),
})

export const verifyEmailSchema = object({
  email: string()
    .trim()
    .min(1, { message: "your email is required." })
    .email("please enter a valid email address."),
  gdprConsent: boolean().refine(
    (c) => c === true,
    "please confirm that you consent with our GDPR privacy notice."
  ),
  token: string(),
})

export const verifyEmailOnlySchema = object({
  email: string().trim().email("please enter a valid email address."),
})

export const passwordForgotSchema = object({
  email: string()
    .trim()
    .min(1, { message: "your email is required." })
    .email("please enter a valid email address."),
})

export const memberProfileSettingsSchema = object({
  first_name: string({
    error: (issue) =>
      issue.input === undefined || issue.input === null
        ? nameRequiredErrorMessage
        : "not a valid name",
  })
    .trim()
    .min(1, nameRequiredErrorMessage)
    .max(
      50,
      "the maximum length of first name is 50 characters including spaces."
    ),
  last_name: string({
    error: (issue) =>
      issue.input === undefined || issue.input === null
        ? nameRequiredErrorMessage
        : "not a valid name",
  })
    .trim()
    .min(1, nameRequiredErrorMessage)
    .max(
      50,
      "the maximum length of last name is 50 characters including spaces."
    ),
  nickname: nullable(
    string()
      .trim()
      .max(
        50,
        "the maximum length of nickname is 50 characters including spaces."
      )
  ),
  pronouns: nullable(string()),
  blurb: nullable(
    string().max(
      303,
      "the maximum length of the blurb is 303 characters including spaces."
    )
  ),
  aliases: nullable(array(aliasValidator)),
  bands: nullable(array(bandNameValidator)),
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
  affiliations: nullable(array(affiliationValidator)),
  booking: nullable(
    array(
      object({
        region: bookingRegionValidator,
        name: bookingNameValidator,
        email: nullable(string()),
        web_link: nullable(urlValidator),
        phone: nullable(string()),
      })
    )
  ),
  links: array(
    object({
      url: urlValidator,
      service: nullable(string()),
    })
  ).min(1, "please provide at least one link."),
  phone: nullable(
    string()
      .trim()
      .regex(
        e164Regex,
        "please start with + and country code. only +, digits, and spaces are allowed."
      )
  ),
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
  firstName: string()
    .trim()
    .min(1, "please provide your first name.")
    .max(
      50,
      "the maximum length of first name is 50 characters including spaces."
    ),
  lastName: string()
    .trim()
    .min(1, "please provide your last name.")
    .max(
      50,
      "the maximum length of last name is 50 characters including spaces."
    ),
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
  email: string()
    .trim()
    .min(1, { message: "your email is required." })
    .email({ message: "please enter a valid email address." })
    .max(250, {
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
  newPassword: string().min(8, "minimum password length is 8 characters."),
  confirmPassword: string(),
}).refine(
  ({ newPassword, confirmPassword }) => newPassword === confirmPassword,
  { message: "passwords don't match", path: ["confirmPassword"] }
)

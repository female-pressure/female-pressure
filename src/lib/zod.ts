import {
  array,
  boolean,
  literal,
  nullable,
  number,
  object,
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
  email: string()
    .trim()
    .min(1, { message: "your email is required." })
    .email("please enter a valid email address."),
})

export const passwordForgotSchema = object({
  email: string()
    .trim()
    .min(1, { message: "email cannot be empty" })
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
    .min(1, nameRequiredErrorMessage),
  last_name: string({
    error: (issue) =>
      issue.input === undefined || issue.input === null
        ? nameRequiredErrorMessage
        : "not a valid name",
  })
    .trim()
    .min(1, nameRequiredErrorMessage),
  nickname: nullable(string().trim()),
  pronouns: nullable(string()),
  blurb: nullable(
    string().max(
      303,
      "the maximum length of the blurb is 303 characters including spaces."
    )
  ),
  aliases: nullable(array(string())),
  bands: nullable(array(string())),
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
  affiliations: nullable(array(string())),
  booking: nullable(
    array(
      object({
        region: nullable(string()),
        name: string().min(1, "please enter the name of your agent or agency."),
        email: nullable(string()),
        web_link: nullable(url()),
        phone: nullable(string()),
      })
    )
  ),
  links: array(
    object({
      url: url(invalidUrlError),
      service: nullable(string()),
    })
  ).min(1, "please provide at least one link."),
  phone: nullable(
    string().regex(
      e164Regex,
      "please start the phone number with a + and the country code. only the plus sign, numbers and blanks are allowed."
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
    .min(1, "please fill in your email address.")
    .email("please enter a valid email address."),
  firstName: string().trim().min(1, "please fill in your first name."),
  lastName: string().trim().min(1, "please fill in your last name."),
  website: string()
    .trim()
    .optional()
    .refine((value) => {
      // If empty, it's valid (since it's optional)
      if (!value || value.trim().length === 0) {
        return true
      }
      // If not empty, validate it's a proper URL
      try {
        new URL(value)
        return true
      } catch {
        return false
      }
    }, "please enter a valid url."),
  joinMotive: string().trim().optional(),
  genderQuestion: string().min(1, "please answer the question."),
  genderDetail: string().trim().optional(),
  mailingList: boolean(),
  gdprAgreement: boolean().refine(
    (value) => value === true,
    "please agree to the GDPR privacy notice."
  ),
})
  .refine(
    (data) => {
      // Either website or joinMotive must be provided
      const hasWebsite = data.website && data.website.trim().length > 0
      const hasJoinMotive = data.joinMotive && data.joinMotive.trim().length > 0

      if (!hasWebsite && !hasJoinMotive) {
        return false
      }
      return true
    },
    {
      message:
        "please provide either a link to your work or explain why you want to join the network.",
      path: ["website"],
    }
  )
  .refine(
    (data) => {
      // If gender question is "no", genderDetail is required
      if (data.genderQuestion === "no" && !data.genderDetail?.trim()) {
        return false
      }
      return true
    },
    {
      message: "please give some details.",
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

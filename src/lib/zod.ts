import {
  array,
  boolean,
  literal,
  nullable,
  number,
  object,
  string,
  union,
} from "zod"

const e164Regex = /^\+(?:[0-9] ?){6,14}[0-9]$/

export const signInSchema = object({
  email: string().trim().min(1, "Email or Username is required"),
  password: string().min(1, "Password is required"),
})

export const verifyEmailSchema = object({
  email: string()
    .trim()
    .min(1, { message: "email is required" })
    .email("please enter a valid email address."),
  gdprConsent: boolean().refine(
    (c) => c === true,
    "please confirm that you consent with our GDPR privacy notice."
  ),
  token: string(),
})

export const passwordForgotSchema = object({
  email: string()
    .trim()
    .min(1, { message: "email can not be empty" })
    .email("please enter a valid email address."),
})

type Disclosure = "public" | "members" | "private"
const discloseValues: Disclosure[] = ["public", "private", "members"]

export const memberProfileSettingsSchema = object({
  first_name: string({
    error: (issue) =>
      issue.input === undefined || issue.input === null
        ? "we need your name. if you don't want to disclose it, please set the value below to private."
        : "not a valid name",
  })
    .trim()
    .min(
      1,
      "we need your name. if you don't want to disclose it, please set the value below to private."
    ),
  last_name: string({
    error: (issue) =>
      issue.input === undefined || issue.input === null
        ? "we need your name. if you don't want to disclose it, please set the value below to private."
        : "not a valid name",
  })
    .trim()
    .min(
      1,
      "we need your name. if you don't want to disclose it, please set the value below to private."
    ),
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
  ).min(1, "you must have at least one city associated with your profile."),
  workfields: array(string()).min(1, "please select at least one work field."),
  genres: nullable(array(string())),
  affiliations: nullable(array(string())),
  booking: nullable(
    array(
      object({
        region: nullable(string()),
        name: string().min(1, "please enter the name of your agent or agency."),
        email: nullable(string()),
        web_link: nullable(string().url()),
        phone: nullable(string()),
      })
    )
  ),
  links: nullable(
    array(
      object({
        url: string().url("please enter a valid link including http."),
        service: nullable(string()),
      })
    )
  ),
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

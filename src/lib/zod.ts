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
  first_name: string().trim(),
  last_name: string().trim(),
  nickname: string().trim(),
  pronouns: nullable(string()),
  blurb: nullable(string()),
  aliases: nullable(array(string())),
  bands: nullable(array(string())),
  locations: array(
    object({
      geo_id: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  ).min(1, "you must have at least one city associated with your profile."),
  workfields: array(string()),
  genres: nullable(array(string())),
  affiliations: nullable(array(string())),
  booking: nullable(
    array(
      object({
        region: nullable(string()),
        name: string(),
        email: nullable(string()),
        web_link: nullable(string()),
        phone: nullable(string()),
      })
    )
  ),
  links: nullable(array(object({ url: url(), service: nullable(string()) }))),
  phone: nullable(string()),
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

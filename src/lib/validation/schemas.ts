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

import {
  bookingNameValidator,
  bookingRegionValidator,
  displayNameValidator,
  emailAddressValidator,
  passwordValidator,
  phoneValidator,
  urlValidator,
} from "./validators"

import {
  invalidEmailError,
  maximumLength50CharactersError,
  nameRequiredErrorMessage,
  nonEmptyNameError,
} from "./errorMessages"

type Disclosure = "public" | "members" | "private"
const discloseValues: Disclosure[] = ["public", "private", "members"]

// bundled form schemas – tied to specific forms
export const signInSchema = object({
  email: string().trim().min(1, "email or username is required"),
  password: string().min(1, "password is required"),
})

export const verifyEmailSchema = object({
  email: emailAddressValidator,
  gdprConsent: boolean().refine(
    (c) => c === true,
    "please confirm that you consent with our GDPR privacy notice"
  ),
  token: string(),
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
    string().max(303, "the maximum length of the blurb is 303 characters")
  ),
  aliases: nullable(
    array(
      string()
        .trim()
        .min(1, nonEmptyNameError)
        .max(50, maximumLength50CharactersError)
    )
  ),
  affiliations: nullable(
    array(
      string()
        .trim()
        .min(1, nonEmptyNameError)
        .max(50, maximumLength50CharactersError)
    )
  ),
  bands: nullable(
    array(
      string()
        .trim()
        .min(1, nonEmptyNameError)
        .max(50, maximumLength50CharactersError)
    )
  ),
  locations: array(
    object({
      geo_id: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  )
    .min(1, "you must have at least one city associated with your profile")
    .max(3, "you cannot have more than three locations"),
  workfields: array(string()).min(1, "please select at least one work field"),
  genres: nullable(array(string())),
  booking: nullable(
    array(
      object({
        region: bookingRegionValidator.transform((v) => (v ? v : null)),
        name: bookingNameValidator,
        email: nullable(string().trim()),
        web_link: nullable(urlValidator),
        phone: nullable(phoneValidator),
      })
    )
  ),
  links: array(
    object({
      url: urlValidator,
      service: nullable(string()),
    })
  ).min(1, "please provide at least one link"),
  phone: nullable(phoneValidator),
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
    .min(1, "please provide your email address")
    .email("please enter a valid email address"),
  first_name: string()
    .trim()
    .min(1, "please provide your first name")
    .max(50, maximumLength50CharactersError),
  last_name: string()
    .trim()
    .min(1, "please provide your last name")
    .max(50, maximumLength50CharactersError),
  website: urlValidator,
  joinMotive: string().trim().optional(),
  genderQuestion: string().min(
    1,
    "please answer the question by checking the yes or no box"
  ),
  genderDetail: string().trim().optional(),
  mailingList: boolean(),
  gdprAgreement: boolean().refine(
    (value) => value === true,
    "please agree to the GDPR privacy notice"
  ),
}).refine(
  (data) => {
    // If gender question is "no", genderDetail is required
    return !(data.genderQuestion === "no" && !data.genderDetail?.trim())
  },
  {
    message: "please provide some details about your response",
    path: ["genderDetail"],
  }
)

export const joinStep1Schema = object({
  acceptedFAQ: boolean().refine(
    (value) => value === true,
    "please confirm that you read the faq"
  ),
  acceptedCodeOfConduct: boolean().refine(
    (value) => value === true,
    "please confirm that you read the code of conduct"
  ),
})

export const feedbackFormSchema = object({
  name: string()
    .trim()
    .min(1, { message: "please enter your name" })
    .max(50, { message: "the name cannot be longer than 50 characters" }),
  email: emailAddressValidator.max(250, {
    message: "the email address cannot be longer than 250 characters",
  }),
  subject: string()
    .trim()
    .min(1, { message: "please enter a subject" })
    .max(200, { message: "the subject cannot be longer than 200 characters" }),
  message: string().trim().min(10, {
    message: "please enter a message with at least 10 characters",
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
    .min(1, "your email is required")
    .email(invalidEmailError),
  password: passwordValidator,
  confirmPassword: string(),
  locations: array(
    object({
      geo_id: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  )
    .min(1, "you must have at least one city associated with your profile")
    .max(3, "you cannot have more than three locations"),
  workfields: array(string()).min(1, "please select at least one work field"),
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

export const discloseLevelSchema = object({
  name: literal([
    "email",
    "firstName",
    "lastName",
    "nickname",
    "phone",
    "pronouns",
    "blurb",
  ]).transform(
    (name) =>
      ({
        email: "email",
        firstName: "first_name",
        lastName: "last_name",
        nickname: "nickname",
        phone: "phone",
        pronouns: "pronouns",
        blurb: "blurb",
      })[name]
  ),
  value: literal(discloseValues),
})

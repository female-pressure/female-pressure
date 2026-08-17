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
  optionalEmailAddressValidator,
  passwordValidator,
  phoneValidator,
  urlValidator,
  stringMax,
} from "./validators"

import { nameRequiredErrorMessage, nonEmptyNameError } from "./errorMessages"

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
    (c) => c,
    "please confirm that you consent with our GDPR privacy notice"
  ),
  token: string(),
})

export const passwordForgotSchema = object({
  email: emailAddressValidator,
})

export const memberProfileSettingsSchema = object({
  first_name: stringMax(50).min(1, nameRequiredErrorMessage),
  last_name: stringMax(50).min(1, nameRequiredErrorMessage),
  nickname: nullable(stringMax(50)),
  pronouns: nullable(string()),
  blurb: nullable(
    string().max(303, "the maximum length of the blurb is 303 characters")
  ),
  aliases: nullable(array(stringMax(50).min(1, nonEmptyNameError))),
  affiliations: nullable(
    array(
      object({
        name: stringMax(50).min(1, nonEmptyNameError),
        url: nullable(urlValidator),
      })
    )
  ),
  bands: nullable(array(stringMax(50).min(1, nonEmptyNameError))),
  locations: array(
    object({
      geo_id: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  )
    .min(1, "you must have at least one city associated with your profile")
    .max(3, "you can't have more than 3 locations"),
  workfields: array(string()).min(1, "please select at least one work field"),
  genres: nullable(array(string())),
  booking: nullable(
    array(
      object({
        region: bookingRegionValidator.transform((v) => (v ? v : null)),
        name: bookingNameValidator.transform((v) => (v ? v : null)),
        email: optionalEmailAddressValidator,
        web_link: nullable(urlValidator),
        phone: nullable(phoneValidator),
      }).refine(
        (contact) => !!(contact.email || contact.web_link || contact.phone),
        "please enter a booking email, phone or web link"
      )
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

// admin_only members have no public profile, so a web link is optional for them
export const adminOnlyProfileSettingsSchema =
  memberProfileSettingsSchema.extend({
    links: nullable(
      array(
        object({
          url: urlValidator,
          service: nullable(string()),
        })
      )
    ),
  })

export const joinFormSchema = object({
  email: string()
    .trim()
    .min(1, "please provide your email address")
    .email("please enter a valid email address")
    .toLowerCase(),
  first_name: stringMax(50).min(1, "please provide your first name"),
  last_name: stringMax(50).min(1, "please provide your last name"),
  artistName: stringMax(50),
  website: urlValidator,
  workfields: array(string())
    .min(1, "please select at least one work field")
    .max(3, "please select no more than 3 work fields"),
  joinMotive: string().trim().optional(),
  genderQuestion: string().min(
    1,
    "please answer the question by checking the yes or no box"
  ),
  genderDetail: string().trim().optional(),
  mailingList: boolean(),
  gdprConsent: boolean().refine(
    (value) => value,
    "please agree to the GDPR privacy notice"
  ),
}).refine(
  (data) => {
    // If gender question is "no", genderDetail is required
    return data.genderQuestion === "yes" || !!data.genderDetail?.trim()
  },
  {
    message: "please provide some details about your response",
    path: ["genderDetail"],
  }
)

export const joinStep1Schema = object({
  acceptedFAQ: boolean().refine(
    (value) => value,
    "please confirm that you read the faq"
  ),
  acceptedCodeOfConduct: boolean().refine(
    (value) => value,
    "please confirm that you read the code of conduct"
  ),
})

export const feedbackFormSchema = object({
  name: string()
    .trim()
    .min(1, { message: "please enter your name" })
    .max(50, { message: "the name can't be longer than 50 characters" }),
  email: emailAddressValidator,
  subject: string()
    .trim()
    .min(1, { message: "please enter a subject" })
    .max(200, { message: "the subject can't be longer than 200 characters" }),
  message: string().trim().min(10, {
    message: "please enter a message with at least 10 characters",
  }),
})

const passwordField = string()
  .trim()
  .superRefine((val, ctx) => {
    if (!val) {
      ctx.addIssue({
        code: "custom",
        message: "please fill out this field",
      })
      return
    }

    const result = passwordValidator.safeParse(val)
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        ctx.addIssue({
          code: "custom", // must be "custom" for TypeScript
          path: issue.path,
          message: issue.message,
        })
      })
    }
  })

export const changePasswordSchema = object({
  currentPassword: string().trim().min(1, "please fill out this field"),

  newPassword: passwordField,

  confirmPassword: string().trim().min(1, "please fill out this field"),
}).refine(
  ({ newPassword, confirmPassword }) => newPassword === confirmPassword,
  {
    message: "passwords don't match",
    path: ["confirmPassword"],
  }
)

export const createAccountSchema = object({
  token: string(),
  first_name: stringMax(50).min(1, nameRequiredErrorMessage),
  last_name: stringMax(50).min(1, nameRequiredErrorMessage),
  nickname: nullable(stringMax(50)),
  display_name: displayNameValidator,
  password: passwordValidator,
  confirmPassword: string(),
  locations: array(
    object({
      geo_id: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  )
    .min(1, "you must have at least one city associated with your profile")
    .max(3, "you can't have more than 3 locations"),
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

export const inviteAdminOnlySchema = object({
  email: string()
    .trim()
    .min(1, "please provide an email address")
    .email("please enter a valid email address")
    .toLowerCase(),
  first_name: stringMax(50).min(1, "please provide a first name"),
  last_name: stringMax(50).min(1, "please provide a last name"),
  admin_status: union(
    [literal("approval"), literal("admin"), literal("superadmin")],
    { error: "please select an admin status" }
  ),
})

export const inviteCreateAccountSchema = object({
  token: string(),
  first_name: stringMax(50).min(1, nameRequiredErrorMessage),
  last_name: stringMax(50).min(1, nameRequiredErrorMessage),
  display_name: displayNameValidator,
  nickname: nullable(stringMax(50)),
  locations: array(
    object({
      geo_id: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  )
    .min(1, "you must have at least one city associated with your profile")
    .max(3, "you can't have more than 3 locations"),
  workfields: array(string()).min(1, "please select at least one work field"),
  website: urlValidator.or(literal("")),
  password: passwordValidator,
  confirmPassword: string(),
  gdprConsent: boolean().refine(
    (value) => value,
    "please agree to the GDPR privacy notice"
  ),
}).refine(({ password, confirmPassword }) => password === confirmPassword, {
  message: "passwords don't match",
  path: ["confirmPassword"],
})

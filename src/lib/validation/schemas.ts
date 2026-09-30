import {
  array,
  boolean,
  literal,
  nullable,
  number,
  object,
  string,
  union,
  z,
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

import {
  firstNameRequiredError,
  lastNameRequiredError,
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
    (c) => c,
    "please confirm that you consent with our privacy notice"
  ),
  token: string(),
})

export const passwordForgotSchema = object({
  email: emailAddressValidator,
})

export const memberProfileSettingsSchema = object({
  firstName: stringMax(50).min(1, firstNameRequiredError),
  // required here as in the join form: a migrated member without a last name
  // is expected to add one, and the save button stays off until she does
  lastName: stringMax(50).min(1, lastNameRequiredError),
  nickname: nullable(stringMax(50)),
  // members.pronouns is a foreign key to pronouns_catalog, so only catalog
  // values are valid; stringMax caps and trims, the fk is the real check
  pronouns: nullable(stringMax(40)),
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
      geoId: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  ).min(1, "please add at least one location"),
  workfields: array(string()).min(1, "please select at least one work field"),
  genres: nullable(array(string())),
  booking: nullable(
    array(
      object({
        region: bookingRegionValidator.transform((v) => (v ? v : null)),
        name: bookingNameValidator.transform((v) => (v ? v : null)),
        email: optionalEmailAddressValidator,
        webLink: nullable(urlValidator),
        phone: nullable(phoneValidator),
      }).refine(
        (contact) => !!(contact.email || contact.webLink || contact.phone),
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

// an admin may not know a member's last name and must not invent one: blocking
// every other edit until it is researched would defeat admin access, and ~160
// migrated members have none. the column is nullable, so this stays inside what
// the database allows; a member editing her own profile still needs one.
export const adminMemberProfileSchema = memberProfileSettingsSchema.extend({
  lastName: nullable(stringMax(50)),
})

// which schema the admin panel validates against: a never-recorded last name
// may stay empty, an existing one must not be removable — that is data loss,
// not maintenance. decided from the database, never from the payload.
export const adminProfileSchemaFor = (
  isAdminOnly: boolean,
  lastNameMissing: boolean
) => {
  const base = isAdminOnly
    ? adminOnlyProfileSettingsSchema
    : memberProfileSettingsSchema
  return lastNameMissing
    ? base.extend({ lastName: nullable(stringMax(50)) })
    : base
}

export const joinFormSchema = object({
  email: emailAddressValidator,
  firstName: stringMax(50).min(1, "please provide your first name"),
  lastName: stringMax(50).min(1, "please provide your last name"),
  artistName: stringMax(50),
  website: urlValidator,
  workfields: array(string()).min(1, "please select at least one work field"),
  joinMotive: string().trim().optional(),
  genderQuestion: string().min(
    1,
    "please answer the question by checking the yes or no box"
  ),
  genderDetail: string().trim().optional(),
  mailingList: boolean(),
  gdprConsent: boolean().refine(
    (value) => value,
    "please agree to our privacy notice"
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

export type MemberApplication = z.infer<typeof joinFormSchema>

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

export type FeedbackData = z.infer<typeof feedbackFormSchema>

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
  firstName: stringMax(50).min(1, firstNameRequiredError),
  lastName: stringMax(50).min(1, lastNameRequiredError),
  nickname: nullable(stringMax(50)),
  displayName: displayNameValidator,
  password: passwordValidator,
  confirmPassword: string(),
  locations: array(
    object({
      geoId: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  ).min(1, "please add at least one location"),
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

export type CreateAccountData = z.infer<typeof createAccountSchema>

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
  email: emailAddressValidator,
  firstName: stringMax(50).min(1, "please provide a first name"),
  lastName: stringMax(50).min(1, "please provide a last name"),
  adminStatus: union(
    [literal("approval"), literal("admin"), literal("superadmin")],
    { error: "please select an admin status" }
  ),
})

export const inviteCreateAccountSchema = object({
  token: string(),
  firstName: stringMax(50).min(1, firstNameRequiredError),
  lastName: stringMax(50).min(1, lastNameRequiredError),
  displayName: displayNameValidator,
  nickname: nullable(stringMax(50)),
  locations: array(
    object({
      geoId: union([number().transform((n) => n.toString()), string()]),
      name: string(),
    })
  ).min(1, "please add at least one location"),
  workfields: array(string()).min(1, "please select at least one work field"),
  website: urlValidator.or(literal("")),
  password: passwordValidator,
  confirmPassword: string(),
  gdprConsent: boolean().refine(
    (value) => value,
    "please agree to our privacy notice"
  ),
}).refine(({ password, confirmPassword }) => password === confirmPassword, {
  message: "passwords don't match",
  path: ["confirmPassword"],
})

// admin forms

// as the pronouns_catalog check: lower(btrim()), varchar(40)
export const pronounsSchema = object({
  pronouns: stringMax(40)
    .toLowerCase()
    .min(1, "please enter a set of pronouns"),
})

export const linkCategorySchema = object({
  category: stringMax(20)
    .min(1, "please enter a category key")
    .regex(/^\S+$/, "the key can't contain spaces, use a hyphen instead"),
  cat_title: stringMax(40).min(1, "please enter a category name"),
})

const catalogParent = string().trim().min(1, "please choose a category")

export const catalogCategorySchema = object({
  name: stringMax(40).min(1, "please enter a category name"),
})

export const workFieldSchema = object({
  name: stringMax(40).min(1, "please enter a work field name"),
  parent: catalogParent,
})

export const musicGenreSchema = object({
  name: stringMax(40).min(1, "please enter a music genre name"),
  parent: catalogParent,
})

const maximumError = "the maximum must be an integer of at least 1"

export const maximumSchema = object({
  maximum: union([
    number(),
    string()
      .trim()
      .min(1, "a maximum can't be empty")
      .regex(/^\d+$/, maximumError),
  ]).pipe(
    z.coerce
      .number<string | number>()
      .int(maximumError)
      .min(1, maximumError)
      .max(100, "the maximum can be at most 100")
  ),
})

export const intervalSchema = object({
  interval: string().trim().min(1, "an interval can't be empty"),
})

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
  displayNameMaxLength,
  displayNameValidator,
  emailAddressValidator,
  firstYearDeceased,
  isValidDate,
  latestYearDeceased,
  optionalEmailAddressValidator,
  passwordValidator,
  phoneValidator,
  slugCountValidator,
  slugValidator,
  urlValidator,
  stringMax,
  untrimmedStringMax,
  yearDeceasedError,
} from "./validators"

import { COMING_SOON_INFO } from "@/lib/events"
import { podcastHtmlField, podcastTracklistField } from "./podcastHtml"

import {
  firstNameRequiredError,
  lastNameRequiredError,
  nonEmptyNameError,
} from "./errorMessages"

type Disclosure = "public" | "members" | "private"
const discloseValues: Disclosure[] = ["public", "private", "members"]

// free-text maximums, imported by the forms for maxLength and the counter
export const blurbMaxLength = 303
export const joinMotiveMaxLength = 500
export const genderDetailMaxLength = 500
export const leaveMotiveMaxLength = 1500
export const feedbackMessageMaxLength = 2000
export const adminCommentMaxLength = 500
export const projectDescriptionMaxLength = 130
export const nameMaxLength = 50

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

// an alias, band or affiliation name
export const profileEntryNameSchema = stringMax(nameMaxLength).min(
  1,
  nonEmptyNameError
)

export const memberProfileSettingsSchema = object({
  firstName: stringMax(nameMaxLength).min(1, firstNameRequiredError),
  // required here as in the join form: a migrated member without a last name
  // is expected to add one, and the save button stays off until she does
  lastName: stringMax(nameMaxLength).min(1, lastNameRequiredError),
  nickname: nullable(stringMax(nameMaxLength)),
  // members.pronouns is a foreign key to pronouns_catalog, so only catalog
  // values are valid; stringMax caps and trims, the fk is the real check
  pronouns: nullable(stringMax(40)),
  blurb: nullable(stringMax(blurbMaxLength)),
  aliases: nullable(array(profileEntryNameSchema)),
  affiliations: nullable(
    array(
      object({
        name: profileEntryNameSchema,
        url: nullable(urlValidator),
      })
    )
  ),
  bands: nullable(array(profileEntryNameSchema)),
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
  lastName: nullable(stringMax(nameMaxLength)),
})

// which schema the admin panel validates against: a never-recorded last name
// may stay empty, an existing one must not be removable — that is data loss,
// not maintenance. decided from the database, never from the payload.
// an optional field: blank is stored as null
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (typeof value === "string" && !value.trim() ? null : value),
    nullable(schema)
  )

// admin only
export const slugSchema = object({
  slugRaw: string()
    .trim()
    .min(1, "please enter a slug raw")
    .pipe(slugValidator),
  slugCnt: slugCountValidator,
})

// admin only; blank clears the year
export const yearDeceasedSchema = optional(
  union([
    number(),
    string()
      .trim()
      .regex(/^\d{4}$/, yearDeceasedError()),
  ]).pipe(
    z.coerce
      .number<string | number>()
      .refine(
        (year) => year >= firstYearDeceased && year <= latestYearDeceased(),
        yearDeceasedError()
      )
  )
)

export const buildAdminProfileSchema = (
  isAdminOnly: boolean,
  lastNameMissing: boolean
) => {
  const base = isAdminOnly
    ? adminOnlyProfileSettingsSchema
    : memberProfileSettingsSchema
  return lastNameMissing
    ? base.extend({ lastName: nullable(stringMax(nameMaxLength)) })
    : base
}

export const joinFormSchema = object({
  email: emailAddressValidator,
  firstName: stringMax(nameMaxLength).min(1, "please provide your first name"),
  lastName: stringMax(nameMaxLength).min(1, "please provide your last name"),
  artistName: stringMax(displayNameMaxLength),
  website: urlValidator,
  workfields: array(string()).min(1, "please select at least one work field"),
  joinMotive: stringMax(joinMotiveMaxLength).optional(),
  genderQuestion: string().min(
    1,
    "please answer the question by checking the yes or no box"
  ),
  genderDetail: stringMax(genderDetailMaxLength).optional(),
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
  name: stringMax(50).min(1, { message: "please enter your name" }),
  email: emailAddressValidator,
  subject: stringMax(100).min(1, { message: "please enter a subject" }),
  message: stringMax(feedbackMessageMaxLength).min(10, {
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
  firstName: stringMax(nameMaxLength).min(1, firstNameRequiredError),
  lastName: stringMax(nameMaxLength).min(1, lastNameRequiredError),
  nickname: nullable(stringMax(nameMaxLength)),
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
  firstName: stringMax(nameMaxLength).min(1, "please provide a first name"),
  lastName: stringMax(nameMaxLength).min(1, "please provide a last name"),
  adminStatus: union(
    [literal("approval"), literal("admin"), literal("superadmin")],
    { error: "please select an admin status" }
  ),
})

export const inviteCreateAccountSchema = object({
  token: string(),
  firstName: stringMax(nameMaxLength).min(1, firstNameRequiredError),
  lastName: stringMax(nameMaxLength).min(1, lastNameRequiredError),
  displayName: displayNameValidator,
  nickname: nullable(stringMax(nameMaxLength)),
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
    .regex(/^\S*$/, "the key can't contain spaces, use a hyphen instead"),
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
      .regex(/^\d*$/, maximumError),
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

export const linkSchema = object({
  link_name: stringMax(100).min(1, "please enter the link text"),
  link: string().trim().min(1, "please add the web link").pipe(urlValidator),
  category: string().trim().min(1, "please choose a category"),
  language: string()
    .trim()
    .min(1, "please enter a language code")
    .regex(
      /^([a-z]{2}(\/[a-z]{2})*)?$/,
      "please enter 2-letter language codes, separated by a slash, e.g. en/de"
    ),
})

const dateSchema = string()
  .trim()
  .min(1, "please enter a date")
  .refine(
    (date) => !date || isValidDate(date),
    "please enter a valid date as yyyy-mm-dd"
  )

export const pressReviewSchema = object({
  date: dateSchema,
  journal: stringMax(100).min(1, "please enter the medium / journal"),
  article: stringMax(200).min(1, "please enter the article or broadcast title"),
  art_link: optional(urlValidator),
  iso2: optional(string().trim()),
  author: optional(stringMax(100)),
})

const eventArtistSchema = object({
  artist: stringMax(50).min(1, "please enter an artist name"),
  member_id: nullable(number().int().positive()),
  // not trimmed: the spaces around a connector are part of it
  connector: nullable(untrimmedStringMax(100).min(1)),
})

export const eventSchema = object({
  date: dateSchema,
  event: stringMax(100).min(1, "please enter an event title"),
  location: stringMax(100).min(1, "please enter a venue or radio station"),
  loc_link: optional(urlValidator),
  city: optional(string().trim()),
  info: optional(stringMax(100)),
  info_link: optional(urlValidator),
  start_word: z.preprocess(
    (value) => value ?? "",
    string().trim().min(1, "please choose an intro")
  ),
  trailing_word: optional(stringMax(100)),
  artists: array(eventArtistSchema).min(1, "please add at least one artist"),
}).superRefine(({ artists, info, info_link }, ctx) => {
  if (info && info !== COMING_SOON_INFO && !info_link) {
    ctx.addIssue({
      code: "custom",
      message: "please add the info link",
      path: ["info_link"],
    })
  }
  if (info_link && !info) {
    ctx.addIssue({
      code: "custom",
      message: "please enter the name of the info page",
      path: ["info"],
    })
  }
  artists.forEach((artist, index) => {
    if (index === 0 && artist.connector !== null) {
      ctx.addIssue({
        code: "custom",
        message: "the first artist cannot have a connector",
        path: ["artists", index, "connector"],
      })
    }
    if (index > 0 && artist.connector === null) {
      ctx.addIssue({
        code: "custom",
        message: "select a connector before each additional artist",
        path: ["artists", index, "connector"],
      })
    }
  })
})

const latestStartYear = new Date().getFullYear() + 2
const startYearError = `please enter a year between 1900 and ${latestStartYear}`
const endYearError = "please enter the end year as yyyy"
const year = (empty: string, invalid: string) =>
  union([
    number(),
    string()
      .trim()
      .min(1, empty)
      .regex(/^(\d{4})?$/, invalid),
  ]).pipe(z.coerce.number<string | number>())

export const projectSchema = object({
  project: stringMax(30).min(1, "please enter the project name"),
  year_from: year("please enter a start year", startYearError).refine(
    (value) => value >= 1900 && value <= latestStartYear,
    startYearError
  ),
  year_to: optional(
    year(endYearError, endYearError).refine(
      (value) => value <= new Date().getFullYear(),
      "the end year can't be in the future"
    )
  ),
  // a path on the site or a full web link
  link: optional(
    string()
      .trim()
      .refine(
        (link) =>
          /^https?:\/\//i.test(link)
            ? urlValidator.safeParse(link).success
            : /^\/\S*$/.test(link),
        "please enter a web link [https://…] or a path on this site [/…]"
      )
  ),
  description: stringMax(projectDescriptionMaxLength).min(
    1,
    "please enter a description"
  ),
  current: boolean(),
}).refine(
  ({ year_from, year_to }) => year_to === null || year_to >= year_from,
  { message: "the end year can't be before the start year", path: ["year_to"] }
)

const episodeNumberError = "the episode number must be an integer of at least 1"
const hasSpecialTitle = ({
  is_special,
  special_title,
}: {
  is_special: boolean
  special_title: string | null
}) => !is_special || !!special_title
const specialTitleIssue = {
  message: "please enter the special edition title",
  path: ["special_title"],
}

const podcastFields = {
  number: union([
    number(),
    string()
      .trim()
      .min(1, "please enter a number")
      .regex(/^\d*$/, episodeNumberError),
  ]).pipe(z.coerce.number<string | number>().int().min(1, episodeNumberError)),
  recording_artist: stringMax(50).min(1, "please enter the recording artist"),
  podcast_link: string()
    .trim()
    .min(1, "please paste the soundcloud embed code"),
  cover_url: z.url({
    error: "no cover yet, fetch the soundcloud url to add one",
  }),
  member_id: nullable(number().int().positive()),
  is_special: boolean(),
  special_title: stringMax(50),
  description_html: podcastHtmlField(),
  tracklist: podcastTracklistField(),
}

export const podcastSchema = object(podcastFields).refine(
  hasSpecialTitle,
  specialTitleIssue
)

// older episodes lack a link or a cover [#80, #100], so editing allows them empty
export const podcastUpdateSchema = object({
  ...podcastFields,
  recording_artist: optional(stringMax(50)),
  podcast_link: optional(string().trim()),
  cover_url: nullable(z.url()),
  special_title: optional(stringMax(50)),
  version: string().min(1),
})
  .refine(hasSpecialTitle, specialTitleIssue)
  .refine(
    ({ member_id, recording_artist }) => !member_id || !!recording_artist,
    {
      message: "please enter the recording artist when a member is linked",
      path: ["recording_artist"],
    }
  )

// every message, grouped by the field it belongs to
export const issuesByField = (error: z.ZodError): Record<string, string[]> => {
  const errors: Record<string, string[]> = {}
  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form")
    errors[field] = [...(errors[field] ?? []), issue.message]
  }
  return errors
}

const emailTextSchema = stringMax(1000)

export const approveMessageSchema = object({
  intro: emailTextSchema,
  outro: emailTextSchema,
})

// a duplicate decline sends intro and outro, a normal one the whole message
export const declineMessageSchema = union([
  object({ intro: emailTextSchema, outro: emailTextSchema }),
  object({ message: emailTextSchema }),
])

export const revokeReasonSchema = string()
  .trim()
  .min(1, "please give a reason for the revocation")

export const adminCommentSchema = stringMax(adminCommentMaxLength)

export const leaveMotiveSchema = optional(stringMax(leaveMotiveMaxLength))

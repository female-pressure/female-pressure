import { describe, expect, it } from "@jest/globals"

import {
  adminOnlyProfileSettingsSchema,
  changePasswordSchema,
  createAccountSchema,
  discloseLevelSchema,
  feedbackFormSchema,
  inviteAdminOnlySchema,
  inviteCreateAccountSchema,
  joinFormSchema,
  joinStep1Schema,
  memberProfileSettingsSchema,
  passwordForgotSchema,
  signInSchema,
  verifyEmailSchema,
} from "@/lib/validation/schemas"

import {
  bookingNameValidator,
  bookingRegionValidator,
  displayNameValidator,
  emailAddressValidator,
  passwordValidator,
  phoneValidator,
  slugCountValidator,
  slugValidator,
  stringMax,
  urlValidator,
} from "@/lib/validation/validators"

import {
  firstNameRequiredError,
  invalidEmailError,
  invalidUrlError,
} from "@/lib/validation/errorMessages"

import { fromZodError } from "@/lib/validation"
import { checkCatalogLimits } from "@/lib/validation/catalogLimits"

// ---------------------------------------------------------------------------
// validators.ts
// ---------------------------------------------------------------------------

describe("urlValidator", () => {
  it("accepts a valid https url", () => {
    expect(urlValidator.safeParse("https://example.com").success).toBe(true)
  })

  it("rejects a non-http(s) protocol", () => {
    const result = urlValidator.safeParse("ftp://example.com")
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(invalidUrlError)
  })

  it("rejects a value with no protocol", () => {
    expect(urlValidator.safeParse("example.com").success).toBe(false)
  })
})

describe("phoneValidator", () => {
  it("accepts a valid international phone number", () => {
    const result = phoneValidator.safeParse("+1 555 123 4567")
    expect(result.success).toBe(true)
    expect(result.data).toBe("+1 555 123 4567")
  })

  it("transforms an empty/whitespace string to null and allows it", () => {
    const result = phoneValidator.safeParse("   ")
    expect(result.success).toBe(true)
    expect(result.data).toBeNull()
  })

  it("rejects a number without a leading +", () => {
    const result = phoneValidator.safeParse("1 555 123 4567")
    expect(result.success).toBe(false)
  })

  it("rejects a number with letters", () => {
    expect(phoneValidator.safeParse("+1 555 CALL NOW").success).toBe(false)
  })

  it("rejects a number with too few digits", () => {
    const result = phoneValidator.safeParse("+1 234")
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toContain("8-15 digits")
  })

  it("rejects a number with too many digits", () => {
    expect(phoneValidator.safeParse("+1 2345678901234567").success).toBe(false)
  })

  it("accepts exactly 8 digits (boundary)", () => {
    expect(phoneValidator.safeParse("+12345678").success).toBe(true)
  })

  it("accepts exactly 15 digits (boundary)", () => {
    expect(phoneValidator.safeParse("+123456789012345").success).toBe(true)
  })
})

describe("stringMax", () => {
  it("trims whitespace", () => {
    expect(stringMax(10).parse("  hi  ")).toBe("hi")
  })

  it("accepts a string at the max length", () => {
    expect(stringMax(5).safeParse("12345").success).toBe(true)
  })

  it("rejects a string over the max length with the shared message", () => {
    const result = stringMax(5).safeParse("123456")
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(
      "the maximum length is 5 characters"
    )
  })

  it("defaults the max to 50", () => {
    expect(stringMax().safeParse("a".repeat(50)).success).toBe(true)
    expect(stringMax().safeParse("a".repeat(51)).success).toBe(false)
  })
})

describe("bookingRegionValidator", () => {
  it("accepts null", () => {
    expect(bookingRegionValidator.safeParse(null).success).toBe(true)
  })
  it("accepts a plain string", () => {
    expect(bookingRegionValidator.safeParse("Europe").success).toBe(true)
  })
})

describe("bookingNameValidator", () => {
  it("accepts an empty name (name is optional for booking contacts)", () => {
    expect(bookingNameValidator.safeParse("").success).toBe(true)
    expect(bookingNameValidator.safeParse(null).success).toBe(true)
  })
  it("accepts a name", () => {
    expect(bookingNameValidator.safeParse("Agent Smith").success).toBe(true)
  })
})

describe("displayNameValidator", () => {
  it("requires a non-empty display name", () => {
    const result = displayNameValidator.safeParse("")
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(
      "please enter a display name / artist name"
    )
  })
  it("accepts a display name", () => {
    expect(displayNameValidator.safeParse("DJ Test").success).toBe(true)
  })
})

describe("slugValidator", () => {
  it("accepts lowercase letters, digits, and single interior dashes", () => {
    expect(slugValidator.safeParse("my-slug-2").success).toBe(true)
  })
  it("rejects uppercase letters", () => {
    expect(slugValidator.safeParse("My-Slug").success).toBe(false)
  })
  it("rejects a leading dash", () => {
    expect(slugValidator.safeParse("-slug").success).toBe(false)
  })
  it("rejects a trailing dash", () => {
    expect(slugValidator.safeParse("slug-").success).toBe(false)
  })
})

describe("slugCountValidator", () => {
  it("transforms an empty string to null", () => {
    expect(slugCountValidator.parse("")).toBeNull()
  })
  it("transforms the literal 'null' to null", () => {
    expect(slugCountValidator.parse("null")).toBeNull()
  })
  it("parses a whole number string", () => {
    expect(slugCountValidator.parse("3")).toBe(3)
  })
  it("rejects a non-integer value", () => {
    expect(slugCountValidator.safeParse("abc").success).toBe(false)
  })
})

describe("passwordValidator", () => {
  it("rejects a password shorter than 8 characters", () => {
    expect(passwordValidator.safeParse("1234567").success).toBe(false)
  })
  it("accepts a password of exactly 8 characters (boundary)", () => {
    expect(passwordValidator.safeParse("12345678").success).toBe(true)
  })
})

describe("emailAddressValidator", () => {
  it("accepts a valid email and trims it", () => {
    expect(emailAddressValidator.parse("  test@example.com  ")).toBe(
      "test@example.com"
    )
  })
  it("rejects an empty value", () => {
    expect(emailAddressValidator.safeParse("").success).toBe(false)
  })
  it("rejects an invalid format with the shared message", () => {
    const result = emailAddressValidator.safeParse("not-an-email")
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(invalidEmailError)
  })
  it("rejects a local part longer than 64 characters", () => {
    const localPart = "a".repeat(65)
    const result = emailAddressValidator.safeParse(`${localPart}@example.com`)
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toContain(
      "before the @ sign can not be longer than 64 characters"
    )
  })
  it("rejects an address longer than 320 characters overall", () => {
    const longLocal = "a".repeat(310)
    const result = emailAddressValidator.safeParse(`${longLocal}@example.com`)
    expect(result.success).toBe(false)
  })
})

// ---------------------------------------------------------------------------
// index.ts — fromZodError
// ---------------------------------------------------------------------------

describe("fromZodError", () => {
  it("collapses issues into a path -> [message] map", () => {
    const result = signInSchema.safeParse({ email: "", password: "" })
    expect(result.success).toBe(false)
    const formError = fromZodError(result.error!)
    expect(formError.email).toEqual(["email or username is required"])
    expect(formError.password).toEqual(["password is required"])
  })

  it("keeps only the first message per field", () => {
    const result = feedbackFormSchema.safeParse({
      name: "",
      email: "not-an-email",
      subject: "",
      message: "short",
    })
    expect(result.success).toBe(false)
    const formError = fromZodError(result.error!)
    expect(formError.name).toHaveLength(1)
  })
})

// ---------------------------------------------------------------------------
// schemas.ts
// ---------------------------------------------------------------------------

describe("signInSchema", () => {
  it("rejects an empty email", () => {
    const result = signInSchema.safeParse({ email: "", password: "x" })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(
      "email or username is required"
    )
  })

  it("rejects an empty password", () => {
    const result = signInSchema.safeParse({ email: "x", password: "" })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe("password is required")
  })
})

describe("verifyEmailSchema", () => {
  const valid = {
    email: "test@example.com",
    gdprConsent: true,
    token: "abc123",
  }

  it("accepts a valid payload", () => {
    expect(verifyEmailSchema.safeParse(valid).success).toBe(true)
  })

  it("rejects an invalid email", () => {
    const result = verifyEmailSchema.safeParse({
      ...valid,
      email: "not-an-email",
    })
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(invalidEmailError)
  })

  it("rejects when gdprConsent is false", () => {
    const result = verifyEmailSchema.safeParse({
      ...valid,
      gdprConsent: false,
    })
    expect(result.success).toBe(false)
  })
})

describe("passwordForgotSchema", () => {
  it("accepts a valid email", () => {
    expect(
      passwordForgotSchema.safeParse({ email: "test@example.com" }).success
    ).toBe(true)
  })
  it("rejects a missing email", () => {
    expect(passwordForgotSchema.safeParse({ email: "" }).success).toBe(false)
  })
})

describe("memberProfileSettingsSchema", () => {
  const validBase = {
    firstName: "Jean",
    lastName: "Doe",
    nickname: "JD",
    pronouns: "she/her",
    blurb: "I am a musician",
    aliases: null,
    bands: null,
    affiliations: null,
    booking: null,
    locations: [{ geoId: "360630", name: "Cairo" }],
    workfields: ["guitar"],
    genres: null,
    links: [{ url: "https://www.example.com", service: "website" }],
    phone: null,
    disclose: {
      email: "public",
      firstName: "public",
      lastName: "public",
      phone: "public",
      pronouns: "public",
      blurb: "public",
      nickname: "public",
    },
  }

  it("accepts a fully valid payload", () => {
    expect(memberProfileSettingsSchema.safeParse(validBase).success).toBe(true)
  })

  it("rejects a missing firstName with the shared message", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      firstName: "",
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "firstName")?.message
    ).toBe(firstNameRequiredError)
  })

  it("rejects a firstName over 50 characters", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      firstName: "a".repeat(51),
    })
    expect(result.success).toBe(false)
  })

  it("rejects a blurb over 303 characters", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      blurb: "a".repeat(304),
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "blurb")?.message
    ).toBe("the maximum length is 303 characters")
  })

  it("rejects zero locations", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      locations: [],
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "locations")?.message
    ).toBe("please add at least one location")
  })

  it("accepts more than 3 locations at the schema level (caps are db-driven via checkCatalogLimits)", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      locations: [
        { geoId: "1", name: "A" },
        { geoId: "2", name: "B" },
        { geoId: "3", name: "C" },
        { geoId: "4", name: "D" },
      ],
    })
    expect(result.success).toBe(true)
  })

  it("rejects an empty workfields array", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      workfields: [],
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "workfields")?.message
    ).toBe("please select at least one work field")
  })

  it("rejects an empty links array", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      links: [],
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "links")?.message
    ).toBe("please provide at least one link")
  })

  it("rejects an invalid disclose level", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      disclose: { ...validBase.disclose, email: "invisible" },
    })
    expect(result.success).toBe(false)
  })

  it("accepts a numeric geoId and transforms it to a string", () => {
    const result = memberProfileSettingsSchema.safeParse({
      ...validBase,
      locations: [{ geoId: 360630, name: "Cairo" }],
    })
    expect(result.success).toBe(true)
    expect(result.data?.locations[0].geoId).toBe("360630")
  })
})

describe("adminOnlyProfileSettingsSchema", () => {
  const validBase = {
    firstName: "Jean",
    lastName: "Doe",
    nickname: null,
    pronouns: null,
    blurb: null,
    aliases: null,
    bands: null,
    affiliations: null,
    booking: null,
    locations: [{ geoId: "360630", name: "Cairo" }],
    workfields: ["guitar"],
    genres: null,
    links: null,
    phone: null,
    disclose: {
      email: "public",
      firstName: "public",
      lastName: "public",
      phone: "public",
      pronouns: "public",
      blurb: "public",
      nickname: "public",
    },
  }

  it("accepts null links (no public profile for admin-only accounts)", () => {
    expect(adminOnlyProfileSettingsSchema.safeParse(validBase).success).toBe(
      true
    )
  })

  it("still requires firstName like the base schema", () => {
    const result = adminOnlyProfileSettingsSchema.safeParse({
      ...validBase,
      firstName: "",
    })
    expect(result.success).toBe(false)
  })
})

describe("joinFormSchema", () => {
  const validBase = {
    email: "test@example.com",
    firstName: "Jean",
    lastName: "Doe",
    artistName: "JD",
    website: "https://example.com",
    workfields: ["dj"],
    joinMotive: "curious",
    genderQuestion: "yes",
    genderDetail: "",
    mailingList: false,
    gdprConsent: true,
  }

  it("accepts a fully valid payload", () => {
    expect(joinFormSchema.safeParse(validBase).success).toBe(true)
  })

  it("rejects an invalid email format", () => {
    const result = joinFormSchema.safeParse({
      ...validBase,
      email: "not-an-email",
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "email")?.message
    ).toBe("please enter a valid email address")
  })

  it("accepts more than 3 workfields at the schema level (caps are db-driven via checkCatalogLimits)", () => {
    const result = joinFormSchema.safeParse({
      ...validBase,
      workfields: ["dj", "producer", "vocalist", "engineer"],
    })
    expect(result.success).toBe(true)
  })

  it("rejects gdprConsent false", () => {
    const result = joinFormSchema.safeParse({
      ...validBase,
      gdprConsent: false,
    })
    expect(result.success).toBe(false)
  })

  it("requires genderDetail when genderQuestion is 'no'", () => {
    const result = joinFormSchema.safeParse({
      ...validBase,
      genderQuestion: "no",
      genderDetail: "",
    })
    expect(result.success).toBe(false)
    expect(result.error?.issues.map((i) => i.path[0])).toContain("genderDetail")
  })
})

describe("joinStep1Schema", () => {
  it("accepts when both checkboxes are confirmed", () => {
    expect(
      joinStep1Schema.safeParse({
        acceptedFAQ: true,
        acceptedCodeOfConduct: true,
      }).success
    ).toBe(true)
  })

  it("rejects when the FAQ checkbox is unconfirmed", () => {
    const result = joinStep1Schema.safeParse({
      acceptedFAQ: false,
      acceptedCodeOfConduct: true,
    })
    expect(result.success).toBe(false)
  })

  it("rejects when the code of conduct checkbox is unconfirmed", () => {
    const result = joinStep1Schema.safeParse({
      acceptedFAQ: true,
      acceptedCodeOfConduct: false,
    })
    expect(result.success).toBe(false)
  })
})

describe("feedbackFormSchema", () => {
  const valid = {
    name: "Jean",
    email: "test@example.com",
    subject: "Hello",
    message: "This is a message with enough characters.",
  }

  it("accepts a valid payload", () => {
    expect(feedbackFormSchema.safeParse(valid).success).toBe(true)
  })

  it("rejects an empty name", () => {
    const result = feedbackFormSchema.safeParse({ ...valid, name: "" })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "name")?.message
    ).toBe("please enter your name")
  })

  it("rejects a name over 50 characters", () => {
    const result = feedbackFormSchema.safeParse({
      ...valid,
      name: "a".repeat(51),
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "name")?.message
    ).toBe("the maximum length is 50 characters")
  })

  it("rejects an invalid email", () => {
    expect(
      feedbackFormSchema.safeParse({ ...valid, email: "nope" }).success
    ).toBe(false)
  })

  it("rejects an empty subject", () => {
    const result = feedbackFormSchema.safeParse({ ...valid, subject: "" })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "subject")?.message
    ).toBe("please enter a subject")
  })

  it("rejects a subject over 200 characters", () => {
    const result = feedbackFormSchema.safeParse({
      ...valid,
      subject: "a".repeat(201),
    })
    expect(result.success).toBe(false)
  })

  it("rejects a message shorter than 10 characters", () => {
    const result = feedbackFormSchema.safeParse({ ...valid, message: "short" })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "message")?.message
    ).toBe("please enter a message with at least 10 characters")
  })
})

describe("changePasswordSchema", () => {
  const valid = {
    currentPassword: "12345678",
    newPassword: "abcdefgh",
    confirmPassword: "abcdefgh",
  }

  it("accepts matching passwords", () => {
    expect(changePasswordSchema.safeParse(valid).success).toBe(true)
  })

  it("rejects a mismatched confirmation", () => {
    const result = changePasswordSchema.safeParse({
      ...valid,
      confirmPassword: "different",
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "confirmPassword")?.message
    ).toBe("passwords don't match")
  })

  it("rejects a new password shorter than 8 characters", () => {
    const result = changePasswordSchema.safeParse({
      ...valid,
      newPassword: "short",
      confirmPassword: "short",
    })
    expect(result.success).toBe(false)
  })

  it("rejects an empty currentPassword", () => {
    const result = changePasswordSchema.safeParse({
      ...valid,
      currentPassword: "",
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "currentPassword")?.message
    ).toBe("please fill out this field")
  })
})

describe("createAccountSchema", () => {
  const valid = {
    token: "abc",
    firstName: "Jean",
    lastName: "Doe",
    nickname: null,
    displayName: "JD",
    password: "abcdefgh",
    confirmPassword: "abcdefgh",
    locations: [{ geoId: "360630", name: "Cairo" }],
    workfields: ["dj"],
    genres: null,
    disclose: {
      email: "public",
      firstName: "public",
      lastName: "public",
      nickname: "public",
    },
  }

  it("accepts a valid payload", () => {
    expect(createAccountSchema.safeParse(valid).success).toBe(true)
  })

  it("rejects a mismatched password confirmation", () => {
    const result = createAccountSchema.safeParse({
      ...valid,
      confirmPassword: "different",
    })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "confirmPassword")?.message
    ).toBe("passwords don't match")
  })

  it("rejects a missing displayName", () => {
    const result = createAccountSchema.safeParse({
      ...valid,
      displayName: "",
    })
    expect(result.success).toBe(false)
  })
})

describe("discloseLevelSchema", () => {
  // the form speaks camelCase, the members table column is snake_case
  it("transforms 'firstName' to the 'first_name' column name", () => {
    const result = discloseLevelSchema.safeParse({
      name: "firstName",
      value: "public",
    })
    expect(result.success).toBe(true)
    expect(result.data?.name).toBe("first_name")
  })

  it("leaves 'email' unchanged", () => {
    const result = discloseLevelSchema.safeParse({
      name: "email",
      value: "members",
    })
    expect(result.success).toBe(true)
    expect(result.data?.name).toBe("email")
  })

  it("rejects an unknown field name", () => {
    expect(
      discloseLevelSchema.safeParse({ name: "unknown", value: "public" })
        .success
    ).toBe(false)
  })

  it("rejects an unknown disclosure value", () => {
    expect(
      discloseLevelSchema.safeParse({ name: "email", value: "everyone" })
        .success
    ).toBe(false)
  })
})

describe("inviteAdminOnlySchema", () => {
  const valid = {
    email: "admin@example.com",
    firstName: "Jean",
    lastName: "Doe",
    adminStatus: "admin",
  }

  it("accepts a valid payload", () => {
    expect(inviteAdminOnlySchema.safeParse(valid).success).toBe(true)
  })

  it("rejects an invalid adminStatus", () => {
    const result = inviteAdminOnlySchema.safeParse({
      ...valid,
      adminStatus: "superuser",
    })
    expect(result.success).toBe(false)
  })

  it("rejects a missing email", () => {
    const result = inviteAdminOnlySchema.safeParse({ ...valid, email: "" })
    expect(result.success).toBe(false)
    expect(
      result.error?.issues.find((i) => i.path[0] === "email")?.message
    ).toBe("please enter an email address")
  })
})

describe("inviteCreateAccountSchema", () => {
  const valid = {
    token: "abc",
    firstName: "Jean",
    lastName: "Doe",
    displayName: "JD",
    nickname: null,
    locations: [{ geoId: "360630", name: "Cairo" }],
    workfields: ["dj"],
    website: "",
    password: "abcdefgh",
    confirmPassword: "abcdefgh",
    gdprConsent: true,
  }

  it("accepts a valid payload with an empty website", () => {
    expect(inviteCreateAccountSchema.safeParse(valid).success).toBe(true)
  })

  it("accepts a valid website url", () => {
    expect(
      inviteCreateAccountSchema.safeParse({
        ...valid,
        website: "https://example.com",
      }).success
    ).toBe(true)
  })

  it("rejects a mismatched password confirmation", () => {
    const result = inviteCreateAccountSchema.safeParse({
      ...valid,
      confirmPassword: "different",
    })
    expect(result.success).toBe(false)
  })

  it("rejects gdprConsent false", () => {
    expect(
      inviteCreateAccountSchema.safeParse({ ...valid, gdprConsent: false })
        .success
    ).toBe(false)
  })
})

// ---------------------------------------------------------------------------
// catalogLimits.ts — checkCatalogLimits (db-driven caps, replacing the old
// hard-coded zod maximums)
// ---------------------------------------------------------------------------

describe("checkCatalogLimits", () => {
  const limits = {
    aliases: 3,
    bands: 3,
    affiliations: 3,
    links: 10,
    booking_contacts: 3,
    work_fields: 3,
    genres: 5,
    locations: 3,
    join_work_fields: 3,
  }

  it("returns no errors at or below the limits", () => {
    expect(
      checkCatalogLimits(
        { locations: [1, 2, 3], workfields: ["a", "b", "c"] },
        limits
      )
    ).toEqual({})
  })

  it("flags locations over the limit", () => {
    const errors = checkCatalogLimits({ locations: [1, 2, 3, 4] }, limits)
    expect(errors.locations?.[0]).toContain("maximum of 3 location")
    expect(errors.locations?.[0]).toContain("remove 1")
  })

  it("flags workfields over the limit", () => {
    const errors = checkCatalogLimits(
      { workfields: ["dj", "producer", "vocalist", "engineer"] },
      limits
    )
    expect(errors.workfields?.[0]).toContain("maximum of 3 work field")
  })
})

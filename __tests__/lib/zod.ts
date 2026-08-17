import { describe, expect, it } from "@jest/globals"
import {
  changePasswordSchema,
  memberProfileSettingsSchema,
  signInSchema,
  joinFormSchema,
} from "@/lib/validation/schemas"

describe("memberProfileSettingsSchema", () => {
  it("should validate a valid form data", () => {
    const data = {
      first_name: "Jean",
      last_name: "Doe",
      nickname: "JD",
      pronouns: "she/her",
      blurb: "I am a musician",
      aliases: ["Jean Doe"],
      bands: ["The Band"],
      locations: [
        { geo_id: "360630", name: "Cairo" },
        { geo_id: "344979", name: "Addis Ababa" },
      ],
      workfields: ["guitar", "vocals"],
      genres: ["rock", "pop"],
      affiliations: [
        { name: "Musician Association", url: null },
        { name: "Rhythm Collective", url: "https://example.org" },
      ],
      booking: null,
      links: [{ url: "https://www.example.com", service: "website" }],
      phone: "+123 456 7890",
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
    const result = memberProfileSettingsSchema.safeParse(data)
    expect(result.success).toBe(true)
  })

  it("should accept null values", () => {
    const data = {
      first_name: "Iris",
      last_name: "Rheinsberg",
      nickname: "I",
      phone: null,
      pronouns: "she/her",
      blurb: "",
      special_gender: true,
      gender_explain: null,
      locations: [{ name: "salzburg", geo_id: "2766824" }],
      aliases: null,
      bands: null,
      affiliations: null,
      booking: null,
      links: [
        {
          url: "https://seasplash-festival.com/en/artist/2017/beatroot/",
          service: "web",
        },
      ],
      workfields: ["dj"],
      genres: ["dub", "hip hop", "reggae"],
      disclose: {
        email: "public",
        firstName: "private",
        lastName: "private",
        phone: "members",
        pronouns: "members",
        blurb: "members",
        nickname: "private",
      },
    }
    const result = memberProfileSettingsSchema.safeParse(data)
    expect(result.data?.bands).toBeNull()
  })

  it("should accept a booking contact without a name and store it as null", () => {
    const data = {
      first_name: "Jean",
      last_name: "Doe",
      nickname: "JD",
      pronouns: "she/her",
      blurb: "I am a musician",
      aliases: null,
      bands: null,
      locations: [{ geo_id: "360630", name: "Cairo" }],
      workfields: ["guitar"],
      genres: null,
      affiliations: null,
      booking: [
        {
          region: "europe",
          name: "",
          email: "booking@example.com",
          web_link: null,
          phone: null,
        },
      ],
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
    const result = memberProfileSettingsSchema.safeParse(data)
    expect(result.success).toBe(true)
    // the database rejects an empty name, so it must be null, not ""
    expect(result.data?.booking?.[0].name).toBeNull()
  })

  it("should reject an invalid booking email and null an empty one", () => {
    const withBookingEmail = (
      email: string,
      webLink: string | null = null
    ) => ({
      first_name: "Jean",
      last_name: "Doe",
      nickname: "JD",
      pronouns: "she/her",
      blurb: "I am a musician",
      aliases: null,
      bands: null,
      locations: [{ geo_id: "360630", name: "Cairo" }],
      workfields: ["guitar"],
      genres: null,
      affiliations: null,
      booking: [
        {
          region: null,
          name: "the agency",
          email,
          web_link: webLink,
          phone: null,
        },
      ],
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
    })

    // an invalid address must keep the form invalid, otherwise the save button
    // activates and the address only fails on the database mail domain
    expect(
      memberProfileSettingsSchema.safeParse(withBookingEmail("sus@")).success
    ).toBe(false)

    const valid = memberProfileSettingsSchema.safeParse(
      withBookingEmail("sus@example.com")
    )
    expect(valid.success).toBe(true)
    expect(valid.data?.booking?.[0].email).toBe("sus@example.com")

    // empty is allowed as long as the group still has another contact value
    const empty = memberProfileSettingsSchema.safeParse(
      withBookingEmail("", "https://booking.example.com")
    )
    expect(empty.success).toBe(true)
    expect(empty.data?.booking?.[0].email).toBeNull()
  })

  it("should reject a booking contact without any contact value", () => {
    const withBooking = (booking: {
      region: string | null
      name: string
      email: string | null
      web_link: string | null
      phone: string | null
    }) => ({
      first_name: "Jean",
      last_name: "Doe",
      nickname: "JD",
      pronouns: "she/her",
      blurb: "I am a musician",
      aliases: null,
      bands: null,
      locations: [{ geo_id: "360630", name: "Cairo" }],
      workfields: ["guitar"],
      genres: null,
      affiliations: null,
      booking: [booking],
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
    })

    // a name alone would be dropped before the insert and the member would
    // believe the contact was saved, so the form has to stay invalid
    const nameOnly = memberProfileSettingsSchema.safeParse(
      withBooking({
        region: null,
        name: "the agency",
        email: null,
        web_link: null,
        phone: null,
      })
    )
    expect(nameOnly.success).toBe(false)
    expect(nameOnly.error?.issues[0]?.message).toBe(
      "please enter a booking email, phone or web link"
    )

    // same for a region on its own
    const regionOnly = memberProfileSettingsSchema.safeParse(
      withBooking({
        region: "europe",
        name: "",
        email: null,
        web_link: null,
        phone: null,
      })
    )
    expect(regionOnly.success).toBe(false)

    // with a phone number the same group is fine
    const withPhone = memberProfileSettingsSchema.safeParse(
      withBooking({
        region: null,
        name: "the agency",
        email: null,
        web_link: null,
        phone: "+43 660 1234567",
      })
    )
    expect(withPhone.success).toBe(true)
  })
})

describe("signInSchema", () => {
  it("should validate a valid email", () => {
    const data = {
      email: "test@example.com",
      password: "password123",
    }
    const result = signInSchema.safeParse(data)
    expect(result.success).toBe(true)
  })

  it("if it is enclosed with whitespaces, it should be trimmed", () => {
    const data = {
      email: " test@example.com ",
      password: "password123",
    }
    const result = signInSchema.safeParse(data)
    expect(result.success).toBe(true)
    expect(result.data?.email).toBe("test@example.com")
  })
})

describe("changePasswordSchema", () => {
  it("should have a matching confirmation", () => {
    const data = {
      currentPassword: "12345678",
      newPassword: "12345678",
      confirmPassword: "12345678",
    }
    const result = changePasswordSchema.safeParse(data)
    expect(result.success).toBe(true)
  })
})

describe("joinFormSchema", () => {
  it("should report no error, with gender question set to 'yes', without a gender explanation", () => {
    const data = {
      email: "",
      first_name: "",
      last_name: "",
      artistName: "",
      website: "",
      workfields: ["dj"],
      joinMotive: "",
      genderQuestion: "yes",
      genderDetail: "",
      mailingList: false,
      gdprConsent: false,
    }
    const result = joinFormSchema.safeParse(data)
    expect(result.error?.issues.map((i) => i.path[0])).not.toContain(
      "genderDetail"
    )
  })

  it("should report an error, when gender question is 'no' without any gender explanation", () => {
    const data = {
      email: "",
      first_name: "",
      last_name: "",
      artistName: "",
      website: "",
      workfields: ["dj"],
      joinMotive: "",
      genderQuestion: "no",
      genderDetail: "",
      mailingList: false,
      gdprConsent: false,
    }
    const result = joinFormSchema.safeParse(data)
    expect(result.error?.issues.map((i) => i.path[0])).toContain("genderDetail")
  })
})

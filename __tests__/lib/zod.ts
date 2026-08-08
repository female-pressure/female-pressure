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

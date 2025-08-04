import { describe, expect, it } from "@jest/globals"
import { memberProfileSettingsSchema, signInSchema } from "../../src/lib/zod"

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
      affiliations: ["Musician Association"],
      booking: null,
      links: [{ url: "https://www.example.com", service: "website" }],
      phone: "1234567890",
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
      first_name: "Isabel",
      last_name: "Ruhland",
      nickname: "Isa",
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
          url: "https://seasplash-festival.com/en/artist/2017/selectress-beatroot/",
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

  it("if it was input with enclosing whitespaces, it should be trimmed", () => {
    const data = {
      email: " test@example.com ",
      password: "password123",
    }
    const result = signInSchema.safeParse(data)
    expect(result.success).toBe(true)
    expect(result.data?.email).toBe("test@example.com")
  })
})

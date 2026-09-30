import { afterAll, beforeAll, describe, expect, it, jest } from "@jest/globals"
import {
  adminMemberProfileSchema,
  buildAdminProfileSchema,
  changePasswordSchema,
  createAccountSchema,
  memberProfileSettingsSchema,
  signInSchema,
  joinFormSchema,
  yearDeceasedSchema,
} from "@/lib/validation/schemas"
import {
  databaseErrorMessage,
  describeDatabaseError,
  outlinedFields,
  refusedColumns,
  refusedRows,
  showsOnItsField,
} from "@/lib/validation/databaseErrors"
import {
  ambiguousEmailError,
  ambiguousPhoneNumberError,
  ambiguousUrlError,
  credentialsInUrlError,
  invalidEmailError,
  invalidPhoneNumberError,
  invalidUrlError,
  linkDomainTooLongError,
  multipleFragmentsError,
} from "@/lib/validation/errorMessages"
import {
  decodeWebLink,
  emailAddressValidator,
  firstYearDeceased,
  latestYearDeceased,
  matchesLinkDomain,
  normalizeWebLink,
  urlKey,
  urlValidator,
  normalizePhone,
  optionalEmailAddressValidator,
  yearDeceasedError,
} from "@/lib/validation/validators"

describe("memberProfileSettingsSchema", () => {
  it("should validate a valid form data", () => {
    const data = {
      firstName: "Jean",
      lastName: "Doe",
      nickname: "JD",
      pronouns: "she/her",
      blurb: "I am a musician",
      aliases: ["Jean Doe"],
      bands: ["The Band"],
      locations: [
        { geoId: "360630", name: "Cairo" },
        { geoId: "344979", name: "Addis Ababa" },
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
      firstName: "Iris",
      lastName: "Rheinsberg",
      nickname: "I",
      phone: null,
      pronouns: "she/her",
      blurb: "",
      specialGender: true,
      genderExplain: null,
      locations: [{ name: "salzburg", geoId: "2766824" }],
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
      firstName: "Jean",
      lastName: "Doe",
      nickname: "JD",
      pronouns: "she/her",
      blurb: "I am a musician",
      aliases: null,
      bands: null,
      locations: [{ geoId: "360630", name: "Cairo" }],
      workfields: ["guitar"],
      genres: null,
      affiliations: null,
      booking: [
        {
          region: "europe",
          name: "",
          email: "booking@example.com",
          webLink: null,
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
      firstName: "Jean",
      lastName: "Doe",
      nickname: "JD",
      pronouns: "she/her",
      blurb: "I am a musician",
      aliases: null,
      bands: null,
      locations: [{ geoId: "360630", name: "Cairo" }],
      workfields: ["guitar"],
      genres: null,
      affiliations: null,
      booking: [
        {
          region: null,
          name: "the agency",
          email,
          webLink: webLink,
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
      webLink: string | null
      phone: string | null
    }) => ({
      firstName: "Jean",
      lastName: "Doe",
      nickname: "JD",
      pronouns: "she/her",
      blurb: "I am a musician",
      aliases: null,
      bands: null,
      locations: [{ geoId: "360630", name: "Cairo" }],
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
        webLink: null,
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
        webLink: null,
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
        webLink: null,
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
      firstName: "",
      lastName: "",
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
      firstName: "",
      lastName: "",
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

describe("phoneValidator", () => {
  const parse = (value: string) =>
    memberProfileSettingsSchema.shape.phone.safeParse(value)

  // these mirror the tel_check constraint on the fp_admin.tel domain. if one of
  // them starts failing, the app and the database have drifted apart again.
  it.each([
    ["+43 664 1234567", "spaces between groups"],
    ["+1-212-5551234", "hyphens between groups"],
    ["+43 664-1234567", "a mix of both"],
    ["+431234567", "no separators at all"],
    ["+12345678", "the 8 digit lower bound"],
    ["+123456789012345", "the 15 digit upper bound"],
  ])("accepts %s (%s)", (value) => {
    expect(parse(value).success).toBe(true)
  })

  it.each([
    ["+ 43 664 1234567", "a space between the + and the country code"],
    ["+43  664 1234567", "two spaces in a row"],
    ["+43 664 1234567 ", "a trailing space"],
    ["+43--664 1234567", "two hyphens in a row"],
    ["0043 664 1234567", "no leading +"],
    ["+1234567", "only 7 digits"],
    ["+1234567890123456", "16 digits"],
    ["+43 (664) 1234567", "brackets"],
  ])("rejects %s (%s)", (value) => {
    expect(parse(value).success).toBe(false)
  })

  it("treats an empty value as no phone number", () => {
    expect(parse("").success).toBe(true)
  })
})

describe("normalizePhone", () => {
  it("removes a space between the + and the country code", () => {
    expect(normalizePhone("+ 43 664 1234567")).toBe("+43 664 1234567")
  })

  it("collapses repeated spaces and trims", () => {
    expect(normalizePhone("  +43   664  1234567 ")).toBe("+43 664 1234567")
  })

  it("leaves spacing around a hyphen alone, because there is no obvious repair", () => {
    expect(normalizePhone("+43 - 664 1234567")).toBe("+43 - 664 1234567")
  })

  // pasted numbers carry these; nobody types them. between digits they can only
  // ever have meant a hyphen, and fp_admin.tel accepts none of them.
  it.each([
    ["\u2010", "hyphen U+2010"],
    ["\u2011", "non-breaking hyphen"],
    ["\u2012", "figure dash"],
    ["\u2013", "en dash"],
    ["\u2014", "em dash"],
    ["\u2015", "horizontal bar"],
    ["\u2212", "minus sign"],
  ])("folds %s (%s) to a plain hyphen", (char) => {
    expect(normalizePhone(`+43${char}664${char}1234567`)).toBe(
      "+43-664-1234567"
    )
  })

  it("strips the soft hyphen, which is invisible on screen", () => {
    expect(normalizePhone("+43\u00AD664 1234567")).toBe("+43664 1234567")
  })

  it("collapses a non-breaking space like any other space", () => {
    expect(normalizePhone("+43\u00A0664 1234567")).toBe("+43 664 1234567")
  })

  it("repairs a pasted number end to end", () => {
    const pasted = "+\u00A043\u2013664\u20131234567"
    expect(normalizePhone(pasted)).toBe("+43-664-1234567")
    expect(
      memberProfileSettingsSchema.shape.phone.safeParse(normalizePhone(pasted))
        .success
    ).toBe(true)
  })
})

describe("memberProfileSettingsSchema lastName", () => {
  // ~160 legacy members have no last name and are expected to add one, so the
  // schema keeps it required
  it("rejects a missing last name", () => {
    expect(
      memberProfileSettingsSchema.shape.lastName.safeParse(null).success
    ).toBe(false)
    expect(
      memberProfileSettingsSchema.shape.lastName.safeParse("").success
    ).toBe(false)
  })

  it("accepts a last name", () => {
    expect(
      memberProfileSettingsSchema.shape.lastName.safeParse("Doe").success
    ).toBe(true)
  })
})

describe("emailAddressValidator", () => {
  const parse = (value: string) => emailAddressValidator.safeParse(value)

  it.each([
    "jane@example.com",
    "a+tag@example.com",
    "jean-luc.picard@example.co.uk",
    "first_last@sub.example.org",
    "UPPER@Example.COM",
  ])("accepts %s", (value) => {
    expect(parse(value).success).toBe(true)
  })

  // mirrors mail_check1 on fp_admin.mail: if one starts passing, the app is
  // looser than the database and the address fails on write
  it.each([
    ["user@example-.com", "a trailing hyphen in a domain label"],
    ["user@-example.com", "a leading hyphen in a domain label"],
    ["user..name@example.com", "two dots in a row"],
    [".user@example.com", "a leading dot"],
    ["user.@example.com", "a trailing dot"],
    ["user@localhost", "no dot in the domain"],
    ["user@example.c", "a one-character tld"],
    ["a@b.c", "a domain shorter than 4 characters"],
    ["first!last@example.com", "an atext character neither validator allows"],
    [`${"x".repeat(65)}@example.com`, "a 65 octet local part"],
  ])("rejects %s (%s)", (value) => {
    expect(parse(value).success).toBe(false)
  })

  // the domain was widened on 2026-08-29 to allow both. kept as named cases
  // because they are what the RFCs require and what it used to refuse.
  it("accepts an apostrophe (RFC 5322 atext)", () => {
    expect(parse("o'brien@example.com").success).toBe(true)
    expect(parse("d'angelo.rec@sub.example.co.uk").success).toBe(true)
  })

  it("requires at least two characters in the tld", () => {
    expect(parse("user@example.c").success).toBe(false)
    expect(parse("user@example.de").success).toBe(true)
  })

  it("accepts a 64 octet local part, refuses 65 (RFC 5321 4.5.3.1.1)", () => {
    expect(parse(`${"x".repeat(64)}@example.com`).success).toBe(true)
    expect(parse(`${"x".repeat(65)}@example.com`).success).toBe(false)
  })

  // zod's .email() refused all of these: its tld rule allows letters only,
  // and punycoded idn tlds carry digits. user@example.c0m is the same rule from
  // the other side — a typo accepted deliberately, since refusing it refuses
  // the idn tlds too and a typo'd address never becomes an account
  it.each([
    ["user@example.xn--p1ai", "punycoded .rf"],
    ["user@example.xn--fiqs8s", "punycoded .zhongguo"],
    ["user@xn--mnchen-3ya.de", "punycoded host label"],
    ["user@example.c0m", "a digit in the tld, as the domain allows"],
  ])("accepts %s (%s)", (value) => {
    expect(parse(value).success).toBe(true)
  })

  it("bounds the whole address at 254 (RFC 5321 4.5.3.1.3)", () => {
    expect(parse(`${"x".repeat(64)}@${"a".repeat(60)}.com`).success).toBe(true)
    expect(parse(`${"x".repeat(64)}@${"a".repeat(240)}.com`).success).toBe(
      false
    )
  })
})

describe("booking contact email", () => {
  // optionalEmailAddressValidator has to keep delegating: names.email is the
  // same fp_admin.mail domain as members.email
  const parse = (value: string | null) =>
    optionalEmailAddressValidator.safeParse(value)

  it("accepts an empty contact, since a booking may use a link or phone", () => {
    expect(parse(null).success).toBe(true)
    expect(parse("").success).toBe(true)
  })

  it("applies the same rules as the account email field", () => {
    expect(parse("jane@example.com").success).toBe(true)
    expect(parse("user@example-.com").success).toBe(false)
    expect(parse("o'brien@example.com").success).toBe(true)
    expect(parse(`${"x".repeat(65)}@example.com`).success).toBe(false)
  })
})

describe("memberProfileSettingsSchema pronouns", () => {
  // mirrors members.pronouns: character varying(40) plus members_pronouns_check
  const parse = (value: string) =>
    memberProfileSettingsSchema.shape.pronouns.safeParse(value)

  it("accepts a catalog-sized value", () => {
    expect(parse("she/her").success).toBe(true)
  })

  it("caps at 40 characters, matching the column", () => {
    expect(parse("x".repeat(40)).success).toBe(true)
    expect(parse("x".repeat(41)).success).toBe(false)
  })

  it("trims, so the value can never fail the TRIM check", () => {
    const result = parse("  she/her  ")
    expect(result.success).toBe(true)
    expect(result.data).toBe("she/her")
  })
})

describe("adminMemberProfileSchema lastName", () => {
  // an admin must be able to fix a link on a legacy profile without inventing
  // a last name; the database requires one on INSERT only
  it("accepts a missing last name in the admin panel", () => {
    expect(
      adminMemberProfileSchema.shape.lastName.safeParse(null).success
    ).toBe(true)
    expect(adminMemberProfileSchema.shape.lastName.safeParse("").success).toBe(
      true
    )
  })

  it("still requires one in the member's own form", () => {
    expect(
      memberProfileSettingsSchema.shape.lastName.safeParse(null).success
    ).toBe(false)
    expect(
      memberProfileSettingsSchema.shape.lastName.safeParse("").success
    ).toBe(false)
  })
})

describe("buildAdminProfileSchema", () => {
  // a never-recorded last name may stay empty, an existing one must not be
  // removable — the database checks on INSERT only, so this is the app's guard
  it("accepts a missing last name when the member never had one", () => {
    const schema = buildAdminProfileSchema(false, true)
    expect(schema.shape.lastName.safeParse(null).success).toBe(true)
    expect(schema.shape.lastName.safeParse("").success).toBe(true)
  })

  it("refuses to clear a last name the member has", () => {
    const schema = buildAdminProfileSchema(false, false)
    expect(schema.shape.lastName.safeParse(null).success).toBe(false)
    expect(schema.shape.lastName.safeParse("").success).toBe(false)
    expect(schema.shape.lastName.safeParse("Doe").success).toBe(true)
  })

  it("applies the same rule to admin_only members", () => {
    expect(
      buildAdminProfileSchema(true, true).shape.lastName.safeParse(null).success
    ).toBe(true)
    expect(
      buildAdminProfileSchema(true, false).shape.lastName.safeParse(null)
        .success
    ).toBe(false)
  })
})

describe("decodeWebLink", () => {
  // what fp_admin.link expects: RFC 3986 reserved characters may stay encoded,
  // everything else is stored decoded. decodeURI uses RFC 2396's older set and
  // decodes eight escapes the domain permits
  it.each([
    "%25",
    "%21",
    "%23",
    "%24",
    "%26",
    "%27",
    "%28",
    "%29",
    "%2A",
    "%2B",
    "%2C",
    "%2F",
    "%3A",
    "%3B",
    "%3D",
    "%3F",
    "%40",
    "%5B",
    "%5D",
  ])("keeps the reserved escape %s", (escape) => {
    expect(decodeWebLink(`https://example.com/a${escape}b`)).toBe(
      `https://example.com/a${escape}b`
    )
  })

  it("decodes everything else", () => {
    expect(decodeWebLink("https://example.com/a%20b")).toBe(
      "https://example.com/a b"
    )
  })

  it("decodes a multi-byte sequence as one character", () => {
    expect(decodeWebLink("https://example.com/%C3%BCber")).toBe(
      "https://example.com/über"
    )
  })

  it("handles a run mixing preserved and decodable escapes", () => {
    expect(decodeWebLink("https://example.com/%C3%BC%5B%20%5D")).toBe(
      "https://example.com/ü%5B %5D"
    )
  })

  it("leaves a malformed escape alone rather than throwing", () => {
    expect(decodeWebLink("https://example.com/%E0%A4%A")).toBe(
      "https://example.com/%E0%A4%A"
    )
  })

  it("is unchanged for a url with nothing to decode", () => {
    expect(decodeWebLink("https://example.com/x?q=a&b=c")).toBe(
      "https://example.com/x?q=a&b=c"
    )
  })
})

describe("urls the link domain would refuse", () => {
  // repaired on blur, because there is exactly one thing the member meant
  it.each([
    ["https://example.com/path[1]", "https://example.com/path%5B1%5D"],
    ["https://example.com/100%", "https://example.com/100%25"],
    ["https://example.com/a[b]c", "https://example.com/a%5Bb%5Dc"],
  ])("encodes %s on blur", (typed, stored) => {
    expect(normalizeWebLink(typed)).toBe(stored)
  })

  it("keeps a reserved escape, and decodes one the database would not store", () => {
    // %2F is reserved — decoding it would turn data into a path separator; %20
    // is not, and the write path decodes it, so the field shows the space
    expect(normalizeWebLink("https://example.com/a%2Fb")).toBe(
      "https://example.com/a%2Fb"
    )
    expect(normalizeWebLink("https://example.com/a%20b")).toBe(
      "https://example.com/a b"
    )
  })

  // not repairable: which # starts the fragment is the member's choice
  it("refuses a second # with a message naming it", () => {
    const result = urlValidator.safeParse("https://example.com/#a#b")
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(multipleFragmentsError)
  })

  // what is stored has to survive decoding and still satisfy the domain
  it.each([
    "https://example.com/path[1]",
    "https://example.com/100%",
    "https://example.com/a b",
    "https://example.com/über",
    "https://example.com/x?q=a&b=c",
  ])("%s survives blur, validation and decoding", (typed) => {
    // what the field shows is now what gets written, so this is the one value
    // that has to survive both the schema and the domain.
    const stored = normalizeWebLink(typed)
    expect(urlValidator.safeParse(stored).success).toBe(true)
    const linkCheck2 =
      /([\][]|%(?!(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F))|#[^#]*#)/i
    expect(linkCheck2.test(stored)).toBe(false)
  })
})

describe("describeDatabaseError", () => {
  const pgError = (code: string, dataType?: string) =>
    Object.assign(
      new Error(
        'value for domain fp_admin.link violates check constraint "link_check2_percentdecode"'
      ),
      { code, dataType }
    )

  // every case here logs by design, so the output is expected; silenced for
  // this block only, so noise elsewhere still shows up
  beforeAll(() => {
    jest.spyOn(console, "error").mockImplementation(() => {})
  })

  afterAll(() => {
    jest.restoreAllMocks()
  })

  // the whole point: postgres's own text names schemas, domains and constraints
  // and must never reach the page
  it("never returns the raw postgres message", () => {
    const result = describeDatabaseError(pgError("23514", "link"))
    expect(JSON.stringify(result)).not.toContain("fp_admin")
    expect(JSON.stringify(result)).not.toContain("constraint")
  })

  it.each([
    ["tel", "phone", invalidPhoneNumberError],
    ["mail", "email", invalidEmailError],
  ])("maps the %s domain to the %s field", (domain, field, message) => {
    expect(describeDatabaseError(pgError("23514", domain))).toEqual({
      errors: { [field]: [message] },
    })
  })

  // the form shape decides: a form without the field has nothing to mark
  it("falls back when the form does not have the domain's field", () => {
    const result = describeDatabaseError(pgError("23514", "tel"), [], {
      firstName: true,
    })
    expect("error" in result && result.error).toMatch(
      /^your changes could not be saved because of an unexpected error \[code [A-Z2-9]{6}]$/
    )
  })

  // the fallback carries a reference the member can quote, logged beside the raw
  // error so a screenshot is enough to find the failure in the server log
  const withCode =
    /^your changes could not be saved because of an unexpected error \[code [A-Z2-9]{6}]$/

  it.each([
    ["an unknown domain", pgError("23514", "something_else")],
    // every link column is written through update_settings, where the caller
    // names the field, so the link domain has none to map to here
    ["the link domain", pgError("23514", "link")],
    ["any other error code", pgError("23505", "mail")],
    ["something that is not a postgres error", new Error("boom")],
    ["something that is not an error at all", "boom"],
  ])("falls back with a reference for %s", (_label, error) => {
    const result = describeDatabaseError(error)
    expect("error" in result && result.error).toMatch(withCode)
  })

  // a failure the member can't fix still outlines the field it was about,
  // with no second message under it
  it("outlines the given fields beside the reference", () => {
    const result = describeDatabaseError(new Error("boom"), ["firstName"])
    expect("error" in result && result.error).toMatch(withCode)
    expect(result.errors).toEqual({ firstName: [] })
  })

  it("keeps a domain violation's own message and ignores the fields", () => {
    expect(
      describeDatabaseError(pgError("23514", "tel"), ["firstName"])
    ).toEqual({ errors: { phone: [invalidPhoneNumberError] } })
  })

  it("gives a different reference each time", () => {
    const first = describeDatabaseError(new Error("boom"))
    const second = describeDatabaseError(new Error("boom"))
    expect("error" in first && first.error).not.toBe(
      "error" in second && second.error
    )
  })

  it("uses no characters that are misread when copied by hand", () => {
    const result = describeDatabaseError(new Error("boom"))
    const code = ("error" in result ? result.error : "").match(
      /\[code ([^\]]+)]/
    )?.[1]
    expect(code).not.toMatch(/[ILO01]/)
  })
})

describe("databaseErrorMessage", () => {
  const pgError = (code: string, dataType?: string) =>
    Object.assign(
      new Error(
        'value for domain fp_admin.link violates check constraint "link_check2_percentdecode"'
      ),
      { code, dataType }
    )

  beforeAll(() => {
    jest.spyOn(console, "error").mockImplementation(() => {})
  })

  afterAll(() => {
    jest.restoreAllMocks()
  })

  // the field comes from the caller here, so all three domains keep their
  // message - including link, which describeDatabaseError cannot place
  it.each([
    ["tel", invalidPhoneNumberError],
    ["mail", invalidEmailError],
    ["link", invalidUrlError],
  ])("keeps the %s domain's message", (domain, message) => {
    expect(databaseErrorMessage(pgError("23514", domain))).toBe(message)
  })

  // a write of several values - a group of web links, affiliations - cannot say
  // which one was refused, because the error carries no value
  it.each([
    ["tel", ambiguousPhoneNumberError],
    ["mail", ambiguousEmailError],
    ["link", ambiguousUrlError],
  ])("asks to check all of them for the %s domain", (domain, message) => {
    expect(databaseErrorMessage(pgError("23514", domain), true)).toBe(message)
  })

  it("falls back to a reference for anything else", () => {
    expect(databaseErrorMessage(new Error("boom"))).toMatch(
      /^your changes could not be saved because of an unexpected error \[code [A-Z2-9]{6}]$/
    )
  })
})

describe("outlinedFields", () => {
  const withFields = (...fields: string[]) =>
    Object.assign(new Error("failed"), { fields })
  const refused = (...fields: string[]) =>
    Object.assign(new Error(ambiguousUrlError), {
      fields,
      cause: Object.assign(new Error("domain"), {
        code: "23514",
        dataType: "link",
      }),
    })
  const shape = { aliases: [], links: [] }

  it("outlines each field an error names, with no message", () => {
    expect(
      outlinedFields([withFields("aliases"), withFields("links")], shape)
    ).toEqual({ aliases: [], links: [] })
  })

  // a refused value reads better under its field than in the flash
  it("carries the message of a refused value to its field", () => {
    expect(outlinedFields([refused("links")], shape)).toEqual({
      links: [ambiguousUrlError],
    })
    expect(showsOnItsField(refused("links"), shape)).toBe(true)
  })

  it("leaves the message to the flash for anything else", () => {
    expect(showsOnItsField(withFields("links"), shape)).toBe(false)
    expect(showsOnItsField(refused("memberId"), shape)).toBe(false)
  })

  it("keeps only the fields the form has", () => {
    expect(outlinedFields([withFields("memberId", "aliases")], shape)).toEqual({
      aliases: [],
    })
  })

  // undefined rather than {}, so a result without outlines keeps its shape
  it("is undefined when nothing can be outlined", () => {
    expect(
      outlinedFields([new Error("failed"), withFields("memberId")], shape)
    ).toBeUndefined()
  })
})

describe("outlinedFields for a max_watch cap", () => {
  const cap = (field: string, rows: number[], maximum: number) =>
    Object.assign(new Error("unsaved"), { fields: [field], rows, maximum })
  const shape = { workfields: [], links: [], website: [] }

  it("points to the marked entry and names the maximum", () => {
    expect(outlinedFields([cap("workfields", [3], 3)], shape)).toEqual({
      workfields: [
        "the marked entry can't be added, the maximum of 3 work fields is reached",
      ],
    })
  })

  it("uses the singular for a maximum of 1", () => {
    expect(outlinedFields([cap("links", [1], 1)], shape)).toEqual({
      links: [
        "the marked entry can't be added, the maximum of 1 link is reached",
      ],
    })
  })

  // no marked entry to point to, or no section to name
  it("only outlines without a single row or a known section", () => {
    expect(outlinedFields([cap("workfields", [], 3)], shape)).toEqual({
      workfields: [],
    })
    expect(outlinedFields([cap("website", [0], 1)], shape)).toEqual({
      website: [],
    })
  })
})

describe("outlinedFields for an update_members hint", () => {
  // wrapped as accountSetupErrors wraps it: the raise is the cause
  const raised = (hint: string, detail?: string) =>
    new Error("unsaved", {
      cause: Object.assign(new Error("raise"), { hint, detail }),
    })
  const join = joinFormSchema.shape
  const account = createAccountSchema.shape

  it("marks the field with the form's message for it left empty", () => {
    expect(
      outlinedFields([raised("no insert without first_name")], join)
    ).toEqual({ firstName: ["please provide your first name"] })
    expect(
      outlinedFields([raised("no create account without location")], account)
    ).toEqual({ locations: ["please add at least one location"] })
  })

  // an empty string is no boolean: the type error is skipped
  it("gives a checkbox its own message, not a type error", () => {
    expect(outlinedFields([raised("gdpr_consent missing")], join)).toEqual({
      gdprConsent: ["please agree to our privacy notice"],
    })
  })

  it("names the date of the slug waiting period when the raise sends it", () => {
    expect(
      outlinedFields(
        [
          raised(
            "slug waiting period not over",
            "blocked_until: 2026-12-01 14:03:00.149945+01"
          ),
        ],
        account
      )
    ).toEqual({
      displayName: [
        "the change would result in a different profile url. your profile url can't be changed until after 2026-12-01.",
      ],
    })
    expect(
      outlinedFields([raised("slug waiting period not over")], account)
    ).toEqual({
      displayName: [
        "the change would result in a different profile url, which can't be changed yet",
      ],
    })
  })

  it("marks the field the delete protection names", () => {
    expect(
      outlinedFields(
        [raised("no delete of last link")],
        memberProfileSettingsSchema.shape
      )
    ).toEqual({ links: ["please provide at least one link"] })
  })

  it("names the ending the test raise refuses", () => {
    expect(outlinedFields([raised("first_name wrong ending")], join)).toEqual({
      firstName: ["a first name can't end with 🤡💚🏆"],
    })
  })

  it("adds nothing for an unknown hint or a field the form lacks", () => {
    expect(outlinedFields([raised("something new")], join)).toBeUndefined()
    expect(
      outlinedFields([raised("no create account without location")], join)
    ).toBeUndefined()
  })
})

describe("refusedColumns", () => {
  const withColumns = (field: string, ...columns: string[]) =>
    Object.assign(new Error("failed"), { fields: [field], columns })
  const shape = { booking: [], affiliations: [], links: [] }

  // the group holds a web link, an email and a phone number per contact, so the
  // column is what says which of the three inputs to mark
  it("names the refused column in the form's own spelling", () => {
    expect(refusedColumns([withColumns("booking", "web_link")], shape)).toEqual(
      {
        booking: "webLink",
      }
    )
  })

  // names_check tests name, web_link, email, phone and region_project together:
  // the combination was wrong, and no single input is at fault
  it("says nothing when a constraint names several columns", () => {
    expect(
      refusedColumns([withColumns("booking", "name", "web_link")], shape)
    ).toBeUndefined()
  })

  it("keeps only the fields the form has", () => {
    expect(refusedColumns([withColumns("memberId", "web_link")], shape)).toBe(
      undefined
    )
  })

  it("is undefined when the database named no column", () => {
    expect(refusedColumns([withColumns("booking")], shape)).toBeUndefined()
    expect(refusedColumns([new Error("failed")], shape)).toBeUndefined()
  })
})

describe("links carrying credentials", () => {
  // https://female-pressure.net@evil.com/ reads as ours and goes to evil.com:
  // link_check1_auth_puny omits RFC 3986's userinfo, and the app does too
  it.each([
    "https://female-pressure.net@evil.com/",
    "https://user:pw@example.com/x",
    "http://anything@example.com",
  ])("refuses %s", (value) => {
    const result = urlValidator.safeParse(value)
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(credentialsInUrlError)
  })

  it("still accepts an @ after the domain", () => {
    expect(
      urlValidator.safeParse("https://example.com/@artistname").success
    ).toBe(true)
    expect(
      urlValidator.safeParse("https://example.com/x?to=a@b.com").success
    ).toBe(true)
  })
})

// matchesLinkDomain is a verbatim copy of the two fp_admin.link constraints,
// and every verdict below is what postgres 16 answered for the same string on
// 2026-09-10. if the domain changes, re-run the cast and update both.
describe("matchesLinkDomain, against postgres", () => {
  const label63 = "a".repeat(63)
  // a domain of exactly the given length: three labels of 63, filler, .com
  const domain = (length: number) =>
    Array.from({ length: 3 }, () => label63).join(".") +
    "." +
    "b".repeat(length - 3 * 64 - 4) +
    ".com"

  it.each([
    ["https://example.com/", true],
    ["http://example.com", true],
    ["https://example.com?x=1", true],
    ["https://пример.рф/", true],
    ["https://münchen.de/", true],
    ["https://München.de/", false],
    ["https://MUNCHEN.de/", true],
    ["https://ü.de/", true],
    ["https://日本.jp/", true],
    ["https://🎵.ws/", true],
    ["https://example.123/", true],
    ["https://a.b/", true],
    ["https://123.123.123.123/", true],
    ["https://example.com:99999/", true],
    ["https://example.com:123456/", false],
    ["https://example.com:/", false],
    ["https://localhost/", false],
    ["https://ex_ample.com/", false],
    ["https://exa mple.com/", false],
    ["https://example.com./", false],
    ["https://-example.com/", false],
    ["https://example-.com/", false],
    ["https://sub.-bad.com/", false],
    ["https://xn--mnchen-3ya.de/", false],
    ["https://www.xn--mnchen-3ya.de/", false],
    ["https://user@example.com/", false],
    ["https://example.com/x?to=a@b.com", true],
    ["ftp://example.com/", false],
    ["HTTPS://example.com/", false],
    ["https://example.com/a b", true],
    ["https://example.com/über", true],
    ["https://example.com/%C3%BC", false],
    ["https://example.com/a%20b", false],
    ["https://example.com/a%2Fb", true],
    ["https://example.com/100%25", true],
    ["https://example.com/100%", false],
    ["https://example.com/path%5B1%5D", true],
    ["https://example.com/path[1]", false],
    ["https://example.com/#a#b", false],
  ])("%s: %s", (value, accepted) => {
    expect(matchesLinkDomain(value)).toBe(accepted)
  })

  it.each([
    ["a label of 63 characters", `https://${label63}.com/`, true],
    ["a label of 64 characters", `https://${"a".repeat(64)}.com/`, false],
    ["a non-ascii label of 63", `https://${"ü".repeat(63)}.de/`, true],
    ["a non-ascii label of 64", `https://${"ü".repeat(64)}.de/`, false],
    ["a domain of 253 characters", `https://${domain(253)}/`, true],
    ["a domain of 253 with nothing after it", `https://${domain(253)}`, true],
    ["a domain of 254 characters", `https://${domain(254)}/`, false],
  ])("%s: %s", (_label, value, accepted) => {
    expect(matchesLinkDomain(value)).toBe(accepted)
  })
})

// the two places urlValidator deliberately differs from the domain
describe("urlValidator beyond the domain", () => {
  // the browser has no punycode decoder, so a pasted xn-- domain can't be turned
  // into the form the domain wants until the server writes it
  it("lets a pasted punycoded domain through, for the server to decode", () => {
    expect(matchesLinkDomain("https://xn--mnchen-3ya.de/")).toBe(false)
    expect(urlValidator.safeParse("https://xn--mnchen-3ya.de/").success).toBe(
      true
    )
  })

  // the domain allows any five digits, but no url parser opens such a link
  it("refuses a port above 65535", () => {
    expect(matchesLinkDomain("https://example.com:99999/")).toBe(true)
    const result = urlValidator.safeParse("https://example.com:99999/")
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(invalidUrlError)
    expect(urlValidator.safeParse("https://example.com:65535/").success).toBe(
      true
    )
  })

  it("accepts what the domain accepts and zod's url() did not", () => {
    expect(urlValidator.safeParse("https://пример.рф/").success).toBe(true)
    expect(urlValidator.safeParse("https://123.123.123.123/").success).toBe(
      true
    )
  })

  it("checks the value it writes: the host lowercased", () => {
    const result = urlValidator.safeParse("https://München.de/Über")
    expect(result.success).toBe(true)
    expect(result.data).toBe("https://münchen.de/Über")
  })
})

// link_check1_auth_puny allows at most 253 characters for the domain, whatever
// follows it. checked against the domain in postgres 16: 253 accepted, 254 refused.
describe("link domain length", () => {
  // three labels of 63, a label of the given length, and .com
  const domainOf = (length: number) =>
    Array.from({ length: 3 }, () => "a".repeat(63)).join(".") +
    "." +
    "b".repeat(length - 3 * 64 - 4) +
    ".com"

  it("accepts a domain of 253 characters", () => {
    expect(domainOf(253)).toHaveLength(253)
    expect(urlValidator.safeParse(`https://${domainOf(253)}/`).success).toBe(
      true
    )
  })

  it("refuses a domain of 254 characters", () => {
    expect(domainOf(254)).toHaveLength(254)
    const result = urlValidator.safeParse(`https://${domainOf(254)}/`)
    expect(result.success).toBe(false)
    expect(result.error?.issues[0]?.message).toBe(linkDomainTooLongError)
  })

  it("does not count the path", () => {
    expect(
      urlValidator.safeParse(`https://example.com/${"p".repeat(5000)}`).success
    ).toBe(true)
  })
})

// mirrors the members.year_deceased check [>= 1990, <= the current year]. the
// upper bound is computed: a fixed year would turn red on 1 january.
describe("yearDeceasedSchema", () => {
  const thisYear = new Date().getFullYear()
  const isValid = (value: string) => yearDeceasedSchema.safeParse(value).success

  it("accepts an empty value, which clears the year", () => {
    expect(isValid("")).toBe(true)
    expect(isValid("   ")).toBe(true)
  })

  it.each([String(firstYearDeceased), "1991", "2000", String(thisYear)])(
    "accepts %s",
    (value) => {
      expect(isValid(value)).toBe(true)
    }
  )

  it.each([
    String(firstYearDeceased - 1),
    String(thisYear + 1),
    "0000",
    "1234",
  ])("refuses %s, outside the range the database allows", (value) => {
    expect(isValid(value)).toBe(false)
  })

  it.each(["999", "12345", "19a9", "20 0", "-1990", "1990.0"])(
    "refuses %s, which is not four digits",
    (value) => {
      expect(isValid(value)).toBe(false)
    }
  )

  it("trims before checking, as the server action does", () => {
    expect(isValid(` ${thisYear} `)).toBe(true)
  })

  it("tracks the current year rather than a fixed upper bound", () => {
    expect(latestYearDeceased()).toBe(thisYear)
  })

  it("names both bounds in its message", () => {
    expect(yearDeceasedError()).toContain(String(firstYearDeceased))
    expect(yearDeceasedError()).toContain(String(thisYear))
  })
})

describe("urlKey", () => {
  it("has nothing to compare for an empty value", () => {
    expect(urlKey(null)).toBe("")
    expect(urlKey(undefined)).toBe("")
    expect(urlKey("   ")).toBe("")
  })

  it("folds host case, as the unique index does", () => {
    expect(urlKey("https://Example.com")).toBe(urlKey("https://example.com"))
  })

  it("folds an empty path onto a trailing slash", () => {
    expect(urlKey("https://example.com")).toBe(urlKey("https://example.com/"))
  })

  it("folds an internationalised host onto its punycoded form", () => {
    expect(urlKey("https://münchen.de")).toBe(
      urlKey("https://xn--mnchen-3ya.de")
    )
  })

  it("keeps different sites and different paths apart", () => {
    expect(urlKey("https://example.com/a")).not.toBe(
      urlKey("https://example.com/b")
    )
    expect(urlKey("https://example.com/a")).not.toBe(
      urlKey("https://other.com/a")
    )
  })

  it("compares a value that is not a valid url as a lowercased string", () => {
    expect(urlKey("  Not A Url  ")).toBe(urlKey("not a url"))
  })

  it("treats http and https as one site", () => {
    expect(urlKey("http://example.com")).toBe(urlKey("https://example.com"))
  })

  it("treats a leading www. as the same site", () => {
    expect(urlKey("https://example.com")).toBe(
      urlKey("https://www.example.com")
    )
    expect(urlKey("https://münchen.de")).toBe(urlKey("https://www.münchen.de"))
    expect(urlKey("https://www.subvert.fm/electric-indigo")).toBe(
      urlKey("https://subvert.fm/electric-indigo")
    )
  })

  it("drops a trailing slash and a lone question mark", () => {
    expect(urlKey("https://example.com/a/")).toBe(
      urlKey("https://example.com/a")
    )
    expect(urlKey("https://example.com/x?")).toBe(
      urlKey("https://example.com/x")
    )
  })

  it("folds every spelling of one internationalised host together", () => {
    const keys = [
      "https://münchen.de",
      "https://www.münchen.de",
      "https://xn--mnchen-3ya.de/",
      "https://WWW.München.de/",
    ].map(urlKey)
    expect(new Set(keys).size).toBe(1)
    expect(keys[0]).toBe("xn--mnchen-3ya.de")
  })

  it("keeps a port, another subdomain and a real query significant", () => {
    expect(urlKey("https://example.com/a")).not.toBe(
      urlKey("https://example.com:8080/a")
    )
    expect(urlKey("https://example.com/a")).not.toBe(
      urlKey("https://blog.example.com/a")
    )
    expect(urlKey("https://example.com/x")).not.toBe(
      urlKey("https://example.com/x?q=1")
    )
  })
})

describe("normalizeWebLink", () => {
  it("shows the host the member typed, not the punycoded one", () => {
    expect(normalizeWebLink("http://münchen.de")).toBe("http://münchen.de/")
  })

  it("still repairs what a member cannot be expected to type", () => {
    expect(normalizeWebLink("https://münchen.de/a[1]")).toBe(
      "https://münchen.de/a%5B1%5D"
    )
    expect(normalizeWebLink("https://münchen.de/100%")).toBe(
      "https://münchen.de/100%25"
    )
  })

  it("keeps the port and lowercases the host", () => {
    expect(normalizeWebLink("http://MÜNCHEN.de:8080/x")).toBe(
      "http://münchen.de:8080/x"
    )
  })

  it("does not show an encoding the write path would immediately undo", () => {
    // the round trip that used to be visible: type a space or an umlaut, watch
    // the field encode it, save, reload, and read it decoded again.
    expect(normalizeWebLink("https://example.com/a b")).toBe(
      "https://example.com/a b"
    )
    expect(normalizeWebLink("https://example.com/über")).toBe(
      "https://example.com/über"
    )
  })

  it("leaves an ascii url alone apart from the repairs", () => {
    expect(normalizeWebLink("https://example.com")).toBe("https://example.com/")
    expect(normalizeWebLink("https://www.example.com/a")).toBe(
      "https://www.example.com/a"
    )
    expect(normalizeWebLink("https://example.com/a[1]")).toBe(
      "https://example.com/a%5B1%5D"
    )
  })

  it("passes a value it cannot parse straight through", () => {
    expect(normalizeWebLink("münchen.de")).toBe("münchen.de")
    expect(normalizeWebLink("")).toBe("")
  })

  it("does not change what gets compared: urlKey still folds the two spellings", () => {
    expect(urlKey(normalizeWebLink("http://münchen.de"))).toBe(
      urlKey("https://xn--mnchen-3ya.de/")
    )
  })
})

describe("refusedRows", () => {
  const withRows = (field: string, ...rows: number[]) =>
    Object.assign(new Error("failed"), { fields: [field], rows })
  const shape = { booking: [], affiliations: [], links: [] }

  it("names the row of a field the form has", () => {
    expect(refusedRows([withRows("affiliations", 1)], shape)).toEqual({
      affiliations: 1,
    })
  })

  it("names none when several rows are named", () => {
    expect(refusedRows([withRows("links", 0, 1)], shape)).toBeUndefined()
  })

  it("ignores a field the form lacks", () => {
    expect(refusedRows([withRows("website", 0)], shape)).toBeUndefined()
  })

  it("names none when the error carries no row", () => {
    expect(refusedRows([withRows("links")], shape)).toBeUndefined()
    expect(refusedRows([new Error("failed")], shape)).toBeUndefined()
  })
})

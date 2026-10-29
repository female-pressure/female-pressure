import { describe, expect, it } from "@jest/globals"

// values for the app's validators (__tests__/lib/zod.ts) and, in the database
// suites, for the tel, mail and link domains (__tests__/db/validationParity.test.ts).
// the verdicts here are the app's; the parity test asks the database for its own

// fp_admin.tel
export const phoneAccepted: [string, string][] = [
  ["+43 664 1234567", "spaces between groups"],
  ["+1-212-5551234", "hyphens between groups"],
  ["+43 664-1234567", "a mix of both"],
  ["+431234567", "no separators at all"],
  ["+12345678", "the 8 digit lower bound"],
  ["+123456789012345", "the 15 digit upper bound"],
]

export const phoneRefused: [string, string][] = [
  ["+ 43 664 1234567", "a space between the + and the country code"],
  ["+43  664 1234567", "two spaces in a row"],
  ["+43 664 1234567 ", "a trailing space"],
  ["+43--664 1234567", "two hyphens in a row"],
  ["0043 664 1234567", "no leading +"],
  ["+1234567", "only 7 digits"],
  ["+1234567890123456", "16 digits"],
  ["+43 (664) 1234567", "brackets"],
]

export const emailAccepted: string[] = [
  "jane@example.com",
  "a+tag@example.com",
  "jean-luc.picard@example.co.uk",
  "first_last@sub.example.org",
  "UPPER@Example.COM",
]

export const emailRefused: [string, string][] = [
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
]

export const emailIdnAccepted: [string, string][] = [
  ["user@example.xn--p1ai", "punycoded .rf"],
  ["user@example.xn--fiqs8s", "punycoded .zhongguo"],
  ["user@xn--mnchen-3ya.de", "punycoded host label"],
  ["user@example.c0m", "a digit in the tld, as the domain allows"],
]

const label63 = "a".repeat(63)
// a domain of exactly the given length: three labels of 63, filler, .com
const domain = (length: number) =>
  Array.from({ length: 3 }, () => label63).join(".") +
  "." +
  "b".repeat(length - 3 * 64 - 4) +
  ".com"

// matchesLinkDomain, the app's copy of the link domain's checks
export const linkDomainCases: [string, boolean][] = [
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
]

export const linkDomainLengthCases: [string, string, boolean][] = [
  ["a label of 63 characters", `https://${label63}.com/`, true],
  ["a label of 64 characters", `https://${"a".repeat(64)}.com/`, false],
  ["a non-ascii label of 63", `https://${"ü".repeat(63)}.de/`, true],
  ["a non-ascii label of 64", `https://${"ü".repeat(64)}.de/`, false],
  ["a domain of 253 characters", `https://${domain(253)}/`, true],
  ["a domain of 253 with nothing after it", `https://${domain(253)}`, true],
  ["a domain of 254 characters", `https://${domain(254)}/`, false],
]

describe("validationCases", () => {
  it("lists every value once per list", () => {
    for (const values of [
      phoneAccepted.map(([value]) => value),
      phoneRefused.map(([value]) => value),
      emailAccepted,
      emailRefused.map(([value]) => value),
      emailIdnAccepted.map(([value]) => value),
      linkDomainCases.map(([value]) => value),
      linkDomainLengthCases.map(([, value]) => value),
    ]) {
      expect(new Set(values).size).toBe(values.length)
    }
  })
})

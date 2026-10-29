/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
import {
  emailAddressValidator,
  matchesLinkDomain,
  phoneValidator,
  urlValidator,
} from "@/lib/validation/validators"
import { webLinkForStorage } from "@/lib/webLinkForStorage"
import {
  emailAccepted,
  emailIdnAccepted,
  emailRefused,
  linkDomainCases,
  linkDomainLengthCases,
  phoneAccepted,
  phoneRefused,
} from "../lib/validationCases"

const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

type Domain = "tel" | "mail" | "link"

// the value the app writes, or null where it refuses
const written: Record<Domain, (value: string) => string | null> = {
  tel: (value) => {
    const result = phoneValidator.safeParse(value)
    return result.success ? result.data : null
  },
  mail: (value) => {
    const result = emailAddressValidator.safeParse(value)
    return result.success ? result.data : null
  },
  link: (value) => {
    const result = urlValidator.safeParse(value)
    return result.success ? webLinkForStorage(result.data) : null
  },
}

const values: Record<Domain, string[]> = {
  tel: [...phoneAccepted, ...phoneRefused].map(([value]) => value),
  mail: [
    ...emailAccepted,
    ...emailRefused.map(([value]) => value),
    ...emailIdnAccepted.map(([value]) => value),
  ],
  link: [
    ...linkDomainCases.map(([value]) => value),
    ...linkDomainLengthCases.map(([, value]) => value),
  ],
}

// values the database accepts and the app refuses on purpose, each with its
// reason. anything else the app refuses must be refused by the database too
const appStricter: Record<Domain, string[]> = {
  tel: [],
  mail: [],
  // the domain allows any five-digit port, but ports end at 65535
  link: ["https://example.com:99999/"],
}

dbTests("app and database validation agree", () => {
  let db: typeof import("@/db/db")
  // the database's verdict for every value, raw and as written
  const accepted = new Map<string, boolean>()

  beforeAll(async () => {
    db = await import("@/db/db")
    for (const domain of ["tel", "mail", "link"] as const) {
      const all = [
        ...values[domain],
        ...values[domain]
          .map(written[domain])
          .filter((value): value is string => value !== null),
      ]
      const rows = await db.runQuery<{ value: string; ok: boolean }>(
        `SELECT v AS value, fp_admin.check_cast(v, $2) AS ok
           FROM unnest($1::text[]) AS v`,
        [[...new Set(all)], domain]
      )
      for (const row of rows) {
        accepted.set(`${domain} ${row.value}`, row.ok)
      }
    }
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  const dbAccepts = (domain: Domain, value: string) =>
    accepted.get(`${domain} ${value}`)

  describe.each(["tel", "mail", "link"] as const)("the %s domain", (domain) => {
    it("accepts every value the app writes", () => {
      const refused = values[domain].flatMap((value) => {
        const stored = written[domain](value)
        return stored !== null && !dbAccepts(domain, stored)
          ? [`${value} -> ${stored}`]
          : []
      })
      expect(refused).toEqual([])
    })

    it("refuses what the app refuses, except the listed cases", () => {
      const onlyAppRefuses = values[domain].filter(
        (value) => written[domain](value) === null && dbAccepts(domain, value)
      )
      expect(onlyAppRefuses).toEqual(appStricter[domain])
    })
  })

  it("matchesLinkDomain gives the database's verdict", () => {
    const differing = values.link.filter(
      (value) => matchesLinkDomain(value) !== dbAccepts("link", value)
    )
    expect(differing).toEqual([])
  })

  it("the link verdicts in validationCases are the database's", () => {
    const stale = [
      ...linkDomainCases,
      ...linkDomainLengthCases.map(
        ([, value, ok]) => [value, ok] as [string, boolean]
      ),
    ].filter(([value, ok]) => dbAccepts("link", value) !== ok)
    expect(stale).toEqual([])
  })
})

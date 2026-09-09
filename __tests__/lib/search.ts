import { describe, expect, it } from "@jest/globals"
import {
  buildPodcastSearchEntry,
  matchPodcasts,
  eventMatcher,
  filterLocations,
  flattenForSearch,
  getCityName,
  getCountryName,
  linkMatcher,
  linkUrlOnlyMatch,
  normalizeForSearch,
  pressMatcher,
  searchTermMatcher,
  stripHtml,
} from "@/lib/search"
import type Events from "../../src/interfaces/models/events"
import type Podcast from "../../src/interfaces/models/podcast"
import type PressReview from "../../src/interfaces/models/pressReview"

const locations = {
  continents: [
    {
      code: "AF",
      name: "Africa",
      countries: [
        {
          iso2: "EG",
          name: "Egypt",
          cities: [{ geo_id: "360630", name: "Cairo" }],
        },
        {
          iso2: "ET",
          name: "Ethiopia",
          cities: [{ geo_id: "344979", name: "Addis Ababa" }],
        },
      ],
    },
  ],
}

describe("filterLocations", () => {
  it("returns original without a filter term", () => {
    expect(filterLocations(locations)("")).toEqual(locations)
  })
  it("returns continents when term is part of their name", () => {
    const { continents } = filterLocations(locations)("af")
    expect(continents[0].name).toEqual("Africa")
  })
  it("returns continents when term is part of one of its countries name", () => {
    const { continents } = filterLocations(locations)("egy")
    expect(continents[0].name).toEqual("Africa")
    expect(continents[0].countries).toHaveLength(1)
    expect(continents[0].countries[0].name).toEqual("Egypt")
  })
  it("returns continents when term is part of one of its countries cities name", () => {
    const { continents } = filterLocations(locations)("air")
    expect(continents[0].name).toEqual("Africa")
    expect(continents[0].countries).toHaveLength(1)
    expect(continents[0].countries[0].name).toEqual("Egypt")
    expect(continents[0].countries[0].cities).toHaveLength(1)
    expect(continents[0].countries[0].cities[0].name).toEqual("Cairo")
  })
})

describe("getCityName", () => {
  it("should get the name for city Cairo", () => {
    expect(getCityName(locations, "360630")).toEqual("Cairo")
  })
})

describe("getCountryName", () => {
  it("should get the name for country Ethopia", () => {
    expect(getCountryName(locations, "ET")).toEqual("Ethiopia")
  })
})

const link = {
  link_name: "Klangwerkstatt Wien",
  link: "https://klangwerkstatt.example/über-uns",
  language: "de",
}

const event: Events = {
  date: "2026-09-12",
  event: "Grüner Salon",
  location: "Fluc",
  loc_link: null,
  city: "Wien",
  info: null,
  info_link: null,
  start_word: "with",
  lineup: [
    {
      member_id: null,
      slug: null,
      artist: "Björk",
      delimiter: ", ",
      display_name: null,
    },
  ],
}

const pressItem: PressReview = {
  date: "2026-03-08",
  journal: "Süddeutsche Zeitung",
  article: "Frauen an den Reglern",
  art_link: "https://sz.example/artikel",
  iso2: "DE",
  author: "Céline Weber",
}

const podcast: Podcast = {
  number: 42,
  is_special: false,
  special_title: null,
  member_id: null,
  member_display_name: "Eléonore",
  podcast_link: null,
  cover: null,
  description_html: "<p>a mix recorded in <b>Zürich</b></p>",
  tracklist: ["01 Björk – Hyperballad"],
  comment: null,
  recording_artist: "Electric Indigo",
  slug: null,
}

describe("linkMatcher", () => {
  it("matches the link name regardless of case", () => {
    expect(linkMatcher("KLANGwerkstatt")(link)).toBe(true)
  })
  it("matches the url", () => {
    expect(linkMatcher("klangwerkstatt.example")(link)).toBe(true)
  })
  it("matches a url containing diacritics typed without them", () => {
    expect(linkMatcher("uber-uns")(link)).toBe(true)
  })
  it("does not match an unrelated term", () => {
    expect(linkMatcher("techno")(link)).toBe(false)
  })
})

describe("linkUrlOnlyMatch", () => {
  it("is true when only the url matched, which the reader cannot see", () => {
    expect(linkUrlOnlyMatch("klangwerkstatt.example")(link)).toBe(true)
  })
  it("is false when the title matched, because that is visible", () => {
    expect(linkUrlOnlyMatch("KLANGwerkstatt")(link)).toBe(false)
  })
  it("is false when nothing matched", () => {
    expect(linkUrlOnlyMatch("techno")(link)).toBe(false)
  })
})

describe("eventMatcher", () => {
  it("matches the event title typed without diacritics", () => {
    expect(eventMatcher("gruner")(event)).toBe(true)
  })
  it("matches the location", () => {
    expect(eventMatcher("fluc")(event)).toBe(true)
  })
  it("matches the city", () => {
    expect(eventMatcher("wien")(event)).toBe(true)
  })
  it("matches an artist in the lineup", () => {
    expect(eventMatcher("bjork")(event)).toBe(true)
  })
  it("does not match an unrelated term", () => {
    expect(eventMatcher("linz")(event)).toBe(false)
  })
  it("tolerates a missing city", () => {
    expect(eventMatcher("fluc")({ ...event, city: null })).toBe(true)
  })
})

describe("pressMatcher", () => {
  it("matches the medium typed without diacritics", () => {
    expect(pressMatcher("suddeutsche")(pressItem)).toBe(true)
  })
  it("matches the article", () => {
    expect(pressMatcher("reglern")(pressItem)).toBe(true)
  })
  it("matches the link", () => {
    expect(pressMatcher("sz.example")(pressItem)).toBe(true)
  })
  it("matches the author", () => {
    expect(pressMatcher("celine")(pressItem)).toBe(true)
  })
  it("tolerates a null link and author, as the database allows", () => {
    expect(
      pressMatcher("reglern")({
        ...pressItem,
        art_link: null,
        author: null,
      })
    ).toBe(true)
  })
  it("does not match an unrelated term", () => {
    expect(pressMatcher("wetter")(pressItem)).toBe(false)
  })
})

describe("stripHtml", () => {
  it("replaces tags with a space so words stay apart", () => {
    expect(
      stripHtml("<p>one</p><p>two</p>").split(/\s+/).filter(Boolean)
    ).toEqual(["one", "two"])
  })
})

describe("buildPodcastSearchEntry", () => {
  const entry = buildPodcastSearchEntry(podcast)

  it("puts the number, artist and member name in the blob", () => {
    expect(entry.blob).toContain("42")
    expect(entry.blob).toContain("electricindigo")
    expect(entry.blob).toContain("eleonore")
  })
  it("keeps the tracklist separate and flattened", () => {
    expect(entry.tracklist).toContain("bjork")
    expect(entry.description).not.toContain("bjork")
  })
  it("keeps the description separate, without its html tags", () => {
    expect(entry.description).toContain("zurich")
    expect(entry.description).not.toContain("<b>")
  })
  it("has tracklist and description inside the blob", () => {
    expect(entry.blob).toContain("hyperballad")
    expect(entry.blob).toContain("zurich")
  })
})

describe("matchPodcasts", () => {
  const episodes: Podcast[] = [
    podcast,
    {
      ...podcast,
      number: 10,
      recording_artist: "Anna Schors",
      description_html: "<p>recorded in 2019</p>",
      tracklist: ["10. Someone – A Track"],
    },
    {
      ...podcast,
      number: 100,
      recording_artist: "Someone Else",
      description_html: "<p>a 10 minute intro, from 2019</p>",
      tracklist: [],
    },
  ]
  const index = new Map(
    episodes.map((e) => [e.number, buildPodcastSearchEntry(e)])
  )
  const search = (term: string) =>
    matchPodcasts(episodes, (e) => index.get(e.number), term).map(
      (e) => e.number
    )

  it("takes #number as an episode number", () => {
    expect(search("#10")).toEqual([10])
  })
  it("ignores leading zeros in an episode number", () => {
    expect(search("#010")).toEqual([10])
  })
  it("finds nothing for a # with no such episode", () => {
    expect(search("#2019")).toEqual([])
  })
  it("leaves a bare number to the full-text search", () => {
    expect(search("10")).toEqual([10, 100])
  })
  it("searches the text for a year", () => {
    expect(search("2019")).toEqual([10, 100])
  })
  it("still searches text for everything else", () => {
    expect(search("schors")).toEqual([10])
  })
})

// These pairs pin the browser side of a rule the database also implements, as
// fp_admin.lt_unaccent. The first three the NFD strip can fold on its own; the
// rest need src/lib/unaccentMap.generated.ts, and fail if it was never built or
// has gone stale. `yarn generate-unaccent-map --check` is the other half - it
// pins the generated file to what postgres actually does.
const FOLDING: [string, string][] = [
  ["Björk", "bjork"],
  ["annie tådne", "annie tadne"],
  ["İstanbul", "istanbul"],
  ["Straße", "strasse"],
  ["karø goldt", "karo goldt"],
  ["mædon", "maedon"],
  ["zdrada pałki", "zdrada palki"],
  ["þor", "thor"],
]

describe("normalizeForSearch", () => {
  it.each(FOLDING)("folds %s to %s", (input, expected) => {
    expect(normalizeForSearch(input)).toEqual(expected)
  })
  it("trims, the way lt_unaccent does", () => {
    expect(normalizeForSearch("  Björk  ")).toEqual("bjork")
  })
  it("leaves separators alone", () => {
    expect(normalizeForSearch("DJ_Lag")).toEqual("dj_lag")
  })
})

describe("flattenForSearch", () => {
  it.each([
    ["DJ_Lag", "djlag"],
    ["DJ-Lag", "djlag"],
    ["dj lag", "djlag"],
    ["M.I.A.", "mia"],
    ["n•a•t•i", "nati"],
    ["Ann & Lee", "annlee"],
    ["Sarah 2000", "sarah2000"],
    ["Straße", "strasse"],
  ])("flattens %s to %s", (input, expected) => {
    expect(flattenForSearch(input)).toEqual(expected)
  })
  it("returns an empty string when nothing but separators is left", () => {
    expect(flattenForSearch("?!")).toEqual("")
  })
})

describe("searchTermMatcher", () => {
  it("finds a name whose separators the searcher left out", () => {
    expect(searchTermMatcher("dj lag")("DJ_Lag")).toBe(true)
  })
  it("finds a name whose separators the searcher guessed wrong", () => {
    expect(searchTermMatcher("DJ_Lag")("dj lag")).toBe(true)
  })
  it("folds the letters NFD cannot", () => {
    expect(searchTermMatcher("strasse")("Straße")).toBe(true)
  })
  it("still matches on a term made only of separators", () => {
    expect(searchTermMatcher("@")("me@example.com")).toBe(true)
    expect(searchTermMatcher("@")("no address here")).toBe(false)
  })
  it("does not match an unrelated value", () => {
    expect(searchTermMatcher("dj lag")("some other name")).toBe(false)
  })
})

describe("the page matchers ignore separators", () => {
  it("finds a link by its title typed without the separator", () => {
    expect(linkMatcher("klang werkstatt")(link)).toBe(true)
  })
  it("keeps the url literal, so a dotted term is not read as a word", () => {
    // the title deliberately has no "com" in it: a title is flattened, so a
    // title of "Commons" would match ".com" and rightly so
    const commons = { ...link, link: "https://commons.example/x" }
    expect(linkMatcher("commons.example")(commons)).toBe(true)
    // flattening the url would turn ".com" into "com" and match "commons"
    expect(linkMatcher(".com")(commons)).toBe(false)
  })
  it("finds a lineup artist typed with a space for the underscore", () => {
    const lineup = [{ ...event.lineup[0], artist: "DJ_Lag" }]
    expect(eventMatcher("dj lag")({ ...event, lineup })).toBe(true)
  })
  it("finds a press medium typed without the space", () => {
    expect(pressMatcher("suddeutschezeitung")(pressItem)).toBe(true)
  })
})

describe("a bare term does not match a url's top-level domain", () => {
  const dotCom = {
    ...link,
    link_name: "Access Docs",
    link: "https://accessdocs.com/",
  }

  it("does not match the com every second url ends in", () => {
    expect(linkMatcher("com")(dotCom)).toBe(false)
  })
  it("still matches the rest of the host", () => {
    expect(linkMatcher("accessdocs")(dotCom)).toBe(true)
  })
  it("still matches a platform name, which lives in the host", () => {
    const gram = {
      ...link,
      link_name: "Someone",
      link: "https://instagram.com/someone",
    }
    expect(linkMatcher("instagram")(gram)).toBe(true)
  })
  it("matches the whole url once the term carries a dot", () => {
    expect(linkMatcher("accessdocs.com")(dotCom)).toBe(true)
    expect(linkMatcher(".com")(dotCom)).toBe(true)
  })
  it("still matches a word in the path, where no label is dropped", () => {
    expect(linkMatcher("uber-uns")(link)).toBe(true)
  })
  it("treats the press review link the same way", () => {
    const item = { ...pressItem, art_link: "https://sz.com/artikel" }
    expect(pressMatcher("com")(item)).toBe(false)
    expect(pressMatcher("artikel")(item)).toBe(true)
  })
})

describe("matchPodcasts ignores separators", () => {
  const entryOf = (item: Podcast) => buildPodcastSearchEntry(item)

  it("finds a recording artist typed with a space for the underscore", () => {
    const episode = { ...podcast, recording_artist: "DJ_Lag" }
    expect(matchPodcasts([episode], entryOf, "dj lag")).toHaveLength(1)
  })
  it("crosses a word boundary inside one track", () => {
    const episode = { ...podcast, tracklist: ["Someone - A Track"] }
    expect(matchPodcasts([episode], entryOf, "someone a track")).toHaveLength(1)
  })
  it("does not run a match from one track into the next", () => {
    const episode = { ...podcast, tracklist: ["one track", "two tracks"] }
    expect(matchPodcasts([episode], entryOf, "tracktwo")).toHaveLength(0)
  })
  it("still takes #number as an exact episode number", () => {
    expect(matchPodcasts([podcast], entryOf, "#42")).toHaveLength(1)
    expect(matchPodcasts([podcast], entryOf, "#43")).toHaveLength(0)
  })
  it("finds nothing when only separators were typed", () => {
    expect(matchPodcasts([podcast], entryOf, "-")).toHaveLength(0)
  })
})

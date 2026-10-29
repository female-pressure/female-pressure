import { describe, expect, it } from "@jest/globals"
import type { MediaDomain } from "@/interfaces/models/mediaDomain"

// links and the medium set_web_link_sm stores for them, "web" for null. for
// the JS copy of the rule here, for the trigger in
// __tests__/db/serviceParity.test.ts, which also checks that the results are
// the same with the full media_dom
const domains: MediaDomain[] = [
  { smName: "bandcamp", domPart: "bandcamp" },
  { smName: "bandcamp", domPart: "bc.fm" },
  { smName: "cargo", domPart: "cargo.site" },
  { smName: "facebook", domPart: "facebook" },
  { smName: "facebook", domPart: "fb" },
  { smName: "github", domPart: "github.io" },
  { smName: "linkedin", domPart: "linkedin" },
  { smName: "music.apple", domPart: "music.apple" },
  { smName: "residentadvisor", domPart: "ra.co" },
  { smName: "soundcloud", domPart: "soundcloud" },
  { smName: "x", domPart: "t.co" },
  { smName: "x", domPart: "x" },
  { smName: "youtube", domPart: "youtube" },
]

const serviceCases: [url: string, service: string][] = [
  // before the TLD or ending the host
  ["https://www.youtube.com/c/x", "youtube"],
  ["https://x.com/indigo", "x"],
  ["https://de.ra.co/dj/alina", "residentadvisor"],
  ["https://bc.fm/abc", "bandcamp"],
  ["https://t.co/abc", "x"],
  ["https://www.youtube.com:443/x", "youtube"],
  // before a short eTLD
  ["https://www.facebook.co.uk/x", "facebook"],
  ["https://www.youtube.com.br/", "youtube"],
  ["https://facebook.info.at/", "facebook"],
  // anywhere else
  ["https://facebook.infos.at/", "web"],
  ["https://soundcloud.example.org/", "web"],
  ["https://fb.kirchmayr.biz/", "web"],
  ["https://youtube.a.b.c/", "web"],
  // the rightmost match decides
  ["https://fb.linkedin.biz/", "linkedin"],
  ["https://fb.github.soundcloud.co.uk/", "soundcloud"],
  ["https://soundcloud.github.io/", "github"],
  ["https://artist.bandcamp.com/", "bandcamp"],
  // whole labels only
  ["https://sierra.com/", "web"],
  ["https://bcxfm.org/", "web"],
  ["https://mixture.com/", "web"],
  ["https://musicxapple.com/", "web"],
  ["https://cargo.sitemap.org/", "web"],
  // a dom_part of two labels
  ["https://music.apple.com/us/artist/caro/1", "music.apple"],
  ["https://mariannesice.cargo.site/", "cargo"],
  // the host only, case-sensitive, non-ASCII labels
  ["https://example.com/youtube.com", "web"],
  ["https://WWW.YOUTUBE.COM/", "web"],
  ["https://müller.bandcamp.com/", "bandcamp"],
  // no host
  ["", "web"],
  ["not a link", "web"],
]

// jest runs every file under __tests__ as a suite
describe("serviceCases", () => {
  it("lists every link once", () => {
    const urls = serviceCases.map(([url]) => url)
    expect(new Set(urls).size).toBe(urls.length)
  })
})

export { domains, serviceCases }

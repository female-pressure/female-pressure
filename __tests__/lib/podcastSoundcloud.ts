import { describe, expect, it } from "@jest/globals"
import {
  oembedUrlFromPlayer,
  parseSoundCloudOembed,
} from "@/lib/podcastSoundcloud"

const oembed = (
  description: string,
  title = "f:p podcast episode 186 _ ailin by female:pressure"
) => ({
  title,
  description,
  html: '<iframe src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/123&amp;color=%23ff5500"></iframe>',
  thumbnail_url: "https://i1.sndcdn.com/artworks-abc-t500x500.jpg",
})

describe("parseSoundCloudOembed description", () => {
  it("labels a bare url with host and path", () => {
    const { description_html } = parseSoundCloudOembed(
      oembed("https://www.instagram.com/someartist/\nTRACKLIST:\none")
    )
    expect(description_html).toBe(
      '<a href="https://www.instagram.com/someartist/" title="https://www.instagram.com/someartist/" target="_blank" rel="noopener noreferrer">instagram.com/someartist</a>'
    )
  })
  it("keeps the host alone when there is no path", () => {
    const { description_html } = parseSoundCloudOembed(
      oembed("https://someartist.bandcamp.com/\nTRACKLIST:\none")
    )
    expect(description_html).toContain(">someartist.bandcamp.com</a>")
  })
  it("drops a query string from the label but not from the href", () => {
    const { description_html } = parseSoundCloudOembed(
      oembed("https://example.com/artist?ref=fp\nTRACKLIST:\none")
    )
    expect(description_html).toContain(
      'href="https://example.com/artist?ref=fp"'
    )
    expect(description_html).toContain(">example.com/artist</a>")
  })
  it("escapes a text line instead of linking it", () => {
    const { description_html } = parseSoundCloudOembed(
      oembed("alex & robin <live>\nTRACKLIST:\none")
    )
    expect(description_html).toBe("alex &amp; robin &lt;live&gt;")
  })
  it("joins lines with a line break", () => {
    const { description_html } = parseSoundCloudOembed(
      oembed("first\nsecond\nTRACKLIST:\none")
    )
    expect(description_html).toBe("first<br>\nsecond")
  })
})

describe("parseSoundCloudOembed tracklist", () => {
  // soundcloud descriptions are typed by hand, so the heading varies
  it.each(["TRACKLIST:", "TRACKLIST :", "TRACKLIST", "tracklist :"])(
    "splits on %s",
    (heading) => {
      const { description_html, tracklist } = parseSoundCloudOembed(
        oembed(`bio line\n${heading}\n01 Someone – Track`)
      )
      expect(description_html).toBe("bio line")
      expect(tracklist).toEqual(["01 Someone – Track"])
    }
  )
  it("escapes track lines", () => {
    const { tracklist } = parseSoundCloudOembed(
      oembed("bio\nTRACKLIST:\n01 Anna & Mira – <untitled>\n02 Someone – Track")
    )
    expect(tracklist).toEqual([
      "01 Anna &amp; Mira – &lt;untitled&gt;",
      "02 Someone – Track",
    ])
  })
})

describe("oembedUrlFromPlayer", () => {
  it("takes the track url out of a stored player link", () => {
    expect(
      oembedUrlFromPlayer(
        "https://w.soundcloud.com/player/?visual=false&url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F2385871041&show_artwork=true"
      )
    ).toBe("https://api.soundcloud.com/tracks/2385871041")
  })
  it("takes it out of a pasted iframe too", () => {
    expect(
      oembedUrlFromPlayer(
        '<iframe src="https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F123&amp;color=%23ff5500"></iframe>'
      )
    ).toBe("https://api.soundcloud.com/tracks/123")
  })
  it("accepts a track page url in the parameter", () => {
    expect(
      oembedUrlFromPlayer(
        "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Ffemalepressure%2Fkritzkom"
      )
    ).toBe("https://soundcloud.com/femalepressure/kritzkom")
  })
  it("refuses a link that is not a player url", () => {
    expect(oembedUrlFromPlayer("https://soundcloud.com/femalepressure")).toBe(
      null
    )
  })
  it("refuses a player url with no track in it", () => {
    expect(oembedUrlFromPlayer("https://w.soundcloud.com/player/?url=")).toBe(
      null
    )
  })
  it("refuses a url parameter pointing somewhere else", () => {
    expect(
      oembedUrlFromPlayer(
        "https://w.soundcloud.com/player/?url=https%3A%2F%2Fevil.example.com%2Ftracks%2F1"
      )
    ).toBe(null)
  })
})

describe("parseSoundCloudOembed title", () => {
  it("reads the episode number and the artist", () => {
    const draft = parseSoundCloudOembed(oembed("bio\nTRACKLIST:\none"))
    expect(draft.number).toBe(186)
    expect(draft.recording_artist).toBe("ailin")
  })
  // a special edition carries neither, and the rest of the response is still
  // usable, so the fetch returns it with those two unset
  it("leaves both unset when the title has no episode number", () => {
    const draft = parseSoundCloudOembed(
      oembed(
        "bio\nTRACKLIST:\none",
        "podcast Special Edition 2Oth Anniversary of female:pressure by female:pressure"
      )
    )
    expect(draft.number).toBe(null)
    expect(draft.recording_artist).toBe("")
    expect(draft.description_html).toBe("bio")
    expect(draft.tracklist).toEqual(["one"])
    expect(draft.cover_url).toBe(
      "https://i1.sndcdn.com/artworks-abc-t500x500.jpg"
    )
  })
})

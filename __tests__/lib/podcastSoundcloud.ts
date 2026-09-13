import { describe, expect, it } from "@jest/globals"
import { parseSoundCloudOembed } from "@/lib/podcastSoundcloud"

const oembed = (description: string) => ({
  title: "f:p podcast episode 186 _ ailin by female:pressure",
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

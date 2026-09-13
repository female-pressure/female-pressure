import { describe, expect, it } from "@jest/globals"
import { validatePodcastHtml } from "@/lib/validation/podcastHtml"

const problems = (value: string) => validatePodcastHtml(value)
const isValid = (value: string) => validatePodcastHtml(value).length === 0

describe("validatePodcastHtml accepts", () => {
  it("what the importer produces", () => {
    expect(
      isValid(
        '<a href="https://www.instagram.com/someartist/" title="https://www.instagram.com/someartist/" target="_blank" rel="noopener noreferrer">instagram.com/someartist</a><br>\nplain text'
      )
    ).toBe(true)
  })
  it("italics and a site-internal link", () => {
    expect(
      isValid('an <i>alias</i> on <a href="/p/someone">her page</a>')
    ).toBe(true)
  })
  it("every spelling of a line break", () => {
    expect(isValid("one<br>two<br/>three<br />four")).toBe(true)
  })
  it("escaped markup characters and numeric entities", () => {
    expect(isValid("anna &amp; mira &lt;live&gt; &#8211; berlin")).toBe(true)
  })
  it("an ampersand that cannot be read as an entity", () => {
    expect(isValid("rock & roll")).toBe(true)
  })
  // a bare > in text is legal and common, so it is only a problem when a tag
  // name sits directly in front of it
  it("a greater-than sign used as itself", () => {
    expect(isValid("3 > 2 and a > b")).toBe(true)
    expect(isValid("the u.s. > mexico border")).toBe(true)
  })
})

describe("validatePodcastHtml refuses", () => {
  it("a tag outside the allow-list", () => {
    expect(problems("<strong>loud</strong>")).toEqual([
      "<strong> is not allowed, only <a>, <br> and <i> can be used",
    ])
  })
  it("an unclosed tag", () => {
    expect(problems("an <i>alias")).toEqual(["<i> is never closed, add </i>"])
  })
  it("a closing tag with nothing open", () => {
    expect(problems("alias</i>")).toEqual(["</i> has no opening <i>"])
  })
  it("crossed nesting", () => {
    expect(problems('<i><a href="/p/x">n</i></a>')).toEqual([
      "<i> is never closed, add </i>",
      "</i> closes while <a> is still open, close <a> first",
    ])
  })
  it("an attribute outside the allow-list", () => {
    expect(problems('<a href="/p/x" onclick="go()">n</a>')).toEqual([
      '"onclick" is not allowed on <a>, only href, title, target and rel can be used',
    ])
  })
  it("an attribute on a tag that takes none", () => {
    expect(problems('<i class="x">n</i>')).toEqual([
      '<i> takes no attributes, found "class"',
    ])
  })
  it("an anchor without an href", () => {
    expect(problems("<a>n</a>")).toEqual(["<a> needs an href"])
  })
  it("an href the link domain would not store", () => {
    expect(problems('<a href="javascript:alert(1)">n</a>')[0]).toContain(
      "is not a valid link, it must start with http:// or https://"
    )
  })
  it("a protocol-relative href", () => {
    expect(problems('<a href="//evil.example.com">n</a>')[0]).toContain(
      "a path starts with a single /"
    )
  })
  it("a stray less-than in the text", () => {
    expect(problems("3 < 4 tracks")).toEqual([
      'a "<" that does not start a tag must be written as &lt;',
    ])
  })
  it("an ampersand that reads as an entity", () => {
    expect(problems("black &times white")).toEqual([
      '"&times" looks like an html entity, write &amp; for a plain &',
    ])
  })
  it("a closing br", () => {
    expect(problems("one</br>two")).toEqual([
      "</br> is not a tag, <br> never closes",
    ])
  })
  it("a tag whose opening bracket was deleted", () => {
    expect(problems("around the world.br>")).toEqual([
      '"br>" is missing its "<", write <br>',
    ])
  })
  it("a closing tag whose opening bracket was deleted", () => {
    expect(problems("an alias/i>")).toEqual([
      '"/i>" is missing its "<", write </i>',
    ])
  })
  it("an opening tag with attributes and no bracket", () => {
    expect(problems('a href="https://example.com">n</a>')[0]).toBe(
      '"a href="https://example.com">" is missing its "<", write <a href="https://example.com">'
    )
  })
  it("a self-closing italic", () => {
    expect(problems("<i/>")).toEqual([
      "<i/> does not close itself, write <i></i>",
    ])
  })
})

describe("validatePodcastHtml orders", () => {
  // an unclosed tag is usually what caused the rest, so it is said first
  // however late it is found
  it("an unclosed tag before a text problem", () => {
    expect(problems('<a href="/p/x">3 < 4')).toEqual([
      "<a> is never closed, add </a>",
      'a "<" that does not start a tag must be written as &lt;',
    ])
  })
  it("an unclosed tag before another tag problem", () => {
    expect(problems("<p>one</p> and <i>two")).toEqual([
      "<i> is never closed, add </i>",
      "<p> is not allowed, only <a>, <br> and <i> can be used",
    ])
  })
})

describe("validatePodcastHtml reports", () => {
  // a tag and its closing tag name the same problem, so it is said once
  it("a disallowed tag pair only once", () => {
    expect(problems("<p>one</p>")).toEqual([
      "<p> is not allowed, only <a>, <br> and <i> can be used",
    ])
  })
  it("each problem only once", () => {
    expect(problems("3 < 4 and 5 < 6")).toEqual([
      'a "<" that does not start a tag must be written as &lt;',
    ])
  })
})

import { describe, expect, it } from "@jest/globals"

import { scanStaticLinks } from "../../scripts-dev/static-links.js"

// a url written into a page has to pass the same check as one an admin types:
// what fp_admin.link refuses cannot be stored, so it could never be checked
// for being broken either
describe("the static links", () => {
  const { refused, malformed, unmatchedTitles, assembled } = scanStaticLinks({
    root: process.cwd(),
  })

  // the scan leaves a url the domain would refuse out of the list, so this
  // asserts on what it refused, not on what it kept
  it("has no url the link domain would refuse", () => {
    expect(refused).toEqual([])
  })

  // an href the text scan cannot even see as a url: a typo in the scheme, a
  // protocol-relative //host, a bare domain. broken on the page, and nothing
  // else notices
  it("has no href that is not a link", () => {
    expect(malformed).toEqual([])
  })

  // the scan skips a title, taking it for a copy of its link's target. a title
  // holding a different url is one nobody ever checks
  it("has no title holding a url its link does not", () => {
    expect(unmatchedTitles).toEqual([])
  })

  // a url assembled from a template literal is only a fragment in the source,
  // so the scan cannot read it and it never reaches the database. two are
  // known; a third would be a link nobody checks, so it has to be noticed
  it("has no more urls built in code than the two known ones", () => {
    expect(assembled).toBeLessThanOrEqual(2)
  })
})

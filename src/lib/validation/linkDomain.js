/**
 * The two fp_admin.link constraints, copied verbatim from db-source/d_link.sql
 * so the app and the scripts refuse exactly what the database refuses. Keep
 * them in step with the domain; this is the only copy outside postgres.
 *
 * Two translations: postgres [^[:ascii:]] as [^\x00-\x7F], and its . as [\s\S],
 * a javascript . stopping at line breaks; the u flag counts characters, as
 * postgres does.
 *
 * Plain javascript with no imports, so a node script can load it as well.
 */

// link_check1_auth_puny: scheme, no user:password, a : / ? # or the end within
// 253 characters, labels of 1 to 63 that neither start with a hyphen or xn--
// nor end with one, an optional port.
const linkCheck1Regex =
  /^https?:\/\/(?=[\s\S]{4,253}([:/?#]|$))(?:(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^\x00-\x7F]){1,63})(?<!-)\.)+(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^\x00-\x7F]){1,63})(?<!-)(?::[0-9]{1,5})?(?:[/?#]|$)/u

// link_check2_percentdecode: no bare bracket, no percent escape outside the
// reserved set, no second #.
const linkCheck2Regex =
  /([\][]|%(?!(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F))|#[^#]*#)/i

// whether the database would store this value: the domain, nothing else.
const matchesLinkDomain = (value) =>
  linkCheck1Regex.test(value) && !linkCheck2Regex.test(value)

export { linkCheck1Regex, linkCheck2Regex, matchesLinkDomain }

-- Table: fp_admin.media_dom
-- domain parts for social media links

CREATE TABLE fp_admin.media_dom (
  dom_part text NOT NULL,
  sm_name text NOT NULL,
  CONSTRAINT media_dom_pkey PRIMARY KEY (dom_part),
  CONSTRAINT media_dom_dom_part_check CHECK ((dom_part ~ '^(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)(?:\.(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-))*$'::text))
);

ALTER TABLE fp_admin.media_dom
  ADD CONSTRAINT media_dom_sm_name_fkey FOREIGN KEY (sm_name) REFERENCES media_catalog(name) ON UPDATE CASCADE ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.media_dom.dom_part IS 'one or more domain labels splitted with dots. punycode domain parts must be decoded. the checking regex is adapted from the link datatype.
if a dom_part is found in the domain part of a link at the end or directly before the top level domain (or effective top level domain eTLD), then the link''s social medium, is determined by that dom_part.
a eTLD here is a domain which consists of max 2 labels where the first one is max 4 characters, that can be handled like a top level domain, e.g. co.uk.
there are other eTLDs - see Mozilla Public Suffix List - but in this context only the described sub set is considered.
regex to check a dom_part (which exists of one or more domain labels, seperated by dots) explained:
-- start with the start boundary of the string
^
-- negative lookahead: must not start with a dash or the ACE prefix xn--
(?!(-|xn--))
-- non capturing group of 1-63 label characters:
-- allowed ascii in upper/lower case OR allowed ascii in lower mixed with non ascii
(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})
-- followed by a negative lookbehind: must not end with a dash
(?<!-)
-- followed by a non capturing group of zero or more label characters with a leading dot
-- the group with the leading dot
(?:\.
	-- all from above: negative lookahead, label characters, negative lookbehind
	(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)
-- end of the group, * as repetition for zero or more
)*
-- followed by end of string
$';
COMMENT ON COLUMN fp_admin.media_dom.sm_name IS 'references the media_catalog.name to whom this dom_part is assigned';

COMMENT ON TABLE fp_admin.media_dom IS 'domain parts for social media links';

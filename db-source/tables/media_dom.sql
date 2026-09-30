-- Table: fp_admin.media_dom
-- domain parts for social media links

CREATE TABLE fp_admin.media_dom (
  name text NOT NULL,
  dom_part text NOT NULL,
  CONSTRAINT media_dom_pkey PRIMARY KEY (name, dom_part),
  CONSTRAINT media_dom_dom_part_check CHECK ((dom_part ~ '^[0-9a-z]+(-[0-9a-z]+)*(\.[0-9a-z]+(-[0-9a-z]+)*)*'::text))
);

ALTER TABLE fp_admin.media_dom
  ADD CONSTRAINT media_dom_name_fkey FOREIGN KEY (name) REFERENCES media_catalog(name) ON UPDATE CASCADE ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.media_dom.name IS 'references the media_catalog.name to whom this dom_part is assigned. the app shows public/icons/<name>.svg for links of that medium';
COMMENT ON COLUMN fp_admin.media_dom.dom_part IS 'if found at begin or end or between dots in domain, a link qualifies for that social medium from the media_catalog';

COMMENT ON TABLE fp_admin.media_dom IS 'domain parts for social media links';

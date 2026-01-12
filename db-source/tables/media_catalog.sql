-- Table: fp_admin.media_catalog
-- svg icon and name of social media

CREATE TABLE fp_admin.media_catalog (
  name text NOT NULL,
  icon_svg text NOT NULL,
  importance real DEFAULT 50 NOT NULL,
  comment text,
  rule_check text,
  check_date date,
  CONSTRAINT media_catalog_pkey PRIMARY KEY (name),
  CONSTRAINT media_catalog_name_check CHECK (((name <> ''::text) AND (name = btrim(name))))
);

COMMENT ON COLUMN fp_admin.media_catalog.name IS 'name of the social medium. the domain parts leading to that social medium are in table media_dom';
COMMENT ON COLUMN fp_admin.media_catalog.icon_svg IS 'svg data for the icon in svg format, as text (<svg ...>...</svg>)';
COMMENT ON COLUMN fp_admin.media_catalog.importance IS '% value (with optional decimal places) to sort the list descending';
COMMENT ON COLUMN fp_admin.media_catalog.comment IS 'rules for brokenlinks.sh to decide if a link of this social medium is broken or ok';
COMMENT ON COLUMN fp_admin.media_catalog.rule_check IS 'result of random checks whether the rule is ok or not';
COMMENT ON COLUMN fp_admin.media_catalog.check_date IS 'date when the rule_check was done';

COMMENT ON TABLE fp_admin.media_catalog IS 'svg icon and name of social media';

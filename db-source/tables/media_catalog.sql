-- Table: fp_admin.media_catalog
-- name of social media with comments and rules for broken links

CREATE TABLE fp_admin.media_catalog (
  name text NOT NULL,
  importance real DEFAULT 50 NOT NULL,
  comment text,
  rule_check text,
  check_date date,
  CONSTRAINT media_catalog_pkey PRIMARY KEY (name),
  CONSTRAINT media_catalog_name_check CHECK (((name <> ''::text) AND (name = btrim(name))))
);

COMMENT ON COLUMN fp_admin.media_catalog.name IS 'name of the social medium. the domain parts leading to that social medium are in table media_dom. the app shows public/icons/<name>.svg, so every medium needs that file';
COMMENT ON COLUMN fp_admin.media_catalog.importance IS '% value (with optional decimal places) to sort the list descending';
COMMENT ON COLUMN fp_admin.media_catalog.comment IS 'rules for brokenlinks.sh to decide if a link of this social medium is broken or ok';
COMMENT ON COLUMN fp_admin.media_catalog.rule_check IS 'result of random checks whether the rule is ok or not';
COMMENT ON COLUMN fp_admin.media_catalog.check_date IS 'date when the rule_check was done';

COMMENT ON TABLE fp_admin.media_catalog IS 'name of social media with comments and rules for broken links';

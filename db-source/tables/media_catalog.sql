-- Table: fp_admin.media_catalog
-- the social media we know, with their importance for sorting. which domains lead to a medium is in media_dom

CREATE TABLE fp_admin.media_catalog (
  name text NOT NULL,
  importance real DEFAULT 50 NOT NULL,
  CONSTRAINT media_catalog_pkey PRIMARY KEY (name),
  CONSTRAINT media_catalog_name_check CHECK (((name <> ''::text) AND (name = btrim(name))))
);

COMMENT ON COLUMN fp_admin.media_catalog.name IS 'name of the social medium. the domain parts leading to that social medium are in table media_dom. the app shows public/icons/<name>.svg, so every medium needs that file';
COMMENT ON COLUMN fp_admin.media_catalog.importance IS '% value (with optional decimal places) to sort the list descending';

COMMENT ON TABLE fp_admin.media_catalog IS 'the social media we know, with their importance for sorting. which domains lead to a medium is in media_dom';

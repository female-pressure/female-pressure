-- Table: fp_admin.links
-- links structured by category - initial load using mig.links and mig.categories_help, see fp_admin_ext.sql

CREATE TABLE fp_admin.links (
  category text NOT NULL,
  link_name text NOT NULL,
  link link NOT NULL,
  language text DEFAULT 'en'::text NOT NULL,
  CONSTRAINT links_pkey PRIMARY KEY (category, link_name),
  CONSTRAINT links_link_name_check CHECK (((link_name <> ''::text) AND (link_name = btrim(link_name))))
);

ALTER TABLE fp_admin.links
  ADD CONSTRAINT links_category_fkey FOREIGN KEY (category) REFERENCES categories(category) ON UPDATE CASCADE;

COMMENT ON COLUMN fp_admin.links.category IS 'foreign key on table categories';
COMMENT ON COLUMN fp_admin.links.link_name IS 'name / title / short description of the link';
COMMENT ON COLUMN fp_admin.links.link IS 'data type link, checked according to the link constraints - probably urldecoded';
COMMENT ON COLUMN fp_admin.links.language IS 'not null, default "en". multiple languages allowed, e.g. en/de';

COMMENT ON TABLE fp_admin.links IS 'links structured by category - initial load using mig.links and mig.categories_help, see fp_admin_ext.sql';

-- Table: fp_admin.pronouns_catalog
-- catalog of pronouns to support the member when the personal pronouns decision is made. initial values see linear FEM-122

CREATE TABLE fp_admin.pronouns_catalog (
  pronoun text NOT NULL,
  CONSTRAINT pronouns_catalog_pkey PRIMARY KEY (pronoun)
);


COMMENT ON TABLE fp_admin.pronouns_catalog IS 'catalog of pronouns to support the member when the personal pronouns decision is made. initial values see linear FEM-122';

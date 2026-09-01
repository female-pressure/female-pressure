-- Table: fp_admin.pronouns_catalog
-- catalog of pronouns to support the member when the personal pronouns decision is made

CREATE TABLE fp_admin.pronouns_catalog (
  pronouns character varying(40) NOT NULL,
  rank smallint DEFAULT nextval('pronouns_catalog_rank_seq'::regclass) NOT NULL,
  CONSTRAINT pronouns_catalog_pkey PRIMARY KEY (pronouns),
  CONSTRAINT pronouns_catalog_rank_key UNIQUE (rank),
  CONSTRAINT pronouns_catalog_pronouns_check CHECK ((((pronouns)::text <> ''::text) AND ((pronouns)::text = lower(btrim((pronouns)::text))))),
  CONSTRAINT pronouns_catalog_rank_check CHECK ((rank > 0))
);

COMMENT ON COLUMN fp_admin.pronouns_catalog.pronouns IS 'a set of pronouns, lowercase. referenced by members.pronouns.
the app lets admins add and reorder. delete and rename is only possible if the set is not used yet by any member.
to replace a used set, add the new set, reassign those members, then delete the old set.';
COMMENT ON COLUMN fp_admin.pronouns_catalog.rank IS 'for sorting the catalog list. if a new set is inserted without a rank, the next value (in steps by 10) is automatically taken.
if the app sets the rank (admin edits pronouns page), a new item can be placed easily between 2 existing items - therefore the default increment is 10.';

COMMENT ON TABLE fp_admin.pronouns_catalog IS 'catalog of pronouns to support the member when the personal pronouns decision is made';

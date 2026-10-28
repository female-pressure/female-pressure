-- Table: fp_admin.sources_cat
-- catalog of sources of links (to be checked with the link check runner)

CREATE TABLE fp_admin.sources_cat (
  table_name text NOT NULL,
  fld_name text NOT NULL,
  fld_type text NOT NULL,
  not_null boolean DEFAULT false NOT NULL,
  man_replace boolean DEFAULT false NOT NULL,
  man_delete boolean DEFAULT false NOT NULL,
  excl_regex text,
  CONSTRAINT sources_cat_pkey PRIMARY KEY (table_name, fld_name)
);

COMMENT ON COLUMN fp_admin.sources_cat.table_name IS 'unqualified name (all code is supposed to use search_path fp_admin) of the table containing links';
COMMENT ON COLUMN fp_admin.sources_cat.fld_name IS 'name of the field containing the link';
COMMENT ON COLUMN fp_admin.sources_cat.fld_type IS 'data type of the field containing the link. if not ''link'' then certain links may be excluded';
COMMENT ON COLUMN fp_admin.sources_cat.not_null IS 'info if the link_fld can contain null values -> the query will contain where <link_fld> not null';
COMMENT ON COLUMN fp_admin.sources_cat.man_replace IS 'info if link replacements in this source should be done by an admin (manually) or all occurrencies at once';
COMMENT ON COLUMN fp_admin.sources_cat.man_delete IS 'info if broken links without replacement in this source should be deleted by an admin (manually) or all occurrencies at once';
COMMENT ON COLUMN fp_admin.sources_cat.excl_regex IS 'regex to exclude some links if the data type of the field is not ''link'' - e.g. projects.link ''^/project''';

COMMENT ON TABLE fp_admin.sources_cat IS 'catalog of sources of links (to be checked with the link check runner)';

-- Table: fp_admin.sourcelinks
-- links per source in granularity table and field (to be checked with the link check runner). dynamically loaded using table sources_cat

CREATE TABLE fp_admin.sourcelinks (
  link link NOT NULL,
  table_name text NOT NULL,
  fld_name text NOT NULL,
  cnt integer NOT NULL,
  loaded timestamp(0) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT sourcelinks_pkey PRIMARY KEY (link, table_name, fld_name),
  CONSTRAINT sourcelinks_cnt_check CHECK ((cnt > 0))
);

COMMENT ON COLUMN fp_admin.sourcelinks.table_name IS 'unqualified name (all code is supposed to use search_path fp_admin) of the table containing links';
COMMENT ON COLUMN fp_admin.sourcelinks.fld_name IS 'name of the field containing the link. must be of data type link (see domain link)';
COMMENT ON COLUMN fp_admin.sourcelinks.cnt IS 'count of occurrencies of this link in the field of a source table. e.g. 5 in table staticlinks means the link exists in 5 files';
COMMENT ON COLUMN fp_admin.sourcelinks.loaded IS 'timestamp without timezone, with pecision of minute. shows when the actual load happened';

COMMENT ON TABLE fp_admin.sourcelinks IS 'links per source in granularity table and field (to be checked with the link check runner). dynamically loaded using table sources_cat';

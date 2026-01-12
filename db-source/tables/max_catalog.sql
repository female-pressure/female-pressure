-- Table: fp_admin.max_catalog
-- maximum records per member_id for fieldsgeneres_conn, names and geo_conn

CREATE TABLE fp_admin.max_catalog (
  table_name text NOT NULL,
  type text NOT NULL,
  maximum smallint,
  interval interval,
  CONSTRAINT max_catalog_pkey PRIMARY KEY (table_name, type),
  CONSTRAINT max_catalog_check CHECK ((((maximum IS NOT NULL) AND ("interval" IS NULL)) OR ((maximum IS NULL) AND ("interval" IS NOT NULL))))
);

COMMENT ON COLUMN fp_admin.max_catalog.type IS 'name_type for names, value of path[1] for fieldsgenres_conn, ''all'' for geo_conn';
COMMENT ON COLUMN fp_admin.max_catalog.maximum IS 'used as permitted count of records per member_id for fieldsgeneres_conn, names and geo_conn';
COMMENT ON COLUMN fp_admin.max_catalog.interval IS 'interval string value, e.g. ''6 months''. can be used to check if a term ended, e.g. to change the slug';

COMMENT ON TABLE fp_admin.max_catalog IS 'maximum records per member_id for fieldsgeneres_conn, names and geo_conn';

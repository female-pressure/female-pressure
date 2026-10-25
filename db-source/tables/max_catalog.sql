-- Table: fp_admin.max_catalog
-- maximum records per member_id for fieldsgeneres_conn, names and geo_conn; interval to prevent slug_update, term to unlock and unset admin_id for a locked member_id, and ok validity of an admin linkcheck verdict

CREATE TABLE fp_admin.max_catalog (
  table_name text NOT NULL,
  type text NOT NULL,
  maximum smallint,
  interval interval,
  CONSTRAINT max_catalog_pkey PRIMARY KEY (table_name, type),
  CONSTRAINT max_catalog_check CHECK ((((maximum IS NOT NULL) AND ("interval" IS NULL)) OR ((maximum IS NULL) AND ("interval" IS NOT NULL))))
);

COMMENT ON COLUMN fp_admin.max_catalog.table_name IS 'name of the table who is monitored for this maximum or interval constraint';
COMMENT ON COLUMN fp_admin.max_catalog.type IS 'name_type for names, value of path[1] for fieldsgenres_conn, ''all'' for geo_conn, column for members';
COMMENT ON COLUMN fp_admin.max_catalog.maximum IS 'used as permitted count of records per member_id for fieldsgeneres_conn, names and geo_conn';
COMMENT ON COLUMN fp_admin.max_catalog.interval IS 'interval string value, e.g. ''6 months''. can be used to check if a term ended, e.g. to change the slug or to unlock a locked member_id
-> be aware that when maintenance.sh has to unlock a locked member_id (and to set admin_id to null) the actual term of locked status might be up to 24 hours';

COMMENT ON TABLE fp_admin.max_catalog IS 'maximum records per member_id for fieldsgeneres_conn, names and geo_conn; interval to prevent slug_update, term to unlock and unset admin_id for a locked member_id, and ok validity of an admin linkcheck verdict';

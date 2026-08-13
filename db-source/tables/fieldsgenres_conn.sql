-- Table: fp_admin.fieldsgenres_conn
-- the member's selected work fields and music genres

CREATE TABLE fp_admin.fieldsgenres_conn (
  member_id integer NOT NULL,
  name text NOT NULL,
  rank smallint NOT NULL,
  comment text,
  CONSTRAINT fieldsgenres_conn_pkey PRIMARY KEY (member_id, name)
);

ALTER TABLE fp_admin.fieldsgenres_conn
  ADD CONSTRAINT fieldsgenres_conn_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE;

ALTER TABLE fp_admin.fieldsgenres_conn
  ADD CONSTRAINT fieldsgenres_conn_name_fkey FOREIGN KEY (name) REFERENCES fieldsgenres(name) ON UPDATE CASCADE;

COMMENT ON COLUMN fp_admin.fieldsgenres_conn.rank IS 'for sorting. starts with 1 per member and workfield/musicgenre (set by procedure update_settings)';
COMMENT ON COLUMN fp_admin.fieldsgenres_conn.comment IS 'optional the member''s comment';

COMMENT ON TABLE fp_admin.fieldsgenres_conn IS 'the member''s selected work fields and music genres';

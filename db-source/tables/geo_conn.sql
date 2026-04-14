-- Table: fp_admin.geo_conn
-- the member's connected geo_id, e.g. city, island, populated place

CREATE TABLE fp_admin.geo_conn (
  member_id integer NOT NULL,
  geo_id integer NOT NULL,
  rank smallint NOT NULL,
  comment text,
  CONSTRAINT geo_conn_pkey PRIMARY KEY (member_id, geo_id)
);

ALTER TABLE fp_admin.geo_conn
  ADD CONSTRAINT geo_conn_geo_id_fkey FOREIGN KEY (geo_id) REFERENCES geo.geo(geo_id);

ALTER TABLE fp_admin.geo_conn
  ADD CONSTRAINT geo_conn_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE;

CREATE INDEX geo_conn_geo_id_idx ON fp_admin.geo_conn USING btree (geo_id);

COMMENT ON COLUMN fp_admin.geo_conn.member_id IS 'id of the member to whom the location is connected';
COMMENT ON COLUMN fp_admin.geo_conn.geo_id IS 'the connected location. references table geo.geo, used for the referenced data in materialized view geo_v';
COMMENT ON COLUMN fp_admin.geo_conn.rank IS 'for sort. normally set by app via procedure update_settings. not part of the primary key';
COMMENT ON COLUMN fp_admin.geo_conn.comment IS 'for optional future possibility that a member can comment on it''s location';

COMMENT ON TABLE fp_admin.geo_conn IS 'the member''s connected geo_id, e.g. city, island, populated place';

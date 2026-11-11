-- Table: fp_admin.legacy_del
-- table of the deleted legacy members, used for statistics (legacy members: members from before the relaunch of femalepressure.net on 2026-11-03)

CREATE TABLE fp_admin.legacy_del (
  member_id integer NOT NULL,
  created timestamp with time zone NOT NULL,
  member_since timestamp with time zone NOT NULL,
  deleted timestamp with time zone DEFAULT CURRENT_DATE NOT NULL,
  CONSTRAINT legacy_del_pkey PRIMARY KEY (member_id),
  CONSTRAINT legacy_del_check CHECK (((created <= member_since) AND (member_since < deleted)))
);

COMMENT ON COLUMN fp_admin.legacy_del.member_id IS 'member_ids of the gaps in member_id''s of legacy members';
COMMENT ON COLUMN fp_admin.legacy_del.created IS 'when the deleted member probably applied to join the fp network. if the application date was unknown then 4 days before member_since';
COMMENT ON COLUMN fp_admin.legacy_del.member_since IS 'when the deleted member probably became a member in the first place';
COMMENT ON COLUMN fp_admin.legacy_del.deleted IS 'when the member probably was deleted. if unknown an estimate based on legacy_del.member_since';

COMMENT ON TABLE fp_admin.legacy_del IS 'table of the deleted legacy members, used for statistics (legacy members: members from before the relaunch of femalepressure.net on 2026-11-03)';

-- Table: fp_admin.legacy_del
-- table of the deleted legacy members (legacy members are those imported from mysql), used for statistics. inserted by migration script /usr/home/femaly/test/postgres/mig/migration/fp_admin_load.sql
-- logic how unknown date values were estimated see comments on table mig.legacy_del_estimate and it's fields

CREATE TABLE fp_admin.legacy_del (
  member_id integer NOT NULL,
  created timestamp with time zone NOT NULL,
  member_since timestamp with time zone NOT NULL,
  deleted timestamp with time zone DEFAULT CURRENT_DATE NOT NULL,
  CONSTRAINT legacy_del_pkey PRIMARY KEY (member_id),
  CONSTRAINT legacy_del_check CHECK (((created <= member_since) AND (member_since < deleted)))
);

COMMENT ON COLUMN fp_admin.legacy_del.member_id IS 'member_ids of the gaps in mig.contact.rec_id - mig.contact is the direct import from the members table in the mysql db';
COMMENT ON COLUMN fp_admin.legacy_del.created IS 'when the deleted member probably applied to join the fp network. migrated from mig.fp_general.date_added. if date_added is unknown then 4 days before member_since';
COMMENT ON COLUMN fp_admin.legacy_del.member_since IS 'when the deleted member probably became a member in the first place. migrated from mig.fp_general.member_since. if unknown fp_general.member_since_estimate. if not in fp_general, then migrated from mig.legacy_del_estimate.member_since';
COMMENT ON COLUMN fp_admin.legacy_del.deleted IS 'when the member probably was deleted. migrated from mig.fp_general.date_deleted. if null, from mig.fp_general.deleted_estimate. if not present in mig.fp_general, from mig.legacy_del_estimate.deleted';

COMMENT ON TABLE fp_admin.legacy_del IS 'table of the deleted legacy members (legacy members are those imported from mysql), used for statistics. inserted by migration script /usr/home/femaly/test/postgres/mig/migration/fp_admin_load.sql
logic how unknown date values were estimated see comments on table mig.legacy_del_estimate and it''s fields';

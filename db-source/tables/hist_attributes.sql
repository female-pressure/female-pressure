-- Table: fp_admin.hist_attributes
-- history table for attributes defined in hist_catalog

CREATE TABLE fp_admin.hist_attributes (
  member_id integer NOT NULL,
  attribute text NOT NULL,
  created timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  value text NOT NULL,
  value_arr text[],
  CONSTRAINT hist_attributes_pkey PRIMARY KEY (member_id, attribute, created, value)
);

ALTER TABLE fp_admin.hist_attributes
  ADD CONSTRAINT hist_attributes_attribute_fkey FOREIGN KEY (attribute) REFERENCES hist_catalog(attribute) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE fp_admin.hist_attributes
  ADD CONSTRAINT hist_attributes_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.hist_attributes.member_id IS 'the members.member_id - all history records refer to a member';
COMMENT ON COLUMN fp_admin.hist_attributes.attribute IS 'refers to hist_catalog.attribute, the name of the attribute / field whose history is stored';
COMMENT ON COLUMN fp_admin.hist_attributes.created IS 'timestamp when the insert of the record took place - default is the current timestamp, but differently for legacy members (members from before the relaunch of femalepressure.net on 2026-11-03)';
COMMENT ON COLUMN fp_admin.hist_attributes.value IS 'the attribute''s value, as text. if value is stored as text array, the array values concatenated with '' | ''';
COMMENT ON COLUMN fp_admin.hist_attributes.value_arr IS 'the attribute''s value, as text array - null if value is stored as simple text';

COMMENT ON TABLE fp_admin.hist_attributes IS 'history table for attributes defined in hist_catalog';

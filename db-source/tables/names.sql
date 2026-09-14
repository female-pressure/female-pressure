-- Table: fp_admin.names
-- all the member's related names by name_type, with possible links (web/mail/tel) and region

CREATE TABLE fp_admin.names (
  member_id integer NOT NULL,
  name_type name_type NOT NULL,
  rank smallint NOT NULL,
  name citext,
  web_link link,
  web_link_sm text,
  email mail,
  phone tel,
  region_project text,
  search_name text GENERATED ALWAYS AS (lt_unaccent((name)::text)) STORED,
  flat_name text GENERATED ALWAYS AS (lt_unaccent_flat((name)::text)) STORED,
  CONSTRAINT names_pkey PRIMARY KEY (member_id, name_type, rank),
  CONSTRAINT names_check CHECK ((((name_type = ANY ('{display_name,alias,band,affiliation}'::name_type[])) AND (name IS NOT NULL)) OR ((name_type = 'booking_contact'::name_type) AND ((web_link IS NOT NULL) OR (email IS NOT NULL) OR (phone IS NOT NULL))) OR ((name_type = 'link'::name_type) AND (web_link IS NOT NULL) AND (email IS NULL) AND (phone IS NULL) AND (region_project IS NULL)))),
  CONSTRAINT names_name_check CHECK ((((name)::text <> ''::text) AND ((name)::text = btrim((name)::text)))),
  CONSTRAINT names_rank_check CHECK ((((rank > 0) AND (name_type <> 'display_name'::name_type)) OR (rank = 1))),
  CONSTRAINT names_region_project_check CHECK (((region_project <> ''::text) AND (region_project = btrim(region_project)))),
  CONSTRAINT names_web_link_check CHECK (((web_link)::text <> 'https://🏆🤡💚.🏆🤡💚/'::text))
);

ALTER TABLE fp_admin.names
  ADD CONSTRAINT names_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE;

ALTER TABLE fp_admin.names
  ADD CONSTRAINT names_web_link_sm_fkey FOREIGN KEY (web_link_sm) REFERENCES media_catalog(name) ON UPDATE CASCADE ON DELETE SET NULL;

CREATE UNIQUE INDEX names_member_id_name_idx ON fp_admin.names USING btree (member_id, name) WHERE (name_type = ANY (ARRAY['display_name'::name_type, 'alias'::name_type]));

CREATE UNIQUE INDEX names_member_id_name_type_name_idx ON fp_admin.names USING btree (member_id, name_type, name) WHERE (name_type <> 'booking_contact'::name_type);

CREATE UNIQUE INDEX names_member_id_name_type_web_link_idx ON fp_admin.names USING btree (member_id, name_type, web_link) WHERE (name_type <> 'booking_contact'::name_type);

CREATE UNIQUE INDEX names_member_id_region_project_name_email_web_link_phone_idx ON fp_admin.names USING btree (member_id, region_project, name, email, web_link, phone) NULLS NOT DISTINCT WHERE (name_type = 'booking_contact'::name_type);

COMMENT ON COLUMN fp_admin.names.member_id IS 'foreign key referencing members.member_id';
COMMENT ON COLUMN fp_admin.names.name_type IS 'ENUM Type: display_name, alias, band, affiliation, booking_contact, link - details see docs/db_types.html';
COMMENT ON COLUMN fp_admin.names.rank IS 'rank within member_id and name_type, unique not null. for display_name always 1.';
COMMENT ON COLUMN fp_admin.names.name IS 'the name belonging to this name_type entry, caseinsensitive - not null for all name_types except link and booking_contact';
COMMENT ON COLUMN fp_admin.names.web_link IS 'not null with name_type link, possible for all other name_types - unique per member and name_type except for booking_contact - syntax see domain link in docs/db_types.html';
COMMENT ON COLUMN fp_admin.names.web_link_sm IS 'always set by trigger: name of the social medium this web_link belongs to - set if the domain matches a dom_part in media_dom';
COMMENT ON COLUMN fp_admin.names.email IS 'email address, basically used for the booking_contact name_type - syntax see domain mail in docs/db_types.html';
COMMENT ON COLUMN fp_admin.names.phone IS 'international numbers only - syntax see domain tel in docs/db_types.html';
COMMENT ON COLUMN fp_admin.names.region_project IS 'free text field to store a region and/or project - especially useful for booking_contact entries';
COMMENT ON COLUMN fp_admin.names.search_name IS 'generated field to search for names: name without accents, lower case, no leading or trailing blanks';
COMMENT ON COLUMN fp_admin.names.flat_name IS 'generated field to search for names: only the letters and numeric digits of the search_name - details see comment on function lt_unaccent_flat';

COMMENT ON TABLE fp_admin.names IS 'all the member''s related names by name_type, with possible links (web/mail/tel) and region';

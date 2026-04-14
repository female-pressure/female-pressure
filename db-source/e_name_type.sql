-- Enum: fp_admin.name_type
-- This ENUM is only used in table names. The following rules are ensured by unique indexes, table constraints and triggers.
-- Unique rules for each member:
-- 	within any name_type the fields name and web_link must have unique values (null values in the name field of name_type link are ok)
-- 	for the name_types display_name and alias the field name must have unique values
-- display_name - only 1 display_name with rank 1 possible. insert only for member_ids with member_status < member (non artists create it on create account)
-- alias - all names allowed except the display_name
-- band - name of a band. can be ident with the display_name or with an alias
-- affiliation - record label/crew name/... eg. hard wax or drömfakultäten (they are no band)
-- booking_contact - name must be set and at least one of web_link, email, phone. region_project is optional
-- link - personal web_links. the first with rank 1 is the primary link. 1 web_link must be set, name field can be null, other fields must be null

CREATE TYPE fp_admin.name_type AS ENUM (
  'display_name',
  'alias',
  'band',
  'affiliation',
  'booking_contact',
  'link'
);

-- Enum: fp_admin.name_type
-- This ENUM is only used in table names. The following rules are ensured by unique indexes, table constraints and triggers.
-- Unique rules for each member:
-- 	within any name_type, except booking_contact, the fields name and web_link must have unique values (name must be null for name_type link, web_link is not null for name_type link and may be null for all other name_types)
-- 	for the name_types display_name and alias the field name must have unique values
-- display_name - only 1 display_name with rank 1 possible. insert only for member_ids with member_status < admin_only (non artists create it on create account), mandatory for members with member_status >= admin_only
-- alias - all names allowed except the display_name
-- band - name of a band. can be ident with the display_name or with an alias
-- affiliation - record label/crew name/... eg. hard wax or drömfakultäten (they are no band)
-- booking_contact - one of web_link, email, phone is mandatory. region_project and name are optional. concat(region_project, name, email, phone, web_link) is unique.
-- link - personal web_links. the first with rank 1 is the primary link. for members with member_status > admin_only 1 web_link must be set, for admin_only links are optional. name field can be null, other fields must be null

CREATE TYPE fp_admin.name_type AS ENUM (
  'display_name',
  'alias',
  'band',
  'affiliation',
  'booking_contact',
  'link'
);

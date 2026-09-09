-- Enum: fp_admin.disclosure
-- ENUM to disclose the content of a field:
-- - public  - the content is visible for any visitors of the site as well as members and admins
-- - members - the content is visible for members and admins only
-- - private - the content is visible for admins only

CREATE TYPE fp_admin.disclosure AS ENUM (
  'public',
  'members',
  'private'
);

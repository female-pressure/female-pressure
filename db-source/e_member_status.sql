-- Enum: fp_admin.member_status
-- ENUM Type for member related workflows and processes in the app. Only used in table members. Updates are only forward possible, from a lower to the next higher status.
-- The status 'deceased_member' is bound to the field 'year_deceased' and cannot be updated directly
-- Connection to admin_status: only the member stati 'admin_only' and 'member' are allowed to have an admin_status

CREATE TYPE fp_admin.member_status AS ENUM (
  'applicant',
  'approved',
  'admin_only',
  'member',
  'deceased_member'
);

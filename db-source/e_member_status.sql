-- Enum: fp_admin.member_status
-- ENUM Type for member related workflows and processes in the app. Updates are only forward possible, from a lower to the next higher status. exception of that rule is when an approved member creates it's account - then the status jumps from 'approved' to 'member'.
-- The status 'deceased_member' is bound to the field 'year_deceased' and cannot be updated directly.
-- Connection to admin_status: only the member stati 'admin_only' and 'member' are allowed to have an admin_status

CREATE TYPE fp_admin.member_status AS ENUM (
  'applicant',
  'approved',
  'admin_only',
  'member',
  'deceased_member'
);

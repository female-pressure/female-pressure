-- Enum: fp_admin.member_status

CREATE TYPE fp_admin.member_status AS ENUM (
  'admin_only',
  'applicant',
  'approved',
  'member',
  'deceased_member'
);

-- Enum: fp_admin.admin_status
-- ENUM of the status of admins of the fp website. the admin_status indicates what an admin can do. The values in ascending order:
-- approval - can approve / decline join requests, also can see which accounts are pending (approved members who have not yet created their account), and re-send create account link if necessary
-- admin - can see member updates (mailing list subscription requests, deleted members), can edit pages (events, links, press, podcast, projects), plus everything approval can do/see
-- superadmin - can do everything approval and admin can do plus also admin members (update their profiles etc.) and edit the table max_catalog
-- Connection to member_status: only the member stati 'admin_only' and 'member' are allowed to have an admin_status.
-- -> because this is an enumeration data type you can handle the values as if they were integers, e.g. ... where admin_status < superadmin -> covers approval and admin

CREATE TYPE fp_admin.admin_status AS ENUM (
  'approval',
  'admin',
  'superadmin'
);

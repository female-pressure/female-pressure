-- Table: fp_admin.log
-- log of member related actions taken by maintenance.sh + all approved and deleted members (insert via trigger)

CREATE TABLE fp_admin.log (
  member_id integer NOT NULL,
  ts timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  action text NOT NULL,
  reason text NOT NULL,
  actor text NOT NULL,
  display_name text,
  web_link text,
  member_status member_status NOT NULL,
  admin_status admin_status,
  inviter_id integer,
  admin_id integer,
  created timestamp with time zone,
  approved timestamp with time zone,
  member_since timestamp with time zone,
  email text,
  email_tobe text,
  first_name text,
  last_name text,
  nickname text,
  special_gender boolean,
  gender_explain text,
  join_motive text,
  leave_motive text,
  subscribe_ml boolean,
  workfields text[],
  comment text,
  anonymized boolean DEFAULT false NOT NULL,
  decline_type text,
  CONSTRAINT log_pkey PRIMARY KEY (member_id, ts, action),
  CONSTRAINT log_decline_type_check CHECK (((decline_type <> ''::text) AND (decline_type = TRIM(BOTH FROM decline_type))))
);

COMMENT ON COLUMN fp_admin.log.member_id IS 'the concerned member''s member_id';
COMMENT ON COLUMN fp_admin.log.ts IS 'current timestamp, when the log record was created or the run''s timestamp of the script';
COMMENT ON COLUMN fp_admin.log.action IS 'description of the action, eventually actions taken';
COMMENT ON COLUMN fp_admin.log.reason IS 'why it was necessary to take some action - or actor explained, eg. APP/manual';
COMMENT ON COLUMN fp_admin.log.actor IS 'maintenance.sh or update_members trigger';
COMMENT ON COLUMN fp_admin.log.display_name IS 'the concerned member''s display name from table names';
COMMENT ON COLUMN fp_admin.log.web_link IS 'the concerned member''s primary web_link from table names';
COMMENT ON COLUMN fp_admin.log.member_status IS 'the concerned member''s member_status';
COMMENT ON COLUMN fp_admin.log.admin_status IS 'the concerned member''s admin_status (if any)';
COMMENT ON COLUMN fp_admin.log.inviter_id IS 'if the member was invited, the member_id of the inviting admin. details see comment on members.inviter_id';
COMMENT ON COLUMN fp_admin.log.admin_id IS 'if set, the member_id of the admin who triggered the in log.action referenced action. set by app in table members';
COMMENT ON COLUMN fp_admin.log.created IS 'the concerned member''s timestamp when the members table record was created - details see comment on members.created';
COMMENT ON COLUMN fp_admin.log.approved IS 'the concerned member''s timestamp of approval - details see comment on members.approved';
COMMENT ON COLUMN fp_admin.log.member_since IS 'the concerned member''s timestamp when member_status was updated to member - details see comment on members.member_since';
COMMENT ON COLUMN fp_admin.log.email IS 'the concerned member''s email';
COMMENT ON COLUMN fp_admin.log.email_tobe IS 'the concerned member''s email_tobe';
COMMENT ON COLUMN fp_admin.log.first_name IS 'the concerned member''s first_name';
COMMENT ON COLUMN fp_admin.log.last_name IS 'the concerned member''s last_name';
COMMENT ON COLUMN fp_admin.log.nickname IS 'the concerned member''s nickname';
COMMENT ON COLUMN fp_admin.log.special_gender IS 'logged for applicants only, on approval. steems from members.special_gender, where it is not null. here nullable for other actions not logging this field';
COMMENT ON COLUMN fp_admin.log.gender_explain IS 'for applicants only. explanation of gender, mandatory if special_gender = no (the answer to the gender question)';
COMMENT ON COLUMN fp_admin.log.join_motive IS 'A short description why the member wanted to join (join request)';
COMMENT ON COLUMN fp_admin.log.leave_motive IS 'A short description why the member wanted to leave (delete account)';
COMMENT ON COLUMN fp_admin.log.subscribe_ml IS 'logged for applicants, on approval. description see members.subscribe_ml';
COMMENT ON COLUMN fp_admin.log.workfields IS 'logged for applicants, on approval. array of workfields - no reference on table fieldsgenres, because log is history, not reflecting changes of workfields';
COMMENT ON COLUMN fp_admin.log.comment IS 'members.comment field, logged when applicants are approved and on delete from members table';
COMMENT ON COLUMN fp_admin.log.anonymized IS 'true if the record was anonymized (probably by the maintenance script) - for easy identifying anonymized records. "coalesce(email, email_tobe) not null" is no alternative, because there are members without any email';
COMMENT ON COLUMN fp_admin.log.decline_type IS 'type of reason why an admin declined an applicant - set by the app, dependent on the admin form. No ENUM created - for more flexibility';

COMMENT ON TABLE fp_admin.log IS 'log of member related actions taken by maintenance.sh + all approved and deleted members (insert via trigger)';

-- Table: fp_admin.log
-- log of member related actions taken by maintenance.sh + all deleted members (insert via trigger)

CREATE TABLE fp_admin.log (
  member_id integer NOT NULL,
  ts timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  reason text NOT NULL,
  actor text NOT NULL,
  action text NOT NULL,
  display_name text,
  member_status member_status NOT NULL,
  email text,
  email_tobe text,
  first_name text,
  last_name text,
  nickname text,
  leave_motive text,
  admin_id integer,
  CONSTRAINT log_pkey PRIMARY KEY (member_id, ts, reason)
);

COMMENT ON COLUMN fp_admin.log.member_id IS 'the concerned member''s member_id';
COMMENT ON COLUMN fp_admin.log.ts IS 'current timestamp, when the log record was created or the run''s timestamp of the script';
COMMENT ON COLUMN fp_admin.log.reason IS 'why it was necessary to take some action - or actor explained, eg. APP/manual';
COMMENT ON COLUMN fp_admin.log.actor IS 'maintenance.sh or update_members trigger';
COMMENT ON COLUMN fp_admin.log.action IS 'description of the action, eventually actions taken';
COMMENT ON COLUMN fp_admin.log.display_name IS 'the concerned member''s display name from table names - if relevant';
COMMENT ON COLUMN fp_admin.log.member_status IS 'the concerned member''s member_status';
COMMENT ON COLUMN fp_admin.log.email IS 'the concerned member''s email - if relevant';
COMMENT ON COLUMN fp_admin.log.email_tobe IS 'the concerned member''s email_tobe - if relevant';
COMMENT ON COLUMN fp_admin.log.first_name IS 'the concerned member''s first_name - if relevant';
COMMENT ON COLUMN fp_admin.log.last_name IS 'the concerned member''s last_name - if relevant';
COMMENT ON COLUMN fp_admin.log.nickname IS 'the concerned member''s nickname - if relevant';
COMMENT ON COLUMN fp_admin.log.leave_motive IS 'A short description why the member wanted to leave (delete account)';
COMMENT ON COLUMN fp_admin.log.admin_id IS 'the member_id of the admin who probably set the lock (reason locked_expired)';

COMMENT ON TABLE fp_admin.log IS 'log of member related actions taken by maintenance.sh + all deleted members (insert via trigger)';

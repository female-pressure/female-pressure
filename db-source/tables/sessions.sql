-- Table: fp_admin.sessions
-- technical table to make user sessions persistent on the server. used by the app's session management.

CREATE TABLE fp_admin.sessions (
  token text NOT NULL,
  member_id integer NOT NULL,
  expires_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT sessions_pkey PRIMARY KEY (token)
);

ALTER TABLE fp_admin.sessions
  ADD CONSTRAINT sessions_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.sessions.token IS 'primary key, the unique token from the app''s session manangement';
COMMENT ON COLUMN fp_admin.sessions.member_id IS 'foreign key referencing the members table';
COMMENT ON COLUMN fp_admin.sessions.expires_at IS 'timestamp when the session expires, handled by the app''s session management';
COMMENT ON COLUMN fp_admin.sessions.created_at IS 'timestamp when the session was created. set per default to current_timestamp on insert';
COMMENT ON COLUMN fp_admin.sessions.updated_at IS 'timestamp when the session was last updated. initiated with the current timestamp, then handled by the app''s session management';

COMMENT ON TABLE fp_admin.sessions IS 'technical table to make user sessions persistent on the server. used by the app''s session management.';

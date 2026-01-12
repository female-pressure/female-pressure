-- Table: fp_admin.ml_requests
-- todo list for admins to subscribe members to the mailinglist

CREATE TABLE fp_admin.ml_requests (
  member_id integer NOT NULL,
  request timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  done timestamp with time zone,
  done_email mail,
  already_sub boolean,
  CONSTRAINT ml_requests_pkey PRIMARY KEY (member_id)
);

ALTER TABLE fp_admin.ml_requests
  ADD CONSTRAINT ml_requests_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.ml_requests.member_id IS 'member_id from table members';
COMMENT ON COLUMN fp_admin.ml_requests.request IS 'timestamp when the request was made, i.e. when the record was inserted:
by trigger update_members when member_status changes from approved to member and subscribe_ml is set or by the app when a request_button is pressed';
COMMENT ON COLUMN fp_admin.ml_requests.done IS 'timestamp when the admin says (via admin form) that this subscription was made with the current members.email';
COMMENT ON COLUMN fp_admin.ml_requests.done_email IS 'to remember the current members.email this subscription was made with. to be updated by the app together with done';
COMMENT ON COLUMN fp_admin.ml_requests.already_sub IS 'if yes, the request was in vain, because the member was already subscribed with the done_email';

COMMENT ON TABLE fp_admin.ml_requests IS 'todo list for admins to subscribe members to the mailinglist';

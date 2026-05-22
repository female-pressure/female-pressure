-- Table: fp_admin.ml_requests
-- todo list for admins to subscribe members to the mailinglist. primary key is (member_id, request).
-- members can unsubscribe only outside the app. to enable a (re-)subscription the request timestamp is added to the primary key. for the minimum period between 2 subscriptions see table max_catalog

CREATE TABLE fp_admin.ml_requests (
  member_id integer NOT NULL,
  request timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  done timestamp with time zone,
  done_email mail,
  CONSTRAINT ml_requests_pkey PRIMARY KEY (member_id, request)
);

ALTER TABLE fp_admin.ml_requests
  ADD CONSTRAINT ml_requests_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.ml_requests.member_id IS 'member_id from table members';
COMMENT ON COLUMN fp_admin.ml_requests.request IS 'timestamp when the request was made, i.e. when the record was inserted:
by trigger update_members when member_status changes from approved to member and subscribe_ml is set or by the app when a request_button is pressed';
COMMENT ON COLUMN fp_admin.ml_requests.done IS 'timestamp when an admin has handled the request. either the subscription was made with the done_email or the done_email was already subscribed';
COMMENT ON COLUMN fp_admin.ml_requests.done_email IS 'to remember the current members.email this subscription (or check) was made with. to be updated by the app together with done';

COMMENT ON TABLE fp_admin.ml_requests IS 'todo list for admins to subscribe members to the mailinglist. primary key is (member_id, request).
members can unsubscribe only outside the app. to enable a (re-)subscription the request timestamp is added to the primary key. for the minimum period between 2 subscriptions see table max_catalog';

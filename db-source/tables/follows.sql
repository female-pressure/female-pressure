-- Table: fp_admin.follows
-- some ❤ or 👍 or ... to show appreciation inter members - the icon decides the app. not migrated

CREATE TABLE fp_admin.follows (
  follower_id integer NOT NULL,
  being_followed_id integer NOT NULL,
  CONSTRAINT follows_pkey PRIMARY KEY (follower_id, being_followed_id)
);

ALTER TABLE fp_admin.follows
  ADD CONSTRAINT follows_being_followed_id_fkey FOREIGN KEY (being_followed_id) REFERENCES members(member_id) ON DELETE CASCADE;

ALTER TABLE fp_admin.follows
  ADD CONSTRAINT follows_follower_id_fkey FOREIGN KEY (follower_id) REFERENCES members(member_id) ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.follows.follower_id IS 'member_id of the member showing appreciation';
COMMENT ON COLUMN fp_admin.follows.being_followed_id IS 'member_id of the appreciated member';

COMMENT ON TABLE fp_admin.follows IS 'some ❤ or 👍 or ... to show appreciation inter members - the icon decides the app. not migrated';

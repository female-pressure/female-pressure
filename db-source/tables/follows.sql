-- Table: fp_admin.follows
-- A members possibility to bookmark other members she/he finds interesting. As this is most probably combined with somehow liking this other member, the symbol for bookmarking is a ❤
-- As this table's only use is to bookmark other members, the name is a bit misleading. It has nothing to do with followers etc. in social media platforms. not migrated

CREATE TABLE fp_admin.follows (
  follower_id integer NOT NULL,
  being_followed_id integer NOT NULL,
  CONSTRAINT follows_pkey PRIMARY KEY (follower_id, being_followed_id)
);

ALTER TABLE fp_admin.follows
  ADD CONSTRAINT follows_being_followed_id_fkey FOREIGN KEY (being_followed_id) REFERENCES members(member_id) ON DELETE CASCADE;

ALTER TABLE fp_admin.follows
  ADD CONSTRAINT follows_follower_id_fkey FOREIGN KEY (follower_id) REFERENCES members(member_id) ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.follows.follower_id IS 'member_id of the member setting a bookmark (and probably liking) for another member or her/himself';
COMMENT ON COLUMN fp_admin.follows.being_followed_id IS 'member_id of the bookmarked (and probably liked) member';

COMMENT ON TABLE fp_admin.follows IS 'A members possibility to bookmark other members she/he finds interesting. As this is most probably combined with somehow liking this other member, the symbol for bookmarking is a ❤
As this table''s only use is to bookmark other members, the name is a bit misleading. It has nothing to do with followers etc. in social media platforms. not migrated';

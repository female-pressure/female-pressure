-- Table: fp_admin.bookmarks
-- A member's possibility to bookmark another member's profile in a saved profiles list. The symbol for bookmarking is a heart icon.

CREATE TABLE fp_admin.bookmarks (
  member_id integer NOT NULL,
  bookmark_id integer NOT NULL,
  CONSTRAINT bookmarks_pkey PRIMARY KEY (member_id, bookmark_id)
);

ALTER TABLE fp_admin.bookmarks
  ADD CONSTRAINT bookmarks_bookmark_id_fkey FOREIGN KEY (bookmark_id) REFERENCES members(member_id) ON DELETE CASCADE;

ALTER TABLE fp_admin.bookmarks
  ADD CONSTRAINT bookmarks_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.bookmarks.member_id IS 'member_id of the member setting a bookmark';
COMMENT ON COLUMN fp_admin.bookmarks.bookmark_id IS 'member_id of the bookmarked profile';

COMMENT ON TABLE fp_admin.bookmarks IS 'A member''s possibility to bookmark another member''s profile in a saved profiles list. The symbol for bookmarking is a heart icon.';

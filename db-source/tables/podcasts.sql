-- Table: fp_admin.podcasts
-- female:pressure podcasts -> initial load from https://femalepressure.wordpress.com/podcast/, using scrape_load.js

CREATE TABLE fp_admin.podcasts (
  number integer NOT NULL,
  is_special boolean DEFAULT false NOT NULL,
  special_title text,
  member_id integer,
  recording_artist text,
  podcast_link link,
  description_html text NOT NULL,
  tracklist text[] NOT NULL,
  comment text,
  cover text,
  CONSTRAINT podcasts_pkey PRIMARY KEY (number, is_special),
  CONSTRAINT podcasts_check CHECK ((is_special = (special_title IS NOT NULL))),
  CONSTRAINT podcasts_check1 CHECK (((member_id IS NULL) OR (recording_artist IS NOT NULL))),
  CONSTRAINT podcasts_comment_check CHECK (((comment <> ''::text) AND (comment = btrim(comment)))),
  CONSTRAINT podcasts_cover_check CHECK ((cover ~ '^\S+.*\.[A-Za-z0-9]{2,4}$'::text)),
  CONSTRAINT podcasts_description_html_check CHECK (((description_html <> ''::text) AND (description_html = btrim(description_html)))),
  CONSTRAINT podcasts_recording_artist_check CHECK (((recording_artist <> ''::text) AND (recording_artist = btrim(recording_artist)))),
  CONSTRAINT podcasts_special_title_check CHECK (((special_title <> ''::text) AND (special_title = btrim(special_title)))),
  CONSTRAINT podcasts_tracklist_check CHECK (((array_length(tracklist, 1) IS NOT NULL) AND (array_position(tracklist, NULL::text) IS NULL) AND (''::text <> ALL (tracklist))))
);

ALTER TABLE fp_admin.podcasts
  ADD CONSTRAINT podcasts_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE SET NULL;

COMMENT ON COLUMN fp_admin.podcasts.number IS 'the podcast''s number as published on the website, for special edition number of the last podcast (hidden)';
COMMENT ON COLUMN fp_admin.podcasts.is_special IS 'true for special edition podcasts - only one special edition podcast possible for one normal podcast';
COMMENT ON COLUMN fp_admin.podcasts.special_title IS 'title for special edition podcasts. gets the number of the last normal podcast to ensure correct sort';
COMMENT ON COLUMN fp_admin.podcasts.member_id IS 'the member_id of the recording artist, if she is a member - to enable a link to her profile. the field recording_artist is independent from the names (display_name, aliases) connnected to this member_id';
COMMENT ON COLUMN fp_admin.podcasts.recording_artist IS 'artist name of the recording artist. always set manually, for non-members and as well for members. if the member_id is set, the recording artist also must be set but can have a name other than it''s display_name or aliases';
COMMENT ON COLUMN fp_admin.podcasts.podcast_link IS 'link to the podcast, usually soundcloud. can be null if the podcast isn''t available any more, just for documentary reasons';
COMMENT ON COLUMN fp_admin.podcasts.description_html IS 'description as html, including artist link(s)';
COMMENT ON COLUMN fp_admin.podcasts.tracklist IS 'tracklist items including link-html, optional track numbers in different formats as on website';
COMMENT ON COLUMN fp_admin.podcasts.comment IS 'comment after tracklist - text including html of optional embedded links';
COMMENT ON COLUMN fp_admin.podcasts.cover IS 'name of the cover image file in the filesystem. must not contain blanks, can contain a path; nullable for now, maybe in the future not null when all images are fetched from soundcloud
probable content will be editionnumber-ispecial?X-cover.[extension of the soundcloud file]';

COMMENT ON TABLE fp_admin.podcasts IS 'female:pressure podcasts -> initial load from https://femalepressure.wordpress.com/podcast/, using scrape_load.js';

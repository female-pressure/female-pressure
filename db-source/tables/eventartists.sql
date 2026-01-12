-- Table: fp_admin.eventartists
-- artists of an event. initial load from fempress.html, using get_events.js, not migrated

CREATE TABLE fp_admin.eventartists (
  date date NOT NULL,
  event text NOT NULL,
  location text NOT NULL,
  rank smallint NOT NULL,
  artist text NOT NULL,
  delimiter text,
  member_id integer,
  CONSTRAINT eventartists_pkey PRIMARY KEY (date, event, location, rank),
  CONSTRAINT eventartists_artist_check CHECK (((artist <> ''::text) AND (artist = btrim(artist))))
);

ALTER TABLE fp_admin.eventartists
  ADD CONSTRAINT eventartists_date_event_location_fkey FOREIGN KEY (date, event, location) REFERENCES events(date, event, location) MATCH FULL ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE fp_admin.eventartists
  ADD CONSTRAINT eventartists_member_id_fkey FOREIGN KEY (member_id) REFERENCES members(member_id) ON DELETE SET NULL;

COMMENT ON COLUMN fp_admin.eventartists.date IS 'part of foreign key from table events';
COMMENT ON COLUMN fp_admin.eventartists.event IS 'part of foreign key from table events';
COMMENT ON COLUMN fp_admin.eventartists.location IS 'part of foreign key from table events';
COMMENT ON COLUMN fp_admin.eventartists.rank IS 'the artists position in the lineup list';
COMMENT ON COLUMN fp_admin.eventartists.artist IS 'the artists name at this event, also for members a free text';
COMMENT ON COLUMN fp_admin.eventartists.delimiter IS 'for the lineup list, after the artists name. blanks must be included. maybe null for artists last in list';
COMMENT ON COLUMN fp_admin.eventartists.member_id IS 'if the artist is a member, her name can be shown as link to her profile';

COMMENT ON TABLE fp_admin.eventartists IS 'artists of an event. initial load from fempress.html, using get_events.js, not migrated';

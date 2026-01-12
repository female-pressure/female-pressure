-- Table: fp_admin.events
-- maintained by indigo, not migrated (initial load via get_events.js). lineup is built with: start_word + artist1 + artist1.delimiter + artist2 + artist2.delimiter ...

CREATE TABLE fp_admin.events (
  date date NOT NULL,
  event text NOT NULL,
  location text NOT NULL,
  loc_link link,
  city text,
  info text,
  info_link link,
  start_word text,
  CONSTRAINT events_pkey PRIMARY KEY (date, event, location),
  CONSTRAINT events_city_check CHECK ((city = btrim(city))),
  CONSTRAINT events_event_check CHECK (((event <> ''::text) AND (event = btrim(event)))),
  CONSTRAINT events_info_check CHECK ((info = btrim(info))),
  CONSTRAINT events_location_check CHECK (((location <> ''::text) AND (location = btrim(location))))
);

COMMENT ON COLUMN fp_admin.events.date IS 'date when the event happens';
COMMENT ON COLUMN fp_admin.events.event IS 'the event''s name - mostly female:pressure';
COMMENT ON COLUMN fp_admin.events.location IS 'location of the event - can be an online location';
COMMENT ON COLUMN fp_admin.events.loc_link IS 'an url related to the location';
COMMENT ON COLUMN fp_admin.events.city IS 'the city where the event happens - if not online';
COMMENT ON COLUMN fp_admin.events.info IS 'further info about the event';
COMMENT ON COLUMN fp_admin.events.info_link IS 'an url giving further information';
COMMENT ON COLUMN fp_admin.events.start_word IS 'phrase at the beginning of the lineup, without trailing blanks - this blank is inserted in the query';

COMMENT ON TABLE fp_admin.events IS 'maintained by indigo, not migrated (initial load via get_events.js). lineup is built with: start_word + artist1 + artist1.delimiter + artist2 + artist2.delimiter ...';

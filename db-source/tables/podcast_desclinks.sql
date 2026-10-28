-- Table: fp_admin.podcast_desclinks
-- table for links in podcasts.description_html, for better support of the link check runner

CREATE TABLE fp_admin.podcast_desclinks (
  number integer NOT NULL,
  is_special boolean NOT NULL,
  desclink link NOT NULL,
  cnt smallint NOT NULL,
  CONSTRAINT podcast_desclinks_pkey PRIMARY KEY (number, is_special, desclink)
);

ALTER TABLE fp_admin.podcast_desclinks
  ADD CONSTRAINT podcast_desclinks_number_is_special_fkey FOREIGN KEY (number, is_special) REFERENCES podcasts(number, is_special) ON UPDATE CASCADE ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.podcast_desclinks.number IS '1st part of foreign key referencing table podcasts';
COMMENT ON COLUMN fp_admin.podcast_desclinks.is_special IS '2nd part of foreign key referencing table podcasts';
COMMENT ON COLUMN fp_admin.podcast_desclinks.desclink IS 'a href external http link in the description_html';
COMMENT ON COLUMN fp_admin.podcast_desclinks.cnt IS 'count of occurrencies of that link in the description_html field';

COMMENT ON TABLE fp_admin.podcast_desclinks IS 'table for links in podcasts.description_html, for better support of the link check runner';

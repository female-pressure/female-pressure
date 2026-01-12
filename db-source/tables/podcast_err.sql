-- Table: fp_admin.podcast_err
-- table for links in podcasts.description_html where check_cast is false

CREATE TABLE fp_admin.podcast_err (
  number integer NOT NULL,
  is_special boolean NOT NULL,
  html_link_err text NOT NULL,
  html_link_decoded text,
  decoded_ok boolean,
  CONSTRAINT podcast_err_pkey PRIMARY KEY (number, is_special, html_link_err)
);

ALTER TABLE fp_admin.podcast_err
  ADD CONSTRAINT podcast_err_number_is_special_fkey FOREIGN KEY (number, is_special) REFERENCES podcasts(number, is_special);

COMMENT ON COLUMN fp_admin.podcast_err.number IS '1st part of foreign key referencing table podcasts';
COMMENT ON COLUMN fp_admin.podcast_err.is_special IS '2nd part of foreign key referencing table podcasts';
COMMENT ON COLUMN fp_admin.podcast_err.html_link_err IS 'a href external http link in the description_html which violates the link constraints';
COMMENT ON COLUMN fp_admin.podcast_err.html_link_decoded IS 'if the html_link_err contains any % this is the %decoded version';
COMMENT ON COLUMN fp_admin.podcast_err.decoded_ok IS 'shows if the html_link_decoded matches the link constraints';

COMMENT ON TABLE fp_admin.podcast_err IS 'table for links in podcasts.description_html where check_cast is false';

-- Table: fp_admin.press
-- press review, initial load from https://femalepressure.wordpress.com/press-review/, using scrape_load.js press
-- -> primary key needs to include article, but not iso2 which is optional (date, journal, article)

CREATE TABLE fp_admin.press (
  date date NOT NULL,
  journal text NOT NULL,
  article text NOT NULL,
  art_link link,
  iso2 character(2),
  author text,
  CONSTRAINT press_pkey PRIMARY KEY (date, journal, article),
  CONSTRAINT press_article_check CHECK (((article <> ''::text) AND (article = btrim(article)))),
  CONSTRAINT press_author_check CHECK (((author <> ''::text) AND (author = btrim(author)))),
  CONSTRAINT press_journal_check CHECK (((journal <> ''::text) AND (journal = btrim(journal))))
);

ALTER TABLE fp_admin.press
  ADD CONSTRAINT press_iso2_fkey FOREIGN KEY (iso2) REFERENCES geo.countries(iso2);

COMMENT ON COLUMN fp_admin.press.date IS 'date when the journal published the article';
COMMENT ON COLUMN fp_admin.press.art_link IS 'link to the article can be null if medium is relevant but article does not exist anymore';
COMMENT ON COLUMN fp_admin.press.iso2 IS 'iso 3166-2 2 letter country code, references geo.countries';

COMMENT ON TABLE fp_admin.press IS 'press review, initial load from https://femalepressure.wordpress.com/press-review/, using scrape_load.js press
-> primary key needs to include article, but not iso2 which is optional (date, journal, article)';

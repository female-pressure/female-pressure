-- Table: fp_admin.brokenlinks
-- for maintenance of links. each run of brokenlinks.sh checks currently links from 8 sources

CREATE TABLE fp_admin.brokenlinks (
  link link NOT NULL,
  rundate date NOT NULL,
  status smallint,
  proto text,
  msg text,
  location link,
  ok_h text,
  sources text[] NOT NULL,
  redir text,
  ok boolean,
  okdate date,
  link_sm text,
  comment text,
  CONSTRAINT brokenlinks_pkey PRIMARY KEY (link, rundate)
);

ALTER TABLE fp_admin.brokenlinks
  ADD CONSTRAINT brokenlinks_link_sm_fkey FOREIGN KEY (link_sm) REFERENCES media_catalog(name) ON UPDATE CASCADE ON DELETE SET NULL;

CREATE INDEX brokenlinks_rundate_idx ON fp_admin.brokenlinks USING btree (rundate);

COMMENT ON COLUMN fp_admin.brokenlinks.link IS 'the link to check. checking rules see table media_catalog';
COMMENT ON COLUMN fp_admin.brokenlinks.rundate IS 'run date of brokensince.sh. a new run on the same date deletes the old run of that day';
COMMENT ON COLUMN fp_admin.brokenlinks.status IS 'status of the header request (by curl). if curl fails, it is 800 + curl rc';
COMMENT ON COLUMN fp_admin.brokenlinks.proto IS 'the HTTP protocol of the requested server';
COMMENT ON COLUMN fp_admin.brokenlinks.msg IS 'status message from header (mostly not) or curl error message in case of a curl error. http status messages see table httpcodes';
COMMENT ON COLUMN fp_admin.brokenlinks.location IS 'from the header field, in case of redirection. must be a syntactical valid link (and is modified if not). used for permanent redirections. for temporary redirections it''s the last location';
COMMENT ON COLUMN fp_admin.brokenlinks.ok_h IS 'shortcuts for headers indicating that the link, despite of status 200, is ok or is not ok. details see table media_catalog';
COMMENT ON COLUMN fp_admin.brokenlinks.sources IS 'array of the links sources: names.web_link, events.loc_link, events.info_link, links.link, podcasts.podcast_link, podcasts.description_html, press.art_link, projects.link';
COMMENT ON COLUMN fp_admin.brokenlinks.redir IS 'lists the initial http codes before the lookup of the redirection (all 3xx except permanent 301 and 308)';
COMMENT ON COLUMN fp_admin.brokenlinks.ok IS 'set by brokenlinks.sh according to rules from media_catalog. Also for manual update to t (true, link not broken) or f (false, link broken) as result of a manual check';
COMMENT ON COLUMN fp_admin.brokenlinks.okdate IS 'set by trigger on update of ok - set to null if ok is set to null, else to current_date';
COMMENT ON COLUMN fp_admin.brokenlinks.link_sm IS 'the social medium the link belongs to. set by trigger on insert/update of link. same function as for names.web_link_sm';
COMMENT ON COLUMN fp_admin.brokenlinks.comment IS 'comment, mainly why ok was set to true manually';

COMMENT ON TABLE fp_admin.brokenlinks IS 'for maintenance of links. each run of brokenlinks.sh checks currently links from 8 sources';

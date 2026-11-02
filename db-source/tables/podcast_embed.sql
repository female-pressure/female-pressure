-- Table: fp_admin.podcast_embed
-- table for embedded links in fields of table podcasts - to be loaded into table sourcelinks. only one link per record allowed. if a link is updated then trigger update_podcast_embed to updates the respective podcasts field.
-- statements for a fresh load of table podcast_embed:
-- begin;
-- alter table podcast_embed disable trigger update_podcast_embed;
-- truncate podcast_embed;
-- insert into podcast_embed (number, is_special, desc_link, cnt)
-- select number, is_special, ret_link, ret_cnt
-- from podcasts join get_embed_links(description) on true;
-- insert into podcast_embed (number, is_special, track_link, cnt)
-- select number, is_special, ret_link, ret_cnt
-- from podcasts join get_embed_links(array_to_string(tracklist, '<no such 🤪 tag>')) on true;
-- insert into podcast_embed (number, is_special, comment_link, cnt)
-- select number, is_special, ret_link, ret_cnt
-- from podcasts join get_embed_links(comment) on true;
-- alter table podcast_embed enable trigger update_podcast_embed;
-- commit;

CREATE TABLE fp_admin.podcast_embed (
  number integer NOT NULL,
  is_special boolean NOT NULL,
  desc_link link,
  track_link link,
  comment_link link,
  cnt smallint NOT NULL,
  link link GENERATED ALWAYS AS (COALESCE(desc_link, track_link, comment_link)) STORED NOT NULL,
  field text GENERATED ALWAYS AS (
CASE
    WHEN (desc_link IS NOT NULL) THEN 'desc_link'::text
    WHEN (track_link IS NOT NULL) THEN 'track_link'::text
    WHEN (comment_link IS NOT NULL) THEN 'comment_link'::text
    ELSE NULL::text
END) STORED NOT NULL,
  CONSTRAINT podcast_embed_pkey PRIMARY KEY (number, is_special, field, link),
  CONSTRAINT podcast_embed_check CHECK ((concat(desc_link, track_link, comment_link) = (link)::text))
);

ALTER TABLE fp_admin.podcast_embed
  ADD CONSTRAINT podcast_embed_number_is_special_fkey FOREIGN KEY (number, is_special) REFERENCES podcasts(number, is_special) ON UPDATE CASCADE ON DELETE CASCADE;

COMMENT ON COLUMN fp_admin.podcast_embed.number IS '1st part of foreign key referencing table podcasts';
COMMENT ON COLUMN fp_admin.podcast_embed.is_special IS '2nd part of foreign key referencing table podcasts';
COMMENT ON COLUMN fp_admin.podcast_embed.desc_link IS 'a href external http link in podcasts.description';
COMMENT ON COLUMN fp_admin.podcast_embed.track_link IS 'a href external http link in podcasts.tracklist';
COMMENT ON COLUMN fp_admin.podcast_embed.comment_link IS 'a href external http link in podcasts.comment';
COMMENT ON COLUMN fp_admin.podcast_embed.cnt IS 'count of occurrencies of the link in the respective field (only one link per record allowed)';

COMMENT ON TABLE fp_admin.podcast_embed IS 'table for embedded links in fields of table podcasts - to be loaded into table sourcelinks. only one link per record allowed. if a link is updated then trigger update_podcast_embed to updates the respective podcasts field.
statements for a fresh load of table podcast_embed:
begin;
alter table podcast_embed disable trigger update_podcast_embed;
truncate podcast_embed;
insert into podcast_embed (number, is_special, desc_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(description) on true;
insert into podcast_embed (number, is_special, track_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(array_to_string(tracklist, ''<no such 🤪 tag>'')) on true;
insert into podcast_embed (number, is_special, comment_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(comment) on true;
alter table podcast_embed enable trigger update_podcast_embed;
commit;';

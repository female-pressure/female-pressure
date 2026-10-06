-- View: fp_admin.brokenlinks_v
-- updatable view (ok only), updates table brokenlinks. shows the last brokenlinks run enhanced with data from previous runs, where the link had the same status and same redir

CREATE OR REPLACE VIEW fp_admin.brokenlinks_v AS
 SELECT b.ok,
    b.status,
    b.link_sm,
    b.link,
    c.old_cnt,
    b.rundate - c.min_run AS old_days,
    b.redir,
    b.ok_h,
    n.display_names,
    n.member_ids,
    p.podcast_keys,
    b.rundate,
    b.location,
    b.sources
   FROM brokenlinks b
     LEFT JOIN ( SELECT b_1.link,
            b_1.status,
            COALESCE(b_1.redir, ''::text) AS redir_join,
            count(*) AS old_cnt,
            min(b_1.rundate) AS min_run
           FROM brokenlinks b_1
          WHERE b_1.rundate < (( SELECT max(brokenlinks.rundate) AS max
                   FROM brokenlinks
                  WHERE brokenlinks.rundate <= CURRENT_DATE))
          GROUP BY b_1.link, b_1.status, b_1.redir) c ON c.link::text = b.link::text AND c.status = b.status AND c.redir_join = COALESCE(b.redir, ''::text)
     LEFT JOIN ( SELECT n_1.web_link,
            string_agg(d.name::text, ' | '::text) AS display_names,
            array_agg(d.member_id) AS member_ids
           FROM names n_1
             JOIN names d ON d.member_id = n_1.member_id AND d.name_type = 'display_name'::name_type
          GROUP BY n_1.web_link) n ON n.web_link::text = b.link::text
     LEFT JOIN ( SELECT x.link,
            array_agg(x.key) AS podcast_keys
           FROM ( SELECT ARRAY[podcasts.number, podcasts.is_special::integer] AS key,
                    (regexp_matches(podcasts.description_html, 'href="(http[^"]+)"'::text, 'g'::text))[1] AS link
                   FROM podcasts
                  WHERE podcasts.description_html ~ 'href="https?://'::text
                  ORDER BY podcasts.number, podcasts.is_special) x
          GROUP BY x.link) p ON p.link = b.link::text
  WHERE b.rundate = (( SELECT max(brokenlinks.rundate) AS max
           FROM brokenlinks
          WHERE brokenlinks.rundate <= CURRENT_DATE))
  ORDER BY b.sources, b.link_sm, b.ok, b.status, b.redir, b.ok_h;

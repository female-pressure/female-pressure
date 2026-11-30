-- Regenerates db/seed/*.sql from the current database (anonymized subset).
-- Run via: ./dev seed-extract
-- Deterministic: same source db -> same output. Safe to commit.
\set ON_ERROR_STOP on
\pset tuples_only on
\pset format unaligned

-- bcrypt of 'test-password'
\set test_hash '$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.'

-- ---------- selection ----------
CREATE TEMP TABLE seed_members AS
WITH by_status AS (
    SELECT member_id,
           row_number() OVER (PARTITION BY member_status ORDER BY member_id) AS rn
      FROM fp_admin.members
), admins AS (
    -- per tier, so a new approval or admin is picked up and not crowded out by
    -- lower member_ids
    SELECT member_id,
           row_number() OVER (PARTITION BY admin_status ORDER BY member_id) AS rn
      FROM fp_admin.members
     WHERE admin_status IS NOT NULL
), ordinary AS (
    -- the oldest are all legacy members, so pick some without an old login too
    SELECT member_id,
           row_number() OVER (PARTITION BY member_status ORDER BY member_id) AS rn
      FROM fp_admin.members
     WHERE old_login IS NULL
)
SELECT member_id FROM by_status WHERE rn <= 10
 UNION
SELECT member_id FROM admins WHERE rn <= 5
 UNION
SELECT member_id FROM ordinary WHERE rn <= 5;

-- pull in admin_id parents so the self-referencing FK stays intact
INSERT INTO seed_members
SELECT DISTINCT m.admin_id
  FROM fp_admin.members m
  JOIN seed_members s ON s.member_id = m.member_id
 WHERE m.admin_id IS NOT NULL
   AND m.admin_id NOT IN (SELECT member_id FROM seed_members);

CREATE TEMP TABLE seed_geo AS
SELECT DISTINCT gc.geo_id
  FROM fp_admin.geo_conn gc
  JOIN seed_members s ON s.member_id = gc.member_id
 UNION
SELECT geo_id FROM geo.geo WHERE f_code = 'PPLC';  -- country capitals

-- ---------- 01_catalogs.sql : full copies of small catalog tables ----------
\o db/seed/01_catalogs.sql
\qecho SET session_replication_role = replica;
\qecho
\qecho COPY geo.continents (cont_code, continent, geo_id) FROM stdin;
COPY (SELECT cont_code, continent, geo_id FROM geo.continents ORDER BY cont_code) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY geo.feature_classes FROM stdin;
COPY (SELECT * FROM geo.feature_classes ORDER BY 1) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY geo.feature_codes FROM stdin;
COPY (SELECT * FROM geo.feature_codes ORDER BY 1, 2) TO STDOUT;
SELECT '\.';
\qecho
-- geo.countries has a generated column (flag); explicit column list excludes it
\qecho COPY geo.countries (iso2, iso3, isonum, fips, country, capital, area_km2, population, cont_code, tld, curr_code, curr_name, phone, post_code_format, post_code_regex, languages, geo_id, neighbours, equivalentfipscode, dependent_on) FROM stdin;
COPY (
  SELECT iso2, iso3, isonum, fips, country, capital, area_km2, population, cont_code, tld, curr_code, curr_name, phone, post_code_format, post_code_regex, languages, geo_id, neighbours, equivalentfipscode, dependent_on
    FROM geo.countries
   ORDER BY iso2
) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY geo.timezones FROM stdin;
COPY (SELECT * FROM geo.timezones ORDER BY timezone) TO STDOUT;
SELECT '\.';
\qecho
-- geo.languages has a generated column (lang_code); explicit column list excludes it
\qecho COPY geo.languages (lang3, lang2, lang1, language) FROM stdin;
COPY (SELECT lang3, lang2, lang1, language FROM geo.languages ORDER BY lang_code) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.categories FROM stdin;
COPY (SELECT * FROM fp_admin.categories ORDER BY 1) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.fieldsgenres FROM stdin;
COPY (SELECT * FROM fp_admin.fieldsgenres ORDER BY 1) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.hist_catalog FROM stdin;
COPY (SELECT * FROM fp_admin.hist_catalog ORDER BY 1) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.media_catalog FROM stdin;
COPY (SELECT * FROM fp_admin.media_catalog ORDER BY 1) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.media_dom FROM stdin;
COPY (SELECT * FROM fp_admin.media_dom ORDER BY sm_name, dom_part) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.max_catalog FROM stdin;
COPY (SELECT * FROM fp_admin.max_catalog ORDER BY table_name, type) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.pronouns_catalog FROM stdin;
COPY (SELECT * FROM fp_admin.pronouns_catalog ORDER BY 1) TO STDOUT;
SELECT '\.';
SELECT 'SELECT setval(pg_get_serial_sequence(''fp_admin.pronouns_catalog'', ''rank''), (SELECT max(rank) FROM fp_admin.pronouns_catalog));';
\qecho
-- fp_admin.httpcodes has a generated column (category); explicit column list excludes it
\qecho COPY fp_admin.httpcodes (status, msg, description, triggers_retry, comment, admin_msg) FROM stdin;
COPY (SELECT status, msg, description, triggers_retry, comment, admin_msg FROM fp_admin.httpcodes ORDER BY 1) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.sources_cat FROM stdin;
COPY (SELECT * FROM fp_admin.sources_cat ORDER BY 1, 2) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.linkcheck_rules FROM stdin;
COPY (SELECT * FROM fp_admin.linkcheck_rules ORDER BY 1) TO STDOUT;
SELECT '\.';
\qecho
-- made-up hosts, one per verdict: the real ones include members' own domains. the
-- seeded member links are on example.test, the podcast bios link to the other two
\qecho COPY fp_admin.linkcheck_hosts (host, verdict, status_live, status_invented, probe_url, invented_url, checked_from, checked_on, location_invented) FROM stdin;
COPY (
  SELECT host, verdict, status_live, status_invented, probe_url::fp_admin.link,
         invented_url::fp_admin.link, 'local', DATE '2026-10-30',
         location_invented::fp_admin.link
    FROM (VALUES
      ('example.test',          'strict',   200, 404, 'https://example.test/',          'https://example.test/no-such-page',          NULL),
      ('redirect.example.test', 'redirect', 200, 301, 'https://redirect.example.test/', 'https://redirect.example.test/no-such-page', 'https://redirect.example.test/'),
      ('soft404.example.test',  'soft404',  200, 200, 'https://soft404.example.test/',  'https://soft404.example.test/no-such-page',  NULL)
    ) AS h(host, verdict, status_live, status_invented, probe_url, invented_url, location_invented)
   ORDER BY 1
) TO STDOUT;
SELECT '\.';
\o

-- ---------- 02_geo.sql : geo subset ----------
\o db/seed/02_geo.sql
\qecho SET session_replication_role = replica;
\qecho
-- geo.geo has 6 generated columns (adm1key..adm5key, adm_f_code); explicit column list excludes them
\qecho COPY geo.geo (geo_id, name, asciiname, latitude, longitude, f_class, f_code, iso2, iso2_alt, admin1, admin2, admin3, admin4, admin5, population, elevation, elevmodel, timezone, moddate) FROM stdin;
COPY (
  SELECT g.geo_id, g.name, g.asciiname, g.latitude, g.longitude, g.f_class, g.f_code, g.iso2, g.iso2_alt, g.admin1, g.admin2, g.admin3, g.admin4, g.admin5, g.population, g.elevation, g.elevmodel, g.timezone, g.moddate
    FROM geo.geo g
    JOIN seed_geo s USING (geo_id)
   ORDER BY g.geo_id
) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY geo.altnames FROM stdin;
COPY (SELECT a.* FROM geo.altnames a JOIN seed_geo s USING (geo_id) ORDER BY a.geo_id, a.altname_id) TO STDOUT;
SELECT '\.';
\o

-- ---------- 03_members.sql : anonymized members + dependents ----------
\o db/seed/03_members.sql
\qecho SET session_replication_role = replica;
\qecho
\qecho COPY fp_admin.members (member_id, email, disclose_email, email_tobe, old_login, pw_hash, first_name, disclose_first_name, last_name, disclose_last_name, nickname, disclose_nickname, disclose_phone, pronouns, disclose_pronouns, disclose_blurb, year_deceased, member_status, admin_status, invited, last_updated, created, approved, member_since, admin_id, gdpr_consent, special_gender, subscribe_ml, slug_raw, slug_cnt) FROM stdin;
COPY (
  SELECT m.member_id,
         -- a legacy member's address is unverified, as on production: in email_tobe
         CASE WHEN m.old_login IS NULL THEN 'member' || m.member_id || '@example.test' END,
         m.disclose_email,
         CASE WHEN m.old_login IS NOT NULL AND m.email_tobe IS NOT NULL
              THEN 'member' || m.member_id || '@example.test' END,
         CASE WHEN m.old_login IS NULL THEN NULL ELSE 'member' || m.member_id END,
         -- pw_hash must be NULL for member_status < admin_only (check constraint), set otherwise
         CASE WHEN m.member_status < 'admin_only'::fp_admin.member_status THEN NULL ELSE :'test_hash' END,
         CASE WHEN m.first_name IS NULL THEN NULL
              ELSE (ARRAY['Alex','Billie','Charlie','Dana','Eli','Fenna','Gio','Hana'])[1 + m.member_id % 8] END,
         m.disclose_first_name,
         CASE WHEN m.last_name IS NULL THEN NULL
              ELSE (ARRAY['Adler','Berg','Chen','Duarte','Eriksen','Fontaine','Garcia','Holm'])[1 + (m.member_id / 8) % 8] END,
         m.disclose_last_name,
         CASE WHEN m.nickname IS NULL THEN NULL ELSE 'nick' || m.member_id END,
         m.disclose_nickname,
         m.disclose_phone,
         m.pronouns,
         m.disclose_pronouns,
         m.disclose_blurb,
         m.year_deceased,
         m.member_status,
         m.admin_status,
         m.invited,
         m.last_updated,
         m.created,
         m.approved,
         m.member_since,
         m.admin_id,
         m.gdpr_consent,
         m.special_gender,
         m.subscribe_ml,
         'member-' || m.member_id,
         NULL::smallint
    FROM fp_admin.members m
    JOIN seed_members s USING (member_id)
   ORDER BY m.member_id
) TO STDOUT;
SELECT '\.';
\qecho
-- ---------- synthetic members ----------
-- Production currently has no applicant, approved or admin_only members, and
-- none of the selected members has pronouns set, so four fixtures are invented
-- rather than sampled. Their ids sit just above the real maximum, so they move
-- with every dump: far-off ids stretch the span random_id() guesses across and
-- break getRandomMember. Tests find them by email, and the two with a profile
-- get a fixed slug. The two pre-account members get no names, locations or
-- genres; the other two get what a profile needs.
\qecho COPY fp_admin.members (member_id, email, pw_hash, first_name, disclose_first_name, last_name, pronouns, disclose_pronouns, member_status, admin_status, special_gender, slug_raw, gdpr_consent) FROM stdin;
COPY (
  SELECT top.max_id + t.n,
         t.email, t.pw_hash, t.first_name, t.disclose_first_name, t.last_name,
         t.pronouns, t.disclose_pronouns, t.member_status, t.admin_status,
         t.special_gender, t.slug_raw,
         -- the trigger refuses a member not invited without consent
         true
    FROM (SELECT max(member_id) AS max_id FROM fp_admin.members) top,
         (VALUES
           -- pw_hash must be NULL below admin_only and set at or above it
           -- (members_pw_hash_member_status_check); special_gender true
           -- satisfies members_gender_check without inventing a gender_explain
           (1, 'applicant@example.test',  NULL,         'Applicant', 'members', 'Tester', NULL,               'private', 'applicant',  NULL,         true, NULL),
           (2, 'approved@example.test',   NULL,         'Approved',  'members', 'Tester', NULL,               'private', 'approved',   NULL,         true, NULL),
           (3, 'pronouns@example.test',   :'test_hash', 'Pronouns',  'members', 'Tester', 'they/them/theirs', 'public',  'member',     NULL,         true, 'pronouns-tester'),
           (4, 'admin-only@example.test', :'test_hash', 'Admin',     'members', 'Tester', NULL,               'private', 'admin_only', 'superadmin', true, 'admin-only-tester')
         ) AS t(n, email, pw_hash, first_name, disclose_first_name, last_name,
                pronouns, disclose_pronouns, member_status, admin_status,
                special_gender, slug_raw)
   ORDER BY t.n
) TO STDOUT;
SELECT '\.';
\qecho

-- the two with a profile need a display name, location and work field, the
-- member a link too; admin_only needs none, and a test adds its own
\qecho COPY fp_admin.names (member_id, name_type, rank, name, web_link) FROM stdin;
COPY (
  SELECT top.max_id + t.n, 'display_name', 1, t.name, NULL
    FROM (SELECT max(member_id) AS max_id FROM fp_admin.members) top,
         (VALUES (3, 'Pronouns Tester'), (4, 'Admin Only Tester')) AS t(n, name)
   UNION ALL
  SELECT max(member_id) + 3, 'link', 1, NULL, 'https://example.test/pronouns'
    FROM fp_admin.members
) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.geo_conn (member_id, geo_id, rank) FROM stdin;
COPY (
  SELECT top.max_id + t.n, (SELECT min(geo_id) FROM seed_geo), 1
    FROM (SELECT max(member_id) AS max_id FROM fp_admin.members) top,
         (VALUES (3), (4)) AS t(n)
) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.fieldsgenres_conn (member_id, name, rank) FROM stdin;
COPY (
  SELECT top.max_id + t.n,
         (SELECT min(name) FROM fp_admin.fieldsgenres_v WHERE path[1] = 'work field'),
         1
    FROM (SELECT max(member_id) AS max_id FROM fp_admin.members) top,
         (VALUES (3), (4)) AS t(n)
) TO STDOUT;
SELECT '\.';
\qecho

\qecho COPY fp_admin.names (member_id, name_type, rank, name, web_link, email, phone, region_project) FROM stdin;
COPY (
  SELECT n.member_id, n.name_type, n.rank,
         -- name_type is part of the string: display_name/alias rows share a unique
         -- (member_id, name) index, so rank alone isn't enough to keep them distinct
         'Artist ' || n.member_id || '-' || n.name_type || '-' || n.rank,
         CASE WHEN n.web_link IS NULL AND n.name_type <> 'booking_contact' THEN NULL
              ELSE 'https://example.test/' || n.member_id || '-' || n.rank END,
         NULL::fp_admin.mail,
         NULL::fp_admin.tel,
         CASE WHEN n.region_project IS NULL THEN NULL ELSE 'Region ' || n.member_id END
    FROM fp_admin.names n
    JOIN seed_members s USING (member_id)
   WHERE n.name_type <> 'link'
   ORDER BY n.member_id, n.name_type, n.rank
) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.names (member_id, name_type, rank, web_link) FROM stdin;
COPY (
  SELECT n.member_id, n.name_type, n.rank,
         'https://example.test/' || n.member_id || '-link-' || n.rank
    FROM fp_admin.names n
    JOIN seed_members s USING (member_id)
   WHERE n.name_type = 'link'
   ORDER BY n.member_id, n.rank
) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.geo_conn FROM stdin;
COPY (SELECT gc.* FROM fp_admin.geo_conn gc JOIN seed_members s USING (member_id) ORDER BY 1, 2) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.fieldsgenres_conn FROM stdin;
COPY (SELECT fc.* FROM fp_admin.fieldsgenres_conn fc JOIN seed_members s USING (member_id) ORDER BY 1, 2) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.bookmarks FROM stdin;
COPY (
  SELECT b.* FROM fp_admin.bookmarks b
   WHERE b.member_id IN (SELECT member_id FROM seed_members)
     AND b.bookmark_id IN (SELECT member_id FROM seed_members)
   ORDER BY 1, 2
) TO STDOUT;
SELECT '\.';
\qecho
-- hist_attributes tracks real historical display_name/aliases/slug values for a member_id;
-- left untouched this would re-leak the exact identity the members/names anonymization hides.
-- value/value_arr are synthesized from member_id instead of the real historical content.
-- NOTE: the synthesized value only encodes (member_id, attribute) - 2 of the table's 4 PK
-- columns (member_id, attribute, created, value); `created` is passed through unchanged from
-- the source, so the PK stays unique only because (member_id, attribute, created) is unique in
-- the source today. If a future source-data change ever produced two hist_attributes rows for
-- the same member_id/attribute with an identical `created` timestamp, the synthesized `value`
-- would collide too and this COPY would fail on a duplicate-PK load.
\qecho COPY fp_admin.hist_attributes (member_id, attribute, created, value, value_arr) FROM stdin;
COPY (
  SELECT h.member_id, h.attribute, h.created,
         CASE h.attribute
           WHEN 'display_name' THEN 'Artist ' || h.member_id
           WHEN 'slug' THEN 'member-' || h.member_id
           WHEN 'aliases' THEN 'alias' || h.member_id
           ELSE 'value-' || h.member_id
         END,
         CASE WHEN h.attribute = 'aliases' THEN ARRAY['alias' || h.member_id] ELSE NULL END
    FROM fp_admin.hist_attributes h
    JOIN seed_members s USING (member_id)
   ORDER BY 1, 2, 3
) TO STDOUT;
SELECT '\.';
\qecho
-- the browser tests' personas (e2e/helpers.ts): logging in needs a verified address
SELECT 'UPDATE fp_admin.members SET email_verified = ''2026-01-01 00:00:00+01'' WHERE email IN (''member1@example.test'', ''admin-only@example.test'', ''pronouns@example.test'');';
SELECT 'SELECT setval(pg_get_serial_sequence(''fp_admin.members'', ''member_id''), (SELECT max(member_id) FROM fp_admin.members));';
\o

-- ---------- 04_content.sql : content tables ----------
\o db/seed/04_content.sql
\qecho SET session_replication_role = replica;
\qecho
\qecho COPY fp_admin.links FROM stdin;
COPY (SELECT * FROM fp_admin.links ORDER BY category, link_name) TO STDOUT;
SELECT '\.';
\qecho
-- press.author is a real (non-member) journalist name: anonymized. article/art_link routinely
-- name or link to a specific member (e.g. many articles are literally titled/URLed around a
-- founding member's real public alias), which would re-identify an anonymized member the same
-- way recording_artist/eventartists.artist would, so both are anonymized too. journal is
-- anonymized as well: while it's nominally the publication's name (e.g. "Groove", "taz"), in
-- practice a number of rows carry a member's real stage name/handle plus outlet (e.g.
-- "AGF / Mixcloud", "@poemproducer / Medium") instead, so it's anonymized unconditionally rather
-- than trusting the column's intended meaning. iso2 carries no personal data.
\qecho COPY fp_admin.press (date, journal, article, art_link, iso2, author) FROM stdin;
COPY (
  SELECT p.date,
         'Journal ' || row_number() OVER (ORDER BY p.date, p.journal, p.article),
         'Press coverage #' || row_number() OVER (ORDER BY p.date, p.journal, p.article),
         CASE WHEN p.art_link IS NOT NULL
              THEN 'https://example.test/press/' || row_number() OVER (ORDER BY p.date, p.journal, p.article)
              ELSE NULL END,
         p.iso2,
         CASE WHEN p.author IS NOT NULL
              THEN 'Journalist ' || row_number() OVER (ORDER BY p.date, p.journal, p.article)
              ELSE NULL END
    FROM fp_admin.press p
   ORDER BY 1, 2, 3
) TO STDOUT;
SELECT '\.';
\qecho
\qecho COPY fp_admin.events FROM stdin;
COPY (SELECT * FROM fp_admin.events ORDER BY date, event, location) TO STDOUT;
SELECT '\.';
\qecho
-- eventartists.artist is frequently a member's real stage/performing name (member_id FK);
-- anonymized so it can't be used to re-identify an anonymized member. every artist is kept,
-- so every event has its lineup; an unseeded member's artist loses the member_id.
\qecho COPY fp_admin.eventartists (date, event, location, rank, artist, delimiter, member_id) FROM stdin;
COPY (
  SELECT ea.date, ea.event, ea.location, ea.rank,
         'Event Artist ' || ea.date || '-' || ea.rank,
         ea.delimiter,
         CASE WHEN ea.member_id IN (SELECT member_id FROM seed_members)
              THEN ea.member_id END
    FROM fp_admin.eventartists ea
   ORDER BY 1, 2, 3, 4
) TO STDOUT;
SELECT '\.';
\qecho
-- fp_admin.projects has a generated column (year); explicit column list excludes it
\qecho COPY fp_admin.projects (year_from, year_to, project, img, link, description, current) FROM stdin;
COPY (
  SELECT year_from, year_to, project, img, link, description, current
    FROM fp_admin.projects
   ORDER BY year_from, project
) TO STDOUT;
SELECT '\.';
\qecho
-- podcasts.recording_artist (often a member's real stage name, member_id FK) and
-- description (a free-text artist bio, frequently containing real legal names) are
-- anonymized. tracklist is also anonymized (array length preserved): real playlist credits
-- routinely name the podcast's own member_id artist (e.g. self-titled tracks in their own
-- mix), which would re-identify an anonymized member the same way recording_artist would.
-- podcast_link is anonymized too: the real soundcloud/mixcloud URL's page names the member's
-- real stage name one hop away (same de-anonymization risk as tracklist). comment/cover were
-- checked against the source db (comment: exactly one non-null row, generic "support the
-- artists on Bandcamp" text, no names; cover: always NULL) and carry no personal data.
\qecho COPY fp_admin.podcasts (number, is_special, special_title, member_id, recording_artist, podcast_link, description, tracklist, comment, cover) FROM stdin;
COPY (
  SELECT p.number, p.is_special, p.special_title, p.member_id,
         CASE WHEN p.recording_artist IS NOT NULL THEN 'Podcast Artist ' || p.number ELSE NULL END,
         CASE WHEN p.podcast_link IS NOT NULL
              THEN ('https://example.test/podcast/' || p.number)::fp_admin.link ELSE NULL END,
         'Bio text for podcast #' || p.number || '. <a href="https://soft404.example.test/podcast/'
           || p.number || '">more</a>, <a href="https://redirect.example.test/podcast/'
           || p.number || '">old page</a>',
         (SELECT array_agg('Track ' || gs || ' - Podcast Artist ' || p.number ORDER BY gs)
            FROM generate_series(1, array_length(p.tracklist, 1)) gs),
         p.comment, p.cover
    FROM fp_admin.podcasts p
   WHERE p.member_id IS NULL
      OR p.member_id IN (SELECT member_id FROM seed_members)
   ORDER BY 1
) TO STDOUT;
SELECT '\.';
\o

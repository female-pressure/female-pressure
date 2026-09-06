-- Table: fp_admin.projects
-- table maintained by indigo, not migrated any more. (initially loaded using a js object include written by indigo - see migrate.sh)

CREATE TABLE fp_admin.projects (
  year_from smallint NOT NULL,
  year_to smallint,
  year text GENERATED ALWAYS AS (
CASE
    WHEN (year_to IS NULL) THEN ('since '::text || year_from)
    WHEN (year_from = year_to) THEN (year_from)::text
    ELSE ((year_from || ' - '::text) || year_to)
END) STORED,
  project text NOT NULL,
  img text NOT NULL,
  link text,
  description text NOT NULL,
  current boolean,
  CONSTRAINT projects_pkey PRIMARY KEY (year_from, project),
  CONSTRAINT projects_check CHECK ((COALESCE(year_to, year_from) >= year_from)),
  CONSTRAINT projects_description_check CHECK (((description <> ''::text) AND (description = btrim(description)))),
  CONSTRAINT projects_img_check CHECK ((img ~ '^\S+.*\.[A-Za-z0-9]{2,4}$'::text)),
  CONSTRAINT projects_link_check CHECK (((link <> ''::text) AND (link = btrim(link)) AND ((link !~ '^http'::text) OR check_cast(link, 'link'::text)))),
  CONSTRAINT projects_project_check CHECK (((project <> ''::text) AND (project = btrim(project)))),
  CONSTRAINT projects_year_from_check CHECK ((year_from < ((date_part('year'::text, CURRENT_DATE))::integer + 3)))
);

COMMENT ON COLUMN fp_admin.projects.year_from IS 'year of project start';
COMMENT ON COLUMN fp_admin.projects.year_to IS 'year of project end, can be null if the project''s end is not known';
COMMENT ON COLUMN fp_admin.projects.year IS 'calculated field: if year_to is null then "since year_from", of year_from = year_to then year_from, else "year_from-year_to"';
COMMENT ON COLUMN fp_admin.projects.img IS 'name of the img file in the filesystem. must not contain blanks, can contain a path';
COMMENT ON COLUMN fp_admin.projects.link IS 'internal or external link to project page or eventually link to a file. not mandatory.';
COMMENT ON COLUMN fp_admin.projects.description IS 'a short description of the project';
COMMENT ON COLUMN fp_admin.projects.current IS 'to mark selected projects as current to randomly select from that subset. Value should be true or null.';

COMMENT ON TABLE fp_admin.projects IS 'table maintained by indigo, not migrated any more. (initially loaded using a js object include written by indigo - see migrate.sh)';

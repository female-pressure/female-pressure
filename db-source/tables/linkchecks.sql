-- Table: fp_admin.linkchecks
-- one row per link in the sources: what the link check found, and what a person decided.

CREATE TABLE fp_admin.linkchecks (
  link link NOT NULL,
  link_sm text,
  result text,
  rule text,
  evidence text,
  status smallint,
  error text,
  redir text,
  location link,
  check_ts timestamp(0) without time zone,
  check_from text,
  since date,
  verdict text,
  v_ts timestamp(0) without time zone,
  admin integer,
  replacement link,
  comment text,
  first_seen date DEFAULT CURRENT_DATE NOT NULL,
  r_admin integer,
  r_ts timestamp(0) without time zone,
  CONSTRAINT linkchecks_pkey PRIMARY KEY (link),
  CONSTRAINT linkchecks_check CHECK (((error IS NULL) OR (status >= 800))),
  CONSTRAINT linkchecks_check1 CHECK ((((check_ts IS NULL) = (check_from IS NULL)) AND ((check_ts IS NULL) = (since IS NULL)))),
  CONSTRAINT linkchecks_check2 CHECK (((verdict IS NULL) = (v_ts IS NULL))),
  CONSTRAINT linkchecks_check_from_check CHECK ((check_from = ANY (ARRAY['local'::text, 'server'::text]))),
  CONSTRAINT linkchecks_result_check CHECK ((result = ANY (ARRAY['ok'::text, 'broken'::text]))),
  CONSTRAINT linkchecks_verdict_check CHECK ((verdict = ANY (ARRAY['ok'::text, 'broken'::text])))
);

ALTER TABLE fp_admin.linkchecks
  ADD CONSTRAINT linkchecks_admin_fkey FOREIGN KEY (admin) REFERENCES members(member_id) ON DELETE SET NULL;

ALTER TABLE fp_admin.linkchecks
  ADD CONSTRAINT linkchecks_link_sm_fkey FOREIGN KEY (link_sm) REFERENCES media_catalog(name) ON UPDATE CASCADE ON DELETE SET NULL;

ALTER TABLE fp_admin.linkchecks
  ADD CONSTRAINT linkchecks_r_admin_fkey FOREIGN KEY (r_admin) REFERENCES members(member_id) ON DELETE SET NULL;

ALTER TABLE fp_admin.linkchecks
  ADD CONSTRAINT linkchecks_rule_fkey FOREIGN KEY (rule) REFERENCES linkcheck_rules(rule) ON UPDATE CASCADE ON DELETE SET NULL;

COMMENT ON COLUMN fp_admin.linkchecks.link IS 'the link, as it is in the sources';
COMMENT ON COLUMN fp_admin.linkchecks.link_sm IS 'the social medium the link belongs to. set by trigger, see set_web_link_sm()';
COMMENT ON COLUMN fp_admin.linkchecks.result IS 'what the link check found: ok or broken. null: undecided';
COMMENT ON COLUMN fp_admin.linkchecks.rule IS 'the rule that reached the result, see scripts/linkcheck/rules/<rule>.ts';
COMMENT ON COLUMN fp_admin.linkchecks.evidence IS 'what the rule saw, or why no rule decided';
COMMENT ON COLUMN fp_admin.linkchecks.status IS 'the final answer''s http status. 800 + curl''s exit code for a request that failed. null when an api rule decided';
COMMENT ON COLUMN fp_admin.linkchecks.error IS 'why the request failed, only with a status of 800 or more';
COMMENT ON COLUMN fp_admin.linkchecks.redir IS 'the redirect codes in order, e.g. 302 301 - more than 10 redirects lead to an error';
COMMENT ON COLUMN fp_admin.linkchecks.location IS 'endpoint of (a chain of) permanent redirects if the redirect(s) start with a permanent redirect.
if the permanent redirect(s) is/are followed by temporary redirect(s) these redirects are only shown in field redir and status is not the status of the location, it is in this case the status of the last redirect in the chain.
e.g. a chain of redirects: permanent, permanent, permanent -> this is the location, temporary, temprary, permanent, temporary, permanent -> status ist the status of the link provided by this last redirection
or the same address with the other protocol (http or https), or where it leads, when only that one works; for an http link that works, its https address when that works too';
COMMENT ON COLUMN fp_admin.linkchecks.check_ts IS 'when the link was last checked';
COMMENT ON COLUMN fp_admin.linkchecks.check_from IS 'where it was checked from: local or server';
COMMENT ON COLUMN fp_admin.linkchecks.since IS 'since when the result has been the same: the first check of the current series';
COMMENT ON COLUMN fp_admin.linkchecks.verdict IS 'a person''s judgement: ok or broken. it holds while the result has not changed since, i.e. while v_ts >= since';
COMMENT ON COLUMN fp_admin.linkchecks.v_ts IS 'when the verdict was given';
COMMENT ON COLUMN fp_admin.linkchecks.admin IS 'who gave the verdict';
COMMENT ON COLUMN fp_admin.linkchecks.replacement IS 'the link that should take this one''s place, set by a person or from location';
COMMENT ON COLUMN fp_admin.linkchecks.comment IS 'a note, usually empty';
COMMENT ON COLUMN fp_admin.linkchecks.first_seen IS 'when the link was first found in a source';
COMMENT ON COLUMN fp_admin.linkchecks.r_admin IS 'who set the replacement: suggested it, or replaced the link with it';
COMMENT ON COLUMN fp_admin.linkchecks.r_ts IS 'when the replacement was set';

COMMENT ON TABLE fp_admin.linkchecks IS 'one row per link in the sources: what the link check found, and what a person decided.';

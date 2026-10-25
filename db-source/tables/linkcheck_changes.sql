-- Table: fp_admin.linkcheck_changes
-- one row each time a link's result or status changes, and each time a person gives a verdict. a verdict that contradicts the result points to a rule to improve. kept for one year

CREATE TABLE fp_admin.linkcheck_changes (
  link link NOT NULL,
  ts timestamp(0) without time zone NOT NULL,
  result text,
  status smallint,
  rule text,
  check_from text,
  verdict text,
  admin integer,
  CONSTRAINT linkcheck_changes_pkey PRIMARY KEY (link, ts),
  CONSTRAINT linkcheck_changes_check CHECK (((check_from IS NULL) <> (verdict IS NULL))),
  CONSTRAINT linkcheck_changes_check_from_check CHECK ((check_from = ANY (ARRAY['local'::text, 'server'::text]))),
  CONSTRAINT linkcheck_changes_result_check CHECK ((result = ANY (ARRAY['ok'::text, 'broken'::text]))),
  CONSTRAINT linkcheck_changes_verdict_check CHECK ((verdict = ANY (ARRAY['ok'::text, 'broken'::text])))
);

ALTER TABLE fp_admin.linkcheck_changes
  ADD CONSTRAINT linkcheck_changes_admin_fkey FOREIGN KEY (admin) REFERENCES members(member_id) ON DELETE SET NULL;

CREATE INDEX linkcheck_changes_ts_idx ON fp_admin.linkcheck_changes USING btree (ts);

COMMENT ON COLUMN fp_admin.linkcheck_changes.ts IS 'when the check or the verdict happened';
COMMENT ON COLUMN fp_admin.linkcheck_changes.result IS 'the result: from that check, or the one the verdict was given on';
COMMENT ON COLUMN fp_admin.linkcheck_changes.rule IS 'the rule that reached the result. no foreign key, so the history outlives a deleted rule';
COMMENT ON COLUMN fp_admin.linkcheck_changes.check_from IS 'set on a check row: local or server';
COMMENT ON COLUMN fp_admin.linkcheck_changes.verdict IS 'set on a verdict row: ok or broken';
COMMENT ON COLUMN fp_admin.linkcheck_changes.admin IS 'who gave the verdict';

COMMENT ON TABLE fp_admin.linkcheck_changes IS 'one row each time a link''s result or status changes, and each time a person gives a verdict. a verdict that contradicts the result points to a rule to improve. kept for one year';

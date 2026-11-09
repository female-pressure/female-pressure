-- Table: fp_admin.linkcheck_rules
-- one row per link-check rule. the rule itself is the file ~/prod/deployment/scripts/linkcheck/rules/<rule>.ts; the runner adds a row for every rule it finds without one

CREATE TABLE fp_admin.linkcheck_rules (
  rule text NOT NULL,
  active boolean DEFAULT true NOT NULL,
  checked_on date,
  CONSTRAINT linkcheck_rules_pkey PRIMARY KEY (rule),
  CONSTRAINT linkcheck_rules_rule_check CHECK ((rule ~ '^[a-z0-9]+(-[a-z0-9]+)*$'::text))
);

COMMENT ON COLUMN fp_admin.linkcheck_rules.rule IS 'the rule''s name, which is also its file name without the extension -> see ~/prod/deployment/scripts/linkcheck/rules/<rule>.ts';
COMMENT ON COLUMN fp_admin.linkcheck_rules.active IS 'false: the runner skips the rule, no deploy needed';
COMMENT ON COLUMN fp_admin.linkcheck_rules.checked_on IS 'the last date the rule passed both its test links, one alive and one dead. written by the check runner';

COMMENT ON TABLE fp_admin.linkcheck_rules IS 'one row per link-check rule. the rule itself is the file ~/prod/deployment/scripts/linkcheck/rules/<rule>.ts; the runner adds a row for every rule it finds without one';

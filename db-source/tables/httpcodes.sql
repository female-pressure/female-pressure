-- Table: fp_admin.httpcodes
-- list of important http codes and curl errors (in category 8xx) - to analyse link check results

CREATE TABLE fp_admin.httpcodes (
  status smallint NOT NULL,
  msg text NOT NULL,
  description text NOT NULL,
  triggers_retry boolean,
  comment text,
  category smallint GENERATED ALWAYS AS (
CASE
    WHEN (status < 10) THEN (status)::integer
    ELSE (status / 100)
END) STORED NOT NULL,
  admin_msg text,
  CONSTRAINT httpcodes_pkey PRIMARY KEY (status)
);

COMMENT ON COLUMN fp_admin.httpcodes.status IS 'the 3 digit http status code or a 1 digit category (first digit of the http code)';
COMMENT ON COLUMN fp_admin.httpcodes.msg IS 'the short message';
COMMENT ON COLUMN fp_admin.httpcodes.description IS 'further explanation of the code';
COMMENT ON COLUMN fp_admin.httpcodes.triggers_retry IS 'a marker for error codes worth being retried';
COMMENT ON COLUMN fp_admin.httpcodes.comment IS 'comment, e.g. "retry after the time specified in the retry-after header"';
COMMENT ON COLUMN fp_admin.httpcodes.category IS 'calculated number of the category the code belongs to - each category is a separate entry';
COMMENT ON COLUMN fp_admin.httpcodes.admin_msg IS 'a short explanation for the link check pages: what the code means and what the check does with it';

COMMENT ON TABLE fp_admin.httpcodes IS 'list of important http codes and curl errors (in category 8xx) - to analyse link check results';

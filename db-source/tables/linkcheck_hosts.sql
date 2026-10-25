-- Table: fp_admin.linkcheck_hosts
-- per host: does it answer 404 for a page that was never there. the link check reads it for links no rule decides (H1 to H3). no row means unknown

CREATE TABLE fp_admin.linkcheck_hosts (
  host text NOT NULL,
  verdict text NOT NULL,
  status_live smallint,
  status_invented smallint,
  probe_url link,
  invented_url link,
  checked_from text NOT NULL,
  checked_on date NOT NULL,
  CONSTRAINT linkcheck_hosts_pkey PRIMARY KEY (host),
  CONSTRAINT linkcheck_hosts_checked_from_check CHECK ((checked_from = ANY (ARRAY['local'::text, 'server'::text]))),
  CONSTRAINT linkcheck_hosts_host_check CHECK (((host = lower(host)) AND (host !~ '[/@ ]|\.$|:(80|443)$'::text))),
  CONSTRAINT linkcheck_hosts_verdict_check CHECK ((verdict = ANY (ARRAY['strict'::text, 'soft404'::text])))
);

COMMENT ON COLUMN fp_admin.linkcheck_hosts.host IS 'full hostname, lowercased, default port stripped. subdomains are separate hosts';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.verdict IS 'strict: 404s a missing page, so a 200 is a verdict. soft404: answers 200 for a page that does not exist, so a 200 means nothing';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.status_live IS 'what the real url answered';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.status_invented IS 'what the invented twin answered';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.probe_url IS 'the real url that was asked';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.invented_url IS 'the real url, last path segment replaced by fp-probe-9x7q2nosuch';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.checked_from IS 'local or server. the server reaches fewer hosts';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.checked_on IS 'date of the probe';

COMMENT ON TABLE fp_admin.linkcheck_hosts IS 'per host: does it answer 404 for a page that was never there. the link check reads it for links no rule decides (H1 to H3). no row means unknown';

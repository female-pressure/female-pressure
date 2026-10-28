-- Table: fp_admin.linkcheck_hosts
-- per host: does it answer 404 for a page that was never there and what is the result of a redirect. the link check reads it for links no rule decides (H1 to H3). no row means unknown

CREATE TABLE fp_admin.linkcheck_hosts (
  host text NOT NULL,
  verdict text NOT NULL,
  status_live smallint,
  status_invented smallint,
  probe_url link,
  invented_url link,
  checked_from text NOT NULL,
  checked_on date NOT NULL,
  location_live link,
  location_invented link,
  final_live smallint,
  final_invented smallint,
  CONSTRAINT linkcheck_hosts_pkey PRIMARY KEY (host),
  CONSTRAINT linkcheck_hosts_checked_from_check CHECK ((checked_from = ANY (ARRAY['local'::text, 'server'::text]))),
  CONSTRAINT linkcheck_hosts_host_check CHECK (((host = lower(host)) AND (host !~ '[/@ ]|\.$|:(80|443)$'::text))),
  CONSTRAINT linkcheck_hosts_location_invented_check CHECK (((location_invented IS NULL) OR ((status_invented >= 300) AND (status_invented <= 399)))),
  CONSTRAINT linkcheck_hosts_location_live_check CHECK (((location_live IS NULL) OR ((status_live >= 300) AND (status_live <= 399)))),
  CONSTRAINT linkcheck_hosts_redirect_check CHECK (((verdict <> 'redirect'::text) OR (location_invented IS NOT NULL))),
  CONSTRAINT linkcheck_hosts_verdict_check CHECK ((verdict = ANY (ARRAY['strict'::text, 'soft404'::text, 'redirect'::text])))
);

COMMENT ON COLUMN fp_admin.linkcheck_hosts.host IS 'full hostname, lowercased, default port stripped. subdomains are separate hosts';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.verdict IS 'strict: 404s a missing page, so a 200 is a verdict. soft404: answers 200 for a page that does not exist, so a 200 means nothing. redirect: redirects a missing page to location_invented';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.status_live IS 'the first answer of the real url after cosmetic redirects (http to https, www, trailing slash)';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.status_invented IS 'the first answer of the invented twin after cosmetic redirects (http to https, www, trailing slash)';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.probe_url IS 'the real url that was asked';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.invented_url IS 'the real url, last path segment replaced by fp-probe-9x7q2nosuch';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.checked_from IS 'local or server. the server reaches fewer hosts';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.checked_on IS 'date of the probe';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.location_live IS 'where the real url is redirected, when status_live is 3xx';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.location_invented IS 'where the invented twin is redirected, when status_invented is 3xx';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.final_live IS 'the status of the real url after all redirects. 800 + curl''s exit code when the request failed';
COMMENT ON COLUMN fp_admin.linkcheck_hosts.final_invented IS 'the status of the invented twin after all redirects. 800 + curl''s exit code when the request failed';

COMMENT ON TABLE fp_admin.linkcheck_hosts IS 'per host: does it answer 404 for a page that was never there and what is the result of a redirect. the link check reads it for links no rule decides (H1 to H3). no row means unknown';

-- Table: fp_admin.db_deployments
-- change scripts the deploy has applied to this database, one row per script, written in the same transaction as the scripts

CREATE TABLE fp_admin.db_deployments (
  version text NOT NULL,
  checksum text NOT NULL,
  file text NOT NULL,
  applied_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT db_deployments_pkey PRIMARY KEY (version),
  CONSTRAINT db_deployments_checksum_key UNIQUE (checksum),
  CONSTRAINT db_deployments_checksum_check CHECK ((checksum ~ '^[0-9a-f]{64}$'::text)),
  CONSTRAINT db_deployments_version_check CHECK ((version ~ '^\d{4}-\d{2}-\d{2}_\d{4}$'::text))
);

COMMENT ON COLUMN fp_admin.db_deployments.version IS 'date and time of the script''s hand-over directory on stage, e.g. 2026-11-07_0930 for ~/stage/postgres/2026-11-07_0930/';
COMMENT ON COLUMN fp_admin.db_deployments.checksum IS 'sha256 of the script''s content, in hex; a script whose checksum is here is not run again';
COMMENT ON COLUMN fp_admin.db_deployments.file IS 'file name of the script in the repo, e.g. 2026-11-07_0930_podcast-embed-2.sql';
COMMENT ON COLUMN fp_admin.db_deployments.applied_at IS 'when the deploy applied the script';

COMMENT ON TABLE fp_admin.db_deployments IS 'change scripts the deploy has applied to this database, one row per script, written in the same transaction as the scripts';

-- Table: fp_admin.db_deployments
-- technical table to hold meta data of db change scripts and files.sh shell scripts.
-- A db-deploy run executes the db-script on the prod db (fp_db_p) and, if present in the same version, the files.sh shell script.
-- If the change script is successful, its record is inserted within the same transaction as the change script is executed.
-- If a files.sh exists for a deploy, it's executed after the successful execution of the change script. If successful its record is inserted

CREATE TABLE fp_admin.db_deployments (
  version text NOT NULL,
  file text NOT NULL,
  checksum text NOT NULL,
  applied_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT db_deployments_pkey PRIMARY KEY (version, file),
  CONSTRAINT db_deployments_checksum_key UNIQUE (checksum),
  CONSTRAINT db_deployments_checksum_check CHECK ((checksum ~ '^[0-9a-f]{64}$'::text)),
  CONSTRAINT db_deployments_version_check CHECK ((version ~ '^\d{4}-\d{2}-\d{2}_\d{4}$'::text))
);

COMMENT ON COLUMN fp_admin.db_deployments.version IS 'date and time of the script''s hand-over directory on stage, e.g. 2026-11-07_0930 for ~/stage/postgres/2026-11-07_0930/';
COMMENT ON COLUMN fp_admin.db_deployments.file IS 'file name of the db-script/shellscript in the repo. naming convention is <dir>_script-name, e.g. 2026-11-07_0930_podcast-embed-2.sql or 2026-11-13_1920_files.sh';
COMMENT ON COLUMN fp_admin.db_deployments.checksum IS 'sha256 of the db-script''s/shellscript''s content, in hex; a script whose checksum is here is not run again';
COMMENT ON COLUMN fp_admin.db_deployments.applied_at IS 'when the deploy applied the db-script or shellscript respectively';

COMMENT ON TABLE fp_admin.db_deployments IS 'technical table to hold meta data of db change scripts and files.sh shell scripts.
A db-deploy run executes the db-script on the prod db (fp_db_p) and, if present in the same version, the files.sh shell script.
If the change script is successful, its record is inserted within the same transaction as the change script is executed.
If a files.sh exists for a deploy, it''s executed after the successful execution of the change script. If successful its record is inserted';

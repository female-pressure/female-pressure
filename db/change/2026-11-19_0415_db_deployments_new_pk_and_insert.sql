-- db_deployments_new_pk_and_insert
-- primary key should be the first fields in the table - therefore change of order of fields
set search_path to fp_admin;
create temp table depl (like db_deployments);
insert into depl (version, checksum, file, applied_at)
select version, checksum, file, applied_at from db_deployments;
drop table db_deployments;
create table db_deployments (
	version text not null check (version ~ '^\d{4}-\d{2}-\d{2}_\d{4}$'),
	file text not null,
	checksum text not null unique check (checksum ~ '^[0-9a-f]{64}$'),
	applied_at timestamptz not null default current_timestamp,
	primary key (version, file)
);
comment on table db_deployments IS 'technical table to hold meta data of db change scripts and files.sh shell scripts.
A db-deploy run executes the db-script on the prod db (fp_db_p) and, if present in the same version, the files.sh shell script.
If the change script is successful, its record is inserted within the same transaction as the change script is executed.
If a files.sh exists for a deploy, it''s executed after the successful execution of the change script. If successful its record is inserted';
comment on column db_deployments.version IS 'date and time of the script''s hand-over directory on stage, e.g. 2026-11-07_0930 for ~/stage/postgres/2026-11-07_0930/';
comment on column db_deployments.file IS 'file name of the db-script/shellscript in the repo. naming convention is <dir>_script-name, e.g. 2026-11-07_0930_podcast-embed-2.sql or 2026-11-13_1920_files.sh';
comment on column db_deployments.checksum IS 'sha256 of the db-script''s/shellscript''s content, in hex; a script whose checksum is here is not run again';
comment on column db_deployments.applied_at IS 'when the deploy applied the db-script or shellscript respectively';
-- insert
insert into db_deployments (version, file, checksum, applied_at)
select version, file, checksum, applied_at
from depl union
values('2026-11-13_1920', 
	'2026-11-13_1920_files.sh',
	'749a73468e5ddb28646b8642fcb953c96665c03ebaca7793d37799313e9032a6', 
	'2026-11-13 22:39:17+01'::timestamptz);

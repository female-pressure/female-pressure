-- Function: fp_admin.refresh_fieldsgenres_v()
-- refreshs the materialized view fieldsgenres_v on any update (insert/update/delete/truncate) of table fieldsgenres

CREATE OR REPLACE FUNCTION fp_admin.refresh_fieldsgenres_v()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
begin
	refresh materialized view fieldsgenres_v;
	return null;
end $function$


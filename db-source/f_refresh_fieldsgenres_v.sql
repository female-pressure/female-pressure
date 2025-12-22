-- Function: fp_admin.refresh_fieldsgenres_v()

CREATE OR REPLACE FUNCTION fp_admin.refresh_fieldsgenres_v()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
begin
	refresh materialized view fieldsgenres_v;
	return null;
end $function$


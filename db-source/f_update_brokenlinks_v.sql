-- Function: fp_admin.update_brokenlinks_v()

CREATE OR REPLACE FUNCTION fp_admin.update_brokenlinks_v()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
declare
	rec_new record;
begin
	-- check if only ok has been updated
	rec_new := NEW;
	rec_new.ok := OLD.ok;
	if rec_new is distinct from OLD then
		raise exception 'for this view only an update of the field ok is allowed';
	end if;
	update brokenlinks set ok = NEW.ok
	where link = NEW.link and rundate = NEW.rundate;
	return NEW;
end $function$


-- Function: fp_admin.set_okdate()
-- to be called before update of ok - sets okdate to current date if NEW.ok not null, else to null

CREATE OR REPLACE FUNCTION fp_admin.set_okdate()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
/* to be called before update of ok - sets okdate to current date if NEW.ok not null, else to null */
begin
	if TG_OP <> 'UPDATE' or TG_TABLE_NAME <> 'brokenlinks'::name or TG_WHEN <> 'BEFORE' then
		raise exception 'trigger function set_okdate must only be called before update, on table brokenlinks';
	end if;
	if NEW.ok is distinct from OLD.ok then
		if NEW.ok is null then
			NEW.okdate := null;
		else
			NEW.okdate := current_date;
		end if;
	end if;
	return NEW;
end $function$


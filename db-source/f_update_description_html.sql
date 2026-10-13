-- Function: fp_admin.update_description_html()

CREATE OR REPLACE FUNCTION fp_admin.update_description_html()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
/* to be called after delete/insert/update of a desclink, where the update is not triggered (probably a brokenlinks result) */
begin
	if TG_OP <> all('{INSERT, UPDATE, DELETE}') or TG_TABLE_NAME <> 'podcast_desclinks'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_description_html is supposed to be called after delete/insert/update of desclink on table podcast_desclinks';
	elsif pg_trigger_depth() > 1 then
		return null;	-- nothing to do if a trigger/referential constraint updates/inserts/deletes on table podcast_desclinks
	end if;
	-- throw error for not triggered insert/delete or update other than desclink, return if OLD = NEW
	if TG_OP = any('{INSERT, DELETE}') then
		raise exception 'insert/delete on podcast_desclinks can only be done by trigger or referential constraint';
	elsif NEW.number <> OLD.number or NEW.is_special <> OLD.is_special or NEW.cnt <> OLD.cnt then	
		raise exception 'update on podcast_desclinks is only allowed for the field desclink';
	elsif NEW.desclink = OLD.desclink then
		return null;
	end if;
	-- update all occurrencies of OLD.desclink in podcasts.description_html with NEW.desclink
	update podcasts set description_html = replace(description_html, OLD.desclink, NEW.desclink)
	where number = NEW.number
	and is_special = NEW.is_special;
	return null;
end$function$


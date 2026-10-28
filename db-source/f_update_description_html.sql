-- Function: fp_admin.update_description_html()
-- to be called after update/insert/delete on table podcast_desclinks.
-- allows and does not act on triggered update/insert/delete
-- prevents not triggered update/insert/delete except the update of a podcast_desclinks.desclink
-- if the update of podcast_desclinks.desclink is not done by a trigger, all instances of this link in the concerned podcast.description_html are updated as well.
-- two updates are done: if the old link is embedded in doublequotes ("link") and if the link without protocol is the content of an a tag (>link without protocol<).
-- such an update could e.g. be the result of a link check (where the link is to replace), which is popagated through all sources of links.

CREATE OR REPLACE FUNCTION fp_admin.update_description_html()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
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
	-- update all occurrencies of OLD.desclink with NEW.desclink if the link is embedded: "link"
	update podcasts 
		set description_html = replace(description_html, '"' || OLD.desclink || '"', '"' || NEW.desclink || '"')
	where number = NEW.number
	and is_special = NEW.is_special;
	-- update all occurrencies if the link without protocol is the content of an a tag: >link without protocol<
	update podcasts 
		set description_html = replace(description_html, 
								'>' || regexp_replace(OLD.desclink, 'https?://', '') || '<', 
								'>' || regexp_replace(NEW.desclink, 'https?://', '') || '<')
	where number = NEW.number
	and is_special = NEW.is_special;
	return null;
end$function$


-- Function: fp_admin.update_media_dom()
-- to be called by an after trigger on insert into or delete from media_dom or update of media_dom.dom_part:
-- the fields names.web_link_sm and brokenlinks.link_sm are set by trigger function set_web_link_sm to media_dom.sm_name if a dom_part is found in the link in a proper place.
-- the social media names in names.web_link_sm and brokenlinks.link_sm are set dependent on the values in media_dom.dom_part.
-- if there are any changes, the fields names.web_link_sm and brokenlinks.link_sm must be updated by a pseudo update of the respective links.
-- these pseudo updates (... where link = link) are done by this trigger function. the tables names and brokenlinks must see the new values in media_dom - therefore an after trigger is needed.

CREATE OR REPLACE FUNCTION fp_admin.update_media_dom()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
/* explanations on this function see comment below */
declare
	-- the regex to match a link, %s replaced by the dom_part with escaped dots
	regex_fmt text := '^https?://(?:[^:?/#]+\.)*%s([.:?/#]|$)';
begin
	if TG_TABLE_NAME <> 'media_dom'::name or TG_WHEN <> 'AFTER' then
		raise exception 'wrong call by % trigger % on %. only after trigger on table media_dom expected',
			TG_WHEN, TG_NAME, TG_TABLE_NAME;
	end if;
	case TG_OP
		when 'INSERT' then
			update names set web_link = web_link
				where web_link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
			update brokenlinks set link = link
				where link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
		when 'UPDATE' then
			update names set web_link = web_link
				where web_link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'))
				or web_link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
			update brokenlinks set link = link
				where link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'))
				or link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
		when 'DELETE' then
			update names set web_link = web_link
				where web_link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
			update brokenlinks set link = link
				where link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
	end case;
	return null;	-- the normal return value for after triggers - they ignore the return value
end $function$


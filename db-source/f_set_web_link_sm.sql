-- Function: fp_admin.set_web_link_sm()
-- on insert or update of names.web_link or brokenlinks.link. if the link matches a media_dom.dom_part, web_link_sm  / link_sm (social media) is set to the media name from the catalog

CREATE OR REPLACE FUNCTION fp_admin.set_web_link_sm()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
	/* on insert or update of names.web_link or brokenlinks.link.
		if the link matches a dom_part in media_dom catalog,
		the web_link_sm / link_sm (social media) is set to the media name from the catalog */
declare
	m_name text;		-- the name of the social medium, e.g. facebook
	new_link text;		-- value of the NEW link field in the calling table
	new_sm text;		-- value of the NEW social medium field in the calling table
begin
	if TG_TABLE_NAME = 'names'::name then
		new_link := NEW.web_link;
		new_sm := NEW.web_link_sm;
	elsif TG_TABLE_NAME = 'brokenlinks'::name then
		new_link := NEW.link;
		new_sm := NEW.link_sm;
	else
		raise exception 'trigger function set_web_link_sm is not supposed to be called by table %', TG_TABLE_NAME::text;
	end if;
	-- set new_sm using new_link
	if new_link is null then
		new_sm := null;
	else
		select name into m_name from media_dom
		where (regexp_match(new_link, '^https?://([A-Za-z0-9.-]+)'))[1] ~ ('(^|\.)' || dom_part || '(\.|$)');
		if not FOUND then
			new_sm := null;
		else
			new_sm := m_name;
		end if;
	end if;
	-- set NEW to the value of new_sm
	if TG_TABLE_NAME = 'names'::name then
		NEW.web_link_sm := new_sm;
	elsif TG_TABLE_NAME = 'brokenlinks'::name then
		NEW.link_sm := new_sm;
	end if;
	RETURN NEW;
end $function$


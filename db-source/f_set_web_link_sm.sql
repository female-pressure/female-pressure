-- Function: fp_admin.set_web_link_sm()
-- on insert or update of names.web_link or brokenlinks.link. if a media_dom.dom_part matches the domain part of the link, the rightmost match determines the media_catalog.name in web_link_sm / link_sm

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
	search_dom_rv text;	-- reversed domain part of the link between dots (for easy search)
	myint int;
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
		-- get the reversed domain part of the link embedded in dots
		select '.' 
			|| reverse((regexp_match(new_link, 'https?://(([a-zA-Z0-9.-]|[^[:ascii:]])+)'))[1])
			|| '.' into search_dom_rv;
		-- search the first reversed dom_part (embedded in dots) within search_dom_rv
		select sm_name, strpos(search_dom_rv, '.' || reverse(dom_part)  || '.') into m_name, myint
		from media_dom
		where strpos(search_dom_rv, '.' || reverse(dom_part)  || '.') > 0
		order by strpos
		limit 1;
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


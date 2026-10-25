-- Function: fp_admin.set_web_link_sm()
-- on insert or update of names.web_link or brokenlinks.link. if a media_dom.dom_part matches the domain part of the link, a match at the end or before the TLD or eTLD (effective top level domain) determines the media_catalog.name in web_link_sm / link_sm
-- IF THE LOGIC CHANGES
-- - The app's corresponding function must be changed accordingly
-- - Both tables must be pseudo-updated so that this triggerfunction is called for each link:
-- 	update names set web_link = web_link where web_link is not null;
-- 	update brokenlinks set link = link where link is not null;

CREATE OR REPLACE FUNCTION fp_admin.set_web_link_sm()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
/* to be called on insert/update of names.web_link, names.web_link_sm, brokenlinks.link, brokenlinks.link_sm, linkchecks.link, linkchecks.link_sm.
	Details and what to do if logic changes, see comment */
declare
	m_name text;		-- the name of the social medium, e.g. facebook
	new_link text;		-- value of the NEW link field in the calling table
	new_sm text;		-- value of the NEW sm field in the calling table (before update)
	old_sm text;		-- value of the OLD sm field in the calling table (before update)
	sm_fld text;		-- name of the social media field for error message
	search_dom_rv text;	-- reversed domain part of the link between dots (for easy search)
	str_pos int;		-- the start of the reversed dom_part (embedded in dots) in search_dom_rv
	labels text[];		-- array of domain labels, element 1 the TLD and so on
begin
	if TG_WHEN <> 'BEFORE' or TG_LEVEL <> 'ROW' or TG_OP <> all('{INSERT, UPDATE}') then
		raise exception 'trigger function set_web_link_sm is supposed to be called by row level before triggers on insert/update';
	end if;
	if TG_TABLE_NAME = 'names'::name then
		new_link := NEW.web_link;
		new_sm := NEW.web_link_sm;
		sm_fld = 'web_link_sm';
		if TG_OP = 'UPDATE' then
			old_sm := OLD.web_link_sm;
		end if;
	elsif TG_TABLE_NAME in ('brokenlinks'::name, 'linkchecks'::name) then
		new_link := NEW.link;
		new_sm := NEW.link_sm;
		sm_fld = 'link_sm';
		if TG_OP = 'UPDATE' then
			old_sm := OLD.link_sm;
		end if;
	else
		raise exception 'trigger function set_web_link_sm is not supposed to be called by table %', TG_TABLE_NAME::text;
	end if;
	-- prevent "manual" update of web_link_sm / link_sm 
	if (TG_OP = 'INSERT' and new_sm is not null)
	or (TG_OP = 'UPDATE' and new_sm is distinct from old_sm) then
		raise exception 'the field % must not be updated (only by trigger) and must be null on insert', sm_fld;
	end if;
	-- return if there is no link
	if new_link is null then
		RETURN NEW;
	end if;
	-- set new_sm
	-- get the reversed domain part of the link embedded in dots
	search_dom_rv := '.' || reverse((regexp_match(new_link, 'https?://(([a-zA-Z0-9.-]|[^[:ascii:]])+)'))[1]) || '.';
	-- search the first reversed dom_part (embedded in dots) within search_dom_rv
	select sm_name, strpos(search_dom_rv, '.' || reverse(dom_part)  || '.') into m_name, str_pos
	from media_dom
	where strpos(search_dom_rv, '.' || reverse(dom_part)  || '.') > 0
	order by strpos
	limit 1;
	if str_pos > 1 then
		-- get an array of the labels before the dom_part (element 1 be the TLD and so on)
		-- -> to avoid leading and trailing dot: start at 2, length str_pos - 2
		labels := string_to_array(substr(search_dom_rv, 2, str_pos - 2), '.');
		case array_length(labels, 1)
			when 1 then
				null;	-- do nothing, m_name stays
			when 2 then
				-- only eTLD with max 4 characters in the first label are accepted
				if length(labels[2]) > 4 then
					m_name := null;
				end if;
			else
				-- if the dom_part is more than 2 labels before the end don't take it
				m_name := null;
		end case;
	end if;
	-- set NEW to the value of new_sm
	if TG_TABLE_NAME = 'names'::name then
		NEW.web_link_sm := m_name;
	elsif TG_TABLE_NAME in ('brokenlinks'::name, 'linkchecks'::name) then
		NEW.link_sm := m_name;
	end if;
	RETURN NEW;
end $function$


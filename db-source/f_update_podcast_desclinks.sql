-- Function: fp_admin.update_podcast_desclinks()
-- to be called after insert/update of description_html. updates table podcast_desclinks with the links in the respective description_html.
-- the update is only done if the podcast update was not done by trigger - see trigger update_description_html.
-- if a link cannot be inserted (because it violates a constraint of the datatype link) an error is thrown
-- if for whatever reason table podcast_desclinks is to be re generated then execute the following statements:
-- truncate podcast_desclinks;
-- update podcasts set description_html = description_html where description_html is not null;

CREATE OR REPLACE FUNCTION fp_admin.update_podcast_desclinks()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
/* to be called after insert/update of description_html, but not if the update was triggered */
declare
	comp_rec record;
begin
	if TG_OP <> all('{INSERT, UPDATE}') or TG_TABLE_NAME <> 'podcasts'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcast_desclinks is supposed to be called after insert/update of description_html on table podcasts';
	elsif pg_trigger_depth() > 1 and TG_OP = 'INSERT' then
		raise exception 'no trigger is supposed to insert into table podcasts';
	elsif pg_trigger_depth() > 1 then
		-- nothing to do if a trigger updates the description_html and nothing else
		comp_rec = OLD;
		comp_rec.description_html = NEW.description_html;
		if comp_rec is distinct from NEW then
			raise exception 'a trigger may only update a podcasts.description_html, no other fields';
		end if;
		return null;	
	end if;
	-- the normal case: a user updates an existing podcast or adds a new one
	-- delete possible entries in podcast_desclinks for this podcast
	delete from podcast_desclinks where number = NEW.number and is_special = NEW.is_special;
	-- return if no description_html
	if NEW.description_html is null then 
		return null;
	elsif NEW.description_html !~ 'href="(http[^"]+)"' then
		return null;
	end if;
	-- insert all links into table podcast_desclinks
	insert into podcast_desclinks (number, is_special, desclink, cnt)
	select number, is_special, desclink, count(*) as cnt
	from (
		select number
			, is_special
			, (regexp_matches(description_html, 'href="(http[^"]+)"', 'g'))[1] as desclink
		from podcasts
		where number = NEW.number
		and is_special = NEW.is_special
	) l group by number, is_special, desclink
	;
	-- return
	return null;
end$function$


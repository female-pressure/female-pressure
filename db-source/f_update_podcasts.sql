-- Function: fp_admin.update_podcasts()
-- to be called after insert/update/delete on table podcasts.
-- updates table podcast_embed unless trigger function update_podcast_embed() does the update.
-- to know if the update is done by update_podcast_embed(), a configuration setting set by update_podcast_embed() is read.
-- such an update happens if a link is updated in table podcast_embed - then the trigger update_podcast_embed updates table podcasts.

CREATE OR REPLACE FUNCTION fp_admin.update_podcasts()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
/* to be called after insert/update/delete on podcasts
	updates table podcast_embed unless trigger function update_podcast_embed() does the update */
declare
	comp_rec record;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE, DELETE}') or TG_TABLE_NAME <> 'podcasts'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcasts is supposed to be called after insert/update/delete on table podcasts';
	elsif TG_OP = 'UPDATE' and current_setting('custom.triggered_by_podcast_embed', true) = 'true' then
		-- nothing to do if trigger function update_podcast_embed() updates description/tracklist/comment and nothing else
		comp_rec := OLD;
		comp_rec.description := NEW.description;
		comp_rec.tracklist := NEW.tracklist;
		comp_rec.comment := NEW.comment;
		if comp_rec is distinct from NEW then
			raise exception 'trigger function update_podcast_embed may only update the fields description/tracklist/comment, no other fields';
		end if;
		return null;	-- default for after triggers
	elsif current_setting('custom.triggered_by_podcast_embed', true) = 'true' then
		raise exception 'trigger function update_podcast_embed is not supposed to insert into table podcasts';
	end if;
	-- the normal case: a user updates an existing podcast or adds a new one
	--
	-- inform update_podcast_embed that these updates (delete/insert) are triggered by update_podcasts()
	-- -> the 3rd parameter true scope-limits this setting to the current transaction only. the dot is mandatory
	PERFORM set_config('custom.triggered_by_podcasts', 'true', true);	
	-- -> insert is not handled seperately, so on insert OLD can be null
	if NEW.description is distinct from OLD.description then -- NEW.description is not null
		if TG_OP = 'UPDATE' then
			delete from podcast_embed
			where number = NEW.number and is_special = NEW.is_special and desc_link is not null;
		end if;
		insert into podcast_embed (number, is_special, desc_link, cnt)
		select NEW.number, NEW.is_special, ret_link, ret_cnt
		from get_embed_links(NEW.description);
	end if;
	if NEW.tracklist is distinct from OLD.tracklist then	-- NEW.tracklist is not null
		if TG_OP = 'UPDATE' then
			delete from podcast_embed 
			where number = NEW.number and is_special = NEW.is_special and track_link is not null;
		end if;
		insert into podcast_embed (number, is_special, track_link, cnt)
		select NEW.number, NEW.is_special, ret_link, ret_cnt
		from get_embed_links(array_to_string(NEW.tracklist, delim));
	end if;
	if NEW.comment is distinct from OLD.comment then	-- NEW.comment can be null
		if TG_OP = 'UPDATE' then
			delete from podcast_embed 
			where number = NEW.number and is_special = NEW.is_special and comment_link is not null;
		end if;
		if  NEW.comment is not null then
			insert into podcast_embed (number, is_special, comment_link, cnt)
			select NEW.number, NEW.is_special, ret_link, ret_cnt
			from get_embed_links(NEW.comment);
		end if;
	end if;
	-- disable the config setting to prevent delete/insert on podcast_embed outside this trigger if an outer transaction exists
	PERFORM set_config('custom.triggered_by_podcasts', 'false', true);	
	return null;	-- default for after triggers
end$function$


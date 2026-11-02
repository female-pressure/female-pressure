--
-- change function update_podcasts - only new error message
--
create or replace function update_podcasts() returns trigger as $$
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
	return null;	-- default for after triggers
end$$ language plpgsql;
comment on function update_podcasts is 'to be called after insert/update/delete on table podcasts.
updates table podcast_embed unless trigger function update_podcast_embed() does the update.
to know if the update is done by update_podcast_embed(), a configuration setting set by update_podcast_embed() is read.
such an update happens if a link is updated in table podcast_embed - then the trigger update_podcast_embed updates table podcasts.';
--
-- change trigger update_podcasts to cover all fields on update - to set custom.triggered_by_podcasts in all cases
--
create or replace trigger update_podcasts after insert or update or delete on podcasts
for each row execute function update_podcasts();
--
-- change function update_podcast_embed() - only new error message
--
create or replace function update_podcast_embed() returns trigger as $$
/* to be called after insert/delete/update on table podcast_embed */
declare
	old_fld text;
	new_fld text;
	old_link text;
	new_link text;
	podcasts_fld text;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE, DELETE}') or TG_TABLE_NAME <> 'podcast_embed'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcast_embed is supposed to be called after insert/update/delete on table podcast_embed';
	elsif current_setting('custom.triggered_by_podcasts', true) = 'true' then
		-- nothing to do if a trigger/referential constraint updates/inserts/deletes on table podcast_embed
		return null;	-- default for after triggers
	end if;
	-- throw error for not triggered insert/delete or update other than desc_link or track_link or comment_link
	if TG_OP = any('{INSERT, DELETE}') then
		raise exception 'insert/delete on podcast_embed can only be done by trigger or referential constraint';
	elsif NEW.number <> OLD.number or NEW.is_special <> OLD.is_special or NEW.cnt <> OLD.cnt then	
		raise exception 'update on podcast_embed is only allowed for desc_link or track_link or comment_link if the old value is not null';
	end if;
	-- set old_field and old_link - only old_link may be updated (there is only one link allowed)
	if OLD.desc_link is not null then
		old_fld := 'desc_link';
		old_link := OLD.desc_link;
		podcasts_fld := 'description';
	elsif OLD.track_link is not null then
		old_fld := 'track_link';
		old_link := OLD.track_link;
		podcasts_fld := 'tracklist';
	elsif OLD.comment_link is not null then
		old_fld := 'comment_link';
		old_link := OLD.comment_link;
		podcasts_fld := 'comment';
	end if;
	-- set new_field and new_link
	if NEW.desc_link is not null then
		new_fld := 'desc_link';
		new_link := NEW.desc_link;
	elsif NEW.track_link is not null then
		new_fld := 'track_link';
		new_link := NEW.track_link;
	elsif NEW.comment_link is not null then
		new_fld := 'comment_link';
		new_link := NEW.comment_link;
	end if;
	-- raise exception if old_fld <> new_fld
	if old_fld <> new_fld then
		raise exception 'update on a link in podcast_embed is only allowed where the old link field (%) is not null. update on % not possible',
			old_fld, new_fld;
	end if;
	-- return if old_link = new_link
	if old_link = new_link then
		return null;	-- default for after triggers
	end if;
	-- add the configuration setting triggered_by_podcast_embed to inform the after trigger update_podcasts()
	-- -> the 3rd parameter true scope-limits this setting to the current transaction only. the dot is mandatory
	PERFORM set_config('custom.triggered_by_podcast_embed', 'true', true);
	-- update all occurrencies of old_link with new_link in the podcasts_fld
	-- two replacements are done, see function replace_embed_link
	case podcasts_fld
		when 'description' then
			update podcasts set description = replace_embed_link(description, old_link, new_link)
			where number = NEW.number and is_special = NEW.is_special;
		when 'tracklist' then
			-- convert the tracklist array to a string, replace the link and convert back to array and update
			update podcasts set tracklist = 
				string_to_array(
					replace_embed_link(array_to_string(tracklist, delim), old_link, new_link),
					delim)
			where number = NEW.number and is_special = NEW.is_special;
		when 'comment' then
			update podcasts set comment = replace_embed_link(comment, old_link, new_link)
			where number = NEW.number and is_special = NEW.is_special;
	end case;
	return null;	-- default for after triggers
end$$ language plpgsql;

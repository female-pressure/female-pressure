--
-- fix table podcast_embed primary key
--
alter table podcast_embed add field text not null generated always as (
	case when desc_link is not null then 'desc_link'
		when track_link is not null then 'track_link'
		when comment_link is not null then 'comment_link'
	end) stored,
	drop constraint podcast_embed_pkey,
	add primary key (number, is_special, field, link);
--
-- fix function update_podcasts
--
-- to know if an update is caused by update_podcast_embed(), a configuration setting set by update_podcast_embed() is read
create or replace function update_podcasts() returns trigger as $$
/* to be called after insert/update of description/tracklist/comment
	updates table podcast_embed unless trigger function update_podcast_embed() does the update */
declare
	comp_rec record;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE, DELETE}') or TG_TABLE_NAME <> 'podcasts'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcasts is supposed to be called after insert/delete/update of description/tracklist/comment on table podcasts';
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
		raise exception 'trigger function update_podcasts is not supposed to insert into table podcasts';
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
comment on function update_podcasts is 'to be called after insert/update of description/tracklist/comment.
updates table podcast_embed unless trigger function update_podcast_embed() does the update.
to know if the update is done by update_podcast_embed(), a configuration setting set by update_podcast_embed() is read.
such an update happens if a link is updated in table podcast_embed - then the trigger update_podcast_embed updates table podcasts.';
-- change the trigger again to an after trigger - otherwise an insert of a new podcast won't work
create or replace trigger update_podcasts after insert or update of description, tracklist, comment on podcasts
for each row execute function update_podcasts();
--
-- change function update_podcast_embed()
-- 1) change back to an after trigger
-- 2) set the configuration setting 'triggered_by_podcast_embed' to inform the after trigger update_podcasts()
-- 3) read the configuration setting 'triggered_by_podcasts' and don't rely on pg_trigger_depth()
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
		raise exception 'trigger function update_podcast_embed is supposed to be called after delete/insert/update of desc_link, track_link, comment_link on table podcast_embed';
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
comment on function update_podcast_embed is 'to be called after update/insert/delete on table podcast_desclinks.
sets the configuration setting "triggered_by_podcast_embed" to inform the trigger function update_podcasts() that the update is a triggered one.
allows and does not act on triggered update/insert/delete (by reading the configuration setting ''triggered_by_podcasts'')
prevents not triggered update/insert/delete except the update of a podcast_embed.desc_link/track_link/comment_link
if the update is not done by a trigger, all instances of this link in the concerned field of table podcast (description/tracklist/comment) are updated as well.
two updates are done -> see function replace_embed_link()
such an update is e.g. done as the result of a link check (where the link is to replace), during the linkcheck process';
-- change the trigger back to an after trigger
create or replace trigger update_podcast_embed after delete or insert or update on podcast_embed
for each row execute function update_podcast_embed();
--
-- fix replace_embed_link: regexp_replace for the replacement between angel brackets is no option
-- 						because the link becomes part of the regex - works only with simple links without brackets or ?
--
create or replace function replace_embed_link(embed_txt text, old_link text, new_link text) returns text as $$
declare
	new_link_without constant text := regexp_replace(new_link, '^https?://', '');	-- the link without protocol + delimiter (//)
begin
	-- replace all occurrencies of "old_link" with "new_link"
	embed_txt := replace(embed_txt, '"' || old_link || '"', '"' || new_link || '"');
	-- replacements between > and <
	-- replace all occurrencies of >old_link< with >new_link without protocol<
	embed_txt := replace(embed_txt, '>' || old_link || '<', '>' || new_link_without || '<');
	-- replace all occurrencies of  >old_link without protocol< with >new_link without protocol<
	return replace(embed_txt, '>' || regexp_replace(old_link, '^https?://', '') || '<',	'>' || new_link_without || '<');
end$$ language plpgsql;
comment on function replace_embed_link is 'returns the text with the embedded links where the old_link is replaced with the new_link.
two replacements are done: 1) all occurrencies of old_link in doublequotes are replaced with new_link in doublequotes.
2) all occurrencies of old_link, with or without protocol, in angel brackets, are replaced with new_link without protocol, in angel brackets. >https://example.com< is replaced with >example.com< (this will be in almost all cases the content of an a tag)';

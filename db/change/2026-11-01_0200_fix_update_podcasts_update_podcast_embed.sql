-- fix function update_podcasts - all 3 cases can be in one update -> no case stmt, change to before trigger for pg_trigger_depth()
create or replace function update_podcasts() returns trigger as $$
/* to be called before insert/update of description/tracklist/comment - updates table podcast_embed */
declare
	comp_rec record;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE}') or TG_TABLE_NAME <> 'podcasts'::name or TG_WHEN <> 'BEFORE' then
		raise exception 'trigger function update_podcasts is supposed to be called before insert/update of description/tracklist/comment on table podcasts';
	elsif pg_trigger_depth() > 1 and TG_OP = 'INSERT' then
		raise exception 'no trigger is supposed to insert into table podcasts';
	elsif pg_trigger_depth() > 1 then
		-- nothing to do if a trigger (e.g. update_podcast_embed) updates description/tracklist/comment and nothing else
		comp_rec := OLD;
		comp_rec.description := NEW.description;
		comp_rec.tracklist := NEW.tracklist;
		comp_rec.comment := NEW.comment;
		if comp_rec is distinct from NEW then
			raise exception 'a trigger may only update the podcasts fields description/tracklist/comment, no other fields';
		end if;
		return NEW;
	end if;
	-- the normal case: a user updates an existing podcast or adds a new one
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
	return NEW;
end$$ language plpgsql;
-- change the trigger to an before trigger, so that pg_trigger_depth() = 2 on an cascaded insert/delete
create or replace trigger update_podcasts before insert or update of description, tracklist, comment on podcasts
for each row execute function update_podcasts();
-- fix function update_podcast_embed - make it a before trigger so that pg_trigger_depth() works as expected, values in replace_embed_link()
create or replace function update_podcast_embed() returns trigger as $$
declare
	old_fld text;
	new_fld text;
	old_link text;
	new_link text;
	podcasts_fld text;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE, DELETE}') or TG_TABLE_NAME <> 'podcast_embed'::name or TG_WHEN <> 'BEFORE' then
		raise exception 'trigger function update_podcast_embed is supposed to be called before delete/insert/update of desc_link, track_link, comment_link on table podcast_embed';
	elsif pg_trigger_depth() > 1 then
		-- nothing to do if a trigger/referential constraint updates/inserts/deletes on table podcast_embed
		if TG_OP = 'DELETE' then return OLD; else return NEW; end if;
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
		return NEW;
	end if;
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
	return NEW;
end$$ language plpgsql;
-- change the trigger to an before trigger, so that pg_trigger_depth() = 2 on an cascaded insert/delete
create or replace trigger update_podcast_embed before delete or insert or update on podcast_embed
for each row execute function update_podcast_embed();
-- added a transaction block to the comment
comment on table podcast_embed is 'table for embedded links in fields of table podcasts - to be loaded into table sourcelinks. only one link per record allowed. if a link is updated then trigger update_podcast_embed to updates the respective podcasts field.
statements for a fresh load of table podcast_embed:
begin;
alter table podcast_embed disable trigger update_podcast_embed;
truncate podcast_embed;
insert into podcast_embed (number, is_special, desc_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(description) on true;
insert into podcast_embed (number, is_special, track_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(array_to_string(tracklist, ''<no such 🤪 tag>'')) on true;
insert into podcast_embed (number, is_special, comment_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(comment) on true;
alter table podcast_embed enable trigger update_podcast_embed;
commit;';


-- fix function update_podcasts
create or replace function update_podcasts() returns trigger as $$
/* to be called after insert/update of description/tracklist/comment - updates table podcast_embed */
declare
	comp_rec record;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE}') or TG_TABLE_NAME <> 'podcasts'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcasts is supposed to be called after insert/update of description/tracklist/comment on table podcasts';
	elsif pg_trigger_depth() > 1 and TG_OP = 'INSERT' then
		raise exception 'no trigger is supposed to insert into table podcasts';
	elsif pg_trigger_depth() > 1 then
		-- nothing to do if a trigger updates description/tracklist/comment and nothing else
		comp_rec := OLD;
		comp_rec.description := NEW.description;
		comp_rec.tracklist := NEW.tracklist;
		comp_rec.comment := NEW.comment;
		if comp_rec is distinct from NEW then
			raise exception 'a trigger may only update the podcasts fields description/tracklist/comment, no other fields';
		end if;
		return null;	-- ok for after triggers
	end if;
	-- the normal case: a user updates an existing podcast or adds a new one
	case -- -> insert is not handled seperately, so on insert OLD can be null 
		when NEW.description is distinct from OLD.description then -- NEW.description is not null
			if TG_OP = 'UPDATE' then
				delete from podcast_embed
				where number = NEW.number and is_special = NEW.is_special and desc_link is not null;
			end if;
			insert into podcast_embed (number, is_special, desc_link, cnt)
			select NEW.number, NEW.is_special, ret_link, ret_cnt
			from get_embed_links(NEW.description);
		when NEW.tracklist is distinct from OLD.tracklist then	-- NEW.tracklist is not null
			if TG_OP = 'UPDATE' then
				delete from podcast_embed 
				where number = NEW.number and is_special = NEW.is_special and track_link is not null;
			end if;
			insert into podcast_embed (number, is_special, track_link, cnt)
			select NEW.number, NEW.is_special, ret_link, ret_cnt
			from get_embed_links(array_to_string(NEW.tracklist, delim));
		when NEW.comment is distinct from OLD.comment then	-- NEW.comment can be null
			if TG_OP = 'UPDATE' then
				delete from podcast_embed 
				where number = NEW.number and is_special = NEW.is_special and comment_link is not null;
			end if;
			if  NEW.comment is not null then
				insert into podcast_embed (number, is_special, comment_link, cnt)
				select NEW.number, NEW.is_special, ret_link, ret_cnt
				from get_embed_links(NEW.comment);
			end if;
		else null;	-- ok, none of the fields in question has changed -> prevent error
	end case;
	return null;	-- ok for after triggers
end$$ language plpgsql;
-- fix replace_embed_link
create or replace function replace_embed_link(embed_txt text, old_link text, new_link text) returns text as $$
begin
	-- replace all occurrencies of "old_link" with "new_link"
	embed_txt := replace(embed_txt, '"' || old_link || '"', '"' || new_link || '"');
	-- replace all occurrencies of >old_link< or >old_link without protocol< with >new_link without protocol<
	return regexp_replace(embed_txt, 
						'>(https?://)?' || regexp_replace(old_link, '^https?://', '') || '<',
						'>' || regexp_replace(new_link, '^https?://', '') || '<', 'g');
end$$ language plpgsql;
-- fix max_watch error message '... up to and including member_status approved ...'
create or replace function max_watch() returns trigger as $$
declare
	/* if no default, the variables are initialized with null */
	tr_depth integer := pg_trigger_depth();
	current_cnt smallint;
	max_cnt smallint;
	max_type text;
	old_max_type text;
	old_slug text;
	m_status member_status;
	do_nextval boolean;
	slug_rec record;
begin
	if TG_TABLE_NAME not in('fieldsgenres_conn', 'names', 'geo_conn') then
		raise exception 'wrong call by trigger on %. only triggers on tables %, % and % expected',
			TG_TABLE_NAME, 'fieldsgenres_conn', 'names', 'geo_conn';
	end if;
	case TG_OP
		when 'INSERT' then
			case TG_TABLE_NAME
				when 'fieldsgenres_conn' then
					/* set max_type, current_cnt and maximum */
					select path[1] into max_type from fieldsgenres_v where name = NEW.name;
					select count(*) into current_cnt
					from fieldsgenres_conn as f join fieldsgenres_v as v on v.name = f.name
					where f.member_id = NEW.member_id and v.path[1] = max_type;
					select maximum into max_cnt
					from max_catalog where table_name = TG_TABLE_NAME and type = max_type;
					/* raise exception if current_cnt + 1 > max_cnt */
					if current_cnt >= max_cnt then
						raise exception 'maximum of % for % exceeded. insert of % declined (member_id %)',
							max_cnt, max_type, NEW.name, NEW.member_id
							using detail = format(E'Failing row contains (%s, %s, %s)\nmaximum: %s',
								NEW.member_id, NEW.name, NEW.rank, max_cnt), hint = 'maximum exceeded';
					end if;
				when 'names' then
					/* a check constraint checks for allowed null / not null values per name_type */ 
					/* set current_cnt and maximum */
					select count(*) into current_cnt
					from names where member_id = NEW.member_id and name_type = NEW.name_type;
					if NEW.name_type = 'display_name'::name_type then
						max_cnt := 1;
					else
						select maximum into max_cnt
						from max_catalog where table_name = TG_TABLE_NAME and type = NEW.name_type::text;
					end if;
					/* raise exception if current_cnt + 1 > max_cnt */
					if current_cnt >= max_cnt then	-- if a cnt is null, the expression is evaluated to false
						raise exception 'maximum of % for % exceeded. insert of % declined (member_id %)',
							max_cnt, NEW.name_type, coalesce(NEW.name, NEW.web_link, NEW.web_link_sm), NEW.member_id
							using detail = format(E'Failing row PK (%s, %s, %s)\nmaximum: %s',
								NEW.member_id, NEW.name_type, NEW.rank, max_cnt), hint = 'maximum exceeded';
					end if;
					/* display_name + slug */
					if NEW.name_type = 'display_name'::name_type then
						/* special check: members.member_status <= 'approved' 
							reason: there may be applicants which are no artists and have no artist name
							these applicants are approved and must enter their display name on create account */
						select member_status into m_status
						from members where member_id = NEW.member_id;
						if m_status > 'approved'::member_status then
							raise exception 'insert of display_name only up to and including member_status approved possible, not for % (member_id %)',
								m_status::text, NEW.member_id;
						end if;
						/* update members.slug_raw and members.slug_cnt (members.slug is the concatenation of those fields)
							-> the slug is then inserted into hist_attributes by the members.update_members trigger */
						update members set (slug_raw, slug_cnt) = (p.slug_raw, p.slug_cnt)
						from slug_preview(NEW.member_id, NEW.name) p
						where member_id = NEW.member_id
						returning p.is_sequence into do_nextval;
						if do_nextval then
							select nextval('members_slug_raw_seq') into max_cnt; -- max_cnt used as dummy
						end if;
						/* insert the display_name into hist_attributes */
						insert into hist_attributes (member_id, attribute, value)
						values (NEW.member_id, 'display_name', NEW.name);
					end if;
				when 'geo_conn' then
					/* set current_cnt and maximum - no max_type, only 1 entry in max_catalog */
					select count(*) into current_cnt
					from geo_conn where member_id = NEW.member_id;
					select maximum into max_cnt
					from max_catalog where table_name = TG_TABLE_NAME;
					/* raise exception if current_cnt + 1 > max_cnt */
					if current_cnt >= max_cnt then
						raise exception 'maximum of % places exceeded. insert of geo_id % declined (member_id %)',
							max_cnt, NEW.geo_id, NEW.member_id
							using detail = format(E'Failing row contains (%s, %s, %s)\nmaximum: %s',
								NEW.member_id, NEW.geo_id, NEW.rank, max_cnt), hint = 'maximum exceeded';
					end if;
			end case;
			RETURN NEW;
		when 'UPDATE' then
			case TG_TABLE_NAME
				when 'fieldsgenres_conn' then
					/* set max_type, old_max_type and eventually current_cnt and maximum */
					select path[1] into max_type from fieldsgenres_v where name = NEW.name;
					select path[1] into old_max_type from fieldsgenres_v where name = OLD.name;
					if max_type <> old_max_type then
						select count(*) into current_cnt
						from fieldsgenres_conn as f join fieldsgenres_v as v on v.name = f.name
						where f.member_id = NEW.member_id and v.path[1] = max_type;
						select maximum into max_cnt
						from max_catalog where table_name = TG_TABLE_NAME and type = max_type;
						/* raise exception if current_cnt + 1 > max_cnt */
						if current_cnt >= max_cnt then
							raise exception 'maximum of % for % exceeded. update of % to % declined (member_id %)',
								max_cnt, max_type, OLD.name, NEW.name, NEW.member_id
								using detail = format(E'Failing row contains (%s, %s, %s)\nmaximum: %s',
									NEW.member_id, NEW.name, NEW.rank, max_cnt), hint = 'maximum exceeded';
						end if;
					end if;
				when 'names' then
					/* a check constraint checks for allowed null / not null values per name_type */ 
					/* set eventually current_cnt and maximum */
					if NEW.name_type <> OLD.name_type or NEW.member_id <> OLD.member_id then
						if OLD.name_type = 'display_name' then
							raise exception '% of type % to type % rejected. % must exist. (member_id: %)',
								TG_OP, OLD.name_type, NEW.name_type, OLD.name_type, NEW.member_id;
						end if;
						select count(*) into current_cnt
						from names where member_id = NEW.member_id and name_type = NEW.name_type;
						if NEW.name_type = 'display_name'::name_type then
							max_cnt := 1;
						else
							select maximum into max_cnt
							from max_catalog where table_name = TG_TABLE_NAME and type = NEW.name_type::text;
						end if;
						/* raise exception if current_cnt + 1 > max_cnt */
						if current_cnt >= max_cnt then	-- if a cnt is null, the expression is evaluated to false
							raise exception 'maximum of % for % exceeded. update of % to % declined (member_id new %, old %)',
								max_cnt, NEW.name_type, coalesce(OLD.name, OLD.web_link_sm),
								coalesce(NEW.name, NEW.web_link_sm), NEW.member_id, OLD.member_id
								using detail = format(E'Failing row PK (%s, %s, %s)\nmaximum: %s',
									NEW.member_id, NEW.name_type, NEW.rank, max_cnt), hint = 'maximum exceeded';
						end if;
					end if;
					/* display_name update (a check constraint ensures that the display_name is not null) */
					if NEW.name_type = 'display_name'::name_type 
					and OLD.name <> NEW.name then
						/* get the slug values from slug_preview function, including block_until */
						select * into slug_rec from slug_preview(NEW.member_id, NEW.name);
						/* raise exception if slug_preview returned a block_until -> logic see slug_preview */
						if slug_rec.block_until is not null then
							raise exception 'no update of display_name due to new slug %. update is blocked until % for member_id %',
								slug_rec.slug, slug_rec.block_until, NEW.member_id
									using detail = format(E'Failing row PK (%s, %s, %s)\nblocked_until: %s',
										NEW.member_id, NEW.name_type, NEW.rank, slug_rec.block_until), hint = 'slug waiting period not over';
						end if;
						/* update members.slug_raw and members.slug_cnt - the source for the generated members.slug
							-> the slug is then inserted into hist_attributes by the members.update_members trigger */
						update members set (slug_raw, slug_cnt) = (slug_rec.slug_raw, slug_rec.slug_cnt)
						where member_id = NEW.member_id;
						if slug_rec.is_sequence then
							select nextval('members_slug_raw_seq') into max_cnt; -- max_cnt used as dummy
						end if;
						/* insert the display_name into hist_attributes */
						insert into hist_attributes (member_id, attribute, value)
						values (NEW.member_id, 'display_name', NEW.name);
					end if;
				when 'geo_conn' then -- no action, update doesn't hurt
			end case;
			RETURN NEW;
		when 'DELETE' then
			/* in case of cascaded delete the members record is not visible to the function: tested for before and after triggers */
			if not exists(select from members where member_id = OLD.member_id) then
				-- return if the delete was a cascaded delete from members
				return OLD;
			end if;
			select member_status into m_status
			from members where member_id = OLD.member_id;
			-- return if the member_status < admin_only
			if m_status < 'admin_only'::member_status then
				return OLD;
			end if;
			/* prevent delete of last display_name, link, work field and location
				-> for members with member_status admin_only are links optional  */
			case TG_TABLE_NAME
				when 'names' then
					if OLD.name_type = 'display_name' then
						raise exception 'member_id %: the display_name cannot be deleted', OLD.member_id
							using detail = format('Failing row PK (%s, %s, %s)', OLD.member_id, OLD.name_type, OLD.rank),
								hint = 'no delete of display_name';
					elsif OLD.name_type = 'link' and m_status > 'admin_only'::member_status then
						if (select count(*) from names where member_id = OLD.member_id and name_type = OLD.name_type) = 1 then
							raise exception 'member_id %: the last link cannot be deleted', OLD.member_id
								using detail = format('Failing row PK (%s, %s, %s)', OLD.member_id, OLD.name_type, OLD.rank),
									hint = 'no delete of last link';
						end if;
					end if;
				when 'fieldsgenres_conn' then
					if (select path[1] = 'work field' from fieldsgenres_v where name = OLD.name) then
						if (select count(*) from fieldsgenres_conn c join fieldsgenres_v f using(name)
							where f.path[1] = 'work field' and c.member_id = OLD.member_id) = 1 then
							raise exception 'member_id %: cannot delete last work field - members with status > approved need at least one work field',
								OLD.member_id
								using detail = format('Failing row contains (%s, %s, %s)', OLD.member_id, OLD.name, OLD.rank),
									hint = 'no delete of last work field';
						end if;
					end if;
				when 'geo_conn' then
					if (select count(*) from geo_conn where member_id = OLD.member_id) = 1 then
						raise exception 'member_id %: cannot delete last location - members with status > approved need at least one location',
							OLD.member_id
							using detail = format('Failing row contains (%s, %s, %s)', OLD.member_id, OLD.geo_id, OLD.rank),
								hint = 'no delete of last location';
					end if;
			end case;
			return OLD;
		when 'TRUNCATE' then
			raise exception 'function max_watch is not supposed to be called on TRUNCATE';
	end case;
end $$ language plpgsql;
-- fix typo in error messages of update_members (witout -> without)
create or replace function update_members() returns trigger as $$
declare
	next_status member_status;
	rec_old record;
	rec_new record;
	upd_interval interval;
	hist_timestamp timestamp with time zone;
	msg text;
	interval_type text;
	action_var text;
begin
	case TG_OP
		when 'UPDATE' then	-- update only
			-- -> be aware, that in a before trigger the NEW record's calculated fields (here slug) are NULL
			-- set the calculated field slug in the NEW record to be able to compare NEW and OLD correctly
			-- -> use EXACTLY the same term how the slug is calculated! otherwise an empty string might result!
			NEW.slug = coalesce(NEW.slug_raw || NEW.slug_cnt::text, NEW.slug_raw);
			-- check no update of member_status admin_only
			if OLD.member_status = 'admin_only'::member_status and NEW.member_status <> OLD.member_status then
				raise exception 'id %: member_status admin_only cannot be updated', NEW.member_id;
			end if;
			-- check gdpr_consent: when false and not invited, only update of admin_id (to lock the record) is allowed
			if NEW.gdpr_consent = false and NEW.invited is null then
				if NEW is distinct from OLD and NEW.old_login is null then
					raise exception 'id %: no gdpr_consent but old_login already null - inform db admin!', NEW.member_id
					using column = 'gdpr_consent', table = TG_TABLE_NAME, hint = 'gdpr_consent missing';
				end if;
				-- check if all other fields than admin_id and gdpr_consent are NOT updated
				-- -> gdpr_consent can be reset by the app if a superadmin updates a legacy member - see comment of the function below
				rec_old := OLD;
				rec_new := NEW;
				rec_old.admin_id := rec_new.admin_id;
				rec_old.gdpr_consent := rec_new.gdpr_consent;
				if rec_old is distinct from rec_new then
					raise exception 'id %: no update (except lock/unlock via admin_id or reset of gdpr_consent itself) possible without gdpr_consent!'
						, OLD.member_id
					using column = 'gdpr_consent', table = TG_TABLE_NAME, hint = 'gdpr_consent missing';
				end if;
			end if;
			-- check updated member_status
			if OLD.member_status <> NEW.member_status then
				if NEW.member_status = 'deceased_member'::member_status then
					raise exception 'id %: member_status deceased_member can only be set by setting a member''s year_deceased!', OLD.member_id;
				else
					if OLD.member_status = 'approved'::member_status and NEW.invited is null then
						next_status := 'member'::member_status;
					else
						next_status := (enum_range(OLD.member_status, null::member_status))[2];
					end if;
					if NEW.member_status <> next_status then
						raise exception 'id %: member_status % can only be updated to the next status %!',
							NEW.member_id, OLD.member_status::text, next_status::text;
					end if;
					if NEW.member_status = 'approved'::member_status then
						-- check if a not invited former applicant has the mandatory link (not mandatory for invited)
						if NEW.invited is null
						and not exists(select from names where member_id = NEW.member_id and name_type = 'link' and rank = 1) then
							raise exception 'id %: applicant without web_link cannot be approved!', NEW.member_id
							using column = 'member_status', table = TG_TABLE_NAME, hint = 'no approval without web_link';
						end if;
						if NEW.invited is null and NEW.account_hash is null then
							raise exception 'id %: on approval of not invited account_hash must be set!', NEW.member_id;
						-- this following branch may never be executed, because here we are in the check branch of the updated section
						-- the new member_status for invited is set later on in the update branch of the update section
						elsif NEW.account_hash is not null and NEW.invited is not null then
							raise exception 'id %: on approval of an invited the account_hash must be null!', NEW.member_id;
						end if;
					end if;
					if NEW.member_status = any('{admin_only, member}'::member_status[]) then
						-- -> no link check here, already done on NEW.member_status approved
						if NEW.account_hash is distinct from OLD.account_hash then
							raise exception 'id %: on create account account_hash must not be updated!', NEW.member_id;
						elsif NEW.account_until < current_timestamp then
							raise exception 'id %: account cannot be created, account_until is expired!', NEW.member_id
							using column = 'account_until', table = TG_TABLE_NAME, hint = 'create account link expired';
						elsif NEW.pw_hash is null then
							raise exception 'id %: on create account a password must be set!', NEW.member_id
							using column = 'pw_hash', table = TG_TABLE_NAME, hint = 'no create account without password';
						elsif not exists (
								select from names
								where name_type = 'display_name'::name_type and member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a display_name must exist!', NEW.member_id
							using column = 'member_status', table = TG_TABLE_NAME, hint = 'no create account without display name';
						elsif not exists (
								select from geo_conn
								where member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a location must exist!', NEW.member_id
							using column = 'member_status', table = TG_TABLE_NAME, hint = 'no create account without location';
						elsif not exists (
								select from fieldsgenres_conn c join fieldsgenres_v f using(name)
								where path[1] = 'work field' and c.member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a work field must exist!', NEW.member_id
							using column = 'member_status', table = TG_TABLE_NAME, hint = 'no create account without work field';
						end if;
					end if;
				end if;
			end if;
			-- check on update of slug if term is kept - if not raise exception
			-- -> slug is a calculated field, so OLD.slug is set, but NEW.slug is initially null. now NEW.slug is set at the beginning of UPDATE
			-- -> the insert into hist_attributes table see below
			if OLD.slug is distinct from NEW.slug then
				select interval into upd_interval
				from max_catalog where table_name = 'names' and type = 'slug_update';
				select max(created) into hist_timestamp
				from hist_attributes where member_id = NEW.member_id and attribute = 'slug';
				if hist_timestamp + upd_interval > current_timestamp then
					raise exception 'no update of slug to "%" possible, term to wait (%) since last slug update (%) not kept (member_id %)',
						NEW.slug, upd_interval, date_trunc('second', hist_timestamp), NEW.member_id
						using column = 'slug', table = TG_TABLE_NAME,
							detail = 'blocked_until: ' || hist_timestamp + upd_interval, hint = 'slug waiting period not over';
				end if;
			end if;
			-- fields not to be updated at all (eventually by trigger only)
			if NEW.member_id <> OLD.member_id
			or NEW.invited is distinct from OLD.invited
			or NEW.inviter_id is distinct from OLD.inviter_id
			or NEW.last_updated is distinct from OLD.last_updated
			or NEW.created <> OLD.created
			or NEW.email is distinct from OLD.email
			or NEW.locked_until is distinct from OLD.locked_until
			or NEW.email_verify_until is distinct from OLD.email_verify_until
			or NEW.pw_reset_until is distinct from OLD.pw_reset_until
			or NEW.account_until is distinct from OLD.account_until then
				msg := 'member_id, invited, inviter_id, last_updated, created, email (set via email_verified), locked_until (set via admin_id), '
					|| 'email_verify_until (set via hash), pw_reset_until (set via hash), account_until (set via hash)';
				raise exception 'id %: the fields % cannot be updated', OLD.member_id, msg;
			end if;
			-- fields not to be set to null (by trigger or maintenance.sh only)
			if (NEW.email_tobe is null and OLD.email_tobe is not null)
			or (NEW.email_verified is null and OLD.email_verified is not null)
			or (NEW.email_verify_hash is null and OLD.email_verify_hash is not null
				and NEW.member_status = 'applicant')
			or (NEW.account_hash is null and OLD.account_hash is not null
				and NEW.member_status = 'approved')
			or (NEW.old_login is null and OLD.old_login is not null)
			or (NEW.pw_hash is null and OLD.pw_hash is not null) then
				msg := 'email_tobe, email_verified, old_login, pw_hash, ' ||
						'+ an applicant''s email_verify_hash or an approved account_hash. ' ||
						'-> if the _until value is expired, the record must be deleted by maintenance script or app)';
				raise exception 'id %: set null reserved for trigger update_members for fields %', OLD.member_id, msg;
			end if;
			-- check new email_tobe is not within email
			if NEW.email_tobe is not null
			and NEW.email_tobe is distinct from OLD.email_tobe 
			and exists (select from members where email = NEW.email_tobe) then
				raise exception 'id %: email_tobe exists in column email', NEW.member_id
				using column = 'email_tobe', table = TG_TABLE_NAME, hint = 'email_tobe taken';
			end if;
			-- check admin_id just on update - if the member looses it's admin status, the admin_id is set to null (see later)
			-- -> locked_until needs not to be checked, it's set to current timestamp + locked interval on update of admin_id
			if NEW.admin_id is not null and NEW.admin_id is distinct from OLD.admin_id then
				if (select admin_status from members where member_id = NEW.admin_id) is null then
					raise exception 'member_id %: wrong admin_id % detected (has no admin_status)', NEW.member_id, NEW.admin_id;
				end if;
			end if;
			---------------------------------------------------
			-- all checks are done, now (not at the beginning!) 
			-- PERFORM AUTOMATIC UPDATES AND INSERTS
			---------------------------------------------------
			-- check if any other fields than admin_id are updated (admin_id and locked_until are no real updates, they just lock the record)
			rec_old := OLD;
			rec_new := NEW;
			rec_old.admin_id := rec_new.admin_id;
			if rec_old is distinct from rec_new then
				NEW.last_updated := current_timestamp;
			end if;
			-- update email and old_login -> email_tobe, email_verify_hash, email_verify_until must be unchanged and not null
			-- -> email verification by the app is done by ONLY updating email_verified
			-- if invited, then the trigger also sets the new member_status approved
			if NEW.email_verified is not null 
			and NEW.email_verified is distinct from OLD.email_verified then
				if NEW.email_tobe is null
				or NEW.email_tobe is distinct from OLD.email_tobe
				or NEW.email_verify_hash is null or NEW.email_verify_hash is distinct from OLD.email_verify_hash then
					msg := 'email_tobe, email_verify_hash and email_verify_until are set to null by the trigger '
							|| '-> so on update of email_verified those fields must stay unchanged by the app (and be not null)';
					raise exception 'id %: on update of email_verified the field email is set and %', NEW.member_id, msg;
				elsif NEW.email_verify_until < current_timestamp then
					raise exception 'id %: email_verify_until (%) is expired (current_ts: %), so email_verified cannot be set',
						NEW.member_id, NEW.email_verify_until, current_timestamp;
				end if;
				NEW.email := NEW.email_tobe;
				NEW.email_tobe := null;
				NEW.old_login := null;
				-- set new member_status for invited applicants -> they are automatically approved
				-- and set the email_verify_hash to null only for non invited applicants
				if NEW.invited is null then
					NEW.email_verify_hash := null;
				else /* for invited the email_verify_hash is not set to null, 
						the new admin_only-to-be can use the link until create_account
						but email_verify_until is set to null here, because of the exception that
						1) email_verify_hash is kept and
						2) email_verify_until must be set to null (it's verified, and the next stmt isn't executed)
							- othewise the maintenance script would set the email_verify_hash to null! */
					NEW.member_status := 'approved'::member_status;
					NEW.email_verify_until := null;
				end if;
			end if;
			-- update email_verify_until value if email_verify_hash value is set/updated/unset
			-- -> an applicant's email_verify_until cannot be set to null - see above 'fields not to be set to null'
			if NEW.email_verify_hash is distinct from OLD.email_verify_hash then
				if NEW.email_verify_hash is null then
					-- set email_verify_until to null and if it's not a legacy member, set also email_tobe to null
					NEW.email_verify_until := null;
					if NEW.old_login is null then
						NEW.email_tobe := null;
					end if;
				else -- a new email_verify_hash was set -> also possible for reinvited admin_only-to-be
					-- if invited, take invite_verify, else email_verify
					if NEW.invited is null then
						interval_type := 'email_verify';
					else
						interval_type := 'invite_verify';
					end if;
					NEW.email_verify_until := current_timestamp
											+ (select interval from max_catalog where type = interval_type);
				end if;
			end if;
			-- update pw_reset_until value if pw_reset_hash value is set/updated/unset
			if NEW.pw_reset_hash is distinct from OLD.pw_reset_hash then
				if NEW.pw_reset_hash is null then
					NEW.pw_reset_until := null;
				else
					NEW.pw_reset_until := current_timestamp
										+ (select interval from max_catalog where type = 'pw_reset');
				end if;
			end if;
			-- update account_until if account_hash is newly set
			-- -> account_hash (only set when member_status approved) cannot be set to null,
			-- -> instead, if account_until is expired, an email must be written and the record be deleted 
			if NEW.account_hash is not null and NEW.account_hash is distinct from OLD.account_hash then
					NEW.account_until := current_timestamp
										+ (select interval from max_catalog where type = 'create_account');
			end if;
			-- updates when member_status is updated
			if NEW.member_status = 'approved'::member_status and OLD.member_status <> NEW.member_status then
				NEW.approved := current_timestamp;
				-- set action for invited and not invited,
				-- set account_until for invited - they don't have an account_hash
				if NEW.invited is not null then
					action_var := 'trigger approved invited applicant';
					NEW.account_until := current_timestamp
										+ (select interval from max_catalog where type = 'invite_account');
				else
					action_var := 'admin approved applicant';
				end if;
				-- log the data of the approved member to the log table
				insert into log (member_id, action, reason, actor, display_name, web_link, member_status, admin_status,
					inviter_id, admin_id, created, approved, member_since, email, email_tobe, first_name, last_name,
					nickname, special_gender, gender_explain, join_motive, leave_motive, subscribe_ml, workfields, comment)
				select NEW.member_id,
					action_var as action,
					'save approval data' as reason,
					'update_members trigger' as actor,
					(select name from names
						where member_id = NEW.member_id
						and name_type = 'display_name') as display_name,
					(select web_link from names
						where member_id = NEW.member_id
						and name_type = 'link' and rank = 1) as web_link,
					NEW.member_status,
					NEW.admin_status,
					NEW.inviter_id,
					NEW.admin_id,
					NEW.created, 
					NEW.approved, 
					NEW.member_since, 
					NEW.email,
					NEW.email_tobe,
					NEW.first_name,
					NEW.last_name,
					NEW.nickname,
					NEW.special_gender,
					NEW.gender_explain,
					NEW.join_motive,
					NEW.leave_motive,
					NEW.subscribe_ml,
					(select array_agg(c.name order by c.rank)
						from fieldsgenres_conn c
						join fieldsgenres_v f using(name)
						where c.member_id = NEW.member_id and f.path[1] = 'work field'
					) as workfields,
					NEW.comment;
			end if;
			-- on create account (new member_status is member) set account_hash and account_until to null
			-- -> create account by the app is done by updating the member_status (and setting a pw_hash)
			-- on create account (new member_status is admin_only) set account_until to null, admin_status to invited and invited to null
			-- -> the exceptions triggered by the invited flag should not apply if e.g. the admin_only changes it's email
			if NEW.member_status = 'admin_only'::member_status and OLD.member_status <> NEW.member_status then
				NEW.email_verify_hash := null;
				NEW.account_until := null;
				NEW.admin_status := NEW.invited;
				NEW.invited := null;
			elsif NEW.member_status = 'member'::member_status and OLD.member_status <> NEW.member_status then
				NEW.account_hash := null;
				NEW.account_until := null;
				NEW.member_since := current_timestamp;
			end if;
			-- on update of pw_hash set pw_reset_hash and pw_reset_until to null (except on create account, when OLD.pw_hash is null)
			if OLD.pw_hash is not null and OLD.pw_hash <> NEW.pw_hash
			and OLD.pw_reset_hash is not null and OLD.pw_reset_until is not null then
				if NEW.pw_reset_hash is null or NEW.pw_reset_until is null then
					raise exception 'id %: on update pw_hash pw_reset_hash and pw_reset_until must still be set!', NEW.member_id;
				elsif NEW.pw_reset_hash is distinct from OLD.pw_reset_hash or NEW.pw_reset_until is distinct from OLD.pw_reset_until then
					raise exception 'id %: on update pw_hash pw_reset_hash and pw_reset_until must not be updated!', NEW.member_id;
				elsif NEW.pw_reset_until < current_timestamp then
					raise exception 'id %: pw_hash cannot be updated, pw_reset_until is expired!', NEW.member_id;
				end if;
				NEW.pw_reset_hash := null;
				NEW.pw_reset_until := null;
			end if;
			-- if year_deceased was set, set member_status to deceased_member and admin_status to null
			-- if year_deceased was unset, set member_status to member
			if OLD.year_deceased is null and NEW.year_deceased is not null then
				if NEW.member_status = 'member'::member_status then
					NEW.member_status := 'deceased_member'::member_status;
					NEW.admin_status := null;
				else
					raise exception 'id %: The year_deceased can only be set if the member_status is member!', OLD.member_id
					using column = 'year_deceased', table = TG_TABLE_NAME, hint = 'only member_status member can get year_deceased';
				end if;
			elsif OLD.year_deceased is not null and NEW.year_deceased is null then
				NEW.member_status := 'member'::member_status;
			end if;
			-- if admin_status is set to null set all admin_ids to null where this member is set as admin_id
			-- -> this triggers a further call of update_members() which then deletes the locked_until timestamps as well
			if NEW.admin_status is null and OLD.admin_status is not null then
				update members set admin_id = null where admin_id = NEW.member_id;
			end if;
			-- insert slug into hist_attributes table
			-- -> slug is a calculated field, so OLD.slug is set, but NEW.slug is initially null. now NEW.slug is set at the beginning of UPDATE
			if OLD.slug is distinct from NEW.slug then
				insert into fp_admin.hist_attributes (member_id, attribute, value)
				values (NEW.member_id, 'slug', NEW.slug);
			end if;
			-- insert into ml_requests if member_status changed to member and subscribe_ml is checked
			if OLD.member_status = 'approved'::member_status and NEW.member_status = 'member'::member_status and NEW.subscribe_ml then
				insert into fp_admin.ml_requests (member_id) values (NEW.member_id);
			end if;
			-- set/unset locked_until on update of admin_id
			-- -> this is also executed if the constraint members_admin_id_fkey on delete sets the admin_id to null
			if NEW.admin_id is distinct from OLD.admin_id then
				if NEW.admin_id is null then
					NEW.locked_until := null;
				else
					NEW.locked_until := current_timestamp
										+ (select interval from max_catalog where table_name = 'members' and type = 'locked');
				end if;
			end if;
			RETURN NEW;
		-- INSERT
		when 'INSERT' then	-- insert only
			if NEW.gdpr_consent = false and NEW.invited is null then
				raise exception 'id %: no insert possible without gdpr_consent!', NEW.member_id
				using column = 'gdpr_consent', table = TG_TABLE_NAME, hint = 'gdpr_consent missing';
			elsif NEW.gdpr_consent = true and NEW.invited is not null then
				raise exception 'id %: insert of invited applicant not possible with gdpr_consent!', NEW.member_id
				using column = 'gdpr_consent', table = TG_TABLE_NAME, hint = 'gdpr_consent missing';
			end if;
			if NEW.year_deceased is not null then
				raise exception 'id %: Posthum new membership not possible (year_deceased %)!', NEW.member_id, NEW.year_deceased
				using column = 'year_deceased', table = TG_TABLE_NAME, hint = 'no insert with year_deceased';
			end if;
			if NEW.member_status > 'applicant'::member_status then
				raise exception 'id %: New membership must start with status applicant, not %)!', NEW.member_id, NEW.member_status::text;
			end if;
			-- not null constraints here because there are legacy members with null values
			if NEW.email_verify_hash is null then
				raise exception 'id %: no insert without email_verify_hash', NEW.member_id;
			end if;
			if NEW.email_tobe is null then
				raise exception 'id %: no insert without email_tobe', NEW.member_id
				using column = 'email_tobe', table = TG_TABLE_NAME, hint = 'no insert without email_tobe';
			end if;
			if NEW.first_name is null then
				raise exception 'id %: no insert without first_name', NEW.member_id
				using column = 'first_name', table = TG_TABLE_NAME, hint = 'no insert without first_name';
			end if;
			if NEW.last_name is null then
				raise exception 'id %: no insert without last_name', NEW.member_id
				using column = 'last_name', table = TG_TABLE_NAME, hint = 'no insert without last_name';
			end if;
			-- end of not null constraints here because there are legacy members with null values
			if NEW.inviter_id is null and NEW.invited is not null then
				raise exception 'id %: no insert of invited admin_only without inviter_id', NEW.member_id
				using column = 'inviter_id', table = TG_TABLE_NAME, hint = 'no insert of invited without inviter_id';
			end if;
			if NEW.email is not null
			or NEW.email_verify_until is not null
			or NEW.email_verified is not null
			or NEW.old_login is not null
			or NEW.pw_hash is not null
			or NEW.pw_reset_hash is not null
			or NEW.pw_reset_until is not null
			or NEW.account_hash  is not null
			or NEW.account_until  is not null
			or NEW.admin_id  is not null
			or NEW.locked_until  is not null
			or (NEW.inviter_id is not null and NEW.invited is null)
			or NEW.slug  is not null then
				raise exception 'id %: on insert null is mandatory for email, email_verify_until, email_verified, old_login, pw_hash, pw_reset_hash,
				pw_reset_until, account_hash, account_until, admin_id, locked_until, inviter_id if not invited, slug', NEW.member_id;
			end if;
			-- if invited is not null check if the inviter_id is that of an superadmin
			if NEW.invited is not null
			and (select admin_status is distinct from 'superadmin'::admin_status from members where member_id = NEW.inviter_id) then
				raise exception 'id %: the inviter_id (%) of this invited admin_only-to-be is not the id of a superadmin',
				NEW.member_id, NEW.inviter_id
				using column = 'inviter_id', table = TG_TABLE_NAME, hint = 'inviter_id no superadmin';
			end if;
			-- check new email_tobe is not within email
			if NEW.email_tobe is not null
			and exists (select from members where email = NEW.email_tobe) then
				raise exception 'id %: email_tobe exists in column email', NEW.member_id
				using column = 'email_tobe', table = TG_TABLE_NAME, hint = 'email_tobe taken';
			end if;
			-- set email_verify_until - must be set by trigger if email_verify_hash is set
			-- if invited, take invite_verify, else email_verify
			if NEW.invited is null then
				interval_type := 'email_verify';
			else
				interval_type := 'invite_verify';
			end if;
			NEW.email_verify_until := current_timestamp
									+ (select interval from max_catalog where type = interval_type);
			RETURN NEW;
		-- DELETE
		when 'DELETE' then -- delete only
			-- insert to table log
			insert into log (member_id, action, reason, actor, display_name, web_link, member_status, admin_status,
				inviter_id, admin_id, created, approved, member_since, email, email_tobe, first_name, last_name,
				nickname, special_gender, gender_explain, join_motive, leave_motive, subscribe_ml, workfields, comment)
			select 
				OLD.member_id, 
				'delete row', 
				'APP/manual', 
				'update_members trigger', 
				(select name from names
					where member_id = OLD.member_id
					and   name_type = 'display_name'::name_type) as display_name,
				(select web_link from names
					where member_id = OLD.member_id
					and name_type = 'link'::name_type and rank = 1) as web_link,
				OLD.member_status, 
				OLD.admin_status, 
				OLD.inviter_id,
				OLD.admin_id,
				OLD.created, 
				OLD.approved, 
				OLD.member_since, 
				OLD.email, 
				OLD.email_tobe,
				OLD.first_name, 
				OLD.last_name, 
				OLD.nickname,
				OLD.special_gender,
				OLD.gender_explain,
				OLD.join_motive,
				OLD.leave_motive,
				OLD.subscribe_ml,
				(select array_agg(c.name order by c.rank)
					from fieldsgenres_conn c join fieldsgenres_v v using(name)
					where c.member_id = OLD.member_id and v.path[1] = 'work field'
				) as workfields,
				OLD.comment;
			RETURN OLD;
	end case;
end $$ language plpgsql;
-- new comments
comment on table podcast_embed is 'table for embedded links in fields of table podcasts - to be loaded into table sourcelinks. only one link per record allowed. if a link is updated then trigger update_podcast_embed to updates the respective podcasts field.
statements for a fresh load of table podcast_embed:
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
alter table podcast_embed enable trigger update_podcast_embed;';
comment on column podcast_embed.desc_link is 'a href external http link in podcasts.description';
comment on column podcast_embed.comment_link is 'a href external http link in podcasts.comment';
-- update_podcast_embed if update wants an update to existing primary key - must be prevented by app, only manual update of podcast!

------------------------------------------------------------------
/* CREATE trigger FUNCTION UPDATE_MEMBERS - trigger is before update/insert/delete */
------------------------------------------------------------------
create or replace function update_members() returns trigger as $$
declare
	next_status member_status;
	rec_old record;
	rec_new record;
	upd_interval interval;
	hist_timestamp timestamp with time zone;
	msg text;
begin
	case TG_OP
		when 'UPDATE' then	-- update only
			-- -> be aware, that in a before trigger the NEW record's calculated fields (here slug) are NULL
			-- set the calculated field slug in the NEW record to be able to compare NEW and OLD correctly
			-- -> use EXACTLY the same term how the slug is calculated! otherwise an empty string might result!
			NEW.slug = coalesce(NEW.slug_raw || NEW.slug_cnt::text, NEW.slug_raw);
			-- check gdpr_consent: when false, only update of pw_reset_hash is allowed,
			-- only for old_members before their first login when they request a password reset
			if NEW.gdpr_consent = false and NEW is distinct from OLD then
				if NEW.old_login is null then
					raise exception 'id %: no gdpr_consent but old_login already null - inform db admin!', NEW.member_id;
				end if;
				-- check if all other fields than pw_reset_hash and pw_reset_until are NOT updated
				rec_old := OLD;
				rec_new := NEW;
				rec_old.pw_reset_hash := rec_new.pw_reset_hash;
				-- rec_old.gdpr_consent := rec_new.gdpr_consent; --> only activate if a gdpr_consent must be reset!
				if rec_old is distinct from rec_new then
					raise exception 'id %: no update (except pw_reset_hash) possible without gdpr_consent!', OLD.member_id;
				end if;
			end if;
			-- check updated member_status
			if OLD.member_status <> NEW.member_status then
				if NEW.member_status = 'deceased_member'::member_status then
					raise exception 'id %: member_status deceased_member can only be set by setting a member''s year_deceased!', OLD.member_id;
				else
					next_status := (enum_range(OLD.member_status, null::member_status))[2];
					if NEW.member_status <> next_status then
						raise exception 'id %: member_status % can only be updated to the next status %!',
							NEW.member_id, OLD.member_status::text, next_status::text;
					end if;
					if NEW.member_status = 'approved'::member_status
					and (NEW.account_hash is null) then
						raise exception 'id %: on approval account_hash must be set!', NEW.member_id;
					end if;
					if NEW.member_status = 'member'::member_status then
						if NEW.account_hash is distinct from OLD.account_hash then
							raise exception 'id %: on create account account_hash must not be updated!', NEW.member_id;
						elsif NEW.account_until < current_timestamp then
							raise exception 'id %: account cannot be created, account_until is expired!', NEW.member_id;
						elsif NEW.pw_hash is null then
							raise exception 'id %: on create account a password must be set!', NEW.member_id;
						elsif not exists (
								select from names
								where name_type = 'display_name'::name_type and member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a display_name must exist!', NEW.member_id;
						elsif not exists (
								select from geo_conn
								where member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a location must exist!', NEW.member_id;
						elsif not exists (
								select from fieldsgenres_conn c join fieldsgenres_v f using(name)
								where path[1] = 'work field' and c.member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a work field must exist!', NEW.member_id;
						end if;
					end if;
				end if;
			end if;
			-- check on update of slug if term is kept - if not raise exception
			-- -> slug is a calculated field, so OLD.slug is set, but NEW.slug is initially null. now NEW.slug is set at the beginning of UPDATE
			-- -> the insert into hist_attributes table see below
			if OLD.slug is distinct from NEW.slug then
				select interval into upd_interval
				from fp_admin.max_catalog where table_name = 'names' and type = 'slug_update';
				select max(created) into hist_timestamp
				from fp_admin.hist_attributes where member_id = NEW.member_id and attribute = 'slug';
				if hist_timestamp + upd_interval > current_timestamp then
					raise exception 'no update of slug to "%" possible, term to wait (%) since last slug update (%) not kept (member_id %)',
						NEW.slug, upd_interval, date_trunc('second', hist_timestamp), NEW.member_id;
				end if;
			end if;
			-- fields not to be updated at all (eventually by trigger only)
			if NEW.member_id <> OLD.member_id
			or NEW.last_updated is distinct from OLD.last_updated
			or NEW.created <> OLD.created
			or NEW.email is distinct from OLD.email
			or NEW.locked is distinct from OLD.locked
			or NEW.email_verify_until is distinct from OLD.email_verify_until
			or NEW.pw_reset_until is distinct from OLD.pw_reset_until
			or NEW.account_until is distinct from OLD.account_until
			 then
				msg := 'member_id, last_updated, created, email (set via email_verified), locked (set via admin_id), '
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
			or (NEW.pw_hash is null and OLD.pw_hash is not null)
			or (NEW.first_name is null and OLD.first_name is not null)
			or (NEW.last_name is null and OLD.last_name is not null) then
				msg := 'email_tobe, email_verified, old_login, pw_hash, first_name, last_name ' ||
						'+ an applicant''s email_verify_hash or an approved account_hash cannot be set to null ' ||
						'-> if the _until value is expired, the record must be deleted by maintenance script or app)';
				raise exception 'id %: set null reserved for trigger update_members for fields %', OLD.member_id, msg;
			end if;
			-- check new email_tobe is not within email
			if NEW.email_tobe is not null
			and NEW.email_tobe is distinct from OLD.email_tobe 
			and exists (select from members where email = NEW.email_tobe) then
				raise exception 'id %: email_tobe exists in column email', NEW.member_id;
			end if;
			-- check admin_id just on update - if the member looses it's admin status, the admin_id is set to null (see later)
			-- -> locked needs not to be checked, it's set to current timestamp on update of admin_id
			if NEW.admin_id is not null and NEW.admin_id is distinct from OLD.admin_id then
				if (select admin_status from members where member_id = NEW.admin_id) is null then
					raise exception 'member_id %: wrong admin_id % detected (has no admin_status)', NEW.member_id, NEW.admin_id;
				end if;
			end if;
			---------------------------------------------------
			-- all checks are done, now (not at the beginning!) 
			-- PERFORM AUTOMATIC UPDATES AND INSERTS
			---------------------------------------------------
			if NEW is distinct from OLD then
				NEW.last_updated := current_timestamp;
			end if;
			-- update email and old_login -> email_tobe, email_verify_hash, email_verify_until must be unchanged and not null
			-- -> email verification by the app is done by ONLY updating email_verified
			if NEW.email_verified is not null 
			and NEW.email_verified is distinct from OLD.email_verified then
				if NEW.email_tobe is null
				or NEW.email_tobe is distinct from OLD.email_tobe
				or NEW.email_verify_hash is null or NEW.email_verify_hash is distinct from OLD.email_verify_hash then
					msg := 'email_tobe, email_verify_hash and email_verify_until are set to null by the trigger '
							|| '-> so on update of email_verified those fields must stay unchanged by the app (and be not null)';
					raise exception 'id %: on update of email_verified the field email is set and %', NEW.member_id, msg;
				elsif NEW.email_verify_until < current_timestamp then
					-- raise error if email_verify_until is expired
					raise exception 'id %: email_verify_until (%) is expired (current_ts: %), so email_verified cannot be set',
						NEW.member_id, NEW.email_verify_until, current_timestamp;
				end if;
				NEW.email := NEW.email_tobe;
				NEW.email_tobe := null;
				NEW.email_verify_hash := null;
				NEW.old_login := null;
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
				else -- a new email_verify_hash was set
					NEW.email_verify_until := current_timestamp
											+ (select interval from max_catalog where type = 'email_verify');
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
				-- log the data of the approved member to the log table
				insert into log (member_id, reason, actor, action, display_name, web_link, member_status, approved,
						admin_id, email, email_tobe, first_name, last_name, nickname, special_gender, gender_explain,
						join_motive, leave_motive, subscribe_ml, workfields, comment)
				select NEW.member_id,
					'save approval data' as reason,
					'update_members trigger' as actor,
					'admin approved applicant' as action,
					(select name from names
						where member_id = NEW.member_id
						and name_type = 'display_name'::name_type) as display_name,
					(select web_link from names
						where member_id = NEW.member_id
						and name_type = 'link'::name_type and rank = 1) as web_link,
					NEW.member_status,
					NEW.approved, 
					NEW.admin_id,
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
			if NEW.member_status = 'member'::member_status and OLD.member_status <> NEW.member_status then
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
					raise exception 'id %: The year_deceased can only be set if the member_status is member!', OLD.member_id;
				end if;
			elsif OLD.year_deceased is not null and NEW.year_deceased is null then
				NEW.member_status := 'member'::member_status;
			end if;
			-- if admin_status is set to null set all admin_ids to null where this member is set as admin_id
			-- -> this triggers a further call of update_members() which then deletes the locked timestamps as well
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
			-- set/unset locked on update of admin_id
			-- -> this is also executed if the constraint members_admin_id_fkey on delete sets the admin_id to null
			if NEW.admin_id is distinct from OLD.admin_id then
				if NEW.admin_id is null then
					NEW.locked := null;
				else
					NEW.locked := current_timestamp;
				end if;
			end if;
			RETURN NEW;
		-- INSERT
		when 'INSERT' then	-- insert only
			if NEW.gdpr_consent = false then
				raise exception 'id %: no insert possible without gdpr_consent!', NEW.member_id;
			end if;
			if NEW.year_deceased is not null then
				raise exception 'id %: Posthum new membership not possible (year_deceased %)!', NEW.member_id, NEW.year_deceased;
			end if;
			if NEW.member_status > 'applicant'::member_status then
				raise exception 'id %: New membership must start with status applicant (or admin_only, not %)!', NEW.member_id, NEW.member_status::text;
			end if;
			if NEW.email_tobe is null
			or NEW.email_verify_hash is null
			or NEW.email_verify_until is null
			or NEW.first_name is null
			or NEW.last_name is null then
				raise exception 'id %: mandatory on insert are email_tobe, email_verify_hash, email_verify_until, first_name, last_name', NEW.member_id;
			end if;
			if NEW.email is not null
			or NEW.email_verified is not null
			or NEW.old_login is not null
			or NEW.pw_hash is not null
			or NEW.pw_reset_hash is not null
			or NEW.pw_reset_until is not null
			or NEW.account_hash  is not null
			or NEW.account_until  is not null
			or NEW.locked  is not null
			or NEW.admin_id  is not null
			or NEW.slug  is not null then
				raise exception 'id %: on insert null is mandatory for email, email_verified, old_login, 
				pw_hash, pw_reset_hash, pw_reset_until, account_hash, account_until, locked, admin_id, slug', NEW.member_id;
			end if;
			-- check new email_tobe is not within email
			if NEW.email_tobe is not null
			and exists (select from members where email = NEW.email_tobe) then
				raise exception 'id %: email_tobe exists in column email', NEW.member_id;
			end if;
			RETURN NEW;
		-- DELETE
		when 'DELETE' then -- delete only
			-- insert to table log
			insert into log (member_id, reason, actor, action, display_name, web_link, member_status, admin_id, email,
							email_tobe, first_name, last_name, nickname, workfields, leave_motive, comment)
			select 
				OLD.member_id, 
				'APP/manual', 
				'update_members trigger', 
				'delete row', 
				(select name from names
					where member_id = OLD.member_id
					and   name_type = 'display_name'::name_type),
				(select string_agg(web_link::text, E'\n' order by rank)
					from names
					where member_id = OLD.member_id
					and name_type = 'link'::name_type) as web_link,
				OLD.member_status, 
				OLD.admin_id,
				OLD.email, 
				OLD.email_tobe,
				OLD.first_name, 
				OLD.last_name, 
				OLD.nickname,
				(select array_agg(c.name order by c.rank)
					from fieldsgenres_conn c join fieldsgenres_v v using(name)
					where c.member_id = OLD.member_id and v.path[1] = 'work field'
				) as workfields,
				OLD.leave_motive,
				OLD.comment;
			RETURN OLD;
	end case;
end $$ language plpgsql;
comment on function update_members is 'trigger function to check constraints involving other tables. makes automatic updates on fields in members table and inserts to other tables.
- automatic updates on: last_updated if anything changed;
	approved, member_since, account_hash, account_until on update of member_status;
	email, email_tobe, email_verify_hash, email_verify_until on update of email_verified;
	email_verify_until / pw_reset_until / account_until on update of email_verify_hash / pw_reset_hash / account_hash;
	member_status on update of year_deceased; 
	locked on set/unset of admin_id;
	if the admin_status of an admin is set to null, all admin_id''s of this admin are set to null as well;
- automatic inserts to other tables: on update of slug into hist_attributes, on update of member_status to member into ml_requests if subscribe_ml is set,
	on delete into log: fields are member_id, reason, actor, action = ''delete row'', display_name, member_status, admin_id (set if app updated before delete), email, email_tobe, first_name, last_name, nickname, workfields, leave_motive, members.comment';

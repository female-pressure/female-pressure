-- Function: fp_admin.max_watch()
-- - keeps the maximums defined in table max_catalog (tables names, fieldsgenres_conn, geo_conn)
-- - kepps the interval(s) defined in table max_catalog (after an update of members.slug the interval must be kept until a new update can happen) 
-- - prevents the delete of display_name, last work field and last location for members with member_status > approved
-- - prevents the delete of the last link for members with member_status > admin_only (for admin_only links are optional)
-- - checks update of display_name in combination with a possible update of the slug (which is built from the display_name):
--     -> prevents the update if it calls for a new slug and the last slug update (see table hist_attributes) is less than max_catalog.interval ago.
-- - updates members.slug_raw and members.slug_cnt using function slug_preview if a new display_name calls for a new slug.
-- - inserts the new display_name into table hist_attributes if the display_name can be updated.
-- is called by before triggers on tables names, fieldsgenres_conn and geo_conn for insert/update/delete, not for truncate

CREATE OR REPLACE FUNCTION fp_admin.max_watch()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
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
					/* to test unexpected errors reduce the max_cnt for name_type link, member_id 1, 3678, 3681 */
					if NEW.member_id = any('{1, 3678, 3681}'::int[]) and NEW.name_type = 'link'::name_type then
						max_cnt := max_cnt - 1;
					end if;
					/* raise exception if current_cnt + 1 > max_cnt */
					if current_cnt >= max_cnt then	-- if a cnt is null, the expression is evaluated to false
						raise exception 'maximum of % for % exceeded. insert of % declined (member_id %)',
							max_cnt, NEW.name_type, coalesce(NEW.name, NEW.web_link, NEW.web_link_sm), NEW.member_id
							using detail = format(E'Failing row contains (%s, %s, %s)\nmaximum: %s',
								NEW.member_id, NEW.name, NEW.rank, max_cnt), hint = 'maximum exceeded';
					end if;
					/* display_name + slug */
					if NEW.name_type = 'display_name'::name_type then
						/* special check: members.member_status <= 'approved' 
							reason: there may be applicants which are no artists and have no artist name
							these applicants are approved and must enter their display name on create account */
						select member_status into m_status
						from members where member_id = NEW.member_id;
						if m_status > 'approved'::member_status then
							raise exception 'insert of display_name only for member_status < admin_only possible, not for % (member_id %)',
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
end $function$


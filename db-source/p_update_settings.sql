-- Procedure: fp_admin.update_settings(IN p_id integer, IN p_table text, IN p_type text, IN p_arr anyarray)
-- procedure to update the settings for display_name, alias, band, affiliation, booking_contact, link, work field, music genre, location.
-- mandatory parameters:
-- 1) p_id int - the member_id
-- 2) p_table text - names|fieldsgenres_conn|geo_conn
-- 3) p_type text - different types per p_table, from max_catalog.type
-- 	a) names - display_name, alias, band, affiliation, booking_contact, link
-- 	b) fieldsgenres_conn - work field, music genre
-- 	c) geo_conn - all
-- 4) p_arr anyarray - an array of the new values for the given table and type. posible values are
-- 	a) delete: empty array of the respective data type: table geo_conn array[]::integer[], all other array[]::text[]
-- 	b) insert/update names, display_name: array[display_name]
-- 	c) insert/update/delete names, booking_contact: array[[name1, web_link1, email1, phone1, region_project1],[name2, ...], ...]
-- 		-> the array for booking_contact contains sub-arrays where each must have 5 items. these items may contain null values.
-- 	d) insert/update/delete names, affiliation: array[[name1, web_link1],[name2, web_link2], ...]
-- 		-> the array for affiliation contains sub-arrays where each must have 2 items, name and web_link. the web_link may be null.
-- 	e) insert/update/delete names, link: array[web_link1, web_link2, ...]
-- 	f) insert/update/delete names, any other type: array[name1, name2, ...]
-- 	g) insert/update/delete fieldsgenres_conn, both types: array[name1, name2, ...]
-- 	h) insert/update geo_conn, all: array[geo_id1, geo_id2, ...]
-- checks: IN parameters must meet the description above. names in p_arr for types "work field" and "music genre" must match the type
-- invocation: call update_settings(p_id, p_table, p_type, p_arr);

CREATE OR REPLACE PROCEDURE fp_admin.update_settings(IN p_id integer, IN p_table text, IN p_type text, IN p_arr anyarray)
 LANGUAGE plpgsql
AS $procedure$
declare
	p_arr_type constant regtype := pg_typeof(p_arr);
	p_arr_cnt constant int := array_length(p_arr, 1);
	del_arr p_arr%type; -- array to delete all records for p_id, p_table, p_type - set later to empty array
	old_arr p_arr%type;
	min_rank int;
	err_list text;
	rank_add int := 0;
	slug_rec record;
	old_slug text;
	upd_interval interval;
	hist_timestamp timestamp with time zone;
	err_max smallint;
	old_display_name text;
	err_cnt int;
	err_name text;
	err_link text;
	err_geo_id int;
begin
	/* check parameter p_id */
	if not exists (select from members where member_id = p_id) then
		raise exception 'member_id % does not exist', p_id;
	end if;
	/* check parameter p_table */
	if p_table not in ('names', 'fieldsgenres_conn', 'geo_conn') then
		raise exception 'only the tables names, fieldsgenres_conn, geo_conn are supported (member_id %)', p_id;
	end if;
	/* check parameter p_type */
	case p_table
		when 'names' then
			if p_type not in ('display_name', 'alias', 'band', 'affiliation', 'booking_contact', 'link') then
				raise exception 'wrong type % for table % (member_id %)', p_type, p_table, p_id;
			end if;
			del_arr := array[]::text[];
		when 'fieldsgenres_conn' then
			if p_type not in ('work field', 'music genre') then
				raise exception 'wrong type % for table % (member_id %)', p_type, p_table, p_id;
			end if;
			del_arr := array[]::text[];
		when 'geo_conn' then
			if p_type <> 'all' then
				raise exception 'wrong type % for table %, only ''all'' allowed (member_id %)', p_type, p_table, p_id;
			end if;
	end case;
	/* check parameter p_arr
		and set del_arr - empty array of the current data type */
	if p_table = 'geo_conn' then
		if p_arr_type <> pg_typeof(null::integer[]) then
			raise exception 'wrong array data type % for table %, only ''integer[]'' allowed (member_id %)', p_arr_type, p_table, p_id;
		else
			del_arr := array[]::integer[];
		end if;		
	else
		if p_arr_type <> pg_typeof(null::text[]) then
			raise exception 'wrong array data type % for table %, only ''text[]'' allowed (member_id %)', p_arr_type, p_table, p_id;
		else
			del_arr := array[]::text[];
		end if;		
	end if;
	/* check parameter p_arr if it has data -> if it is the del_arr, just delete (checks are done by trigger function max_watch) */
	if p_arr <> del_arr then
		/* return error for wrong array dimensions */
		if array_length(p_arr, 1) is null then
			raise exception 'array % for table % type % must not be empty (member_id %)', p_arr, p_table, p_type, p_id;
		elsif p_table = 'names' and p_type = any('{booking_contact, affiliation}') then
			if array_ndims(p_arr) <> 2 then
				raise exception 'array for booking_contact % needs 2 dimensions (member_id %)', p_arr, p_id;
			elsif p_type = 'booking_contact' and (array_length(p_arr, 2) is null or array_length(p_arr, 2) <> 5) then
				raise exception 'array for booking_contact % needs 5 values in dimensions 2 (member_id %)', p_arr, p_id;
			elsif p_type = 'affiliation' and (array_length(p_arr, 2) is null or array_length(p_arr, 2) <> 2) then
				raise exception 'array for affiliation % needs 2 values in dimensions 2 (member_id %)', p_arr, p_id;
			end if;
		elsif array_ndims(p_arr) <> 1 then
			raise exception 'array % for table % type % needs only 1 dimension (member_id %)', p_arr, p_table, p_type, p_id;
		end if;
		/* return error for table fieldsgenres_conn if the provided values don't match the provided type */
		if p_table = 'fieldsgenres_conn' then
			err_list := null;
			select string_agg(name, ', ') into err_list
			from unnest(p_arr) x (name)
			where not exists (select from fieldsgenres_v v where v.name = x.name and v.path[1] = p_type);
			if err_list is not null then
				raise exception 'the provided name(s) % are/is not of type % (member_id %)', err_list, p_type, p_id;
			end if;
		end if;
	end if;
	/* do the work
	-------------- */
	/* delete all and return */
	if p_arr = del_arr then
		/* delete - maybe there is nothing to delete, but this is cheeper than reading old values first */
		case p_table
			when 'names' then
				delete from names
				where member_id = p_id and name_type = p_type::name_type;
			when 'fieldsgenres_conn' then
				delete from fieldsgenres_conn c
				using fieldsgenres_v v
				where member_id = p_id
				and c.name = v.name
				and v.path[1] = p_type;
			when 'geo_conn' then
				delete from fp_admin.geo_conn
				where member_id = p_id; -- will probably crash because currently 1 entry is mandatory
		end case;
		return;
	end if;
	/* update/insert - read old values into old_arr */
	case p_table
		when 'names' then
			case p_type
				when 'booking_contact' then
					select array_agg(array[name, web_link, email, phone, region_project] order by rank) into old_arr
					from names where member_id = p_id and name_type = p_type::name_type;
				when 'affiliation' then
					select array_agg(array[name, web_link] order by rank) into old_arr
					from names where member_id = p_id and name_type = p_type::name_type;
				when 'link' then
					select array_agg(web_link order by rank) into old_arr
					from names where member_id = p_id and name_type = p_type::name_type;
				else
					select array_agg(name order by rank) into old_arr
					from names where member_id = p_id and name_type = p_type::name_type;
			end case;
		when 'fieldsgenres_conn' then
			select array_agg(c.name order by c.rank) into old_arr
			from fieldsgenres_conn c
			join fieldsgenres_v v using(name)
			where c.member_id = p_id and v.path[1] = p_type;
		when 'geo_conn' then
			select array_agg(geo_id order by rank) into old_arr
			from geo_conn
			where member_id = p_id;
	end case;
	/* update/insert - return if nothing changed */
	if p_arr = old_arr then		-- if old_arr is null, this evaluates to false
		return;
	end if;
	/* update if old values exist
		-> cannot upsert new values (insert with on conflict update clause) because of max_watch before trigger */
	if old_arr is not null then
		/*	1) delete old records except one
			2) update the remaining record with the first p_arr item
			3) remove item(s) from p_arr: for display_name all items, all others first item - to prepare for insert
			4) set rank_add to 1 for insert */
		case p_table
			when 'names' then
				-- delete
				select min(rank) into min_rank
				from names
				where member_id = p_id and name_type = p_type::name_type;
				delete from names
				where member_id = p_id and name_type = p_type::name_type
				and rank > min_rank;
				-- rank is part of primary key -> set rank of remaining record to 1
				if min_rank > 1 then
					update names set rank = 1
					where member_id = p_id and name_type = p_type::name_type;
				end if;
				-- update
				case p_type
					when 'booking_contact' then
						update names set (name, web_link, email, phone, region_project) =
							(p_arr[1][1], p_arr[1][2], p_arr[1][3], p_arr[1][4], p_arr[1][5])
						where member_id = p_id and name_type = p_type::name_type and rank = 1;
					when 'affiliation' then
						update names set (name, web_link) =
							(p_arr[1][1], p_arr[1][2])
						where member_id = p_id and name_type = p_type::name_type and rank = 1;
					when 'link' then
						update names set web_link = p_arr[1]
						where member_id = p_id and name_type = p_type::name_type and rank = 1;
					else
						update names set name = p_arr[1]
						where member_id = p_id and name_type = p_type::name_type and rank = 1;
				end case;
			when 'fieldsgenres_conn' then
				-- delete
				-- rank is not part of key -> just delete all names from old_arr except the first element
				delete from fieldsgenres_conn
				where member_id = p_id
				and name in (select unnest(array_remove(old_arr, old_arr[1])));
				-- update
				update fieldsgenres_conn set name = p_arr[1], rank = 1
				where member_id = p_id and name = old_arr[1];  -- names of the other p_type are not affected
			when 'geo_conn' then
				-- delete
				-- rank is not part of key -> delete all names from old_arr except the first element
				delete from geo_conn
				where member_id = p_id
				and geo_id in (select unnest(array_remove(old_arr, old_arr[1])));
				-- update
				update geo_conn set geo_id = p_arr[1], rank = 1
				where member_id = p_id; -- only 1 record can exist at this time before insert
		end case;	
		-- remove first item from p_arr
		p_arr := p_arr[2:]; -- this may result in an empty array {} which is not null, but it's length is null
		-- set rank_add to 1 for insert
		rank_add := 1;
	end if;
	/* return if length of p_arr is now null (after possible remove of the first item) */
	if array_length(p_arr, 1) is null then
		return;
	end if;
	/* insert p_arr (possibly reduced of it's first item) */
	case p_table
		when 'names' then
			case p_type
				when 'booking_contact' then
					insert into names (member_id, name_type, name, web_link, email, phone, region_project, rank)
					select p_id as member_id, p_type::name_type as name_type, 
						x.name, x.web_link, x.email, x.phone, x.region_project, x.rank + rank_add
					from unnest(p_arr[:][1:1], p_arr[:][2:2], p_arr[:][3:3], p_arr[:][4:4], p_arr[:][5:5]) 
						with ordinality x (name, web_link, email, phone, region_project, rank);
				when 'affiliation' then
					insert into names (member_id, name_type, name, web_link, rank)
					select p_id as member_id, p_type::name_type as name_type, 
						x.name, x.web_link, x.rank + rank_add
					from unnest(p_arr[:][1:1], p_arr[:][2:2]) 
						with ordinality x (name, web_link, rank);
				when 'link' then
					insert into names (member_id, name_type, web_link, rank)
					select p_id as member_id, p_type::name_type as name_type, x.web_link, x.rank + rank_add
					from unnest(p_arr) with ordinality x (web_link, rank);
				else
					insert into names (member_id, name_type, name, rank)
					select p_id as member_id, p_type::name_type as name_type, x.name, x.rank + rank_add
					from unnest(p_arr) with ordinality x (name, rank);
			end case;
		when 'fieldsgenres_conn' then
			insert into fieldsgenres_conn (member_id, name, rank)
			select p_id as member_id, x.name, x.rank + rank_add
			from unnest(p_arr) with ordinality x (name, rank);
		when 'geo_conn' then
			insert into geo_conn (member_id, geo_id, rank)
			select p_id as member_id, x.geo_id, x.rank + rank_add
			from unnest(p_arr) with ordinality x (geo_id, rank);
	end case;
end $procedure$


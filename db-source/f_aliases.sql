-- Function: fp_admin.aliases()
-- inserts string_agg and array of all aliases into table hist_attributes on insert/update/delete of any alias record

CREATE OR REPLACE FUNCTION fp_admin.aliases()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
declare
	insert_id int;	-- inits null
begin
	if TG_TABLE_NAME <> 'names' or TG_WHEN <> 'AFTER' then
		raise exception 'wrong call by % trigger % on %. only after trigger on table names expected',
			TG_WHEN, TG_NAME, TG_TABLE_NAME;
	end if;
	case TG_OP
		when 'INSERT' then
			if NEW.name_type = 'alias'::name_type then
				insert_id := NEW.member_id;
			end if;
		when 'UPDATE' then
			if NEW.name_type = 'alias'::name_type 
			and (OLD.name <> NEW.name or OLD.name_type <> NEW.name_type) then
				insert_id := NEW.member_id;
			end if;
		when 'DELETE' then
			/* in case of cascaded delete the members record is not visible to the function */
			if not exists(select from members where member_id = OLD.member_id) then
				return null;
			end if;
			/* the condition of cascaded delete must not be combined with the following condition! */
			if OLD.name_type = 'alias'::name_type then
			-- and not exists(select from members where member_id = OLD.member_id) then
				insert_id := OLD.member_id;
			end if;
	end case;
	if insert_id is not null then
		/* duplicate key violation of primary key can occur -> do nothing instead of exception block
			the transaction gets one timestamp and a stmt inserts/deletes more than one record */
		insert into fp_admin.hist_attributes (member_id, attribute, value, value_arr)
		select insert_id as member_id,
			'aliases' as attribute,
			coalesce(string_agg(name, ' | ' order by rank), '') as value,
			array_agg(name order by rank) as value_arr
		from fp_admin.names where member_id = insert_id and name_type = 'alias'::name_type
		on conflict (member_id, attribute, created, value) do nothing;
	end if;
	return null;	-- the normal return value for after triggers - they ignore the return value
end $function$


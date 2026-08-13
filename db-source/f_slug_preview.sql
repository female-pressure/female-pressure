-- Function: fp_admin.slug_preview(member_id integer, display_name text, OUT slug_raw text, OUT slug_cnt smallint, OUT slug text, OUT is_sequence boolean, OUT block_until timestamp with time zone)
-- function to give a preview of the resulting slug 
-- 	and the info, if an update of the display_name would be blocked, the timestamp until this block would last.
-- IN parameters:
-- 	member_id integer - the id of the member whose potential slug and block of display_name update is to check
-- 	display_name text - the potential (new) display_name, to preview it's slug and until wheh an update is blocked
-- OUT parameters:
-- 	OUT slug_raw text - the (new) value of the corresponding slug sub-field, members.slug_raw
-- 	OUT slug_cnt smallint, - the (new) value of the corresponding slug sub-field, members.slug_cnt
-- 	OUT slug text, - the (new) value of the corresponding calculated slug field, members.slug (slug_raw || slug_cnt)
-- 	OUT is_sequence boolean, - set to true if the function slug_raw yielded null and potentially a sequence value is needed to build the (new) slug
-- 	OUT block_until timestamp with timezone - the timestamp until a display_name update to the given display_name would be blocked, rounded to seconds. null if there is no block
-- invoke:
-- 	select * (or: select slug_raw, slug_cnt, slug, is_sequence, upd_block_until)
-- 	from slug_preview(member_id, display_name);

CREATE OR REPLACE FUNCTION fp_admin.slug_preview(member_id integer, display_name text, OUT slug_raw text, OUT slug_cnt smallint, OUT slug text, OUT is_sequence boolean, OUT block_until timestamp with time zone)
 RETURNS record
 LANGUAGE plpgsql
AS $function$
declare
	OLD record;
	old_fn_slug_raw text;
	upd_interval interval;
	hist_timestamp timestamp with time zone;
begin
	/* check IN parameters */
	if not exists (select from members m where m.member_id = slug_preview.member_id) then
		raise exception 'parameter member_id % does not exist', slug_preview.member_id;
	elsif display_name <> trim(display_name) or display_name ~ '^\s*$' then   -- if the condition evaluates to null it is considered not true
		raise exception 'display_name ''%'' must contain at least 1 visible character and must not start or end with blanks', display_name;
	end if;
	/* get slug_raw and set is_sequence */
	slug_raw := slug_raw(display_name);
	is_sequence := slug_raw is null;
	/* get OLD values - for sequence case and for upd_block_until */
	select n.name as display_name, m.slug_raw, m.slug_cnt, m.slug into OLD
	from members m
	left join names n on n.member_id = m.member_id and n.name_type = 'display_name'::name_type
	where m.member_id = slug_preview.member_id;
	/* handle the sequence case */
	if is_sequence then
		/* check if the slug of the old_display_name was built using the members_slug_raw_seq
			-> but only if OLD.display_name is not null! */
		if OLD.display_name is not null then
			old_fn_slug_raw := slug_raw(OLD.display_name);
			/* if yes, return the OLD values */
			if old_fn_slug_raw is null then
				slug_raw := OLD.slug_raw;
				slug_cnt := OLD.slug_cnt;
				slug := OLD.slug;
				-- upd_block_until is initialized with null
				RETURN;
			end if;
		end if;
		/* get the new sequence value for the slug_raw (the OLD value did not use the sequence) */
		select (last_value + is_called::int)::text into slug_raw
		from members_slug_raw_seq;
	end if;
	/* check if the new slug exists (excluding the current member_id) and set the slug_cnt */
	if exists(select from members m where m.member_id <> slug_preview.member_id and m.slug = slug_preview.slug_raw) then
		/* select all slugs like slug_preview.slug_raw with trailing digits 
			sort them by digits and return the lowest rank < digits as gap,
			the max rank + 1 as no_gap and return 1 if nothing is found */
		with a as (
			select m.slug, substring(m.slug from length(slug_preview.slug_raw) + 1)::int as digits
			from fp_admin.members m
			where m.slug  ~ ('^' || slug_preview.slug_raw || '\d+$')
			  and m.member_id <> slug_preview.member_id
		), b as (
			select a.*, rank() over (order by digits) from a
		), c as (
			select min(rank) as gap from b where rank < digits
		), d as (
			select max(rank) + 1 as no_gap from b
		) 
		select coalesce(gap, no_gap, 1) into slug_cnt from c, d;
	end if;
	/* set the slug */
	slug := slug_raw || coalesce(slug_cnt::text, '');
	/* set block_until: an update of the display_name is blocked,
		if this update would trigger a slug update
		and the last display_name update + max_catalog.interval is in the future */
	if slug <> OLD.slug then
		select interval into upd_interval
		from max_catalog
		where table_name = 'names'
		and type = 'slug_update';
		select max(created) into hist_timestamp
		from hist_attributes h
		where h.member_id = slug_preview.member_id
		and h.attribute = 'slug';
		if (hist_timestamp + upd_interval) > current_timestamp then
			block_until := date_trunc('second', hist_timestamp + upd_interval);
		end if;
	end if;
end $function$


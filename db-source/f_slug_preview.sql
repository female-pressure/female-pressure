-- Function: fp_admin.slug_preview(member_id integer, display_name text, OUT slug_raw text, OUT slug_cnt smallint, OUT slug text, OUT is_sequence boolean)
-- returns a record of slug_raw, slug_cnt, slug, is_sequence for a given member_id and display_name
-- -> is_sequence is true if the slug_raw is a sequence value (like a random number) because no slug_raw could be built (e.g. from '語'), otherwise false
-- -> to get the result record: select * from slug_preview(member_id, display_name);
-- -> the field slug is a convenience, as it is the concatenation of slug_raw and slug_cnt
-- -> this function is also used by trigger function max_watch to update members.slug_raw and members.slug_cnt

CREATE OR REPLACE FUNCTION fp_admin.slug_preview(member_id integer, display_name text, OUT slug_raw text, OUT slug_cnt smallint, OUT slug text, OUT is_sequence boolean)
 RETURNS record
 LANGUAGE plpgsql
AS $function$
declare
	OLD record;
	old_fn_slug_raw text;
begin
	/* check IN parameters */
	if not exists (select from fp_admin.members m where m.member_id = slug_preview.member_id) then
		raise exception 'parameter member_id % does not exist', slug_preview.member_id;
	elsif display_name <> trim(display_name) or display_name ~ '^\s*$' then   -- if the condition evaluates to null it is considered not true
		raise exception 'display_name ''%'' must contain at least 1 visible character and must not start or end with blanks', display_name;
	end if;
	/* get slug_raw and set is_sequence */
	slug_raw := fp_admin.slug_raw(display_name);
	is_sequence := slug_raw is null;
	/* handle the sequence case */
	if is_sequence then
		/* get OLD values */
		select n.name as display_name, m.slug_raw, m.slug_cnt, m.slug into OLD
		from fp_admin.members m
		left join fp_admin.names n on n.member_id = m.member_id and n.name_type = 'display_name'::name_type
		where m.member_id = slug_preview.member_id;
		/* check if the slug of the old_display_name was built using the members_slug_raw_seq */
		old_fn_slug_raw := fp_admin.slug_raw(OLD.display_name);
		/* if yes, return the OLD values */
		if old_fn_slug_raw is null then
			slug_raw := OLD.slug_raw;
			slug_cnt := OLD.slug_cnt;
			slug := OLD.slug;
			RETURN;
		end if;
		/* get the new sequence value for the slug_raw (the OLD value did not use the sequence) */
		select (last_value + is_called::int)::text into slug_raw
		from fp_admin.members_slug_raw_seq;
	end if;
	/* check if the new slug exists (excluding the current member_id) and set the slug_cnt */
	if exists(select from fp_admin.members m where m.member_id <> slug_preview.member_id and m.slug = slug_preview.slug_raw) then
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
	/* set the slug and return implicit */
	slug := slug_raw || coalesce(slug_cnt::text, '');
end $function$


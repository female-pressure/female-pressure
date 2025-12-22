-- Function: fp_admin.tg_check_html_link()
-- to be called before insert/update of description_html. updates table podcast_err

CREATE OR REPLACE FUNCTION fp_admin.tg_check_html_link()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
/* to be called before insert/update of description_html */
begin
	if (TG_OP <> 'INSERT' and TG_OP <> 'UPDATE') or TG_TABLE_NAME <> 'podcasts'::name or TG_WHEN <> 'BEFORE' then
		raise exception 'trigger function tg_check_html_link must only be called before insert/update, on table podcasts';
	end if;
	-- delete possible entries in podcast_err for this podcast
	delete from podcast_err where number = NEW.number and is_special = NEW.is_special;
	-- return if no description_html
	if NEW.description_html is null then 
		return NEW;
	end if;
	-- insert constraint violating links into table podcast_err
	with a as (
		select (regexp_matches(NEW.description_html, 'href="(http[^"]+)"', 'g'))[1] as link
	), b as (
		select a.link, a.link ~ '%' as has_percent
		from a where not check_cast(link, 'link')
	), c as (
		select b.link, case when b.has_percent then urldecode(b.link) else null end as link_decoded
		from b
	)
	insert into podcast_err (number, is_special, html_link_err,	html_link_decoded, decoded_ok)
	select NEW.number, NEW.is_special, c.link as html_link_err, c.link_decoded as html_link_decoded,
		case when c.link_decoded is null then null else check_cast(c.link_decoded, 'link') end as decoded_ok
	from c;
	-- return
	return NEW;
end $function$


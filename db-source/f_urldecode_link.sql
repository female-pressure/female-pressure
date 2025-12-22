-- Function: fp_admin.urldecode_link()

CREATE OR REPLACE FUNCTION fp_admin.urldecode_link()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
begin
	if (TG_OP <> 'INSERT' and TG_OP <> 'UPDATE')
	or (TG_TABLE_NAME <> 'press'::name and TG_TABLE_NAME <> 'podcasts'::name) or TG_WHEN <> 'BEFORE' then
		raise exception 'trigger function urldecode_link must only be called before insert/update, on table press or podcasts';
	end if;
	-- cannot combine in if condition TG_TABLE_NAME = ... and NEW.fieldname = ... because NEW.fieldname is checked even if TG_TABLE_NAME = ... is false
	case TG_TABLE_NAME
		when 'press'::name then
			if NEW.art_link ~ '%' then
				NEW.art_link := urldecode(NEW.art_link);
			end if;
		when 'podcasts'::name then
			if NEW.podcast_link ~ '%' then
				NEW.podcast_link := urldecode(NEW.podcast_link);
			end if;
	end case;
	return NEW;
end $function$


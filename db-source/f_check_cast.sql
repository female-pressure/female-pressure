-- Function: fp_admin.check_cast(p_in text, p_domain text)

CREATE OR REPLACE FUNCTION fp_admin.check_cast(p_in text, p_domain text)
 RETURNS boolean
 LANGUAGE plpgsql
AS $function$
	declare
		res text;
	begin
		/* check the allowed domains */
		if p_domain !~ 'link|mail|tel' then
			raise exception 'domain ''%'' not allowed in check_cast, allowed are ''link'' or ''mail'' or ''tel''',
				p_domain;
		elsif p_in is null then
			return false;
		end if;
		execute format('select $1::fp_admin.%I', p_domain) into res using p_in;
		return true;
	exception
		when SQLSTATE '23514' then return false;
	end;
$function$


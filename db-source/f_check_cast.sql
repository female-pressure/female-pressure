-- Function: fp_admin.check_cast(p_in text, p_domain text)
-- function to check our custom domains (data types created to have the constraints and basic data type in one place).
-- RETURNS FALSE IF the first parameter (p_in) IS NULL! (although a null value can be casted to any type).
-- If any custom domains will be created in the future, this function will cover them as well.
-- Currently we have 3 domains: mail, link, tel. Example call (for the app, where search_path is fp_admin:
-- select check_cast('https://examle.com?weirdparameter=Hudriwusch', 'link'); -> true (or t respectively)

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


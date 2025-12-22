-- Function: fp_admin.urldecode(url text)

CREATE OR REPLACE FUNCTION fp_admin.urldecode(url text)
 RETURNS text
 LANGUAGE plpgsql
 IMMUTABLE STRICT
AS $function$
	-- logic see https://www.postgresql.org/message-id/B6F6FD62F2624C4C9916AC0175D56D880CE1C118@jenmbs01.ad.intershop.net
	-- the characters [%?#[]!$&''()*+,;=:@/] are not decoded, as they might be part of path/query/fragment data and not used as delimiters
	declare
		ret text;
		-- regex for caseinsensitive match of relevant %encodings, leaving %encondings of [%?#[]!$&''()*+,;=:@/] untouched
		hexchar_rx constant text := '%(?!(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F))[A-F0-9]{2}';
	begin
		with arrays AS (
			select
				-- array with all non encoded parts, prepend with '' when the string start is encoded
				case when url ~* ('^' || hexchar_rx) then array[''] end 
				|| regexp_split_to_array(url, ('(' || hexchar_rx || ')+'), 'i') as plain,
				-- array with all encoded parts
				array(select (regexp_matches(url, ('(?:' || hexchar_rx || ')+'), 'gi'))[1]) as encoded
		)
		select string_agg(concat(plain[i], convert_from(decode(replace(encoded[i], '%', ''), 'hex'), 'utf8')), '')
			into ret
		from (
			select generate_series(1, array_upper(encoded, 1) + 2) as i from arrays
		) as x join arrays on true;

		return coalesce(ret, url); -- when the string has no encoding;
	
	-- EXCEPTION WHEN OTHERS THEN  
    -- 	raise notice 'failed: %',url;
    -- 	return url;
	end;
$function$


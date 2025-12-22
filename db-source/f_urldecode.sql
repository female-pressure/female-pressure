-- Function: fp_admin.urldecode(url text)
-- function to percent decode a http(s) url. the url must not have a user/password part followed by @.
-- there exists a newer version of this function which also does punycode decoding of the domain part.
-- the %-decoding is allowed only in the path-, query- and fragment part.
-- in this (old) version a %-encoding in the forbidden url parts (protocol, domain, path) would also be %-decoded.
-- not decoded %-encodings:
-- 	some reserved ascii characters are not %-decoded, because they might be used as data within the path/query/fragment part.
-- 	these characters are %?#[]!$&'()*+,;=:@/ - as delimiters they are valid as is, as part of data they must be %decoded.
-- The decoded form should be used to display the url in db queries and in the app.
-- invoke: select urldecode('https://xn--rksmrgs-5wao1o.se/the-sm%C3%B6rg%C3%A5s-we-want%F0%9F%98%9C');
-- 	-> https://xn--rksmrgs-5wao1o.se/the-smörgås-we-want😜  (after %-decoding)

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


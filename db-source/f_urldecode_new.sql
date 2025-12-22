-- Function: fp_admin.urldecode_new(url text)
-- function to decode a http(s) url. the url must not have a user/password part followed by @. There are 2 different decodings:
-- 1) for the domain part: punycode decoding - see RFC 3492
-- 	each domain label is decoded seperately. if a label starts with xn-- it's decoded, else it stays untouched
-- 2) for the path-, query- and fragment part: percent decoding
-- 	some reserved characters are not %-decoded, because they might be used as data within the path/query/fragment part.
-- 	these characters are %?#[]!$&'()*+,;=:@/ - as delimiters they are valid as is, as part of data they must be %decoded.
-- The decoded form should be used to display the url in db queries and in the app.
-- invoke: select urldecode_new('https://xn--rksmrgs-5wao1o.se/the-sm%C3%B6rg%C3%A5s-we-want%F0%9F%98%9C');
-- 	-> https://räksmörgås.se/the-smörgås-we-want😜  (after punycode- and percent decoding)

CREATE OR REPLACE FUNCTION fp_admin.urldecode_new(url text)
 RETURNS text
 LANGUAGE plpgsql
 IMMUTABLE STRICT
AS $function$
	declare
		prot text;		-- the protocol (http or https) including trailing ://
		domain text;	-- the domain only, syntax checked
		labels text[];	-- array of the domain labels -> each to be punycode decoded
		port text;		-- the optional port including the leading colon, max 5 digits
		rest text;		-- path, query and fragment part including leading /?#, to be percent decoded, syntax unchecked
		/* percent decoding constants and variables */
		-- regex for caseinsensitive match of relevant %encodings, leaving %encondings of [%?#[]!$&''()*+,;=:@/] untouched
		hexchar_rx constant text := '%(?!(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F))[A-F0-9]{2}';
		pct_ret text;	-- result of percent decoding
		/* Punycode constants and variables -> any unicode code point (max 4 byte U+10FFFF) can be casted to integer (32 bit)
			-> Punicode is an instance of the more general Bootstring algorithm */
		base constant int := 36;			-- number of distinct symbols for digits
		tmin constant int := 1;				-- treshold minimum
		tmax constant int := 26;			-- treshold maximum
		skew constant int := 38;			-- parameter especially designed to work well with Unicode [UNICODE] code points
		damp constant int := 700;			-- the divisor for the next delta after the first insert, where delta is much larger)
		initial_bias constant int := 72;	-- start value of bias in each decoding of a punystring label
		initial_n    constant int := 128; 	-- = 0x80 -> first non-basic code point (after ascii 0-127)
		max_int constant int := 2147483647;	-- max value for a 4 byte integer
		input text;							-- the punycode string to be decoded (without the ACE prefix xn--)
		output text;						-- the incrmentally computed decoded string
		nrstr text;							-- the string representing base 36 digits (a-z -> 0-25, 0-9 -> 26-35)
		nr_arr int[];						-- array of the base 36 digits as integers
		nr_ind int;							-- index in nr_arr. starts with 1. increment is equivalent to consume a digit
		i int;								-- position where to insert the non-basic code point (0 - before, length(output) - after)
		oldi int;							-- i of the previous loop
		bias int;							-- state variable used to compute the treshold for a base 36 digit
		t int;								-- treshold of a base 36 digit -> if digit < treshold, it's the most significant
		w int;								-- weight of a digit in the bootstring
		n int;								-- number of the non-basic code point which is to be inserted
		delta int;							-- nr_arr represents non-basic code points in numerical order, as deltas to the previous n
		numpoints int;						-- number of possible insertion points into the current output (length(string) + 1)
		k int;								-- used in function to adapt bias (loop variable in step of base = base * (j + 1))
	begin
		-- split url into parts
		prot := regexp_substr(url, '(https?://)([^:/?#]+)(:[0-9]{1,5})?(.*)$', 1, 1, 't', 1);
		domain := regexp_substr(url, '(https?://)([^:/?#]+)(:[0-9]{1,5})?(.*)$', 1, 1, 't', 2);
		labels := string_to_array(domain, '.');
		port := regexp_substr(url, '(https?://)([^:/?#]+)(:[0-9]{1,5})?(.*)$', 1, 1, 't', 3);
		rest := regexp_substr(url, '(https?://)([^:/?#]+)(:[0-9]{1,5})?(.*)$', 1, 1, 't', 4);
		-- check the parts
		if prot is null then raise exception 'url is no http(s) url: %', url;
		elsif -- regex for allowed characters in domains, including non-ascii characters
			domain !~ '^(?:[a-zA-Z0-9.-]|[^[:ascii:]])+$' then raise exception 'domain contains invalid ascii characters: %', domain;
		elsif '' = any(labels) then raise exception 'domain labels not properly split with dot: %', domain;
		elsif array_length(labels, 1) < 2 then raise exception 'domain has less than 2 labels: %', domain;
		end if;
		-- percent decode rest
		-- logic see https://www.postgresql.org/message-id/B6F6FD62F2624C4C9916AC0175D56D880CE1C118@jenmbs01.ad.intershop.net
		-- the characters [%?#[]!$&''()*+,;=:@/] are not decoded, as they might be part of path/query/fragment data and not used as delimiters
		if rest is not null then
			with arrays AS (
				select
					-- array with all non encoded parts, prepend with array[''] when the string start is encoded
					case when rest ~* ('^' || hexchar_rx) then array[''] end 
					|| regexp_split_to_array(rest, ('(' || hexchar_rx || ')+'), 'i') as plain,
					-- array with all encoded parts
					array(select (regexp_matches(rest, ('(?:' || hexchar_rx || ')+'), 'gi'))[1]) as encoded
			)
			select string_agg(concat(plain[ind], convert_from(decode(replace(encoded[ind], '%', ''), 'hex'), 'utf8')), '')
				into pct_ret
			from (
				select generate_series(1, array_upper(encoded, 1) + 2) as ind
				from arrays
			) as x join arrays on true;
			rest := coalesce(pct_ret, rest); -- when the string has no encoding;
		end if;
		/* punycode decode domain labels - RFC 3492 (and useful: https://en.wikipedia.org/wiki/Punycode?useskin=vector)
			IDN by IDNA (Internationalizing Domain Names in Applications) standard
			labels are encoded as ACE (ASCII Compatible Encoding) strings (ACE prefix = 'xn--')
			when encoded, first nameprep must be done - lower case and NFKC normalized, amongst others */
		for labelind in 1 .. array_length(labels, 1) loop
			continue when labels[labelind] !~ '^xn--'; -- get next label if no punycode
			-- bootstring parameters, init see declare: base, tmin, tmax, skew, damp, initial_bias, initial_n
			n := initial_n;
			i := 0;
			bias := initial_bias;
			input := substring(labels[labelind] from 5); -- must be delimited with the last dash before the trailing nrstr
			output := coalesce(regexp_substr(input, '^(?:([a-z0-9-]+)-)?([a-z0-9]+)$', 1, 1, 't', 1), '');
			nrstr := regexp_substr(input, '^(?:([a-z0-9-]+)-)?([a-z0-9]+)$', 1, 1, 't', 2);
			-- error if the whole regex doesn't match (then nrstr is null) or if just nrstr is null (there must be a non ascii char)
			if nrstr is null then
				raise exception 'punycode not correct in label % of domain: %', labels[labelind], domain;
			end if;
			-- set nr_arr: transform nrstr to an array of digits: a-z -> 0-25, 0-9 -> 26-35
			select array_agg(case when num_chr ~ '[a-z]' then ascii(num_chr) - 97 else 26 + num_chr::int end) into nr_arr
			from string_to_table(nrstr, null) x (num_chr);
			-- loop over nr_arr (array of the punycode numbers which will be modified into unicode code points and insert positions)
			nr_ind := 0;
			while nr_ind < length(nrstr) loop
				-- -> within the loop nr_ind is incremented and nr_arr[nr_ind] is consumed
				oldi := i;
				w := 1;
				-- k = base * (j + 1), where j is the 0-based index within the number represented by 1 or more digits from nr_ind
				for k in base .. max_int by base loop
					if nr_ind = length(nrstr) then
						raise exception 'code point overflow in punycode label % of domain %', labels[labelind], domain;
					end if;
					nr_ind := nr_ind + 1; -- aequivalent to consume a code point of nrstr
					i := i + nr_arr[nr_ind] * w;
					-- thresholds t(j), each of which is in the range 0 through base-1
					t := case when k <= bias then tmin
							when k >= (bias + tmax) then tmax
							else k - bias end;
					exit when nr_arr[nr_ind] < t;
					w := w * (base - t);			-- fail on overflow RFC3492 6.2 -> automatically, "integer out of range"
				end loop;
				/*		6.1 Bias adaptation function
						   function adapt(delta,numpoints,firsttime):
						     if firsttime then let delta = delta div damp
						     else let delta = delta div 2
						     let delta = delta + (delta div numpoints)
						     let k = 0
						     while delta > ((base - tmin) * tmax) div 2 do begin
						       let delta = delta div (base - tmin)
						       let k = k + base
						     end
						     return k + (((base - tmin + 1) * delta) div (delta + skew))
				let bias = adapt(i - oldi, length(output) + 1, test oldi is 0?) */
				-- -------------------------------------------
				-- here the bias is adapted for the next loop
				delta := i - oldi;
				numpoints := length(output) + 1;
				if oldi = 0 then -- the very first delta
					-- for the first delta the divisor is not 2, but instead a constant called damp.
					-- This compensates for the fact that the second delta is usually much smaller than the first.
					delta := delta / damp;
				else 
					-- Delta is scaled in order to avoid overflow in the next step
					delta := delta / 2;
				end if;
				-- Delta is increased to compensate for the fact that the next delta will be inserting into a longer string:
				delta := delta + (delta / numpoints);
				-- numpoints is the total number of code points encoded/decoded so far
				-- (including the one corresponding to this delta itself, and including the basic code points).
				k := 0;
				-- Delta is repeatedly divided until it falls within a threshold,
				-- to predict the minimum number of digits needed to represent the next delta:
				while delta > ((base - tmin) * tmax) / 2 loop
					delta := delta / (base - tmin);
					k := k + base;
				end loop;
				-- The bias is set:
				bias := k + (((base - tmin + 1) * delta) / (delta + skew));
				/* The motivation for this procedure is that the current delta
					provides a hint about the likely size of the next delta, and so t(j) is set
					to tmax for the more significant digits starting with the one expected to be last,
					tmin for the less significant digits up through the one expected to be third-last,
					and somewhere between tmin and tmax for the digit expected to be second-last (balancing the
					hope of the expected-last digit being unnecessary against the danger of it being insufficient). */
				-- end bias adaption
				-- -------------------------------------------
				n := n + i / numpoints;
				i := i % numpoints;
				-- insert n into output on position i (i=0 -> before, i=length(output) -> after)
				output := substring(output for i) || chr(n) || substring(output from i + 1);
				i := i + 1;
			end loop;
			labels[labelind] := output;
		end loop;
		-- return result
		return concat(prot, array_to_string(labels, '.'), port, rest);
	end;
$function$


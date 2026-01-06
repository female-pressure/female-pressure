-- Function: fp_admin.urlencode(url text)
-- function to encode a http(s) url. the url must not have a user/password part followed by @. There are 2 different encodings:
-- 1) for the domain part: punycode encoding - see RFC 3492
-- 	each domain label is encoded seperately. if a label contains non-ascii character(s) it's encoded, else it stays untouched
-- 	RFC 3492 requires 'nameprep' before encoding a label. The 2 steps before encoding - see RFC 5891 - are done in this function:
-- 		a) lower case
-- 		b) NFKC normalization (Unicode Normalization Form KC - Compatibility Decomposition, followed by Canonical Composition)
-- 	after nameprep the encoding is done as specified in RFC 3492
-- 2) for the path-, query- and fragment part: percent encoding - see RFC 3986
-- 	all characters which do not belong to the allowed set of characters are percent encoded.
-- 	which characters are allowed see RFC 3986:
-- 		unreserved, sub-delims, from the gen-delims :, /, ?, #, @ and percent encoded characters
-- 	regex for allowed characters explained:
-- 	-- a non-capturing group of one or more
-- 	(?:
-- 		-- consiting of the characters -, a-z, A-Z, 0-9, _, ~, ., !, $, &, ', (, ), *, +, comma, ;, =, :, @, /, ?, # 
-- 		[-a-zA-Z0-9_~.!$&'()*+,;=:@/?#]
-- 		-- or a percent sign followed by a lookahead of two hex digits (= a percent sign only if followed by the 2 hex digits)
-- 		|%(?=[a-fA-F0-9]{2})
-- 	)+
-- The encoded form can be used to eventually check a decoded url, to encode before sending - if required - or just for info.
-- invoke: select urlencode('https://räksmörgås.se/the-smörgås-we-want😜');
-- 	-> https://xn--rksmrgs-5wao1o.se/the-sm%C3%B6rg%C3%A5s-we-want%F0%9F%98%9C  (after punycode- and percent encoding)

CREATE OR REPLACE FUNCTION fp_admin.urlencode(url text)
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
		input text;							-- the punycode string to be encoded
		output text;						-- the incrmentally computed encoded string
		bias int;							-- state variable used to compute the treshold for a base 36 digit
		t int;								-- treshold of a base 36 digit -> if digit < treshold, it's the most significant
		n int;								-- loop variable for input characters
		delta int;							-- delta to the previous non-basic code point (or initial_n)
		numpoints int;						-- number of possible insertion points into the current output (length(string) + 1)
		-- array to quickly insert the respective character for a base36 digit
		base36_arr constant text[] := '[0:35]={a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,0,1,2,3,4,5,6,7,8,9}';	
		k int;								-- used in function to adapt bias (loop variable in step of base = base * (j + 1))
		b int;
		h int;								-- encode: loop variable, initialized with the number of basic code points in the input
		enc_arr int[];						-- encode: integer array of the code points to encode in ascending order
		enc_ind int;						-- encode: index in enc_arr
		inp_arr int[];						-- encode: integer array of the input code points in original order 
		inp_ind int;						-- encode: index in inp_arr
		c int;								-- encode: loop variable for input character code points
		m int;								-- encode: the current minimum non-ascii code point in the input >= loop code point
		q int;
		/* percent encoding constants and variables */
		-- regex for characters not to be encoded: non-capturing group of
		-- allowed characters or %-encoding (% folowed by lookahead of 2 hex digits)
		allowed_rx constant text := '(?:[-a-zA-Z0-9_~.!$&''()*+,;=:@/?#]|%(?=[a-fA-F0-9]{2}))';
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
		/* punycode encode domain labels - RFC 3492
			IDN by IDNA (Internationalizing Domain Names in Applications) standard
			labels are encoded as ACE (ASCII Compatible Encoding) strings (ACE prefix = 'xn--')
			when encoded, first nameprep must be done - lower case and NFKC normalized
			NFKC: Characters are decomposed by compatibility, then re-composed by canonical equivalence */
		for labelind in 1 .. array_length(labels, 1) loop
			continue when labels[labelind] !~ '[^[:ascii:]]'; -- get next label if there is no non-ascii character
			-- bootstring parameters, init see declare: base, tmin, tmax, skew, damp, initial_bias, initial_n
			n := initial_n;
			delta := 0;
			bias := initial_bias;
			input := labels[labelind];
			-- nameprep: lowercase and NFKC normalization
			input := lower(input);
			if input IS NOT NFKC NORMALIZED then input := normalize(input, NFKC);
			end if;
			-- copy all basic code points in the input in order to the output
			output := array_to_string(regexp_split_to_array(input, '[^[:ascii:]]'), '');
			b := length(output);
			h := b;
			if h > 0 then output := output || '-';	-- add the delimiter
			end if;
			-- set enc_arr (array of code points to encode, in ascending order)
			enc_arr := array(select ascii(to_encode)
	 					from (select (regexp_matches(input, '[^[:ascii:]]', 'g'))[1] as to_encode) x
						order by 1);
			-- set inp_arr (array of the input code points, in original order)
			inp_arr := array(select ascii(string_to_table(input, null)));
			enc_ind := 0;
			while h < length(input) loop
				-- set m to the minimum code point >= n in the input
				enc_ind := enc_ind + 1;
				m := enc_arr[enc_ind];
				delta := delta + (m - n) * (h + 1);
				n := m;
				foreach c in array inp_arr loop
					if c < n then delta := delta + 1;
					end if;
					if c = n then
						q := delta;
						for k in base .. max_int by base loop
							-- thresholds t(j), each of which is in the range 0 through base-1
							t := case when k <= bias then tmin
									when k >= (bias + tmax) then tmax
									else k - bias end;
							exit when q < t;
							-- output the code point for digit t + ((q - t) mod (base - t))
							-- to retrieve from the 0-based base36_arr
							output := output || base36_arr[t + ((q - t) % (base - t))];
							q := (q - t) / (base - t);
						end loop;
						-- output the code point for digit q
						output := output || base36_arr[q];
						-- bias = adapt(delta, h + 1, test h equals b?)
						-- -------------------------------------------
						-- here the bias is adapted for the next loop
						numpoints := h + 1;
						if h = b then -- the very first delta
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
						delta := 0;
						h := h + 1;
					end if;
				end loop;
				delta := delta + 1;
				n := n + 1;
			end loop;
			-- set the encoded label with the ACE prefix
			labels[labelind] := 'xn--' || output;
		end loop;
		-- percent encode rest - RFC 3986
		/* 	unreserved  = [-a-zA-Z0-9_~.]
			gen-delims  = []:/?#@[]			-- the square brackets are at the beginning and end
	      	sub-delims  = [!$&''()*+,;=]
	      	pchar         = unreserved / pct-encoded / sub-delims / ":" / "@"
	      	path: pchar + slash
	      	query and fragment: pchar + slash + questionmark
	      	so for the rest all of the above characters, except the square brackets are allowed + %-encoded characters
		*/
		-- encode just if there is anything to encode -> if rest is null the condition is null = not true
		if rest !~ ('^' || allowed_rx || '+$') then
			rest := string_agg(concat(
						(select string_agg('%' || regexp_matches[1], '')
							from regexp_matches(upper(encode(convert_to(to_encode, 'utf8'), 'hex')), '..', 'g')
						),
						plain[1]
					), '')
					from regexp_split_to_table(rest, (allowed_rx || '+')) with ordinality x (to_encode, ord)
					left join regexp_matches(rest, (allowed_rx || '+'), 'g') with ordinality y (plain, ord)
					using (ord);
		end if;
		-- return result
		return concat(prot, array_to_string(labels, '.'), port, rest);
	end;
$function$


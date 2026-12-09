--
-- PostgreSQL database dump
--

\restrict fp

-- Dumped from database version 15.20 (Debian 15.20-0+deb12u1)
-- Dumped by pg_dump version 15.20 (Debian 15.20-0+deb12u1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: fp_admin; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA fp_admin;


--
-- Name: SCHEMA fp_admin; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA fp_admin IS 'all app relevant tables, except geo.geo_v -> dependent on geo';


--
-- Name: geo; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA geo;


--
-- Name: SCHEMA geo; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA geo IS 'geo data for the femalepressure app, from https://www.geonames.org
all app data are in view geo.geo_v - populated places and islands with their countries and regions';


--
-- Name: citext; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS citext WITH SCHEMA fp_admin;


--
-- Name: EXTENSION citext; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON EXTENSION citext IS 'data type for case-insensitive character strings';


--
-- Name: pgcrypto; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA fp_admin;


--
-- Name: EXTENSION pgcrypto; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON EXTENSION pgcrypto IS 'cryptographic functions';


--
-- Name: unaccent; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS unaccent WITH SCHEMA fp_admin;


--
-- Name: EXTENSION unaccent; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON EXTENSION unaccent IS 'text search dictionary that removes accents';


--
-- Name: admin_status; Type: TYPE; Schema: fp_admin; Owner: -
--

CREATE TYPE fp_admin.admin_status AS ENUM (
    'approval',
    'admin',
    'superadmin'
);


--
-- Name: TYPE admin_status; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TYPE fp_admin.admin_status IS 'ENUM of the status of admins of the fp website. the admin_status indicates what an admin can do. The values in ascending order:
approval - can approve / decline join requests, also can see which accounts are pending (approved members who have not yet created their account), and re-send create account link if necessary
admin - can see member updates (mailing list subscription requests, deleted members), can edit pages (events, links, press, podcast, projects), plus everything approval can do/see
superadmin - can do everything approval and admin can do plus also admin members (update their profiles etc.) and edit the table max_catalog
Connection to member_status: only the member stati ''admin_only'' and ''member'' are allowed to have an admin_status.
-> because this is an enumeration data type you can handle the values as if they were integers, e.g. ... where admin_status < superadmin -> covers approval and admin';


--
-- Name: disclosure; Type: TYPE; Schema: fp_admin; Owner: -
--

CREATE TYPE fp_admin.disclosure AS ENUM (
    'public',
    'members',
    'private'
);


--
-- Name: TYPE disclosure; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TYPE fp_admin.disclosure IS 'ENUM to disclose the content of a field:
- public  - the content is visible for any visitors of the site as well as members and admins
- members - the content is visible for members and admins only
- private - the content is visible for admins only';


--
-- Name: link; Type: DOMAIN; Schema: fp_admin; Owner: -
--

CREATE DOMAIN fp_admin.link AS text
	CONSTRAINT link_check1_auth_puny CHECK ((VALUE ~ '^https?://(?=.{4,253}([:/?#]|$))(?:(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)\.)+(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)(?::[0-9]{1,5})?(?:[/?#]|$)'::text))
	CONSTRAINT link_check2_percentdecode CHECK ((VALUE !~* '([][]|%(?!(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F))|#[^#]*#)'::text));


--
-- Name: DOMAIN link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON DOMAIN fp_admin.link IS 'http or https protocol only, without user-info, without IPv6 addresses. 
must be punycode-decoded:
	no domain label must start with the ACE (ASCII Compatible Encoding) prefix xn--
	domain labels may contain non-ascii unicode code points (characters), i.e. code points above the ascii set (0-127)
	if domain labels contain non-ascii characters the eventually existing ascii characters must be lower case
	the ascii subset for domain labels (the delimiter dot excluded) remains unchanged (letters a-z and A-Z, digits, dashes) 
must be %-decoded. nevertheless the following %-encodings may exist
	required %-encoding: for percent, square bracket and hash after the initial hash -> these characters are not allowed.
	allowed %-encoding: for [%?#[]!$&''()*+,;=:@/] i.e. (25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F) -> reserved, %encoded if used as data, not as delimiters
constraint link_check1_auth_puny (protocol, no user/password, no ip address, domain, port) regex explained:
-> the link value must match, casesensitive, this regex to comply with the constraint
	-- start with protocol http or https followed by end of protocol (:) and delimiter //
	^https?://
	-- lookahead checking the length of the domain (max 253), ending with one of :/?# or end of the url ($)
	(?=.{4,253}([:/?#]|$))
	-- non capturing group of one or more domain labels including a trailing dot
	(?:
		-- negative lookahead: must not start with a dash, must not start with the ACE prefix xn--
		(?!(-|xn--))
		-- non capturing or group of label characters
		(?:
		-- 1 to 63 letters a-z, A-Z, digits, dashes
		[a-zA-Z0-9-]{1,63}|
		-- inner non capturing or group of 1 to 63 letters a-z, digits, dashes or non-ascii characters
		(?:[a-z0-9-]|[^[:ascii:]]){1,63}
		) 
		-- followed by a negative lookbehind: must not end with a dash
		(?<!-)
		-- followed by a dot
		\.
	)+
	-- followed by the top level domain: like the previous group, just without the dot. might end with a digit (if punycode-domain)
	(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)
	-- followed by a non capturing group of zero or one port, starting with a colon followed by 1-5 digits
	(?::[0-9]{1,5})?
	-- followed by a non capturing group for the end of the domain: one of :/?# or end of the url ($)
	(?:[/?#]|$)
constraint link_check2_percentdecode regex explained:
-> the link value must, caseinsensitive, not match this regex to comply with the constraint
	-- a group of 3 regexes connected with "or", i.e. if any of the 3 matches, the whole regex matches
	( 
		-- a left or right square bracket, followed by or
		[][]|
		-- a percent sign followed by a negative lookahead followed by or
		%(?!
		-- of a or-group consisting of the allowed %-encoding hex digits -> see ''alowed %-encoding'' above
		(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F)
		)|
		-- a hash followed by 0-more non-hashes followed by a hash (only the initial fragment hash is allowed)
		#[^#]*#
	) ';


--
-- Name: mail; Type: DOMAIN; Schema: fp_admin; Owner: -
--

CREATE DOMAIN fp_admin.mail AS fp_admin.citext
	CONSTRAINT mail_check CHECK ((VALUE OPERATOR(fp_admin.~) '^(?=.{6,254}$)(?=[^@]{1,64}@)(?!\.)(?:[a-z0-9_+''-]|\.(?!\.))+(?<!\.)@(?=.{4,253}$)(?:(?!-)[a-z0-9-]{1,63}(?<!-)\.)+(?!-)[a-z0-9-]{2,63}(?<![0-9-])$'::fp_admin.citext));


--
-- Name: DOMAIN mail; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON DOMAIN fp_admin.mail IS 'the underlying type for the domain mail is citext, than means values of data type mail are caseinsensitive. e.g. ... WHERE members.email = ''xy@gmx.at'' will find ''xY@gmx.AT'', ''Xy@GmX.aT'', ...
max length determined by the restriction of the sending SMTP protocol: the email address must be wrapped between < and > and has a max length of 256 octets. therefore the real max length is 254 octets.
length of parts from RFC3696 section 3: a maximum of 64 characters (octets) in the "local part" (before the "@") and a maximum of 255 characters (octets) in the domain part (after the "@") for a theoretical total length of 320 characters, which is much more than the the real total length of 254 characters (see above).
	quote from https://webmasters.stackexchange.com/questions/16996/maximum-domain-name-length:
	The 255 limit is in octets for the internal representation. The internal representation includes a byte for the length of each label, and a zero length that terminates the whole domain. So 255 = (1+63)+(1+63)+(1+63)+(1+63)+1. This equates to four 63-char segments plus three dots between them, which totals 253.
allowed characters in the local part from RFC3696 section 3: unquoted are allowed [a-zA-Z0-9] and [!#$%&''*+-/=? ^_`.{|}~]. If quoted (double quoted string or \ quoted single characters) all ASCII characters are allowed.
 	dot restriction for the local part is the same as for domains (not at the start or the end, no consecutive dots)
 	opposed to the RFC we have, dot excluded, very restrictive characters for the local part allowed: [a-zA-Z0-9_+''-] (letters a-z and A-Z, digits, underscore, plus, single quote, minus). the single quote is questionalble but was added 2026-08-27, see discussion at https://stackoverflow.com/questions/4816424/are-single-quotes-legal-in-the-name-part-of-an-email-address
the domain part is currently checked strictly according to the sending SMTP protocol, which only allows ASCII characters in the address.
punycode domains (domains containing non-ASCII characters) are only allowed in their encoded form, although they are increasingly supported in modern user interfaces and email applications. 
constraint mail_check regex explained -> the value must match, casesensitive, to comply with the constraint
	-- start with the start boundary of the string
	^
	-- lookahead to check the total length: 6-254 characters followed by the end of the string
	(?=.{6,254}$)
	-- lookahead to check the length of the local part (before @): 1-64 non-@ characters followed by @
	(?=[^@]{1,64}@)
	-- start with negative lookahead for a literal dot (local part must not start with a dot)
	^(?!\.)
	-- followed by a non-capturing group of 1 or more
	(?:
		-- allowed characters without the dot (a-z, A-Z, 0-9, underscore, plus, dash, single quote) or
		[a-zA-Z0-9_+''-]|
		-- dot followed by a negative lookahead for another dot (i.e. a dot not followed by another dot)
		\.(?!\.)
	)+
	-- followed by a negative lookbehind for a dot (must not end with a dot)
	(?<!\.)
	-- followed by @
	@ 
	-- followed by domain, starting with a lookahead to check the max length (4-253 character followed by end of string)
	(?=.{4,253}$)
	-- followed by a non capturing group of one or more domain labels including a trailing dot
	(?:
		-- negative lookahead: must not start with a dash
		(?!-)
		-- 1 to 63 label characters: letters a-z, A-Z, digits, dashes
		[a-zA-Z0-9-]{1,63}
		-- followed by a negative lookbehind: must not end with a dash
		(?<!-)
		-- followed by a dot
		\.
	)+
	-- followed by the top level domain: like the previous group, just without the dot, min-length 2 and ending with no digit
	(?!-)[a-zA-Z0-9-]{2,63}(?<![0-9-])
	-- followed by end of string
	$ ';


--
-- Name: member_status; Type: TYPE; Schema: fp_admin; Owner: -
--

CREATE TYPE fp_admin.member_status AS ENUM (
    'applicant',
    'approved',
    'admin_only',
    'member',
    'deceased_member'
);


--
-- Name: TYPE member_status; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TYPE fp_admin.member_status IS 'ENUM Type for member related workflows and processes in the app. Updates are only forward possible, from a lower to the next higher status. exception of that rule is when an approved member creates it''s account - then the status jumps from ''approved'' to ''member''.
The status ''deceased_member'' is bound to the field ''year_deceased'' and cannot be updated directly.
Connection to admin_status: only the member stati ''admin_only'' and ''member'' are allowed to have an admin_status';


--
-- Name: name_type; Type: TYPE; Schema: fp_admin; Owner: -
--

CREATE TYPE fp_admin.name_type AS ENUM (
    'display_name',
    'alias',
    'band',
    'affiliation',
    'booking_contact',
    'link'
);


--
-- Name: TYPE name_type; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TYPE fp_admin.name_type IS 'This ENUM is only used in table names. The following rules are ensured by unique indexes, table constraints and triggers.
Unique rules for each member:
	within any name_type, except booking_contact, the fields name and web_link must have unique values (name must be null for name_type link, web_link is not null for name_type link and may be null for all other name_types)
	for the name_types display_name and alias the field name must have unique values
display_name - only 1 display_name with rank 1 possible. insert only for member_ids with member_status < admin_only (non artists create it on create account), mandatory for members with member_status >= admin_only
alias - all names allowed except the display_name
band - name of a band. can be ident with the display_name or with an alias
affiliation - record label/crew name/... eg. hard wax or drömfakultäten (they are no band)
booking_contact - one of web_link, email, phone is mandatory. region_project and name are optional. concat(region_project, name, email, phone, web_link) is unique.
link - personal web_links. the first with rank 1 is the primary link. for members with member_status > admin_only 1 web_link must be set, for admin_only links are optional. name field can be null, other fields must be null';


--
-- Name: tel; Type: DOMAIN; Schema: fp_admin; Owner: -
--

CREATE DOMAIN fp_admin.tel AS text
	CONSTRAINT tel_check CHECK (((VALUE ~ '^\+[0-9]+(?:[ -]?[0-9]+)*$'::text) AND ((regexp_count(VALUE, '\d'::text) >= 8) AND (regexp_count(VALUE, '\d'::text) <= 15))));


--
-- Name: DOMAIN tel; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON DOMAIN fp_admin.tel IS '+ is required. digits may be seperated by 1 blank or 1 dash. count of digits between 8 and 15 (standard E.164)
the check of the count of digits can be entered as ''... between 8 and 15'' - this is then resolved to ... >= 8 and ... <= 15';


--
-- Name: upd_action; Type: TYPE; Schema: geo; Owner: -
--

CREATE TYPE geo.upd_action AS ENUM (
    'update-upsert',
    'update-finish',
    'load-upsert',
    'load-finish',
    'create'
);


--
-- Name: aliases(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.aliases() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
declare
	insert_id int;	-- inits null
begin
	if TG_TABLE_NAME <> 'names' or TG_WHEN <> 'AFTER' then
		raise exception 'wrong call by % trigger % on %. only after trigger on table names expected',
			TG_WHEN, TG_NAME, TG_TABLE_NAME;
	end if;
	case TG_OP
		when 'INSERT' then
			if NEW.name_type = 'alias'::name_type then
				insert_id := NEW.member_id;
			end if;
		when 'UPDATE' then
			if NEW.name_type = 'alias'::name_type 
			and (OLD.name <> NEW.name or OLD.name_type <> NEW.name_type) then
				insert_id := NEW.member_id;
			end if;
		when 'DELETE' then
			/* in case of cascaded delete the members record is not visible to the function */
			if not exists(select from members where member_id = OLD.member_id) then
				return null;
			end if;
			/* the condition of cascaded delete must not be combined with the following condition! */
			if OLD.name_type = 'alias'::name_type then
			-- and not exists(select from members where member_id = OLD.member_id) then
				insert_id := OLD.member_id;
			end if;
	end case;
	if insert_id is not null then
		/* duplicate key violation of primary key can occur -> do nothing instead of exception block
			the transaction gets one timestamp and a stmt inserts/deletes more than one record */
		insert into fp_admin.hist_attributes (member_id, attribute, value, value_arr)
		select insert_id as member_id,
			'aliases' as attribute,
			coalesce(string_agg(name, ' | ' order by rank), '') as value,
			array_agg(name order by rank) as value_arr
		from fp_admin.names where member_id = insert_id and name_type = 'alias'::name_type
		on conflict (member_id, attribute, created, value) do nothing;
	end if;
	return null;	-- the normal return value for after triggers - they ignore the return value
end $$;


--
-- Name: FUNCTION aliases(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.aliases() IS 'inserts string_agg and array of all aliases into table hist_attributes on insert/update/delete of any alias record';


--
-- Name: check_cast(text, text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.check_cast(p_in text, p_domain text) RETURNS boolean
    LANGUAGE plpgsql
    AS $_$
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
$_$;


--
-- Name: FUNCTION check_cast(p_in text, p_domain text); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.check_cast(p_in text, p_domain text) IS 'function to check our custom domains (data types created to have the constraints and basic data type in one place).
RETURNS FALSE IF the first parameter (p_in) IS NULL! (although a null value can be casted to any type).
If any custom domains will be created in the future, this function will cover them as well.
Currently we have 3 domains: mail, link, tel. Example call (for the app, where search_path is fp_admin:
select check_cast(''https://examle.com?weirdparameter=Hudriwusch'', ''link''); -> true (or t respectively)';


--
-- Name: check_etoken(character, character); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.check_etoken(etoken character, key_hex character, OUT id integer, OUT hash character) RETURNS record
    LANGUAGE plpgsql
    AS $_$
    declare
        key bytea;
        raw_bytes bytea;
    begin
        -- check IN parameter
        if etoken !~ '^[A-Za-z0-9_-]+$' then     -- base64url
            raise exception 'etoken contains invalid characters (not base64url): %', etoken;
        elsif key_hex !~ '^[A-Fa-f0-9]+$' then      -- hex
            raise exception 'key_hex contains invalid characters (not hexadecimal): %', key_hex;
        end if;
        -- do the work
        key := '\x' || key_hex;
        raw_bytes :=    decrypt(
                            decode(
                                rpad(
                                    translate(
                                        etoken, '-_', '+/'
                                    ),
                                    24,
                                    '='
                                ),
                                'base64'
                            ),
                            key,
                            'aes-ecb/pad:none'
                        );
        hash := encode(
                    substr(
                        sha256(
                            substr(
                                raw_bytes, 1, 12
                            )
                        ),
                        1, 4
                    ),
                    'hex'
                );
        id := ( 'x' ||
                encode(
                    substr(
                        raw_bytes, 13, 4
                    ),
                    'hex'
                )
            )::bit(32)::int4;
    end;
$_$;


--
-- Name: FUNCTION check_etoken(etoken character, key_hex character, OUT id integer, OUT hash character); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.check_etoken(etoken character, key_hex character, OUT id integer, OUT hash character) IS 'function to check an etoken (token + member_id, encrypted -> see function get_etoken) and get the id (member_id) and the tokens''s hash value.
the app creates and checks etokens itself (in node, with LINK_TOKEN_KEY); this function is for manual decryption only.
returns record: id int - the member_id, hash char(8) - hex string from the first 4 bytes of sha256(token)
mandatory IN parameter: etoken char(22), key_hex char(32) - the hex string of the 16 byte secret key to encrypt token + member_id (LINK_TOKEN_KEY)
psql example call with key_hex = LINK_TOKEN_KEY from the stage environment
------- paste and execute the psql commands one by one! -------------------------------------------
\set link_key `. ~/stage/config/secrets; echo $LINK_TOKEN_KEY`
\set etoken kvG1Jhh-I6mJeY6DoTkyxQ
    select id as member_id, hash, :''etoken'' as etoken, :''link_key'' as key
    from check_etoken(:''etoken'', :''link_key'');';


--
-- Name: check_ml_requests(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.check_ml_requests() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
declare
	last_request timestamp with time zone;
	subscr_interval interval;
begin
	if TG_OP <> 'INSERT' or TG_TABLE_NAME <> 'ml_requests' then
		raise exception 'wrong call by % trigger on %. only INSERT trigger on table ml_requests expected', TG_OP, TG_TABLE_NAME;
	end if;
	select max(request) into last_request from ml_requests where member_id = NEW.member_id;
	-- check interval if there is a last_request
	if last_request is not null then
		select interval into subscr_interval from max_catalog where type = 're_subscription';
		if last_request + subscr_interval > current_timestamp then
			raise exception 'the last subscription request is less than % ago. member_id: %', subscr_interval::text, NEW.member_id;
		end if;
	end if;
	return NEW;
end $$;


--
-- Name: FUNCTION check_ml_requests(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.check_ml_requests() IS 'trigger function to check in case of a re-subscription if the max_catalog interval (table ml_request, type re_subscription) is kept between the last and the current subscription';


--
-- Name: get_embed_links(text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.get_embed_links(embed_txt text) RETURNS TABLE(ret_link text, ret_cnt smallint)
    LANGUAGE plpgsql
    AS $$
begin
	return query
	select emb_link, count(*)::smallint
	from (select (regexp_matches(embed_txt, 'href="(http[^"]+)"', 'g'))[1] as emb_link) x
	group by emb_link;
end$$;


--
-- Name: FUNCTION get_embed_links(embed_txt text); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.get_embed_links(embed_txt text) IS 'returns a table of distinct embedded external href links (ret_link) and the occurrencies of that link in the embed_txt (ret_cnt)';


--
-- Name: get_etoken(integer, character); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.get_etoken(id integer, key_hex character, OUT etoken character, OUT hash character) RETURNS record
    LANGUAGE plpgsql
    AS $_$
    declare
        key bytea;
        token constant bytea := gen_random_bytes(12);
    begin
        -- check IN parameter
        if id < 1 or id > 9000000 then     -- base64url
            raise exception 'id is probably no member_id (should be between 1 and 9 millions): %', id;
        elsif key_hex !~ '^[A-Fa-f0-9]+$' then      -- hex
            raise exception 'key_hex contains invalid characters (not hexadecimal): %', key_hex;
        end if;
        -- do the work
        key := '\x' || key_hex;
        etoken := rtrim(
                    translate(
                        encode(
                            encrypt(
                                token || int4send(id),  -- 12 byte token + 4 byte (member_)id
                                key,                    -- 16 bytes (AES-128)
                                'aes-ecb/pad:none'      -- Exact 16B block, no extra padding block added
                            ), 
                            'base64'
                        ),
                        '+/', '-_'      -- for base64url -> replace + with - and / with _
                    ),
                    '='                 -- for base64url -> trim the base64 padding with = (to get full 3 byte blocks)
                );
        hash := encode(substr(sha256(token), 1, 4), 'hex');
    end;
$_$;


--
-- Name: FUNCTION get_etoken(id integer, key_hex character, OUT etoken character, OUT hash character); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.get_etoken(id integer, key_hex character, OUT etoken character, OUT hash character) IS 'function to create an etoken (token + member_id, encrypted) - to be sent to the user via email as part of a link and the token''s hash value (the first 4 bytes of the token''s sha256 hash value, as 8 character hex string) - to be stored in the db for later check when the user has clicked on the link.
the app creates and checks etokens itself (in node, with LINK_TOKEN_KEY); this function is for manual use only.
returns record: etoken char(22), hash char(8) - hex string from the first 4 bytes of sha256(token)
mandatory IN parameter: id int - the member_id, key_hex char(32) - the hex string of the 16 byte secret key to encrypt token + member_id (LINK_TOKEN_KEY)
psql example call with key_hex = LINK_TOKEN_KEY from the stage environment
------- paste and execute the psql commands one by one! -------------------------------------------
-- `` -> sh shell, so use . instead of source
\set link_key `. ~/stage/config/secrets; echo $LINK_TOKEN_KEY`
select min(member_id) as id from members where member_id > 1000 \gset
    select :id as member_id, :''link_key'' as key, etoken, hash
    from get_etoken(:id, :''link_key'');';


--
-- Name: lt_unaccent(text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.lt_unaccent(text) RETURNS text
    LANGUAGE sql IMMUTABLE STRICT PARALLEL SAFE
    AS $_$ select lower(fp_admin.unaccent(trim(from $1))); $_$;


--
-- Name: FUNCTION lt_unaccent(text); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.lt_unaccent(text) IS 'returns the given text lower case, trimmed and unaccented, using the default dictionary, i.e. äöü -> aou';


--
-- Name: lt_unaccent_flat(text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.lt_unaccent_flat(text) RETURNS text
    LANGUAGE sql IMMUTABLE STRICT PARALLEL SAFE
    AS $_$ select nullif(regexp_replace(fp_admin.lt_unaccent($1), '[^[:alnum:]]+', '', 'g'), ''); $_$;


--
-- Name: FUNCTION lt_unaccent_flat(text); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.lt_unaccent_flat(text) IS 'returns only the letters and numeric digits of the result of function lt_unaccent (see comment on lt_unaccent).
if there are no letters or numeric digits in the result of lt_unaccent, null is returned.
which letters and numeric digits are included depens on the databases LC_CTYPE. The LC_CTYPE of this db is en_US.UTF-8 - that means:
all UNICODE letters and numeric digits, e.g. abc123٠١٢٣٤٥٦٧٨٩وَاحِدَة – اثْنَتَان𡨸漢字𭨡倱 and so on are returned. not returned are e.g. emoticons 😀🤮👺♡💚, blanks, dots, #, @, %';


--
-- Name: max_watch(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.max_watch() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
declare
	/* if no default, the variables are initialized with null */
	tr_depth integer := pg_trigger_depth();
	current_cnt smallint;
	max_cnt smallint;
	max_type text;
	old_max_type text;
	old_slug text;
	m_status member_status;
	do_nextval boolean;
	slug_rec record;
begin
	if TG_TABLE_NAME not in('fieldsgenres_conn', 'names', 'geo_conn') then
		raise exception 'wrong call by trigger on %. only triggers on tables %, % and % expected',
			TG_TABLE_NAME, 'fieldsgenres_conn', 'names', 'geo_conn';
	end if;
	case TG_OP
		when 'INSERT' then
			case TG_TABLE_NAME
				when 'fieldsgenres_conn' then
					/* set max_type, current_cnt and maximum */
					select path[1] into max_type from fieldsgenres_v where name = NEW.name;
					select count(*) into current_cnt
					from fieldsgenres_conn as f join fieldsgenres_v as v on v.name = f.name
					where f.member_id = NEW.member_id and v.path[1] = max_type;
					select maximum into max_cnt
					from max_catalog where table_name = TG_TABLE_NAME and type = max_type;
					/* raise exception if current_cnt + 1 > max_cnt */
					if current_cnt >= max_cnt then
						raise exception 'maximum of % for % exceeded. insert of % declined (member_id %)',
							max_cnt, max_type, NEW.name, NEW.member_id
							using detail = format(E'Failing row contains (%s, %s, %s)\nmaximum: %s',
								NEW.member_id, NEW.name, NEW.rank, max_cnt), hint = 'maximum exceeded';
					end if;
				when 'names' then
					/* a check constraint checks for allowed null / not null values per name_type */ 
					/* set current_cnt and maximum */
					select count(*) into current_cnt
					from names where member_id = NEW.member_id and name_type = NEW.name_type;
					if NEW.name_type = 'display_name'::name_type then
						max_cnt := 1;
					else
						select maximum into max_cnt
						from max_catalog where table_name = TG_TABLE_NAME and type = NEW.name_type::text;
					end if;
					/* raise exception if current_cnt + 1 > max_cnt */
					if current_cnt >= max_cnt then	-- if a cnt is null, the expression is evaluated to false
						raise exception 'maximum of % for % exceeded. insert of % declined (member_id %)',
							max_cnt, NEW.name_type, coalesce(NEW.name, NEW.web_link, NEW.web_link_sm), NEW.member_id
							using detail = format(E'Failing row PK (%s, %s, %s)\nmaximum: %s',
								NEW.member_id, NEW.name_type, NEW.rank, max_cnt), hint = 'maximum exceeded';
					end if;
					/* display_name + slug */
					if NEW.name_type = 'display_name'::name_type then
						/* special check: members.member_status <= 'approved' 
							reason: there may be applicants which are no artists and have no artist name
							these applicants are approved and must enter their display name on create account */
						select member_status into m_status
						from members where member_id = NEW.member_id;
						if m_status > 'approved'::member_status then
							raise exception 'insert of display_name only up to and including member_status approved possible, not for % (member_id %)',
								m_status::text, NEW.member_id;
						end if;
						/* update members.slug_raw and members.slug_cnt (members.slug is the concatenation of those fields)
							-> the slug is then inserted into hist_attributes by the members.update_members trigger */
						update members set (slug_raw, slug_cnt) = (p.slug_raw, p.slug_cnt)
						from slug_preview(NEW.member_id, NEW.name) p
						where member_id = NEW.member_id
						returning p.is_sequence into do_nextval;
						if do_nextval then
							select nextval('members_slug_raw_seq') into max_cnt; -- max_cnt used as dummy
						end if;
						/* insert the display_name into hist_attributes */
						insert into hist_attributes (member_id, attribute, value)
						values (NEW.member_id, 'display_name', NEW.name);
					end if;
				when 'geo_conn' then
					/* set current_cnt and maximum - no max_type, only 1 entry in max_catalog */
					select count(*) into current_cnt
					from geo_conn where member_id = NEW.member_id;
					select maximum into max_cnt
					from max_catalog where table_name = TG_TABLE_NAME;
					/* raise exception if current_cnt + 1 > max_cnt */
					if current_cnt >= max_cnt then
						raise exception 'maximum of % places exceeded. insert of geo_id % declined (member_id %)',
							max_cnt, NEW.geo_id, NEW.member_id
							using detail = format(E'Failing row contains (%s, %s, %s)\nmaximum: %s',
								NEW.member_id, NEW.geo_id, NEW.rank, max_cnt), hint = 'maximum exceeded';
					end if;
			end case;
			RETURN NEW;
		when 'UPDATE' then
			case TG_TABLE_NAME
				when 'fieldsgenres_conn' then
					/* set max_type, old_max_type and eventually current_cnt and maximum */
					select path[1] into max_type from fieldsgenres_v where name = NEW.name;
					select path[1] into old_max_type from fieldsgenres_v where name = OLD.name;
					if max_type <> old_max_type then
						select count(*) into current_cnt
						from fieldsgenres_conn as f join fieldsgenres_v as v on v.name = f.name
						where f.member_id = NEW.member_id and v.path[1] = max_type;
						select maximum into max_cnt
						from max_catalog where table_name = TG_TABLE_NAME and type = max_type;
						/* raise exception if current_cnt + 1 > max_cnt */
						if current_cnt >= max_cnt then
							raise exception 'maximum of % for % exceeded. update of % to % declined (member_id %)',
								max_cnt, max_type, OLD.name, NEW.name, NEW.member_id
								using detail = format(E'Failing row contains (%s, %s, %s)\nmaximum: %s',
									NEW.member_id, NEW.name, NEW.rank, max_cnt), hint = 'maximum exceeded';
						end if;
					end if;
				when 'names' then
					/* a check constraint checks for allowed null / not null values per name_type */ 
					/* set eventually current_cnt and maximum */
					if NEW.name_type <> OLD.name_type or NEW.member_id <> OLD.member_id then
						if OLD.name_type = 'display_name' then
							raise exception '% of type % to type % rejected. % must exist. (member_id: %)',
								TG_OP, OLD.name_type, NEW.name_type, OLD.name_type, NEW.member_id;
						end if;
						select count(*) into current_cnt
						from names where member_id = NEW.member_id and name_type = NEW.name_type;
						if NEW.name_type = 'display_name'::name_type then
							max_cnt := 1;
						else
							select maximum into max_cnt
							from max_catalog where table_name = TG_TABLE_NAME and type = NEW.name_type::text;
						end if;
						/* raise exception if current_cnt + 1 > max_cnt */
						if current_cnt >= max_cnt then	-- if a cnt is null, the expression is evaluated to false
							raise exception 'maximum of % for % exceeded. update of % to % declined (member_id new %, old %)',
								max_cnt, NEW.name_type, coalesce(OLD.name, OLD.web_link_sm),
								coalesce(NEW.name, NEW.web_link_sm), NEW.member_id, OLD.member_id
								using detail = format(E'Failing row PK (%s, %s, %s)\nmaximum: %s',
									NEW.member_id, NEW.name_type, NEW.rank, max_cnt), hint = 'maximum exceeded';
						end if;
					end if;
					/* display_name update (a check constraint ensures that the display_name is not null) */
					if NEW.name_type = 'display_name'::name_type 
					and OLD.name <> NEW.name then
						/* get the slug values from slug_preview function, including block_until */
						select * into slug_rec from slug_preview(NEW.member_id, NEW.name);
						/* raise exception if slug_preview returned a block_until -> logic see slug_preview */
						if slug_rec.block_until is not null then
							raise exception 'no update of display_name due to new slug %. update is blocked until % for member_id %',
								slug_rec.slug, slug_rec.block_until, NEW.member_id
									using detail = format(E'Failing row PK (%s, %s, %s)\nblocked_until: %s',
										NEW.member_id, NEW.name_type, NEW.rank, slug_rec.block_until), hint = 'slug waiting period not over';
						end if;
						/* update members.slug_raw and members.slug_cnt - the source for the generated members.slug
							-> the slug is then inserted into hist_attributes by the members.update_members trigger */
						update members set (slug_raw, slug_cnt) = (slug_rec.slug_raw, slug_rec.slug_cnt)
						where member_id = NEW.member_id;
						if slug_rec.is_sequence then
							select nextval('members_slug_raw_seq') into max_cnt; -- max_cnt used as dummy
						end if;
						/* insert the display_name into hist_attributes */
						insert into hist_attributes (member_id, attribute, value)
						values (NEW.member_id, 'display_name', NEW.name);
					end if;
				when 'geo_conn' then -- no action, update doesn't hurt
			end case;
			RETURN NEW;
		when 'DELETE' then
			/* in case of cascaded delete the members record is not visible to the function: tested for before and after triggers */
			if not exists(select from members where member_id = OLD.member_id) then
				-- return if the delete was a cascaded delete from members
				return OLD;
			end if;
			select member_status into m_status
			from members where member_id = OLD.member_id;
			-- return if the member_status < admin_only
			if m_status < 'admin_only'::member_status then
				return OLD;
			end if;
			/* prevent delete of last display_name, link, work field and location
				-> for members with member_status admin_only are links optional  */
			case TG_TABLE_NAME
				when 'names' then
					if OLD.name_type = 'display_name' then
						raise exception 'member_id %: the display_name cannot be deleted', OLD.member_id
							using detail = format('Failing row PK (%s, %s, %s)', OLD.member_id, OLD.name_type, OLD.rank),
								hint = 'no delete of display_name';
					elsif OLD.name_type = 'link' and m_status > 'admin_only'::member_status then
						if (select count(*) from names where member_id = OLD.member_id and name_type = OLD.name_type) = 1 then
							raise exception 'member_id %: the last link cannot be deleted', OLD.member_id
								using detail = format('Failing row PK (%s, %s, %s)', OLD.member_id, OLD.name_type, OLD.rank),
									hint = 'no delete of last link';
						end if;
					end if;
				when 'fieldsgenres_conn' then
					if (select path[1] = 'work field' from fieldsgenres_v where name = OLD.name) then
						if (select count(*) from fieldsgenres_conn c join fieldsgenres_v f using(name)
							where f.path[1] = 'work field' and c.member_id = OLD.member_id) = 1 then
							raise exception 'member_id %: cannot delete last work field - members with status > approved need at least one work field',
								OLD.member_id
								using detail = format('Failing row contains (%s, %s, %s)', OLD.member_id, OLD.name, OLD.rank),
									hint = 'no delete of last work field';
						end if;
					end if;
				when 'geo_conn' then
					if (select count(*) from geo_conn where member_id = OLD.member_id) = 1 then
						raise exception 'member_id %: cannot delete last location - members with status > approved need at least one location',
							OLD.member_id
							using detail = format('Failing row contains (%s, %s, %s)', OLD.member_id, OLD.geo_id, OLD.rank),
								hint = 'no delete of last location';
					end if;
			end case;
			return OLD;
		when 'TRUNCATE' then
			raise exception 'function max_watch is not supposed to be called on TRUNCATE';
	end case;
end $$;


--
-- Name: FUNCTION max_watch(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.max_watch() IS '- keeps the maximums defined in table max_catalog (tables names, fieldsgenres_conn, geo_conn)
- kepps the interval(s) defined in table max_catalog (after an update of members.slug the interval must be kept until a new update can happen) 
- prevents the delete of display_name, last work field and last location for members with member_status > approved
- prevents the delete of the last link for members with member_status > admin_only (for admin_only links are optional)
- checks update of display_name in combination with a possible update of the slug (which is built from the display_name):
    -> prevents the update if it calls for a new slug and the last slug update (see table hist_attributes) is less than max_catalog.interval ago.
- updates members.slug_raw and members.slug_cnt using function slug_preview if a new display_name calls for a new slug.
- inserts the new display_name into table hist_attributes if the display_name can be updated.
is called by before triggers on tables names, fieldsgenres_conn and geo_conn for insert/update/delete, not for truncate';


--
-- Name: random_id(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.random_id() RETURNS integer
    LANGUAGE plpgsql
    AS $$
	/* this is the simplest and fastest version
	where clause and table name could be parameters in a different version
	returns a members.member_id where member_status >= 'member' 
	-> in average every 10th call 1 loop is needed */
	declare
		min_id int;
		max_id int;
		span int;
		rand int;
		-- cnt int := 0;
	begin
		select min(member_id), max(member_id) into min_id, max_id
		from members where member_status >= 'member';
		span := max_id - min_id;
		loop
			-- cnt := cnt + 1;
			rand := min_id + (random() * span)::int;
			if exists (select from members where member_id = rand and member_status >= 'member') then
				-- return rand::text || ' ' || cnt;
				return rand;
			end if;
		end loop;
	end;
$$;


--
-- Name: FUNCTION random_id(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.random_id() IS 'use with search_path fp_admin only. returns a random members.member_id where member_status >= ''member''
much faster than any other sollution. only every 10th guess a 2nd guess is needed. Other versions of this fuction could have parameters for table name and where clause
usage: ... WHERE member_id = (select random_id()) ... a wrong approach with very bad performance is ... WHERE member_id = random_id() ...
	why use ... = (select random_id()) and not ... = random_id() ? the query optimizer treats the subquery result as a variable. the function itself cannot be treated the same, because it''s volatile, not written in sql and therefore a black box for the optimizer. so he prefers a full table scan instead of using the index (the function could give different results on each comparison)';


--
-- Name: refresh_fieldsgenres_v(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.refresh_fieldsgenres_v() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
begin
	refresh materialized view fieldsgenres_v;
	return null;
end $$;


--
-- Name: FUNCTION refresh_fieldsgenres_v(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.refresh_fieldsgenres_v() IS 'refreshs the materialized view fieldsgenres_v on any update (insert/update/delete/truncate) of table fieldsgenres';


--
-- Name: replace_embed_link(text, text, text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.replace_embed_link(embed_txt text, old_link text, new_link text) RETURNS text
    LANGUAGE plpgsql
    AS $$
declare
	new_link_without constant text := regexp_replace(new_link, '^https?://', '');	-- the link without protocol + delimiter (//)
begin
	-- replace all occurrencies of "old_link" with "new_link"
	embed_txt := replace(embed_txt, '"' || old_link || '"', '"' || new_link || '"');
	-- replacements between > and <
	-- replace all occurrencies of >old_link< with >new_link without protocol<
	embed_txt := replace(embed_txt, '>' || old_link || '<', '>' || new_link_without || '<');
	-- replace all occurrencies of  >old_link without protocol< with >new_link without protocol<
	return replace(embed_txt, '>' || regexp_replace(old_link, '^https?://', '') || '<',	'>' || new_link_without || '<');
end$$;


--
-- Name: FUNCTION replace_embed_link(embed_txt text, old_link text, new_link text); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.replace_embed_link(embed_txt text, old_link text, new_link text) IS 'returns the text with the embedded links where the old_link is replaced with the new_link.
two replacements are done: 1) all occurrencies of old_link in doublequotes are replaced with new_link in doublequotes.
2) all occurrencies of old_link, with or without protocol, in angel brackets, are replaced with new_link without protocol, in angel brackets. >https://example.com< is replaced with >example.com< (this will be in almost all cases the content of an a tag)';


--
-- Name: set_web_link_sm(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.set_web_link_sm() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
/* to be called on insert/update of names.web_link, names.web_link_sm, linkchecks.link, linkchecks.link_sm.
	Details and what to do if logic changes, see comment */
declare
	m_name text;		-- the name of the social medium, e.g. facebook
	new_link text;		-- value of the NEW link field in the calling table
	new_sm text;		-- value of the NEW sm field in the calling table (before update)
	old_sm text;		-- value of the OLD sm field in the calling table (before update)
	sm_fld text;		-- name of the social media field for error message
	search_dom_rv text;	-- reversed domain part of the link between dots (for easy search)
	str_pos int;		-- the start of the reversed dom_part (embedded in dots) in search_dom_rv
	labels text[];		-- array of domain labels, element 1 the TLD and so on
begin
	if TG_WHEN <> 'BEFORE' or TG_LEVEL <> 'ROW' or TG_OP <> all('{INSERT, UPDATE}') then
		raise exception 'trigger function set_web_link_sm is supposed to be called by row level before triggers on insert/update';
	end if;
	if TG_TABLE_NAME = 'names'::name then
		new_link := NEW.web_link;
		new_sm := NEW.web_link_sm;
		sm_fld = 'web_link_sm';
		if TG_OP = 'UPDATE' then
			old_sm := OLD.web_link_sm;
		end if;
	elsif TG_TABLE_NAME = 'linkchecks'::name then
		new_link := NEW.link;
		new_sm := NEW.link_sm;
		sm_fld = 'link_sm';
		if TG_OP = 'UPDATE' then
			old_sm := OLD.link_sm;
		end if;
	else
		raise exception 'trigger function set_web_link_sm is not supposed to be called by table %', TG_TABLE_NAME::text;
	end if;
	-- prevent "manual" update of web_link_sm / link_sm 
	if (TG_OP = 'INSERT' and new_sm is not null)
	or (TG_OP = 'UPDATE' and new_sm is distinct from old_sm) then
		raise exception 'the field % must not be updated (only by trigger) and must be null on insert', sm_fld;
	end if;
	-- return if there is no link
	if new_link is null then
		RETURN NEW;
	end if;
	-- set new_sm
	-- get the reversed domain part of the link embedded in dots
	search_dom_rv := '.' || reverse((regexp_match(new_link, 'https?://(([a-zA-Z0-9.-]|[^[:ascii:]])+)'))[1]) || '.';
	-- search the first reversed dom_part (embedded in dots) within search_dom_rv
	select sm_name, strpos(search_dom_rv, '.' || reverse(dom_part)  || '.') into m_name, str_pos
	from media_dom
	where strpos(search_dom_rv, '.' || reverse(dom_part)  || '.') > 0
	order by strpos
	limit 1;
	if str_pos > 1 then
		-- get an array of the labels before the dom_part (element 1 be the TLD and so on)
		-- -> to avoid leading and trailing dot: start at 2, length str_pos - 2
		labels := string_to_array(substr(search_dom_rv, 2, str_pos - 2), '.');
		case array_length(labels, 1)
			when 1 then
				null;	-- do nothing, m_name stays
			when 2 then
				-- only eTLD with max 4 characters in the first label are accepted
				if length(labels[2]) > 4 then
					m_name := null;
				end if;
			else
				-- if the dom_part is more than 2 labels before the end don't take it
				m_name := null;
		end case;
	end if;
	-- set NEW to the value of new_sm
	if TG_TABLE_NAME = 'names'::name then
		NEW.web_link_sm := m_name;
	elsif TG_TABLE_NAME = 'linkchecks'::name then
		NEW.link_sm := m_name;
	end if;
	RETURN NEW;
end $$;


--
-- Name: FUNCTION set_web_link_sm(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.set_web_link_sm() IS 'on insert or update of names.web_link or linkchecks.link. if a media_dom.dom_part matches the domain part of the link, a match at the end or before the TLD or eTLD (effective top level domain) determines the media_catalog.name in web_link_sm / link_sm
IF THE LOGIC CHANGES
- The app''s corresponding function must be changed accordingly
- Both tables must be pseudo-updated so that this triggerfunction is called for each link:
	update names set web_link = web_link where web_link is not null;
	update linkchecks set link = link where link is not null;';


--
-- Name: slug_preview(integer, text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.slug_preview(member_id integer, display_name text, OUT slug_raw text, OUT slug_cnt smallint, OUT slug text, OUT is_sequence boolean, OUT block_until timestamp with time zone) RETURNS record
    LANGUAGE plpgsql
    AS $_$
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
end $_$;


--
-- Name: FUNCTION slug_preview(member_id integer, display_name text, OUT slug_raw text, OUT slug_cnt smallint, OUT slug text, OUT is_sequence boolean, OUT block_until timestamp with time zone); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.slug_preview(member_id integer, display_name text, OUT slug_raw text, OUT slug_cnt smallint, OUT slug text, OUT is_sequence boolean, OUT block_until timestamp with time zone) IS 'function to give a preview of the resulting slug 
	and the info, if an update of the display_name would be blocked, the timestamp until this block would last.
IN parameters:
	member_id integer - the id of the member whose potential slug and block of display_name update is to check
	display_name text - the potential (new) display_name, to preview it''s slug and until wheh an update is blocked
OUT parameters:
	OUT slug_raw text - the (new) value of the corresponding slug sub-field, members.slug_raw
	OUT slug_cnt smallint, - the (new) value of the corresponding slug sub-field, members.slug_cnt
	OUT slug text, - the (new) value of the corresponding calculated slug field, members.slug (slug_raw || slug_cnt)
	OUT is_sequence boolean, - set to true if the function slug_raw yielded null and potentially a sequence value is needed to build the (new) slug
	OUT block_until timestamp with timezone - the timestamp until a display_name update to the given display_name would be blocked, rounded to seconds. null if there is no block
invoke:
	select * (or: select slug_raw, slug_cnt, slug, is_sequence, upd_block_until)
	from slug_preview(member_id, display_name);';


--
-- Name: slug_raw(text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.slug_raw(display_name text) RETURNS text
    LANGUAGE sql
    AS $_$
select nullif(
	regexp_replace(
		btrim(
			regexp_replace(
				translate(
					replace(
						fp_admin.lt_unaccent(
							display_name),	-- unaccented, lower case
						'%', 'percent'),	-- % -> percent
					' &+./:;_~·=$@ʊʌ',
					'-----------saua'),	-- translated
				'[^a-z0-9-]', '', 'g'),	-- excluded
			'-'),						-- trimmed
		'-{2,}', '-', 'g'),				-- consecutive dashes reduced to 1
	'');								-- returns null if ''
$_$;


--
-- Name: FUNCTION slug_raw(display_name text); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.slug_raw(display_name text) IS 'tries to build a slug (last part of a members female::pressure url)
by reducing and simplifying the members display_name - see code for the single steps.
if a slug cannot be built, e.g. for the display_name ''語'', null is returned';


--
-- Name: update_media_dom(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.update_media_dom() RETURNS trigger
    LANGUAGE plpgsql
    AS $_$
/* explanations on this function see comment below */
declare
	-- the regex to match a link, %s replaced by the dom_part with escaped dots
	regex_fmt text := '^https?://(?:[^:?/#]+\.)*%s([.:?/#]|$)';
begin
	if TG_TABLE_NAME <> 'media_dom'::name or TG_WHEN <> 'AFTER' then
		raise exception 'wrong call by % trigger % on %. only after trigger on table media_dom expected',
			TG_WHEN, TG_NAME, TG_TABLE_NAME;
	end if;
	case TG_OP
		when 'INSERT' then
			update names set web_link = web_link
				where web_link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
			update linkchecks set link = link
				where link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
		when 'UPDATE' then
			if NEW.dom_part <> OLD.dom_part then
				update names set web_link = web_link
					where web_link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'))
					or web_link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
				update linkchecks set link = link
					where link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'))
					or link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
			elsif NEW.sm_name <> OLD.sm_name 
			and exists(select from media_catalog where name = OLD.sm_name) then
				-- only if the update of sm_name is not cascaded from media_catalog!
				update names set web_link = web_link
					where web_link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
				update linkchecks set link = link
					where link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
			end if;
		when 'DELETE' then
			-- only if the delete is not cascaded from media_catalog!
			if exists(select from media_catalog where name = OLD.sm_name) then
				update names set web_link = web_link
					where web_link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
				update linkchecks set link = link
					where link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
			end if;
	end case;
	return null;	-- the normal return value for after triggers - they ignore the return value
end $_$;


--
-- Name: FUNCTION update_media_dom(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.update_media_dom() IS 'to be called by an after trigger on insert/update/delete on media_dom:
the fields names.web_link_sm and linkchecks.link_sm are set by trigger function set_web_link_sm to media_dom.sm_name if a dom_part is found in the link in a proper place.
the social media names in names.web_link_sm and linkchecks.link_sm are set dependent on the values in media_dom.dom_part.
if there are any changes, the fields names.web_link_sm and linkchecks.link_sm must be updated by a pseudo update of the respective links.
these pseudo updates (... where link = link) are done by this trigger function. the tables names and linkchecks must see the new values in media_dom - therefore an after trigger is needed.';


--
-- Name: update_members(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.update_members() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
declare
	next_status member_status;
	rec_old record;
	rec_new record;
	upd_interval interval;
	hist_timestamp timestamp with time zone;
	msg text;
	interval_type text;
	action_var text;
begin
	case TG_OP
		when 'UPDATE' then	-- update only
			-- -> be aware, that in a before trigger the NEW record's calculated fields (here slug) are NULL
			-- set the calculated field slug in the NEW record to be able to compare NEW and OLD correctly
			-- -> use EXACTLY the same term how the slug is calculated! otherwise an empty string might result!
			NEW.slug = coalesce(NEW.slug_raw || NEW.slug_cnt::text, NEW.slug_raw);
			-- check no update of member_status admin_only
			if OLD.member_status = 'admin_only'::member_status and NEW.member_status <> OLD.member_status then
				raise exception 'id %: member_status admin_only cannot be updated', NEW.member_id;
			end if;
			-- check gdpr_consent: when false and not invited, only update of admin_id (to lock the record) is allowed
			if NEW.gdpr_consent = false and NEW.invited is null then
				if NEW is distinct from OLD and NEW.old_login is null then
					raise exception 'id %: no gdpr_consent but old_login already null - inform db admin!', NEW.member_id
					using column = 'gdpr_consent', table = TG_TABLE_NAME, hint = 'gdpr_consent missing';
				end if;
				-- check if all other fields than admin_id and gdpr_consent are NOT updated
				-- -> gdpr_consent can be reset by the app if a superadmin updates a legacy member - see comment of the function below
				rec_old := OLD;
				rec_new := NEW;
				rec_old.admin_id := rec_new.admin_id;
				rec_old.gdpr_consent := rec_new.gdpr_consent;
				if rec_old is distinct from rec_new then
					raise exception 'id %: no update (except lock/unlock via admin_id or reset of gdpr_consent itself) possible without gdpr_consent!'
						, OLD.member_id
					using column = 'gdpr_consent', table = TG_TABLE_NAME, hint = 'gdpr_consent missing';
				end if;
			end if;
			-- check updated member_status
			if OLD.member_status <> NEW.member_status then
				if NEW.member_status = 'deceased_member'::member_status then
					raise exception 'id %: member_status deceased_member can only be set by setting a member''s year_deceased!', OLD.member_id;
				else
					if OLD.member_status = 'approved'::member_status and NEW.invited is null then
						next_status := 'member'::member_status;
					else
						next_status := (enum_range(OLD.member_status, null::member_status))[2];
					end if;
					if NEW.member_status <> next_status then
						raise exception 'id %: member_status % can only be updated to the next status %!',
							NEW.member_id, OLD.member_status::text, next_status::text;
					end if;
					if NEW.member_status = 'approved'::member_status then
						-- check if a not invited former applicant has the mandatory link (not mandatory for invited)
						if NEW.invited is null
						and not exists(select from names where member_id = NEW.member_id and name_type = 'link' and rank = 1) then
							raise exception 'id %: applicant without web_link cannot be approved!', NEW.member_id
							using column = 'member_status', table = TG_TABLE_NAME, hint = 'no approval without web_link';
						end if;
						if NEW.invited is null and NEW.account_hash is null then
							raise exception 'id %: on approval of not invited account_hash must be set!', NEW.member_id;
						-- this following branch may never be executed, because here we are in the check branch of the updated section
						-- the new member_status for invited is set later on in the update branch of the update section
						elsif NEW.account_hash is not null and NEW.invited is not null then
							raise exception 'id %: on approval of an invited the account_hash must be null!', NEW.member_id;
						end if;
					end if;
					if NEW.member_status = any('{admin_only, member}'::member_status[]) then
						-- -> no link check here, already done on NEW.member_status approved
						if NEW.account_hash is distinct from OLD.account_hash then
							raise exception 'id %: on create account account_hash must not be updated!', NEW.member_id;
						elsif NEW.account_until < current_timestamp then
							raise exception 'id %: account cannot be created, account_until is expired!', NEW.member_id
							using column = 'account_until', table = TG_TABLE_NAME, hint = 'create account link expired';
						elsif NEW.pw_hash is null then
							raise exception 'id %: on create account a password must be set!', NEW.member_id
							using column = 'pw_hash', table = TG_TABLE_NAME, hint = 'no create account without password';
						elsif not exists (
								select from names
								where name_type = 'display_name'::name_type and member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a display_name must exist!', NEW.member_id
							using column = 'member_status', table = TG_TABLE_NAME, hint = 'no create account without display name';
						elsif not exists (
								select from geo_conn
								where member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a location must exist!', NEW.member_id
							using column = 'member_status', table = TG_TABLE_NAME, hint = 'no create account without location';
						elsif not exists (
								select from fieldsgenres_conn c join fieldsgenres_v f using(name)
								where path[1] = 'work field' and c.member_id = NEW.member_id
							) then
							raise exception 'id %: on create account a work field must exist!', NEW.member_id
							using column = 'member_status', table = TG_TABLE_NAME, hint = 'no create account without work field';
						end if;
					end if;
				end if;
			end if;
			-- check on update of slug if term is kept - if not raise exception
			-- -> slug is a calculated field, so OLD.slug is set, but NEW.slug is initially null. now NEW.slug is set at the beginning of UPDATE
			-- -> the insert into hist_attributes table see below
			if OLD.slug is distinct from NEW.slug then
				select interval into upd_interval
				from max_catalog where table_name = 'names' and type = 'slug_update';
				select max(created) into hist_timestamp
				from hist_attributes where member_id = NEW.member_id and attribute = 'slug';
				if hist_timestamp + upd_interval > current_timestamp then
					raise exception 'no update of slug to "%" possible, term to wait (%) since last slug update (%) not kept (member_id %)',
						NEW.slug, upd_interval, date_trunc('second', hist_timestamp), NEW.member_id
						using column = 'slug', table = TG_TABLE_NAME,
							detail = 'blocked_until: ' || hist_timestamp + upd_interval, hint = 'slug waiting period not over';
				end if;
			end if;
			-- fields not to be updated at all (eventually by trigger only)
			if NEW.member_id <> OLD.member_id
			or NEW.invited is distinct from OLD.invited
			or NEW.inviter_id is distinct from OLD.inviter_id
			or NEW.last_updated is distinct from OLD.last_updated
			or NEW.created <> OLD.created
			or NEW.email is distinct from OLD.email
			or NEW.locked_until is distinct from OLD.locked_until
			or NEW.email_verify_until is distinct from OLD.email_verify_until
			or NEW.pw_reset_until is distinct from OLD.pw_reset_until
			or NEW.account_until is distinct from OLD.account_until then
				msg := 'member_id, invited, inviter_id, last_updated, created, email (set via email_verified), locked_until (set via admin_id), '
					|| 'email_verify_until (set via hash), pw_reset_until (set via hash), account_until (set via hash)';
				raise exception 'id %: the fields % cannot be updated', OLD.member_id, msg;
			end if;
			-- fields not to be set to null (by trigger or maintenance.sh only)
			if (NEW.email_tobe is null and OLD.email_tobe is not null)
			or (NEW.email_verified is null and OLD.email_verified is not null)
			or (NEW.email_verify_hash is null and OLD.email_verify_hash is not null
				and NEW.member_status = 'applicant')
			or (NEW.account_hash is null and OLD.account_hash is not null
				and NEW.member_status = 'approved')
			or (NEW.old_login is null and OLD.old_login is not null)
			or (NEW.pw_hash is null and OLD.pw_hash is not null) then
				msg := 'email_tobe, email_verified, old_login, pw_hash, ' ||
						'+ an applicant''s email_verify_hash or an approved account_hash. ' ||
						'-> if the _until value is expired, the record must be deleted by maintenance script or app)';
				raise exception 'id %: set null reserved for trigger update_members for fields %', OLD.member_id, msg;
			end if;
			-- check new email_tobe is not within email
			if NEW.email_tobe is not null
			and NEW.email_tobe is distinct from OLD.email_tobe 
			and exists (select from members where email = NEW.email_tobe) then
				raise exception 'id %: email_tobe exists in column email', NEW.member_id
				using column = 'email_tobe', table = TG_TABLE_NAME, hint = 'email_tobe taken';
			end if;
			-- check admin_id just on update - if the member looses it's admin status, the admin_id is set to null (see later)
			-- -> locked_until needs not to be checked, it's set to current timestamp + locked interval on update of admin_id
			if NEW.admin_id is not null and NEW.admin_id is distinct from OLD.admin_id then
				if (select admin_status from members where member_id = NEW.admin_id) is null then
					raise exception 'member_id %: wrong admin_id % detected (has no admin_status)', NEW.member_id, NEW.admin_id;
				end if;
			end if;
			---------------------------------------------------
			-- all checks are done, now (not at the beginning!) 
			-- PERFORM AUTOMATIC UPDATES AND INSERTS
			---------------------------------------------------
			-- check if any other fields than admin_id are updated (admin_id and locked_until are no real updates, they just lock the record)
			rec_old := OLD;
			rec_new := NEW;
			rec_old.admin_id := rec_new.admin_id;
			if rec_old is distinct from rec_new then
				NEW.last_updated := current_timestamp;
			end if;
			-- update email and old_login -> email_tobe, email_verify_hash, email_verify_until must be unchanged and not null
			-- -> email verification by the app is done by ONLY updating email_verified
			-- if invited, then the trigger also sets the new member_status approved
			if NEW.email_verified is not null 
			and NEW.email_verified is distinct from OLD.email_verified then
				if NEW.email_tobe is null
				or NEW.email_tobe is distinct from OLD.email_tobe
				or NEW.email_verify_hash is null or NEW.email_verify_hash is distinct from OLD.email_verify_hash then
					msg := 'email_tobe, email_verify_hash and email_verify_until are set to null by the trigger '
							|| '-> so on update of email_verified those fields must stay unchanged by the app (and be not null)';
					raise exception 'id %: on update of email_verified the field email is set and %', NEW.member_id, msg;
				elsif NEW.email_verify_until < current_timestamp then
					raise exception 'id %: email_verify_until (%) is expired (current_ts: %), so email_verified cannot be set',
						NEW.member_id, NEW.email_verify_until, current_timestamp;
				end if;
				NEW.email := NEW.email_tobe;
				NEW.email_tobe := null;
				NEW.old_login := null;
				-- set new member_status for invited applicants -> they are automatically approved
				-- and set the email_verify_hash to null only for non invited applicants
				if NEW.invited is null then
					NEW.email_verify_hash := null;
				else /* for invited the email_verify_hash is not set to null, 
						the new admin_only-to-be can use the link until create_account
						but email_verify_until is set to null here, because of the exception that
						1) email_verify_hash is kept and
						2) email_verify_until must be set to null (it's verified, and the next stmt isn't executed)
							- othewise the maintenance script would set the email_verify_hash to null! */
					NEW.member_status := 'approved'::member_status;
					NEW.email_verify_until := null;
				end if;
			end if;
			-- update email_verify_until value if email_verify_hash value is set/updated/unset
			-- -> an applicant's email_verify_until cannot be set to null - see above 'fields not to be set to null'
			if NEW.email_verify_hash is distinct from OLD.email_verify_hash then
				if NEW.email_verify_hash is null then
					-- set email_verify_until to null and if it's not a legacy member, set also email_tobe to null
					NEW.email_verify_until := null;
					if NEW.old_login is null then
						NEW.email_tobe := null;
					end if;
				else -- a new email_verify_hash was set -> also possible for reinvited admin_only-to-be
					-- if invited, take invite_verify, else email_verify
					if NEW.invited is null then
						interval_type := 'email_verify';
					else
						interval_type := 'invite_verify';
					end if;
					NEW.email_verify_until := current_timestamp
											+ (select interval from max_catalog where type = interval_type);
				end if;
			end if;
			-- update pw_reset_until value if pw_reset_hash value is set/updated/unset
			if NEW.pw_reset_hash is distinct from OLD.pw_reset_hash then
				if NEW.pw_reset_hash is null then
					NEW.pw_reset_until := null;
				else
					NEW.pw_reset_until := current_timestamp
										+ (select interval from max_catalog where type = 'pw_reset');
				end if;
			end if;
			-- update account_until if account_hash is newly set
			-- -> account_hash (only set when member_status approved) cannot be set to null,
			-- -> instead, if account_until is expired, an email must be written and the record be deleted 
			if NEW.account_hash is not null and NEW.account_hash is distinct from OLD.account_hash then
					NEW.account_until := current_timestamp
										+ (select interval from max_catalog where type = 'create_account');
			end if;
			-- updates when member_status is updated
			if NEW.member_status = 'approved'::member_status and OLD.member_status <> NEW.member_status then
				NEW.approved := current_timestamp;
				-- set action for invited and not invited,
				-- set account_until for invited - they don't have an account_hash
				if NEW.invited is not null then
					action_var := 'trigger approved invited applicant';
					NEW.account_until := current_timestamp
										+ (select interval from max_catalog where type = 'invite_account');
				else
					action_var := 'admin approved applicant';
				end if;
				-- log the data of the approved member to the log table
				insert into log (member_id, action, reason, actor, display_name, web_link, member_status, admin_status,
					inviter_id, admin_id, created, approved, member_since, email, email_tobe, first_name, last_name,
					nickname, special_gender, gender_explain, join_motive, leave_motive, subscribe_ml, workfields, comment)
				select NEW.member_id,
					action_var as action,
					'save approval data' as reason,
					'update_members trigger' as actor,
					(select name from names
						where member_id = NEW.member_id
						and name_type = 'display_name') as display_name,
					(select web_link from names
						where member_id = NEW.member_id
						and name_type = 'link' and rank = 1) as web_link,
					NEW.member_status,
					NEW.admin_status,
					NEW.inviter_id,
					NEW.admin_id,
					NEW.created, 
					NEW.approved, 
					NEW.member_since, 
					NEW.email,
					NEW.email_tobe,
					NEW.first_name,
					NEW.last_name,
					NEW.nickname,
					NEW.special_gender,
					NEW.gender_explain,
					NEW.join_motive,
					NEW.leave_motive,
					NEW.subscribe_ml,
					(select array_agg(c.name order by c.rank)
						from fieldsgenres_conn c
						join fieldsgenres_v f using(name)
						where c.member_id = NEW.member_id and f.path[1] = 'work field'
					) as workfields,
					NEW.comment;
			end if;
			-- on create account (new member_status is member) set account_hash and account_until to null
			-- -> create account by the app is done by updating the member_status (and setting a pw_hash)
			-- on create account (new member_status is admin_only) set account_until to null, admin_status to invited and invited to null
			-- -> the exceptions triggered by the invited flag should not apply if e.g. the admin_only changes it's email
			if NEW.member_status = 'admin_only'::member_status and OLD.member_status <> NEW.member_status then
				NEW.email_verify_hash := null;
				NEW.account_until := null;
				NEW.admin_status := NEW.invited;
				NEW.invited := null;
			elsif NEW.member_status = 'member'::member_status and OLD.member_status <> NEW.member_status then
				NEW.account_hash := null;
				NEW.account_until := null;
				NEW.member_since := current_timestamp;
			end if;
			-- on update of pw_hash set pw_reset_hash and pw_reset_until to null (except on create account, when OLD.pw_hash is null)
			if OLD.pw_hash is not null and OLD.pw_hash <> NEW.pw_hash
			and OLD.pw_reset_hash is not null and OLD.pw_reset_until is not null then
				if NEW.pw_reset_hash is null or NEW.pw_reset_until is null then
					raise exception 'id %: on update pw_hash pw_reset_hash and pw_reset_until must still be set!', NEW.member_id;
				elsif NEW.pw_reset_hash is distinct from OLD.pw_reset_hash or NEW.pw_reset_until is distinct from OLD.pw_reset_until then
					raise exception 'id %: on update pw_hash pw_reset_hash and pw_reset_until must not be updated!', NEW.member_id;
				elsif NEW.pw_reset_until < current_timestamp then
					raise exception 'id %: pw_hash cannot be updated, pw_reset_until is expired!', NEW.member_id;
				end if;
				NEW.pw_reset_hash := null;
				NEW.pw_reset_until := null;
			end if;
			-- if year_deceased was set, set member_status to deceased_member and admin_status to null
			-- if year_deceased was unset, set member_status to member
			if OLD.year_deceased is null and NEW.year_deceased is not null then
				if NEW.member_status = 'member'::member_status then
					NEW.member_status := 'deceased_member'::member_status;
					NEW.admin_status := null;
				else
					raise exception 'id %: The year_deceased can only be set if the member_status is member!', OLD.member_id
					using column = 'year_deceased', table = TG_TABLE_NAME, hint = 'only member_status member can get year_deceased';
				end if;
			elsif OLD.year_deceased is not null and NEW.year_deceased is null then
				NEW.member_status := 'member'::member_status;
			end if;
			-- if admin_status is set to null set all admin_ids to null where this member is set as admin_id
			-- -> this triggers a further call of update_members() which then deletes the locked_until timestamps as well
			if NEW.admin_status is null and OLD.admin_status is not null then
				update members set admin_id = null where admin_id = NEW.member_id;
			end if;
			-- insert slug into hist_attributes table
			-- -> slug is a calculated field, so OLD.slug is set, but NEW.slug is initially null. now NEW.slug is set at the beginning of UPDATE
			if OLD.slug is distinct from NEW.slug then
				insert into fp_admin.hist_attributes (member_id, attribute, value)
				values (NEW.member_id, 'slug', NEW.slug);
			end if;
			-- insert into ml_requests if member_status changed to member and subscribe_ml is checked
			if OLD.member_status = 'approved'::member_status and NEW.member_status = 'member'::member_status and NEW.subscribe_ml then
				insert into fp_admin.ml_requests (member_id) values (NEW.member_id);
			end if;
			-- set/unset locked_until on update of admin_id
			-- -> this is also executed if the constraint members_admin_id_fkey on delete sets the admin_id to null
			if NEW.admin_id is distinct from OLD.admin_id then
				if NEW.admin_id is null then
					NEW.locked_until := null;
				else
					NEW.locked_until := current_timestamp
										+ (select interval from max_catalog where table_name = 'members' and type = 'locked');
				end if;
			end if;
			RETURN NEW;
		-- INSERT
		when 'INSERT' then	-- insert only
			if NEW.gdpr_consent = false and NEW.invited is null then
				raise exception 'id %: no insert possible without gdpr_consent!', NEW.member_id
				using column = 'gdpr_consent', table = TG_TABLE_NAME, hint = 'gdpr_consent missing';
			elsif NEW.gdpr_consent = true and NEW.invited is not null then
				raise exception 'id %: insert of invited applicant not possible with gdpr_consent!', NEW.member_id
				using column = 'gdpr_consent', table = TG_TABLE_NAME, hint = 'gdpr_consent missing';
			end if;
			if NEW.year_deceased is not null then
				raise exception 'id %: Posthum new membership not possible (year_deceased %)!', NEW.member_id, NEW.year_deceased
				using column = 'year_deceased', table = TG_TABLE_NAME, hint = 'no insert with year_deceased';
			end if;
			if NEW.member_status > 'applicant'::member_status then
				raise exception 'id %: New membership must start with status applicant, not %)!', NEW.member_id, NEW.member_status::text;
			end if;
			-- not null constraints here because there are legacy members with null values
			if NEW.email_verify_hash is null then
				raise exception 'id %: no insert without email_verify_hash', NEW.member_id;
			end if;
			if NEW.email_tobe is null then
				raise exception 'id %: no insert without email_tobe', NEW.member_id
				using column = 'email_tobe', table = TG_TABLE_NAME, hint = 'no insert without email_tobe';
			end if;
			if NEW.first_name is null then
				raise exception 'id %: no insert without first_name', NEW.member_id
				using column = 'first_name', table = TG_TABLE_NAME, hint = 'no insert without first_name';
			end if;
			if NEW.last_name is null then
				raise exception 'id %: no insert without last_name', NEW.member_id
				using column = 'last_name', table = TG_TABLE_NAME, hint = 'no insert without last_name';
			end if;
			-- end of not null constraints here because there are legacy members with null values
			if NEW.inviter_id is null and NEW.invited is not null then
				raise exception 'id %: no insert of invited admin_only without inviter_id', NEW.member_id
				using column = 'inviter_id', table = TG_TABLE_NAME, hint = 'no insert of invited without inviter_id';
			end if;
			if NEW.email is not null
			or NEW.email_verify_until is not null
			or NEW.email_verified is not null
			or NEW.old_login is not null
			or NEW.pw_hash is not null
			or NEW.pw_reset_hash is not null
			or NEW.pw_reset_until is not null
			or NEW.account_hash  is not null
			or NEW.account_until  is not null
			or NEW.admin_id  is not null
			or NEW.locked_until  is not null
			or (NEW.inviter_id is not null and NEW.invited is null)
			or NEW.slug  is not null then
				raise exception 'id %: on insert null is mandatory for email, email_verify_until, email_verified, old_login, pw_hash, pw_reset_hash,
				pw_reset_until, account_hash, account_until, admin_id, locked_until, inviter_id if not invited, slug', NEW.member_id;
			end if;
			-- if invited is not null check if the inviter_id is that of an superadmin
			if NEW.invited is not null
			and (select admin_status is distinct from 'superadmin'::admin_status from members where member_id = NEW.inviter_id) then
				raise exception 'id %: the inviter_id (%) of this invited admin_only-to-be is not the id of a superadmin',
				NEW.member_id, NEW.inviter_id
				using column = 'inviter_id', table = TG_TABLE_NAME, hint = 'inviter_id no superadmin';
			end if;
			-- check new email_tobe is not within email
			if NEW.email_tobe is not null
			and exists (select from members where email = NEW.email_tobe) then
				raise exception 'id %: email_tobe exists in column email', NEW.member_id
				using column = 'email_tobe', table = TG_TABLE_NAME, hint = 'email_tobe taken';
			end if;
			-- set email_verify_until - must be set by trigger if email_verify_hash is set
			-- if invited, take invite_verify, else email_verify
			if NEW.invited is null then
				interval_type := 'email_verify';
			else
				interval_type := 'invite_verify';
			end if;
			NEW.email_verify_until := current_timestamp
									+ (select interval from max_catalog where type = interval_type);
			RETURN NEW;
		-- DELETE
		when 'DELETE' then -- delete only
			-- insert to table log
			insert into log (member_id, action, reason, actor, display_name, web_link, member_status, admin_status,
				inviter_id, admin_id, created, approved, member_since, email, email_tobe, first_name, last_name,
				nickname, special_gender, gender_explain, join_motive, leave_motive, subscribe_ml, workfields, comment)
			select 
				OLD.member_id, 
				'delete row', 
				'APP/manual', 
				'update_members trigger', 
				coalesce(
					(select name from names
						where member_id = OLD.member_id
						and   name_type = 'display_name'::name_type
					), OLD.display_name_tobe
				)  as display_name,
				(select web_link from names
					where member_id = OLD.member_id
					and name_type = 'link'::name_type and rank = 1) as web_link,
				OLD.member_status, 
				OLD.admin_status, 
				OLD.inviter_id,
				OLD.admin_id,
				OLD.created, 
				OLD.approved, 
				OLD.member_since, 
				OLD.email, 
				OLD.email_tobe,
				OLD.first_name, 
				OLD.last_name, 
				OLD.nickname,
				OLD.special_gender,
				OLD.gender_explain,
				OLD.join_motive,
				OLD.leave_motive,
				OLD.subscribe_ml,
				(select array_agg(c.name order by c.rank)
					from fieldsgenres_conn c join fieldsgenres_v v using(name)
					where c.member_id = OLD.member_id and v.path[1] = 'work field'
				) as workfields,
				OLD.comment;
			RETURN OLD;
	end case;
end $$;


--
-- Name: FUNCTION update_members(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.update_members() IS 'trigger function to check constraints involving the members table and other tables. makes automatic updates on fields in members table and inserts to other tables.
- watches gdpr_consent: no updates without gdpr_consent. 1 exception: a superadmin chooses to change data of a legacy member.
	Then the app starts a transaction of 2 updates: 1) all the superadmins updates of that legacy member + (automatically by the app) gdpr_consent = true; 2) update the legacy member gdpr_consent = false; 
- automatic updates
	if anything changed, except admin_id and locked_until: last_updated is set to current_timestamp;
	on update of member_status: approved, member_since, account_hash, account_until;
	on update of email_verified: email, email_tobe, email_verify_hash, email_verify_until;
	on update of email_verify_hash/pw_reset_hash/account_hash: email_verify_until/pw_reset_until/account_until ;
	on update of year_deceased: member_status and admin_status -> if the deceased member had an admin_status, see on update of admin_status; 
	on update of admin_status: if set to null, all admin_id''s of this admin are set to null as well;
	on update of admin_id: if admin_id is set, locked_until is set to current_timestamp + the locked interval from max_catalog; if admin_id is set to null, locked_until is set to null
- automatic inserts to other tables:
	on update of slug into hist_attributes,
	on update of member_status to member into ml_requests if subscribe_ml is set (does not apply to member_status admin_only),
	on approval and on delete into log: fields are member_id, action = ''delete row'', reason, actor, display_name, web_link, member_status, admin_status, inviter_id, admin_id (set if app updated it before delete), created, approved, member_since, email, email_tobe, first_name, last_name, nickname, special_gender, gender_explain, join_motive, leave_motive, subscribe_ml, workfields, comment';


--
-- Name: update_podcast_embed(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.update_podcast_embed() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
/* to be called after insert/delete/update on table podcast_embed */
declare
	old_fld text;
	new_fld text;
	old_link text;
	new_link text;
	podcasts_fld text;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE, DELETE}') or TG_TABLE_NAME <> 'podcast_embed'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcast_embed is supposed to be called after insert/update/delete on table podcast_embed';
	elsif -- nothing to do if a trigger/referential constraint updates/inserts/deletes on table podcast_embed
		-- in the case of an update in podcasts followed by an update of podcasts.number in the same transaction
		-- the setting "custom.triggered_by_podcasts" is false and the cascade would be prevented -> DELETE/UPDATE need special handling
		current_setting('custom.triggered_by_podcasts', true) = 'true'
		or (TG_OP = 'DELETE' and not exists (select from podcasts where number = OLD.number and is_special = OLD.is_special))
	    or (TG_OP = 'UPDATE' and (NEW.number, NEW.is_special) is distinct from (OLD.number, OLD.is_special)
	        and not exists (select from podcasts where number = OLD.number and is_special = OLD.is_special)) then
		return null;	-- default for after triggers
	end if;
	-- throw error for not triggered insert/delete or update other than desc_link or track_link or comment_link
	if TG_OP = any('{INSERT, DELETE}') then
		raise exception 'insert/delete on podcast_embed can only be done by trigger or referential constraint';
	elsif NEW.number <> OLD.number or NEW.is_special <> OLD.is_special or NEW.cnt <> OLD.cnt then	
		raise exception 'update on podcast_embed is only allowed for desc_link or track_link or comment_link if the old value is not null';
	end if;
	-- set old_field and old_link - only old_link may be updated (there is only one link allowed)
	if OLD.desc_link is not null then
		old_fld := 'desc_link';
		old_link := OLD.desc_link;
		podcasts_fld := 'description';
	elsif OLD.track_link is not null then
		old_fld := 'track_link';
		old_link := OLD.track_link;
		podcasts_fld := 'tracklist';
	elsif OLD.comment_link is not null then
		old_fld := 'comment_link';
		old_link := OLD.comment_link;
		podcasts_fld := 'comment';
	end if;
	-- set new_field and new_link
	if NEW.desc_link is not null then
		new_fld := 'desc_link';
		new_link := NEW.desc_link;
	elsif NEW.track_link is not null then
		new_fld := 'track_link';
		new_link := NEW.track_link;
	elsif NEW.comment_link is not null then
		new_fld := 'comment_link';
		new_link := NEW.comment_link;
	end if;
	-- raise exception if old_fld <> new_fld
	if old_fld <> new_fld then
		raise exception 'update on a link in podcast_embed is only allowed where the old link field (%) is not null. update on % not possible',
			old_fld, new_fld;
	end if;
	-- return if old_link = new_link
	if old_link = new_link then
		return null;	-- default for after triggers
	end if;
	-- add the configuration setting triggered_by_podcast_embed to inform the after trigger update_podcasts()
	-- -> the 3rd parameter true scope-limits this setting to the current transaction only. the dot is mandatory
	PERFORM set_config('custom.triggered_by_podcast_embed', 'true', true);
	-- update all occurrencies of old_link with new_link in the podcasts_fld
	-- two replacements are done, see function replace_embed_link
	case podcasts_fld
		when 'description' then
			update podcasts set description = replace_embed_link(description, old_link, new_link)
			where number = NEW.number and is_special = NEW.is_special;
		when 'tracklist' then
			-- convert the tracklist array to a string, replace the link and convert back to array and update
			update podcasts set tracklist = 
				string_to_array(
					replace_embed_link(array_to_string(tracklist, delim), old_link, new_link),
					delim)
			where number = NEW.number and is_special = NEW.is_special;
		when 'comment' then
			update podcasts set comment = replace_embed_link(comment, old_link, new_link)
			where number = NEW.number and is_special = NEW.is_special;
	end case;
	-- disable the config setting to prevent delete/insert on podcast_embed outside this trigger if an outer transaction exists
	PERFORM set_config('custom.triggered_by_podcast_embed', 'false', true);
	return null;	-- default for after triggers
end$$;


--
-- Name: FUNCTION update_podcast_embed(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.update_podcast_embed() IS 'to be called after update/insert/delete on table podcast_embed.
sets the configuration setting "custom.triggered_by_podcast_embed" to inform the trigger function update_podcasts() that the update is a triggered one.
allows and does not act on triggered update/insert/delete (by reading the configuration setting "custom.triggered_by_podcasts")
prevents not triggered update/insert/delete except the update of a podcast_embed.desc_link/track_link/comment_link
if the update is not done by a trigger, all instances of this link in the respective field of table podcast (description/tracklist/comment) are updated as well.
two updates are done -> see function replace_embed_link()
such an update is e.g. done as the result of a link check (where the link is to replace), during the linkcheck process';


--
-- Name: update_podcasts(); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.update_podcasts() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
/* to be called after insert/update/delete on podcasts
	updates table podcast_embed unless trigger function update_podcast_embed() does the update */
declare
	comp_rec record;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE, DELETE}') or TG_TABLE_NAME <> 'podcasts'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcasts is supposed to be called after insert/update/delete on table podcasts';
	elsif TG_OP = 'UPDATE' and current_setting('custom.triggered_by_podcast_embed', true) = 'true' then
		-- nothing to do if trigger function update_podcast_embed() updates description/tracklist/comment and nothing else
		comp_rec := OLD;
		comp_rec.description := NEW.description;
		comp_rec.tracklist := NEW.tracklist;
		comp_rec.comment := NEW.comment;
		if comp_rec is distinct from NEW then
			raise exception 'trigger function update_podcast_embed may only update the fields description/tracklist/comment, no other fields';
		end if;
		return null;	-- default for after triggers
	elsif current_setting('custom.triggered_by_podcast_embed', true) = 'true' then
		raise exception 'trigger function update_podcast_embed is not supposed to insert into table podcasts';
	end if;
	-- the normal case: a user updates an existing podcast or adds a new one
	--
	-- inform update_podcast_embed that these updates (delete/insert) are triggered by update_podcasts()
	-- -> the 3rd parameter true scope-limits this setting to the current transaction only. the dot is mandatory
	PERFORM set_config('custom.triggered_by_podcasts', 'true', true);	
	-- -> insert is not handled seperately, so on insert OLD can be null
	if NEW.description is distinct from OLD.description then -- NEW.description is not null
		if TG_OP = 'UPDATE' then
			delete from podcast_embed
			where number = NEW.number and is_special = NEW.is_special and desc_link is not null;
		end if;
		insert into podcast_embed (number, is_special, desc_link, cnt)
		select NEW.number, NEW.is_special, ret_link, ret_cnt
		from get_embed_links(NEW.description);
	end if;
	if NEW.tracklist is distinct from OLD.tracklist then	-- NEW.tracklist is not null
		if TG_OP = 'UPDATE' then
			delete from podcast_embed 
			where number = NEW.number and is_special = NEW.is_special and track_link is not null;
		end if;
		insert into podcast_embed (number, is_special, track_link, cnt)
		select NEW.number, NEW.is_special, ret_link, ret_cnt
		from get_embed_links(array_to_string(NEW.tracklist, delim));
	end if;
	if NEW.comment is distinct from OLD.comment then	-- NEW.comment can be null
		if TG_OP = 'UPDATE' then
			delete from podcast_embed 
			where number = NEW.number and is_special = NEW.is_special and comment_link is not null;
		end if;
		if  NEW.comment is not null then
			insert into podcast_embed (number, is_special, comment_link, cnt)
			select NEW.number, NEW.is_special, ret_link, ret_cnt
			from get_embed_links(NEW.comment);
		end if;
	end if;
	-- disable the config setting to prevent delete/insert on podcast_embed outside this trigger if an outer transaction exists
	PERFORM set_config('custom.triggered_by_podcasts', 'false', true);	
	return null;	-- default for after triggers
end$$;


--
-- Name: FUNCTION update_podcasts(); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.update_podcasts() IS 'to be called after insert/update/delete on table podcasts.
updates table podcast_embed unless trigger function update_podcast_embed() does the update.
to know if the update is done by update_podcast_embed(), a configuration setting set by update_podcast_embed() is read.
such an update happens if a link is updated in table podcast_embed - then the trigger update_podcast_embed updates table podcasts.';


--
-- Name: update_settings(integer, text, text, anyarray); Type: PROCEDURE; Schema: fp_admin; Owner: -
--

CREATE PROCEDURE fp_admin.update_settings(IN p_id integer, IN p_table text, IN p_type text, IN p_arr anyarray)
    LANGUAGE plpgsql
    AS $$
declare
	p_arr_type constant regtype := pg_typeof(p_arr);
	p_arr_cnt constant int := array_length(p_arr, 1);
	del_arr p_arr%type; -- array to delete all records for p_id, p_table, p_type - set later to empty array
	old_arr p_arr%type;
	min_rank int;
	err_list text;
	rank_add int := 0;
	slug_rec record;
	old_slug text;
	upd_interval interval;
	hist_timestamp timestamp with time zone;
	err_max smallint;
	old_display_name text;
	err_cnt int;
	err_name text;
	err_link text;
	err_geo_id int;
begin
	/* check parameter p_id */
	if not exists (select from members where member_id = p_id) then
		raise exception 'member_id % does not exist', p_id;
	end if;
	/* check parameter p_table */
	if p_table not in ('names', 'fieldsgenres_conn', 'geo_conn') then
		raise exception 'only the tables names, fieldsgenres_conn, geo_conn are supported (member_id %)', p_id;
	end if;
	/* check parameter p_type */
	case p_table
		when 'names' then
			if p_type not in ('display_name', 'alias', 'band', 'affiliation', 'booking_contact', 'link') then
				raise exception 'wrong type % for table % (member_id %)', p_type, p_table, p_id;
			end if;
			del_arr := array[]::text[];
		when 'fieldsgenres_conn' then
			if p_type not in ('work field', 'music genre') then
				raise exception 'wrong type % for table % (member_id %)', p_type, p_table, p_id;
			end if;
			del_arr := array[]::text[];
		when 'geo_conn' then
			if p_type <> 'all' then
				raise exception 'wrong type % for table %, only ''all'' allowed (member_id %)', p_type, p_table, p_id;
			end if;
	end case;
	/* check parameter p_arr
		and set del_arr - empty array of the current data type */
	if p_table = 'geo_conn' then
		if p_arr_type <> pg_typeof(null::integer[]) then
			raise exception 'wrong array data type % for table %, only ''integer[]'' allowed (member_id %)', p_arr_type, p_table, p_id;
		else
			del_arr := array[]::integer[];
		end if;		
	else
		if p_arr_type <> pg_typeof(null::text[]) then
			raise exception 'wrong array data type % for table %, only ''text[]'' allowed (member_id %)', p_arr_type, p_table, p_id;
		else
			del_arr := array[]::text[];
		end if;		
	end if;
	/* check parameter p_arr if it has data -> if it is the del_arr, just delete (checks are done by trigger function max_watch) */
	if p_arr <> del_arr then
		/* return error for wrong array dimensions */
		if array_length(p_arr, 1) is null then
			raise exception 'array % for table % type % must not be empty (member_id %)', p_arr, p_table, p_type, p_id;
		elsif p_table = 'names' and p_type = any('{booking_contact, affiliation}') then
			if array_ndims(p_arr) <> 2 then
				raise exception 'array for booking_contact % needs 2 dimensions (member_id %)', p_arr, p_id;
			elsif p_type = 'booking_contact' and (array_length(p_arr, 2) is null or array_length(p_arr, 2) <> 5) then
				raise exception 'array for booking_contact % needs 5 values in dimensions 2 (member_id %)', p_arr, p_id;
			elsif p_type = 'affiliation' and (array_length(p_arr, 2) is null or array_length(p_arr, 2) <> 2) then
				raise exception 'array for affiliation % needs 2 values in dimensions 2 (member_id %)', p_arr, p_id;
			end if;
		elsif array_ndims(p_arr) <> 1 then
			raise exception 'array % for table % type % needs only 1 dimension (member_id %)', p_arr, p_table, p_type, p_id;
		end if;
		/* return error for table fieldsgenres_conn if the provided values don't match the provided type */
		if p_table = 'fieldsgenres_conn' then
			err_list := null;
			select string_agg(name, ', ') into err_list
			from unnest(p_arr) x (name)
			where not exists (select from fieldsgenres_v v where v.name = x.name and v.path[1] = p_type);
			if err_list is not null then
				raise exception 'the provided name(s) % are/is not of type % (member_id %)', err_list, p_type, p_id;
			end if;
		end if;
	end if;
	/* do the work
	-------------- */
	/* delete all and return */
	if p_arr = del_arr then
		/* delete - maybe there is nothing to delete, but this is cheeper than reading old values first */
		case p_table
			when 'names' then
				delete from names
				where member_id = p_id and name_type = p_type::name_type;
			when 'fieldsgenres_conn' then
				delete from fieldsgenres_conn c
				using fieldsgenres_v v
				where member_id = p_id
				and c.name = v.name
				and v.path[1] = p_type;
			when 'geo_conn' then
				delete from fp_admin.geo_conn
				where member_id = p_id; -- will probably crash because currently 1 entry is mandatory
		end case;
		return;
	end if;
	/* update/insert - read old values into old_arr */
	case p_table
		when 'names' then
			case p_type
				when 'booking_contact' then
					select array_agg(array[name, web_link, email, phone, region_project] order by rank) into old_arr
					from names where member_id = p_id and name_type = p_type::name_type;
				when 'affiliation' then
					select array_agg(array[name, web_link] order by rank) into old_arr
					from names where member_id = p_id and name_type = p_type::name_type;
				when 'link' then
					select array_agg(web_link order by rank) into old_arr
					from names where member_id = p_id and name_type = p_type::name_type;
				else
					select array_agg(name order by rank) into old_arr
					from names where member_id = p_id and name_type = p_type::name_type;
			end case;
		when 'fieldsgenres_conn' then
			select array_agg(c.name order by c.rank) into old_arr
			from fieldsgenres_conn c
			join fieldsgenres_v v using(name)
			where c.member_id = p_id and v.path[1] = p_type;
		when 'geo_conn' then
			select array_agg(geo_id order by rank) into old_arr
			from geo_conn
			where member_id = p_id;
	end case;
	/* update/insert - return if nothing changed */
	if p_arr = old_arr then		-- if old_arr is null, this evaluates to false
		return;
	end if;
	/* update if old values exist
		-> cannot upsert new values (insert with on conflict update clause) because of max_watch before trigger */
	if old_arr is not null then
		/*	1) delete old records except one
			2) update the remaining record with the first p_arr item
			3) remove item(s) from p_arr: for display_name all items, all others first item - to prepare for insert
			4) set rank_add to 1 for insert */
		case p_table
			when 'names' then
				-- delete
				select min(rank) into min_rank
				from names
				where member_id = p_id and name_type = p_type::name_type;
				delete from names
				where member_id = p_id and name_type = p_type::name_type
				and rank > min_rank;
				-- rank is part of primary key -> set rank of remaining record to 1
				if min_rank > 1 then
					update names set rank = 1
					where member_id = p_id and name_type = p_type::name_type;
				end if;
				-- update
				case p_type
					when 'booking_contact' then
						update names set (name, web_link, email, phone, region_project) =
							(p_arr[1][1], p_arr[1][2], p_arr[1][3], p_arr[1][4], p_arr[1][5])
						where member_id = p_id and name_type = p_type::name_type and rank = 1;
					when 'affiliation' then
						update names set (name, web_link) =
							(p_arr[1][1], p_arr[1][2])
						where member_id = p_id and name_type = p_type::name_type and rank = 1;
					when 'link' then
						update names set web_link = p_arr[1]
						where member_id = p_id and name_type = p_type::name_type and rank = 1;
					else
						update names set name = p_arr[1]
						where member_id = p_id and name_type = p_type::name_type and rank = 1;
				end case;
			when 'fieldsgenres_conn' then
				-- delete
				-- rank is not part of key -> just delete all names from old_arr except the first element
				delete from fieldsgenres_conn
				where member_id = p_id
				and name in (select unnest(array_remove(old_arr, old_arr[1])));
				-- update
				update fieldsgenres_conn set name = p_arr[1], rank = 1
				where member_id = p_id and name = old_arr[1];  -- names of the other p_type are not affected
			when 'geo_conn' then
				-- delete
				-- rank is not part of key -> delete all names from old_arr except the first element
				delete from geo_conn
				where member_id = p_id
				and geo_id in (select unnest(array_remove(old_arr, old_arr[1])));
				-- update
				update geo_conn set geo_id = p_arr[1], rank = 1
				where member_id = p_id; -- only 1 record can exist at this time before insert
		end case;	
		-- remove first item from p_arr
		p_arr := p_arr[2:]; -- this may result in an empty array {} which is not null, but it's length is null
		-- set rank_add to 1 for insert
		rank_add := 1;
	end if;
	/* return if length of p_arr is now null (after possible remove of the first item) */
	if array_length(p_arr, 1) is null then
		return;
	end if;
	/* insert p_arr (possibly reduced of it's first item) */
	case p_table
		when 'names' then
			case p_type
				when 'booking_contact' then
					insert into names (member_id, name_type, name, web_link, email, phone, region_project, rank)
					select p_id as member_id, p_type::name_type as name_type, 
						x.name, x.web_link, x.email, x.phone, x.region_project, x.rank + rank_add
					from unnest(p_arr[:][1:1], p_arr[:][2:2], p_arr[:][3:3], p_arr[:][4:4], p_arr[:][5:5]) 
						with ordinality x (name, web_link, email, phone, region_project, rank);
				when 'affiliation' then
					insert into names (member_id, name_type, name, web_link, rank)
					select p_id as member_id, p_type::name_type as name_type, 
						x.name, x.web_link, x.rank + rank_add
					from unnest(p_arr[:][1:1], p_arr[:][2:2]) 
						with ordinality x (name, web_link, rank);
				when 'link' then
					insert into names (member_id, name_type, web_link, rank)
					select p_id as member_id, p_type::name_type as name_type, x.web_link, x.rank + rank_add
					from unnest(p_arr) with ordinality x (web_link, rank);
				else
					insert into names (member_id, name_type, name, rank)
					select p_id as member_id, p_type::name_type as name_type, x.name, x.rank + rank_add
					from unnest(p_arr) with ordinality x (name, rank);
			end case;
		when 'fieldsgenres_conn' then
			insert into fieldsgenres_conn (member_id, name, rank)
			select p_id as member_id, x.name, x.rank + rank_add
			from unnest(p_arr) with ordinality x (name, rank);
		when 'geo_conn' then
			insert into geo_conn (member_id, geo_id, rank)
			select p_id as member_id, x.geo_id, x.rank + rank_add
			from unnest(p_arr) with ordinality x (geo_id, rank);
	end case;
end $$;


--
-- Name: PROCEDURE update_settings(IN p_id integer, IN p_table text, IN p_type text, IN p_arr anyarray); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON PROCEDURE fp_admin.update_settings(IN p_id integer, IN p_table text, IN p_type text, IN p_arr anyarray) IS 'procedure to update the settings for display_name, alias, band, affiliation, booking_contact, link, work field, music genre, location.
mandatory parameters:
1) p_id int - the member_id
2) p_table text - names|fieldsgenres_conn|geo_conn
3) p_type text - different types per p_table, from max_catalog.type
	a) names - display_name, alias, band, affiliation, booking_contact, link
	b) fieldsgenres_conn - work field, music genre
	c) geo_conn - all
4) p_arr anyarray - an array of the new values for the given table and type. posible values are
	a) delete: empty array of the respective data type: table geo_conn array[]::integer[], all other array[]::text[]
	b) insert/update names, display_name: array[display_name]
	c) insert/update/delete names, booking_contact: array[[name1, web_link1, email1, phone1, region_project1],[name2, ...], ...]
		-> the array for booking_contact contains sub-arrays where each must have 5 items. these items may contain null values.
	d) insert/update/delete names, affiliation: array[[name1, web_link1],[name2, web_link2], ...]
		-> the array for affiliation contains sub-arrays where each must have 2 items, name and web_link. the web_link may be null.
	e) insert/update/delete names, link: array[web_link1, web_link2, ...]
	f) insert/update/delete names, any other type: array[name1, name2, ...]
	g) insert/update/delete fieldsgenres_conn, both types: array[name1, name2, ...]
	h) insert/update geo_conn, all: array[geo_id1, geo_id2, ...]
checks: IN parameters must meet the description above. names in p_arr for types "work field" and "music genre" must match the type
invocation: call update_settings(p_id, p_table, p_type, p_arr);';


--
-- Name: urldecode(text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.urldecode(url text) RETURNS text
    LANGUAGE plpgsql IMMUTABLE STRICT
    AS $_$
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
		/* percent decoding constants and variables */
		-- regex for caseinsensitive match of relevant %encodings, leaving %encondings of [%?#[]!$&''()*+,;=:@/] untouched
		hexchar_rx constant text := '%(?!(25|3F|23|5B|5D|21|24|26|27|28|29|2A|2B|2C|3B|3D|3A|40|2F))[A-F0-9]{2}';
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
				if oldi = 0 then -- firsttime, the very first delta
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
		-- percent decode rest
		-- initial logic see https://www.postgresql.org/message-id/B6F6FD62F2624C4C9916AC0175D56D880CE1C118@jenmbs01.ad.intershop.net
		-- the characters [%?#[]!$&''()*+,;=:@/] are not decoded, as they might be part of path/query/fragment data and not used as delimiters
		-- decode just if there is anything to decode -> match caseinsensitive. if rest is null the condition is null = not true
		if rest ~* hexchar_rx then
			rest := string_agg(concat(plain, convert_from(decode(replace(encoded[1], '%', ''), 'hex'), 'utf8')), '')
					from regexp_split_to_table(rest, ('(' || hexchar_rx || ')+'), 'i') with ordinality x (plain, ord)
					left join regexp_matches(rest, ('(?:' || hexchar_rx || ')+'), 'gi') with ordinality y (encoded, ord)
					using (ord);
		end if;
		-- return result
		return concat(prot, array_to_string(labels, '.'), port, rest);
	end;
$_$;


--
-- Name: FUNCTION urldecode(url text); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.urldecode(url text) IS 'function to decode a http(s) url. the url must not have a user/password part followed by @. There are 2 different decodings:
1) for the domain part: punycode decoding - see RFC 3492
	each domain label is decoded seperately. if a label starts with xn-- it''s decoded, else it stays untouched
2) for the path-, query- and fragment part: percent decoding
	some reserved characters are not %-decoded, because they might be used as data within the path/query/fragment part.
	these characters are %?#[]!$&''()*+,;=:@/ - as delimiters they are valid as is, as part of data they must be %decoded.
The decoded form should be used to display the url in db queries and in the app.
invoke: select urldecode(''https://xn--rksmrgs-5wao1o.se/the-sm%C3%B6rg%C3%A5s-we-want%F0%9F%98%9C'');
	-> https://räksmörgås.se/the-smörgås-we-want😜  (after punycode- and percent decoding)';


--
-- Name: urlencode(text); Type: FUNCTION; Schema: fp_admin; Owner: -
--

CREATE FUNCTION fp_admin.urlencode(url text) RETURNS text
    LANGUAGE plpgsql IMMUTABLE STRICT
    AS $_$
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
$_$;


--
-- Name: FUNCTION urlencode(url text); Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON FUNCTION fp_admin.urlencode(url text) IS 'function to encode a http(s) url. the url must not have a user/password part followed by @. There are 2 different encodings:
1) for the domain part: punycode encoding - see RFC 3492
	each domain label is encoded seperately. if a label contains non-ascii character(s) it''s encoded, else it stays untouched
	RFC 3492 requires ''nameprep'' before encoding a label. The 2 steps before encoding - see RFC 5891 - are done in this function:
		a) lower case
		b) NFKC normalization (Unicode Normalization Form KC - Compatibility Decomposition, followed by Canonical Composition)
	after nameprep the encoding is done as specified in RFC 3492
2) for the path-, query- and fragment part: percent encoding - see RFC 3986
	all characters which do not belong to the allowed set of characters are percent encoded.
	which characters are allowed see RFC 3986:
		unreserved, sub-delims, from the gen-delims :, /, ?, #, @ and percent encoded characters
	regex for allowed characters explained:
	-- a non-capturing group of one or more
	(?:
		-- consiting of the characters -, a-z, A-Z, 0-9, _, ~, ., !, $, &, '', (, ), *, +, comma, ;, =, :, @, /, ?, # 
		[-a-zA-Z0-9_~.!$&''()*+,;=:@/?#]
		-- or a percent sign followed by a lookahead of two hex digits (= a percent sign only if followed by the 2 hex digits)
		|%(?=[a-fA-F0-9]{2})
	)+
The encoded form can be used to eventually check a decoded url, to encode before sending - if required - or just for info.
invoke: select urlencode(''https://räksmörgås.se/the-smörgås-we-want😜'');
	-> https://xn--rksmrgs-5wao1o.se/the-sm%C3%B6rg%C3%A5s-we-want%F0%9F%98%9C  (after punycode- and percent encoding)';


--
-- Name: distance(double precision, double precision, double precision, double precision); Type: FUNCTION; Schema: geo; Owner: -
--

CREATE FUNCTION geo.distance(lat1_deg double precision, lon1_deg double precision, lat2_deg double precision, lon2_deg double precision) RETURNS numeric
    LANGUAGE plpgsql
    AS $$
declare
	-- Earth’s mean radius in km for WGS84 spherical approximation
	R constant double precision := 6371;
	-- convert degrees to radians
	lat1_rad double precision := radians(lat1_deg);
	lon1_rad double precision := radians(lon1_deg);
	lat2_rad double precision := radians(lat2_deg);
	lon2_rad double precision := radians(lon2_deg);
	-- differences in coordinates
	delta_lat double precision := lat2_rad - lat1_rad;
	delta_lon double precision := lon2_rad - lon1_rad;
	-- haversine variables
	a double precision;
	c double precision;
	distance numeric(8, 3);
begin
	-- calculate
	a := sin(delta_lat / 2) ^ 2 + cos(lat1_rad) * cos(lat2_rad) * sin(delta_lon / 2) ^ 2;
    c := 2 * atan2(|/ a, |/ (1 - a));
    distance := R * c;
    return distance;
end $$;


--
-- Name: FUNCTION distance(lat1_deg double precision, lon1_deg double precision, lat2_deg double precision, lon2_deg double precision); Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON FUNCTION geo.distance(lat1_deg double precision, lon1_deg double precision, lat2_deg double precision, lon2_deg double precision) IS 'Distance between 2 Latitude-Longitude points (WGS84), calculated with Haversine formula 
https://www.w3tutorials.net/blog/calculate-distance-between-two-latitude-longitude-points-haversine-formula
Haversine formula calculates the distance on a sphere, not considering that the earth is flattened on the poles
returns distance in kilometers';


--
-- Name: refresh_altnames_en(); Type: FUNCTION; Schema: geo; Owner: -
--

CREATE FUNCTION geo.refresh_altnames_en() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
		begin refresh materialized view geo.altnames_en;
			/*	-> the trigger itself is per statement, therefore null can be returned */
			return null;
		end $$;


--
-- Name: FUNCTION refresh_altnames_en(); Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON FUNCTION geo.refresh_altnames_en() IS 'refreshs the materialized view altnames_en on any update (insert/update/delete/truncate) of geo data';


--
-- Name: refresh_geo_v(); Type: FUNCTION; Schema: geo; Owner: -
--

CREATE FUNCTION geo.refresh_geo_v() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
		begin refresh materialized view geo.geo_v;
		/*	-> the trigger itself is per statement, therefore null can be returned */
			return null;
		end $$;


--
-- Name: FUNCTION refresh_geo_v(); Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON FUNCTION geo.refresh_geo_v() IS 'refreshs the materialized view geo_v on any update (insert/update/delete/truncate) of geo data';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: bookmarks; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.bookmarks (
    member_id integer NOT NULL,
    bookmark_id integer NOT NULL
);


--
-- Name: TABLE bookmarks; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.bookmarks IS 'A member''s possibility to bookmark another member''s profile in a saved profiles list. The symbol for bookmarking is a heart icon.';


--
-- Name: COLUMN bookmarks.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.bookmarks.member_id IS 'member_id of the member setting a bookmark';


--
-- Name: COLUMN bookmarks.bookmark_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.bookmarks.bookmark_id IS 'member_id of the bookmarked profile';


--
-- Name: categories; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.categories (
    category text NOT NULL,
    cat_title text NOT NULL,
    CONSTRAINT categories_cat_title_check CHECK (((cat_title <> ''::text) AND (cat_title = btrim(cat_title)))),
    CONSTRAINT categories_category_check CHECK (((category <> ''::text) AND (category = btrim(category))))
);


--
-- Name: TABLE categories; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.categories IS 'categories of links -> https://femalepressure.net/links';


--
-- Name: COLUMN categories.category; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.categories.category IS 'the category''s name';


--
-- Name: COLUMN categories.cat_title; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.categories.cat_title IS 'the category''s long name';


--
-- Name: db_deployments; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.db_deployments (
    version text NOT NULL,
    file text NOT NULL,
    checksum text NOT NULL,
    applied_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT db_deployments_checksum_check CHECK ((checksum ~ '^[0-9a-f]{64}$'::text)),
    CONSTRAINT db_deployments_version_check CHECK ((version ~ '^\d{4}-\d{2}-\d{2}_\d{4}$'::text))
);


--
-- Name: TABLE db_deployments; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.db_deployments IS 'technical table to hold meta data of db change scripts and files.sh shell scripts.
A db-deploy run executes the db-script on the prod db (fp_db_p) and, if present in the same version, the files.sh shell script.
If the change script is successful, its record is inserted within the same transaction as the change script is executed.
If a files.sh exists for a deploy, it''s executed after the successful execution of the change script. If successful its record is inserted';


--
-- Name: COLUMN db_deployments.version; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.db_deployments.version IS 'date and time of the script''s hand-over directory on stage, e.g. 2026-11-07_0930 for ~/stage/postgres/2026-11-07_0930/';


--
-- Name: COLUMN db_deployments.file; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.db_deployments.file IS 'file name of the db-script/shellscript in the repo. naming convention is <dir>_script-name, e.g. 2026-11-07_0930_podcast-embed-2.sql or 2026-11-13_1920_files.sh';


--
-- Name: COLUMN db_deployments.checksum; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.db_deployments.checksum IS 'sha256 of the db-script''s/shellscript''s content, in hex; a script whose checksum is here is not run again';


--
-- Name: COLUMN db_deployments.applied_at; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.db_deployments.applied_at IS 'when the deploy applied the db-script or shellscript respectively';


--
-- Name: eventartists; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.eventartists (
    date date NOT NULL,
    event text NOT NULL,
    location text NOT NULL,
    rank smallint NOT NULL,
    artist text NOT NULL,
    delimiter text,
    member_id integer,
    CONSTRAINT eventartists_artist_check CHECK (((artist <> ''::text) AND (artist = btrim(artist))))
);


--
-- Name: TABLE eventartists; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.eventartists IS 'artists of an event';


--
-- Name: COLUMN eventartists.date; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.eventartists.date IS 'part of foreign key from table events';


--
-- Name: COLUMN eventartists.event; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.eventartists.event IS 'part of foreign key from table events';


--
-- Name: COLUMN eventartists.location; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.eventartists.location IS 'part of foreign key from table events';


--
-- Name: COLUMN eventartists.rank; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.eventartists.rank IS 'the artists position in the lineup list';


--
-- Name: COLUMN eventartists.artist; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.eventartists.artist IS 'the artists name at this event, also for members a free text';


--
-- Name: COLUMN eventartists.delimiter; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.eventartists.delimiter IS 'for the lineup list, after the artists name. blanks must be included. maybe null for artists last in list';


--
-- Name: COLUMN eventartists.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.eventartists.member_id IS 'if the artist is a member, her name can be shown as link to her profile';


--
-- Name: events; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.events (
    date date NOT NULL,
    event text NOT NULL,
    location text NOT NULL,
    loc_link fp_admin.link,
    city text,
    info text,
    info_link fp_admin.link,
    start_word text,
    CONSTRAINT events_city_check CHECK ((city = btrim(city))),
    CONSTRAINT events_event_check CHECK (((event <> ''::text) AND (event = btrim(event)))),
    CONSTRAINT events_info_check CHECK ((info = btrim(info))),
    CONSTRAINT events_location_check CHECK (((location <> ''::text) AND (location = btrim(location))))
);


--
-- Name: TABLE events; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.events IS 'data for femalepressure.net/events. maintained by (super)admin. lineup is built with: start_word + artist1 + artist1.delimiter + artist2 + artist2.delimiter ...';


--
-- Name: COLUMN events.date; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.events.date IS 'date when the event happens';


--
-- Name: COLUMN events.event; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.events.event IS 'the event''s name - mostly female:pressure';


--
-- Name: COLUMN events.location; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.events.location IS 'location of the event - can be an online location';


--
-- Name: COLUMN events.loc_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.events.loc_link IS 'an url related to the location';


--
-- Name: COLUMN events.city; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.events.city IS 'the city where the event happens - if not online';


--
-- Name: COLUMN events.info; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.events.info IS 'further info about the event';


--
-- Name: COLUMN events.info_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.events.info_link IS 'an url giving further information';


--
-- Name: COLUMN events.start_word; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.events.start_word IS 'phrase at the beginning of the lineup, without trailing blanks - this blank is inserted in the query';


--
-- Name: fieldsgenres; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.fieldsgenres (
    name text NOT NULL,
    parent text,
    connectable boolean DEFAULT true NOT NULL,
    CONSTRAINT fieldsgenres_name_check CHECK (((name <> ''::text) AND (name = btrim(name))))
);


--
-- Name: TABLE fieldsgenres; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.fieldsgenres IS 'base table for work fields and music genres -> to select see view fieldsgenres_v';


--
-- Name: COLUMN fieldsgenres.name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres.name IS 'the name in the hierarchy of work fields and music genres';


--
-- Name: COLUMN fieldsgenres.parent; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres.parent IS 'parent name - name of the next higher level in the hierarchy. null for root entries, e.g. work field';


--
-- Name: COLUMN fieldsgenres.connectable; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres.connectable IS 'can a member be connected to this entry (work field or music genre)?';


--
-- Name: fieldsgenres_conn; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.fieldsgenres_conn (
    member_id integer NOT NULL,
    name text NOT NULL,
    rank smallint NOT NULL,
    comment text
);


--
-- Name: TABLE fieldsgenres_conn; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.fieldsgenres_conn IS 'the member''s selected work fields and music genres';


--
-- Name: COLUMN fieldsgenres_conn.rank; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres_conn.rank IS 'for sorting. starts with 1 per member and workfield/musicgenre (set by procedure update_settings)';


--
-- Name: COLUMN fieldsgenres_conn.comment; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres_conn.comment IS 'optional the member''s comment';


--
-- Name: fieldsgenres_v; Type: MATERIALIZED VIEW; Schema: fp_admin; Owner: -
--

CREATE MATERIALIZED VIEW fp_admin.fieldsgenres_v AS
 WITH RECURSIVE fieldsgenres_r AS (
         SELECT s.name,
            s.parent,
            s.connectable,
            ARRAY[s.name] AS path
           FROM fp_admin.fieldsgenres s
          WHERE (s.parent IS NULL)
        UNION ALL
         SELECT s.name,
            s.parent,
            s.connectable,
            array_append(r.path, s.name) AS array_append
           FROM (fieldsgenres_r r
             JOIN fp_admin.fieldsgenres s ON ((s.parent = r.name)))
        )
 SELECT fieldsgenres_r.name,
    fieldsgenres_r.parent,
    fieldsgenres_r.connectable,
    fieldsgenres_r.path
   FROM fieldsgenres_r
  WITH NO DATA;


--
-- Name: MATERIALIZED VIEW fieldsgenres_v; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON MATERIALIZED VIEW fp_admin.fieldsgenres_v IS 'view on base table for work fields and music genres, including the hierarchy path';


--
-- Name: COLUMN fieldsgenres_v.name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres_v.name IS 'the name in the hierarchy of work fields and music genres';


--
-- Name: COLUMN fieldsgenres_v.parent; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres_v.parent IS 'parent name - name of the next higher level in the hierarchy. null for root entries, e.g. work field';


--
-- Name: COLUMN fieldsgenres_v.connectable; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres_v.connectable IS 'can a member be connected to this entry (work field or music genre)?';


--
-- Name: COLUMN fieldsgenres_v.path; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.fieldsgenres_v.path IS 'array of parents - the hierarchy chain of this entry''s parents. array_length(path, 1) gives back the hierarchy level';


--
-- Name: geo_conn; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.geo_conn (
    member_id integer NOT NULL,
    geo_id integer NOT NULL,
    rank smallint NOT NULL,
    comment text
);


--
-- Name: TABLE geo_conn; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.geo_conn IS 'the member''s connected geo_id, e.g. city, island, populated place';


--
-- Name: COLUMN geo_conn.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.geo_conn.member_id IS 'id of the member to whom the location is connected';


--
-- Name: COLUMN geo_conn.geo_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.geo_conn.geo_id IS 'the connected location. references table geo.geo, used for the referenced data in materialized view geo_v';


--
-- Name: COLUMN geo_conn.rank; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.geo_conn.rank IS 'for sort. normally set by app via procedure update_settings. not part of the primary key';


--
-- Name: COLUMN geo_conn.comment; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.geo_conn.comment IS 'for optional future possibility that a member can comment on it''s location';


--
-- Name: hist_attributes; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.hist_attributes (
    member_id integer NOT NULL,
    attribute text NOT NULL,
    created timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    value text NOT NULL,
    value_arr text[]
);


--
-- Name: TABLE hist_attributes; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.hist_attributes IS 'history table for attributes defined in hist_catalog';


--
-- Name: COLUMN hist_attributes.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_attributes.member_id IS 'the members.member_id - all history records refer to a member';


--
-- Name: COLUMN hist_attributes.attribute; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_attributes.attribute IS 'refers to hist_catalog.attribute, the name of the attribute / field whose history is stored';


--
-- Name: COLUMN hist_attributes.created; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_attributes.created IS 'timestamp when the insert of the record took place - default is the current timestamp, but differently for legacy members (members from before the relaunch of femalepressure.net on 2026-11-03)';


--
-- Name: COLUMN hist_attributes.value; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_attributes.value IS 'the attribute''s value, as text. if value is stored as text array, the array values concatenated with '' | ''';


--
-- Name: COLUMN hist_attributes.value_arr; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_attributes.value_arr IS 'the attribute''s value, as text array - null if value is stored as simple text';


--
-- Name: hist_catalog; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.hist_catalog (
    attribute text NOT NULL,
    table_name text NOT NULL,
    value_field text NOT NULL,
    where_clause text,
    comment text,
    CONSTRAINT hist_catalog_attribute_check CHECK (((attribute <> ''::text) AND (attribute = fp_admin.lt_unaccent(attribute)))),
    CONSTRAINT hist_catalog_table_name_check CHECK (((table_name <> ''::text) AND (table_name = fp_admin.lt_unaccent(table_name)))),
    CONSTRAINT hist_catalog_value_field_check CHECK (((value_field <> ''::text) AND (value_field = fp_admin.lt_unaccent(value_field))))
);


--
-- Name: TABLE hist_catalog; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.hist_catalog IS 'defines the attributes / fields whose values can be historized in table hist_attributes';


--
-- Name: COLUMN hist_catalog.attribute; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_catalog.attribute IS 'the unique name of the attribute, referenced in hist_attributes, e.g. slug, display_name';


--
-- Name: COLUMN hist_catalog.table_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_catalog.table_name IS 'the table where the attribute comes from';


--
-- Name: COLUMN hist_catalog.value_field; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_catalog.value_field IS 'the field containing the historized value';


--
-- Name: COLUMN hist_catalog.where_clause; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_catalog.where_clause IS 'optional where clause to specify if not all values of the field are historized, eg. name_type = ''display_name''::name_type';


--
-- Name: COLUMN hist_catalog.comment; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.hist_catalog.comment IS 'optional comment, e.g. to explain why this attribute is historized';


--
-- Name: httpcodes; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.httpcodes (
    status smallint NOT NULL,
    msg text NOT NULL,
    description text NOT NULL,
    triggers_retry boolean,
    comment text,
    category smallint GENERATED ALWAYS AS (
CASE
    WHEN (status < 10) THEN (status)::integer
    ELSE (status / 100)
END) STORED NOT NULL,
    admin_msg text
);


--
-- Name: TABLE httpcodes; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.httpcodes IS 'list of important http codes and curl errors (in category 8xx) - to analyse link check results';


--
-- Name: COLUMN httpcodes.status; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.httpcodes.status IS 'the 3 digit http status code or a 1 digit category (first digit of the http code)';


--
-- Name: COLUMN httpcodes.msg; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.httpcodes.msg IS 'the short message';


--
-- Name: COLUMN httpcodes.description; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.httpcodes.description IS 'further explanation of the code';


--
-- Name: COLUMN httpcodes.triggers_retry; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.httpcodes.triggers_retry IS 'a marker for error codes worth being retried';


--
-- Name: COLUMN httpcodes.comment; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.httpcodes.comment IS 'comment, e.g. "retry after the time specified in the retry-after header"';


--
-- Name: COLUMN httpcodes.category; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.httpcodes.category IS 'calculated number of the category the code belongs to - each category is a separate entry';


--
-- Name: COLUMN httpcodes.admin_msg; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.httpcodes.admin_msg IS 'a short explanation for the link check pages: what the code means and what the check does with it';


--
-- Name: legacy_del; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.legacy_del (
    member_id integer NOT NULL,
    created timestamp with time zone NOT NULL,
    member_since timestamp with time zone NOT NULL,
    deleted timestamp with time zone DEFAULT CURRENT_DATE NOT NULL,
    CONSTRAINT legacy_del_check CHECK (((created <= member_since) AND (member_since < deleted)))
);


--
-- Name: TABLE legacy_del; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.legacy_del IS 'table of the deleted legacy members, used for statistics (legacy members: members from before the relaunch of femalepressure.net on 2026-11-03)';


--
-- Name: COLUMN legacy_del.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.legacy_del.member_id IS 'member_ids of the gaps in member_id''s of legacy members';


--
-- Name: COLUMN legacy_del.created; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.legacy_del.created IS 'when the deleted member probably applied to join the fp network. if the application date was unknown then 4 days before member_since';


--
-- Name: COLUMN legacy_del.member_since; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.legacy_del.member_since IS 'when the deleted member probably became a member in the first place';


--
-- Name: COLUMN legacy_del.deleted; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.legacy_del.deleted IS 'when the member probably was deleted. if unknown an estimate based on legacy_del.member_since';


--
-- Name: linkcheck_changes; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.linkcheck_changes (
    link fp_admin.link NOT NULL,
    ts timestamp(0) without time zone NOT NULL,
    result text,
    status smallint,
    rule text,
    check_from text,
    verdict text,
    admin integer,
    CONSTRAINT linkcheck_changes_check CHECK (((check_from IS NULL) <> (verdict IS NULL))),
    CONSTRAINT linkcheck_changes_check_from_check CHECK ((check_from = ANY (ARRAY['local'::text, 'server'::text]))),
    CONSTRAINT linkcheck_changes_result_check CHECK ((result = ANY (ARRAY['ok'::text, 'broken'::text]))),
    CONSTRAINT linkcheck_changes_verdict_check CHECK ((verdict = ANY (ARRAY['ok'::text, 'broken'::text])))
);


--
-- Name: TABLE linkcheck_changes; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.linkcheck_changes IS 'one row each time a link''s result or status changes, and each time a person gives a verdict. a verdict that contradicts the result points to a rule to improve. kept for one year';


--
-- Name: COLUMN linkcheck_changes.ts; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_changes.ts IS 'when the check or the verdict happened';


--
-- Name: COLUMN linkcheck_changes.result; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_changes.result IS 'the result: from that check, or the one the verdict was given on';


--
-- Name: COLUMN linkcheck_changes.rule; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_changes.rule IS 'the rule that reached the result. no foreign key, so the history outlives a deleted rule';


--
-- Name: COLUMN linkcheck_changes.check_from; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_changes.check_from IS 'set on a check row: local or server';


--
-- Name: COLUMN linkcheck_changes.verdict; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_changes.verdict IS 'set on a verdict row: ok or broken';


--
-- Name: COLUMN linkcheck_changes.admin; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_changes.admin IS 'who gave the verdict';


--
-- Name: linkcheck_hosts; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.linkcheck_hosts (
    host text NOT NULL,
    verdict text NOT NULL,
    status_live smallint,
    status_invented smallint,
    probe_url fp_admin.link,
    invented_url fp_admin.link,
    checked_from text NOT NULL,
    checked_on date NOT NULL,
    location_live fp_admin.link,
    location_invented fp_admin.link,
    final_live smallint,
    final_invented smallint,
    CONSTRAINT linkcheck_hosts_checked_from_check CHECK ((checked_from = ANY (ARRAY['local'::text, 'server'::text]))),
    CONSTRAINT linkcheck_hosts_host_check CHECK (((host = lower(host)) AND (host !~ '[/@ ]|\.$|:(80|443)$'::text))),
    CONSTRAINT linkcheck_hosts_location_invented_check CHECK (((location_invented IS NULL) OR ((status_invented >= 300) AND (status_invented <= 399)))),
    CONSTRAINT linkcheck_hosts_location_live_check CHECK (((location_live IS NULL) OR ((status_live >= 300) AND (status_live <= 399)))),
    CONSTRAINT linkcheck_hosts_redirect_check CHECK (((verdict <> 'redirect'::text) OR (location_invented IS NOT NULL))),
    CONSTRAINT linkcheck_hosts_verdict_check CHECK ((verdict = ANY (ARRAY['strict'::text, 'soft404'::text, 'redirect'::text])))
);


--
-- Name: TABLE linkcheck_hosts; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.linkcheck_hosts IS 'per host: does it answer 404 for a page that was never there and what is the result of a redirect. the link check reads it for links no rule decides (H1 to H3). no row means unknown';


--
-- Name: COLUMN linkcheck_hosts.host; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.host IS 'full hostname, lowercased, default port stripped. subdomains are separate hosts';


--
-- Name: COLUMN linkcheck_hosts.verdict; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.verdict IS 'strict: 404s a missing page, so a 200 is a verdict. soft404: answers 200 for a page that does not exist, so a 200 means nothing. redirect: redirects a missing page to location_invented';


--
-- Name: COLUMN linkcheck_hosts.status_live; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.status_live IS 'the first answer of the real url after cosmetic redirects (http to https, www, trailing slash)';


--
-- Name: COLUMN linkcheck_hosts.status_invented; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.status_invented IS 'the first answer of the invented twin after cosmetic redirects (http to https, www, trailing slash)';


--
-- Name: COLUMN linkcheck_hosts.probe_url; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.probe_url IS 'the real url that was asked';


--
-- Name: COLUMN linkcheck_hosts.invented_url; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.invented_url IS 'the real url, last path segment replaced by fp-probe-9x7q2nosuch';


--
-- Name: COLUMN linkcheck_hosts.checked_from; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.checked_from IS 'local or server. the server reaches fewer hosts';


--
-- Name: COLUMN linkcheck_hosts.checked_on; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.checked_on IS 'date of the probe';


--
-- Name: COLUMN linkcheck_hosts.location_live; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.location_live IS 'where the real url is redirected, when status_live is 3xx';


--
-- Name: COLUMN linkcheck_hosts.location_invented; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.location_invented IS 'where the invented twin is redirected, when status_invented is 3xx';


--
-- Name: COLUMN linkcheck_hosts.final_live; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.final_live IS 'the status of the real url after all redirects. 800 + curl''s exit code when the request failed';


--
-- Name: COLUMN linkcheck_hosts.final_invented; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_hosts.final_invented IS 'the status of the invented twin after all redirects. 800 + curl''s exit code when the request failed';


--
-- Name: linkcheck_rules; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.linkcheck_rules (
    rule text NOT NULL,
    active boolean DEFAULT true NOT NULL,
    checked_on date,
    CONSTRAINT linkcheck_rules_rule_check CHECK ((rule ~ '^[a-z0-9]+(-[a-z0-9]+)*$'::text))
);


--
-- Name: TABLE linkcheck_rules; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.linkcheck_rules IS 'one row per link-check rule. the rule itself is the file ~/prod/deployment/scripts/linkcheck/rules/<rule>.ts; the runner adds a row for every rule it finds without one';


--
-- Name: COLUMN linkcheck_rules.rule; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_rules.rule IS 'the rule''s name, which is also its file name without the extension -> see ~/prod/deployment/scripts/linkcheck/rules/<rule>.ts';


--
-- Name: COLUMN linkcheck_rules.active; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_rules.active IS 'false: the runner skips the rule, no deploy needed';


--
-- Name: COLUMN linkcheck_rules.checked_on; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkcheck_rules.checked_on IS 'the last date the rule passed both its test links, one alive and one dead. written by the check runner';


--
-- Name: linkchecks; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.linkchecks (
    link fp_admin.link NOT NULL,
    link_sm text,
    result text,
    rule text,
    evidence text,
    status smallint,
    error text,
    redir text,
    location fp_admin.link,
    check_ts timestamp(0) without time zone,
    check_from text,
    since date,
    verdict text,
    v_ts timestamp(0) without time zone,
    admin integer,
    replacement fp_admin.link,
    comment text,
    first_seen date DEFAULT CURRENT_DATE NOT NULL,
    r_admin integer,
    r_ts timestamp(0) without time zone,
    CONSTRAINT linkchecks_check CHECK (((error IS NULL) OR (status >= 800))),
    CONSTRAINT linkchecks_check1 CHECK ((((check_ts IS NULL) = (check_from IS NULL)) AND ((check_ts IS NULL) = (since IS NULL)))),
    CONSTRAINT linkchecks_check2 CHECK (((verdict IS NULL) = (v_ts IS NULL))),
    CONSTRAINT linkchecks_check_from_check CHECK ((check_from = ANY (ARRAY['local'::text, 'server'::text]))),
    CONSTRAINT linkchecks_result_check CHECK ((result = ANY (ARRAY['ok'::text, 'broken'::text]))),
    CONSTRAINT linkchecks_verdict_check CHECK ((verdict = ANY (ARRAY['ok'::text, 'broken'::text])))
);


--
-- Name: TABLE linkchecks; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.linkchecks IS 'one row per link in the sources: what the link check found, and what a person decided.';


--
-- Name: COLUMN linkchecks.link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.link IS 'the link, as it is in the sources';


--
-- Name: COLUMN linkchecks.link_sm; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.link_sm IS 'the social medium the link belongs to. set by trigger, see set_web_link_sm()';


--
-- Name: COLUMN linkchecks.result; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.result IS 'what the link check found: ok or broken. null: undecided';


--
-- Name: COLUMN linkchecks.rule; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.rule IS 'the rule that reached the result, see scripts/linkcheck/rules/<rule>.ts';


--
-- Name: COLUMN linkchecks.evidence; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.evidence IS 'what the rule saw, or why no rule decided';


--
-- Name: COLUMN linkchecks.status; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.status IS 'the final answer''s http status. 800 + curl''s exit code for a request that failed. null when an api rule decided';


--
-- Name: COLUMN linkchecks.error; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.error IS 'why the request failed, only with a status of 800 or more';


--
-- Name: COLUMN linkchecks.redir; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.redir IS 'the redirect codes in order, e.g. 302 301 - more than 10 redirects lead to an error';


--
-- Name: COLUMN linkchecks.location; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.location IS 'where the link should lead instead. after a redirect (redir filled): the target of the last permanent redirect (301, 308) in the run the chain starts with; a temporary redirect (302, 303, 307) ends that run, a chain that starts with one has no location. without a redirect (redir empty): the same address with the other protocol (http or https), where only that one works or an http link also works with https. status is the status at the end of the whole chain, not the status of location';


--
-- Name: COLUMN linkchecks.check_ts; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.check_ts IS 'when the link was last checked';


--
-- Name: COLUMN linkchecks.check_from; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.check_from IS 'where it was checked from: local or server';


--
-- Name: COLUMN linkchecks.since; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.since IS 'since when the result has been the same: the first check of the current series';


--
-- Name: COLUMN linkchecks.verdict; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.verdict IS 'a person''s judgement: ok or broken. it holds while the result has not changed since, i.e. while v_ts >= since';


--
-- Name: COLUMN linkchecks.v_ts; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.v_ts IS 'when the verdict was given';


--
-- Name: COLUMN linkchecks.admin; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.admin IS 'who gave the verdict';


--
-- Name: COLUMN linkchecks.replacement; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.replacement IS 'the link that should take this one''s place, set by a person or from location';


--
-- Name: COLUMN linkchecks.comment; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.comment IS 'a note, usually empty';


--
-- Name: COLUMN linkchecks.first_seen; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.first_seen IS 'when the link was first found in a source';


--
-- Name: COLUMN linkchecks.r_admin; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.r_admin IS 'who set the replacement: suggested it, or replaced the link with it';


--
-- Name: COLUMN linkchecks.r_ts; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.linkchecks.r_ts IS 'when the replacement was set';


--
-- Name: links; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.links (
    category text NOT NULL,
    link_name text NOT NULL,
    link fp_admin.link NOT NULL,
    language text DEFAULT 'en'::text NOT NULL,
    CONSTRAINT links_link_name_check CHECK (((link_name <> ''::text) AND (link_name = btrim(link_name))))
);


--
-- Name: TABLE links; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.links IS 'links structured by category -> https://femalepressure.net/links';


--
-- Name: COLUMN links.category; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.links.category IS 'foreign key on table categories';


--
-- Name: COLUMN links.link_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.links.link_name IS 'name / title / short description of the link';


--
-- Name: COLUMN links.link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.links.link IS 'checked according to the link constraints -> urldecoded';


--
-- Name: COLUMN links.language; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.links.language IS 'multiple languages allowed, e.g. en/de';


--
-- Name: log; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.log (
    member_id integer NOT NULL,
    ts timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    action text NOT NULL,
    reason text NOT NULL,
    actor text NOT NULL,
    display_name text,
    web_link text,
    member_status fp_admin.member_status NOT NULL,
    admin_status fp_admin.admin_status,
    inviter_id integer,
    admin_id integer,
    created timestamp with time zone,
    approved timestamp with time zone,
    member_since timestamp with time zone,
    email text,
    email_tobe text,
    first_name text,
    last_name text,
    nickname text,
    special_gender boolean,
    gender_explain text,
    join_motive text,
    leave_motive text,
    subscribe_ml boolean,
    workfields text[],
    comment text,
    anonymized boolean DEFAULT false NOT NULL,
    decline_type text,
    CONSTRAINT log_decline_type_check CHECK (((decline_type <> ''::text) AND (decline_type = TRIM(BOTH FROM decline_type))))
);


--
-- Name: TABLE log; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.log IS 'log of member related actions taken by maintenance.sh + all approved and deleted members (insert via trigger)';


--
-- Name: COLUMN log.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.member_id IS 'the concerned member''s member_id';


--
-- Name: COLUMN log.ts; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.ts IS 'current timestamp, when the log record was created or the run''s timestamp of the script';


--
-- Name: COLUMN log.action; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.action IS 'description of the action, eventually actions taken';


--
-- Name: COLUMN log.reason; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.reason IS 'why it was necessary to take some action - or actor explained, eg. APP/manual';


--
-- Name: COLUMN log.actor; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.actor IS 'maintenance.sh or update_members trigger';


--
-- Name: COLUMN log.display_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.display_name IS 'the concerned member''s display name from table names';


--
-- Name: COLUMN log.web_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.web_link IS 'the concerned member''s primary web_link from table names';


--
-- Name: COLUMN log.member_status; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.member_status IS 'the concerned member''s member_status';


--
-- Name: COLUMN log.admin_status; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.admin_status IS 'the concerned member''s admin_status (if any)';


--
-- Name: COLUMN log.inviter_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.inviter_id IS 'if the member was invited, the member_id of the inviting admin. details see comment on members.inviter_id';


--
-- Name: COLUMN log.admin_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.admin_id IS 'if set, the member_id of the admin who triggered the in log.action referenced action. set by app in table members';


--
-- Name: COLUMN log.created; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.created IS 'the concerned member''s timestamp when the members table record was created - details see comment on members.created';


--
-- Name: COLUMN log.approved; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.approved IS 'the concerned member''s timestamp of approval - details see comment on members.approved';


--
-- Name: COLUMN log.member_since; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.member_since IS 'the concerned member''s timestamp when member_status was updated to member - details see comment on members.member_since';


--
-- Name: COLUMN log.email; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.email IS 'the concerned member''s email';


--
-- Name: COLUMN log.email_tobe; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.email_tobe IS 'the concerned member''s email_tobe';


--
-- Name: COLUMN log.first_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.first_name IS 'the concerned member''s first_name';


--
-- Name: COLUMN log.last_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.last_name IS 'the concerned member''s last_name';


--
-- Name: COLUMN log.nickname; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.nickname IS 'the concerned member''s nickname';


--
-- Name: COLUMN log.special_gender; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.special_gender IS 'logged for applicants only, on approval. steems from members.special_gender, where it is not null. here nullable for other actions not logging this field';


--
-- Name: COLUMN log.gender_explain; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.gender_explain IS 'for applicants only. explanation of gender, mandatory if special_gender = no (the answer to the gender question)';


--
-- Name: COLUMN log.join_motive; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.join_motive IS 'A short description why the member wanted to join (join request)';


--
-- Name: COLUMN log.leave_motive; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.leave_motive IS 'A short description why the member wanted to leave (delete account)';


--
-- Name: COLUMN log.subscribe_ml; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.subscribe_ml IS 'logged for applicants, on approval. description see members.subscribe_ml';


--
-- Name: COLUMN log.workfields; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.workfields IS 'logged for applicants, on approval. array of workfields - no reference on table fieldsgenres, because log is history, not reflecting changes of workfields';


--
-- Name: COLUMN log.comment; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.comment IS 'members.comment field, logged when applicants are approved and on delete from members table';


--
-- Name: COLUMN log.anonymized; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.anonymized IS 'true if the record was anonymized (probably by the maintenance script) - for easy identifying anonymized records. "coalesce(email, email_tobe) not null" is no alternative, because there are members without any email';


--
-- Name: COLUMN log.decline_type; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.log.decline_type IS 'type of reason why an admin declined an applicant - set by the app, dependent on the admin form. No ENUM created - for more flexibility';


--
-- Name: max_catalog; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.max_catalog (
    table_name text NOT NULL,
    type text NOT NULL,
    maximum smallint,
    "interval" interval,
    CONSTRAINT max_catalog_check CHECK ((((maximum IS NOT NULL) AND ("interval" IS NULL)) OR ((maximum IS NULL) AND ("interval" IS NOT NULL))))
);


--
-- Name: TABLE max_catalog; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.max_catalog IS 'maximum records per member_id for fieldsgeneres_conn, names and geo_conn; interval to prevent slug_update, term to unlock and unset admin_id for a locked member_id, and ok validity of an admin linkcheck verdict';


--
-- Name: COLUMN max_catalog.table_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.max_catalog.table_name IS 'name of the table who is monitored for this maximum or interval constraint';


--
-- Name: COLUMN max_catalog.type; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.max_catalog.type IS 'name_type for names, value of path[1] for fieldsgenres_conn, ''all'' for geo_conn, column for members';


--
-- Name: COLUMN max_catalog.maximum; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.max_catalog.maximum IS 'used as permitted count of records per member_id for fieldsgeneres_conn, names and geo_conn';


--
-- Name: COLUMN max_catalog."interval"; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.max_catalog."interval" IS 'interval string value, e.g. ''6 months''. can be used to check if a term ended, e.g. to change the slug or to unlock a locked member_id
-> be aware that when maintenance.sh has to unlock a locked member_id (and to set admin_id to null) the actual term of locked status might be up to 24 hours';


--
-- Name: media_catalog; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.media_catalog (
    name text NOT NULL,
    importance real DEFAULT 50 NOT NULL,
    CONSTRAINT media_catalog_name_check CHECK (((name <> ''::text) AND (name = btrim(name))))
);


--
-- Name: TABLE media_catalog; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.media_catalog IS 'the social media we know, with their importance for sorting. which domains lead to a medium is in media_dom';


--
-- Name: COLUMN media_catalog.name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.media_catalog.name IS 'name of the social medium. the domain parts leading to that social medium are in table media_dom. the app shows public/icons/<name>.svg, so every medium needs that file';


--
-- Name: COLUMN media_catalog.importance; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.media_catalog.importance IS '% value (with optional decimal places) to sort the list descending';


--
-- Name: media_dom; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.media_dom (
    dom_part text NOT NULL,
    sm_name text NOT NULL,
    CONSTRAINT media_dom_dom_part_check CHECK ((dom_part ~ '^(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)(?:\.(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-))*$'::text))
);


--
-- Name: TABLE media_dom; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.media_dom IS 'domain parts for social media links';


--
-- Name: COLUMN media_dom.dom_part; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.media_dom.dom_part IS 'one or more domain labels splitted with dots. punycode domain parts must be decoded. the checking regex is adapted from the link datatype.
if a dom_part is found in the domain part of a link at the end or directly before the top level domain (or effective top level domain eTLD), then the link''s social medium, is determined by that dom_part.
a eTLD here is a domain which consists of max 2 labels where the first one is max 4 characters, that can be handled like a top level domain, e.g. co.uk.
there are other eTLDs - see Mozilla Public Suffix List - but in this context only the described sub set is considered.
regex to check a dom_part (which exists of one or more domain labels, seperated by dots) explained:
-- start with the start boundary of the string
^
-- negative lookahead: must not start with a dash or the ACE prefix xn--
(?!(-|xn--))
-- non capturing group of 1-63 label characters:
-- allowed ascii in upper/lower case OR allowed ascii in lower mixed with non ascii
(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})
-- followed by a negative lookbehind: must not end with a dash
(?<!-)
-- followed by a non capturing group of zero or more label characters with a leading dot
-- the group with the leading dot
(?:\.
	-- all from above: negative lookahead, label characters, negative lookbehind
	(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)
-- end of the group, * as repetition for zero or more
)*
-- followed by end of string
$';


--
-- Name: COLUMN media_dom.sm_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.media_dom.sm_name IS 'references the media_catalog.name to whom this dom_part is assigned';


--
-- Name: members; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.members (
    member_id integer NOT NULL,
    email fp_admin.mail,
    disclose_email fp_admin.disclosure DEFAULT 'members'::fp_admin.disclosure NOT NULL,
    email_tobe fp_admin.mail,
    email_verify_hash text,
    email_verify_until timestamp with time zone,
    email_verified timestamp with time zone,
    old_login character varying(13),
    pw_hash text,
    pw_reset_hash text,
    pw_reset_until timestamp with time zone,
    account_hash text,
    account_until timestamp with time zone,
    first_name text NOT NULL,
    disclose_first_name fp_admin.disclosure DEFAULT 'members'::fp_admin.disclosure NOT NULL,
    last_name text,
    disclose_last_name fp_admin.disclosure DEFAULT 'private'::fp_admin.disclosure NOT NULL,
    nickname text,
    disclose_nickname fp_admin.disclosure DEFAULT 'members'::fp_admin.disclosure NOT NULL,
    phone fp_admin.tel,
    disclose_phone fp_admin.disclosure DEFAULT 'members'::fp_admin.disclosure NOT NULL,
    pronouns character varying(40),
    disclose_pronouns fp_admin.disclosure DEFAULT 'members'::fp_admin.disclosure NOT NULL,
    blurb text,
    disclose_blurb fp_admin.disclosure DEFAULT 'members'::fp_admin.disclosure NOT NULL,
    display_name_tobe text,
    year_deceased smallint,
    member_status fp_admin.member_status NOT NULL,
    admin_status fp_admin.admin_status,
    invited fp_admin.admin_status,
    inviter_id integer,
    last_updated timestamp with time zone,
    created timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    approved timestamp with time zone,
    member_since timestamp with time zone,
    locked_until timestamp with time zone,
    admin_id integer,
    gdpr_consent boolean DEFAULT false NOT NULL,
    special_gender boolean NOT NULL,
    gender_explain text,
    join_motive text,
    leave_motive text,
    subscribe_ml boolean,
    slug_raw text,
    slug_cnt smallint,
    slug text GENERATED ALWAYS AS (COALESCE((slug_raw || (slug_cnt)::text), slug_raw)) STORED,
    comment text,
    CONSTRAINT members_admin_status_check CHECK (((admin_status IS NULL) OR (member_status = ANY ('{admin_only,member}'::fp_admin.member_status[])))),
    CONSTRAINT members_display_name_tobe_check CHECK (((display_name_tobe <> ''::text) AND (display_name_tobe = TRIM(BOTH FROM display_name_tobe)))),
    CONSTRAINT members_first_name_check CHECK (((first_name <> ''::text) AND (first_name = TRIM(BOTH FROM first_name)))),
    CONSTRAINT members_gender_check CHECK ((special_gender OR (gender_explain IS NOT NULL) OR (invited IS NOT NULL) OR (member_status = 'admin_only'::fp_admin.member_status))),
    CONSTRAINT members_gender_explain_check CHECK (((gender_explain <> ''::text) AND (gender_explain = TRIM(BOTH FROM gender_explain)))),
    CONSTRAINT members_join_motive_check CHECK (((join_motive <> ''::text) AND (join_motive = TRIM(BOTH FROM join_motive)))),
    CONSTRAINT members_last_name_check CHECK (((last_name <> ''::text) AND (last_name = TRIM(BOTH FROM last_name)))),
    CONSTRAINT members_leave_motive_check CHECK (((leave_motive <> ''::text) AND (leave_motive = TRIM(BOTH FROM leave_motive)))),
    CONSTRAINT members_nickname_check CHECK (((nickname <> ''::text) AND (nickname = TRIM(BOTH FROM nickname)))),
    CONSTRAINT members_pw_hash_member_status_check CHECK (((pw_hash IS NULL) = (member_status < 'admin_only'::fp_admin.member_status))),
    CONSTRAINT members_slug_raw_check CHECK ((slug_raw ~ '^[a-z0-9](-?[a-z0-9]+)*$'::text)),
    CONSTRAINT members_ts_check CHECK (((created < approved) AND (created <= member_since) AND (approved < member_since))),
    CONSTRAINT members_year_deceased_check CHECK (((year_deceased >= 1990) AND ((year_deceased)::numeric <= EXTRACT(year FROM CURRENT_DATE))))
);


--
-- Name: TABLE members; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.members IS 'the main table. besides members it holds applicants and admins. personal info, but no names (see table names)
there is a weird timestamp constraint which contains created <= member_since: the case = concerns legacy members (members from before the relaunch of femalepressure.net on 2026-11-03) only.
legacy members have a member_status >= member, but the approved timestamp is always null. the fields created and member_since were calculated for them as date and the case created = member_since was allowed. for all other members the rule is created < approved < member_since';


--
-- Name: COLUMN members.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.member_id IS 'do NOT provide a value at insert (don''t mention in field list or set DEFAULT), let the sequence handle the value!';


--
-- Name: COLUMN members.email; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.email IS 'unique. only for verified addresses. mandatory for login. only updated by trigger when email_tobe is verified.';


--
-- Name: COLUMN members.disclose_email; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.disclose_email IS 'default: members. logic for legacy members: if the address is in the mailinglist then ''members'' else ''private''.';


--
-- Name: COLUMN members.email_tobe; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.email_tobe IS 'unique. only for unverified addresses.';


--
-- Name: COLUMN members.email_verify_hash; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.email_verify_hash IS 'first 4 bytes of sha256 (8 hex characters) of the token in the link';


--
-- Name: COLUMN members.email_verify_until; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.email_verify_until IS 'until verify_token is valid -> see table max_catalog type email_verify for the deadline';


--
-- Name: COLUMN members.email_verified; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.email_verified IS 'updated by frontend with current timestamp when link with verify_token is clicked. trigger then updates: email -> email_tobe; email_tobe, email_verify_hash, email_verify_until -> null';


--
-- Name: COLUMN members.old_login; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.old_login IS 'for switch to email as login: when entered instead of email, the email verification process is started. set to null by trigger after email verified.';


--
-- Name: COLUMN members.pw_hash; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.pw_hash IS 'extension pgcrypto, algorithm bf -> password length up to 72 char.
SET: update members set pw_hash = crypt(''new password'', gen_salt(''bf'')) where ...;
CHECK: select pw_hash = crypt(''entered password'') from members where ...;';


--
-- Name: COLUMN members.pw_reset_hash; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.pw_reset_hash IS 'first 4 bytes of sha256 (8 hex characters) of the token in the link';


--
-- Name: COLUMN members.pw_reset_until; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.pw_reset_until IS 'time until pw_reset_token expires -> see table max_catalog type pw_reset for the deadline.
pw_reset_hash + pw_reset_until need to be set to null by frontend: at normal login (when user remembered password).
pw_reset_hash + pw_reset_until are set to null by trigger on update of pw_hash.
pw_reset_hash + pw_reset_until are set to null as part of maintenance job when expired.';


--
-- Name: COLUMN members.account_hash; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.account_hash IS 'first 4 bytes of sha256 (8 hex characters) of the token in the link';


--
-- Name: COLUMN members.account_until; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.account_until IS 'must be set when an applicant gets member_status "approved" - to verify the create-account link sent per email. same logic as for pw_reset and email_verify
-> see table max_catalog type create_account for the deadline. when expired, account-links.sh (hourly) deletes the member and sends an email';


--
-- Name: COLUMN members.first_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.first_name IS 'mandatory first name';


--
-- Name: COLUMN members.disclose_first_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.disclose_first_name IS 'who may see the first name? logic for legacy members: if first_name was null then ''members'' (default), else ''private''';


--
-- Name: COLUMN members.last_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.last_name IS 'last name, in the app mandatory, here in the db optional (there are some legacy members with unknown last name)';


--
-- Name: COLUMN members.disclose_last_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.disclose_last_name IS 'who may see the last name? ''private'' per default';


--
-- Name: COLUMN members.nickname; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.nickname IS 'serious nickname, how the artist is usually called or calls herself';


--
-- Name: COLUMN members.disclose_nickname; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.disclose_nickname IS 'who may see the nickname? logic for legacy members: if nickname is null then ''members'' (default), else ''private''';


--
-- Name: COLUMN members.phone; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.phone IS 'optional phone number, null for legacy members';


--
-- Name: COLUMN members.disclose_phone; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.disclose_phone IS 'who may see the phone number? default: ''members''';


--
-- Name: COLUMN members.pronouns; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.pronouns IS 'a value from the pronouns_catalog';


--
-- Name: COLUMN members.disclose_pronouns; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.disclose_pronouns IS 'who may see the pronouns? default: ''members''';


--
-- Name: COLUMN members.blurb; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.blurb IS 'some text or message members want to share with other members. can be used for a note to self or public message, too, if disclosure is private or public respectively.';


--
-- Name: COLUMN members.disclose_blurb; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.disclose_blurb IS 'who may see the blurb? default: ''members''';


--
-- Name: COLUMN members.display_name_tobe; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.display_name_tobe IS 'provisional display_name for applicants. on create account this name will be suggested for the real display_name which then is blocked against further changes (interval see max_catalog), if those changes would also change the slug';


--
-- Name: COLUMN members.year_deceased; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.year_deceased IS 'for deceased members the year of death';


--
-- Name: COLUMN members.member_status; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.member_status IS 'ENUM Type - details see docs/db_types.html';


--
-- Name: COLUMN members.admin_status; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.admin_status IS 'ENUM Type - details see docs/db_types.html; connection to member_status: only members with a member_status ''admin_only'' or ''member'' can have an admin_status';


--
-- Name: COLUMN members.invited; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.invited IS 'this field carries from the beginning the admin_status of the future admin_only - used to update members.admin_status when the members.member_status becomes ''admin_only''';


--
-- Name: COLUMN members.inviter_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.inviter_id IS 'this field carries from the beginning the member_id of the inviting (super)admin. Is logged to table log on approval and on delete. Must not be updated, except by trigger (on delete set null)';


--
-- Name: COLUMN members.last_updated; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.last_updated IS 'timestamp of this records last update. value is automatically set by trigger update_members';


--
-- Name: COLUMN members.created; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.created IS 'timestamp of this records insert - usually as applicant. automatically set via default current_timestamp. different logic for legacy members: if unknown then a sophisticated estimate, based on the member_id amongst others';


--
-- Name: COLUMN members.approved; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.approved IS 'timestamp when member_status is updated to approved. set automatically by trigger';


--
-- Name: COLUMN members.member_since; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.member_since IS 'timestamp when member_status is updated to member. set automatically by trigger. different logic for legacy members: if unknown then a sophisticated estimate, based on the member_id amongst others';


--
-- Name: COLUMN members.locked_until; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.locked_until IS 'timestamp when an admin chooses to work on a specific applicant (or other future tasks involving a specific member). set by trigger to current_timestamp + locked interval from max_catalog when admin_id is set and to null when admin_id is unset. must not be set by app (app sets the admin_id). observed by maintenance.sh';


--
-- Name: COLUMN members.admin_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.admin_id IS 'member_id of the admin who has set the last lock (usually to approve or dismiss an applicant) on this record. set by app to lock the record for other admins, unset by app to release the record for other admins, unset by maintenance.sh if locked_until is expired.
checked by trigger: when set - admin_status of the admin_id must not be null; on update of admin_status to null: all admin_ids of this member are set to null as well;
checked by constraint: on delete of the member with the admin_id all admin_ids of this member_id are set to null (on delete set null)';


--
-- Name: COLUMN members.gdpr_consent; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.gdpr_consent IS 'general data protection regulation: if not checked by user, no insert/update - see trigger update_members.';


--
-- Name: COLUMN members.special_gender; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.special_gender IS 'for applicants only, mandatory answer (yes or no) to the elaborate gender question in the join form. yes - applicant has a special gender. no - an explanation in gender_explain is mandatory. legacy members have yes';


--
-- Name: COLUMN members.gender_explain; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.gender_explain IS 'for applicants only. explanation of gender, mandatory if special_gender = no (the answer to the gender question)';


--
-- Name: COLUMN members.join_motive; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.join_motive IS 'for applicants only. A short description why the applicant wants to join';


--
-- Name: COLUMN members.leave_motive; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.leave_motive IS 'A short description why the member wants to leave (delete account). not mandatory';


--
-- Name: COLUMN members.subscribe_ml; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.subscribe_ml IS 'true: applicant wants to subscribe the mailing list. false or null are treated equally. further use possible to communicate with mailinglist server';


--
-- Name: COLUMN members.slug_raw; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.slug_raw IS 'the non unique last part of a member''s profile link femalepressure.net/p/<slug> - generated by trigger on insert/update names.display_name according to function slug_raw(display_name). db checks: nullable';


--
-- Name: COLUMN members.slug_cnt; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.slug_cnt IS 'to make the slug (the concatenation of slug_raw and slug_cnt) unique. ident slug_raw are sorted by member_id. then the values are null, 1, 2 ...';


--
-- Name: COLUMN members.slug; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.slug IS 'generated field by concat(slug_raw, slug_cnt). the unique last part of a member''s canonical profile link';


--
-- Name: COLUMN members.comment; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.members.comment IS 'for internal (admin) use only';


--
-- Name: members_member_id_seq; Type: SEQUENCE; Schema: fp_admin; Owner: -
--

CREATE SEQUENCE fp_admin.members_member_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: members_member_id_seq; Type: SEQUENCE OWNED BY; Schema: fp_admin; Owner: -
--

ALTER SEQUENCE fp_admin.members_member_id_seq OWNED BY fp_admin.members.member_id;


--
-- Name: members_slug_raw_seq; Type: SEQUENCE; Schema: fp_admin; Owner: -
--

CREATE SEQUENCE fp_admin.members_slug_raw_seq
    AS smallint
    START WITH 2758
    INCREMENT BY 1
    MINVALUE 2758
    NO MAXVALUE
    CACHE 1;


--
-- Name: ml_requests; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.ml_requests (
    member_id integer NOT NULL,
    request timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    done timestamp with time zone,
    done_email fp_admin.mail
);


--
-- Name: TABLE ml_requests; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.ml_requests IS 'todo list for admins to subscribe members to the mailinglist. primary key is (member_id, request).
members can unsubscribe only outside the app. to enable a (re-)subscription the request timestamp is added to the primary key. for the minimum period between 2 subscriptions see table max_catalog';


--
-- Name: COLUMN ml_requests.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.ml_requests.member_id IS 'member_id from table members';


--
-- Name: COLUMN ml_requests.request; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.ml_requests.request IS 'timestamp when the request was made, i.e. when the record was inserted:
by trigger update_members when member_status changes from approved to member and subscribe_ml is set or by the app when a request_button is pressed';


--
-- Name: COLUMN ml_requests.done; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.ml_requests.done IS 'timestamp when an admin has handled the request. either the subscription was made with the done_email or the done_email was already subscribed';


--
-- Name: COLUMN ml_requests.done_email; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.ml_requests.done_email IS 'to remember the current members.email this subscription (or check) was made with. to be updated by the app together with done';


--
-- Name: names; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.names (
    member_id integer NOT NULL,
    name_type fp_admin.name_type NOT NULL,
    rank smallint NOT NULL,
    name fp_admin.citext,
    web_link fp_admin.link,
    web_link_sm text,
    email fp_admin.mail,
    phone fp_admin.tel,
    region_project text,
    search_name text GENERATED ALWAYS AS (fp_admin.lt_unaccent((name)::text)) STORED,
    flat_name text GENERATED ALWAYS AS (fp_admin.lt_unaccent_flat((name)::text)) STORED,
    CONSTRAINT names_check CHECK ((((name_type = ANY ('{display_name,alias,band,affiliation}'::fp_admin.name_type[])) AND (name IS NOT NULL)) OR ((name_type = 'booking_contact'::fp_admin.name_type) AND ((web_link IS NOT NULL) OR (email IS NOT NULL) OR (phone IS NOT NULL))) OR ((name_type = 'link'::fp_admin.name_type) AND (web_link IS NOT NULL) AND (email IS NULL) AND (phone IS NULL) AND (region_project IS NULL)))),
    CONSTRAINT names_name_check CHECK ((((name)::text <> ''::text) AND ((name)::text = btrim((name)::text)))),
    CONSTRAINT names_rank_check CHECK ((((rank > 0) AND (name_type <> 'display_name'::fp_admin.name_type)) OR (rank = 1))),
    CONSTRAINT names_region_project_check CHECK (((region_project <> ''::text) AND (region_project = btrim(region_project))))
);


--
-- Name: TABLE names; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.names IS 'all the member''s related names by name_type, with possible links (web/mail/tel) and region';


--
-- Name: COLUMN names.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.member_id IS 'foreign key referencing members.member_id';


--
-- Name: COLUMN names.name_type; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.name_type IS 'ENUM Type: display_name, alias, band, affiliation, booking_contact, link - details see docs/db_types.html';


--
-- Name: COLUMN names.rank; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.rank IS 'rank within member_id and name_type, unique not null. for display_name always 1.';


--
-- Name: COLUMN names.name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.name IS 'the name belonging to this name_type entry, caseinsensitive - not null for all name_types except link and booking_contact';


--
-- Name: COLUMN names.web_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.web_link IS 'not null with name_type link, possible for all other name_types - unique per member and name_type except for booking_contact - syntax see domain link in docs/db_types.html';


--
-- Name: COLUMN names.web_link_sm; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.web_link_sm IS 'always set by trigger: name of the social medium this web_link belongs to - set if the domain matches a dom_part in media_dom';


--
-- Name: COLUMN names.email; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.email IS 'email address, basically used for the booking_contact name_type - syntax see domain mail in docs/db_types.html';


--
-- Name: COLUMN names.phone; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.phone IS 'international numbers only - syntax see domain tel in docs/db_types.html';


--
-- Name: COLUMN names.region_project; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.region_project IS 'free text field to store a region and/or project - especially useful for booking_contact entries';


--
-- Name: COLUMN names.search_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.search_name IS 'generated field to search for names: name without accents, lower case, no leading or trailing blanks';


--
-- Name: COLUMN names.flat_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.names.flat_name IS 'generated field to search for names: only the letters and numeric digits of the search_name - details see comment on function lt_unaccent_flat';


--
-- Name: podcast_embed; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.podcast_embed (
    number integer NOT NULL,
    is_special boolean NOT NULL,
    desc_link fp_admin.link,
    track_link fp_admin.link,
    comment_link fp_admin.link,
    cnt smallint NOT NULL,
    link fp_admin.link GENERATED ALWAYS AS (COALESCE(desc_link, track_link, comment_link)) STORED NOT NULL,
    field text GENERATED ALWAYS AS (
CASE
    WHEN (desc_link IS NOT NULL) THEN 'desc_link'::text
    WHEN (track_link IS NOT NULL) THEN 'track_link'::text
    WHEN (comment_link IS NOT NULL) THEN 'comment_link'::text
    ELSE NULL::text
END) STORED NOT NULL,
    CONSTRAINT podcast_embed_check CHECK ((concat(desc_link, track_link, comment_link) = (link)::text))
);


--
-- Name: TABLE podcast_embed; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.podcast_embed IS 'table for embedded links in fields of table podcasts - to be loaded into table sourcelinks. only one link per record allowed. if a link is updated then trigger update_podcast_embed to updates the respective podcasts field.
statements for a fresh load of table podcast_embed:
begin;
alter table podcast_embed disable trigger update_podcast_embed;
truncate podcast_embed;
insert into podcast_embed (number, is_special, desc_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(description) on true;
insert into podcast_embed (number, is_special, track_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(array_to_string(tracklist, ''<no such 🤪 tag>'')) on true;
insert into podcast_embed (number, is_special, comment_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(comment) on true;
alter table podcast_embed enable trigger update_podcast_embed;
commit;';


--
-- Name: COLUMN podcast_embed.number; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcast_embed.number IS '1st part of foreign key referencing table podcasts';


--
-- Name: COLUMN podcast_embed.is_special; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcast_embed.is_special IS '2nd part of foreign key referencing table podcasts';


--
-- Name: COLUMN podcast_embed.desc_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcast_embed.desc_link IS 'a href external http link in podcasts.description';


--
-- Name: COLUMN podcast_embed.track_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcast_embed.track_link IS 'a href external http link in podcasts.tracklist';


--
-- Name: COLUMN podcast_embed.comment_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcast_embed.comment_link IS 'a href external http link in podcasts.comment';


--
-- Name: COLUMN podcast_embed.cnt; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcast_embed.cnt IS 'count of occurrencies of the link in the respective field (only one link per record allowed)';


--
-- Name: podcasts; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.podcasts (
    number integer NOT NULL,
    is_special boolean DEFAULT false NOT NULL,
    special_title text,
    member_id integer,
    recording_artist text,
    podcast_link fp_admin.link,
    description text NOT NULL,
    tracklist text[] NOT NULL,
    comment text,
    cover text,
    CONSTRAINT podcasts_check CHECK ((is_special = (special_title IS NOT NULL))),
    CONSTRAINT podcasts_check1 CHECK (((member_id IS NULL) OR (recording_artist IS NOT NULL))),
    CONSTRAINT podcasts_comment_check CHECK (((comment <> ''::text) AND (comment = btrim(comment)))),
    CONSTRAINT podcasts_cover_check CHECK ((cover ~ '^\S+.*\.[A-Za-z0-9]{2,4}$'::text)),
    CONSTRAINT podcasts_description_check CHECK (((description <> ''::text) AND (description = btrim(description)))),
    CONSTRAINT podcasts_recording_artist_check CHECK (((recording_artist <> ''::text) AND (recording_artist = btrim(recording_artist)))),
    CONSTRAINT podcasts_special_title_check CHECK (((special_title <> ''::text) AND (special_title = btrim(special_title)))),
    CONSTRAINT podcasts_tracklist_check CHECK (((array_length(tracklist, 1) IS NOT NULL) AND (array_position(tracklist, NULL::text) IS NULL) AND (''::text <> ALL (tracklist))))
);


--
-- Name: TABLE podcasts; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.podcasts IS 'data for femalepressure.net/projects/podcast';


--
-- Name: COLUMN podcasts.number; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.number IS 'the podcast''s number as published on the website, for special edition number of the last podcast (hidden)';


--
-- Name: COLUMN podcasts.is_special; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.is_special IS 'true for special edition podcasts - only one special edition podcast possible for one normal podcast';


--
-- Name: COLUMN podcasts.special_title; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.special_title IS 'title for special edition podcasts. gets the number of the last normal podcast to ensure correct sort';


--
-- Name: COLUMN podcasts.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.member_id IS 'the member_id of the recording artist, if she is a member - to enable a link to her profile. the field recording_artist is independent from the names (display_name, aliases) connnected to this member_id';


--
-- Name: COLUMN podcasts.recording_artist; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.recording_artist IS 'artist name of the recording artist. always set manually, for non-members and as well for members. if the member_id is set, the recording artist also must be set but can have a name other than it''s display_name or aliases';


--
-- Name: COLUMN podcasts.podcast_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.podcast_link IS 'link to the podcast, usually soundcloud. can be null if the podcast isn''t available any more, just for documentary reasons';


--
-- Name: COLUMN podcasts.description; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.description IS 'description as html, including artist link(s)';


--
-- Name: COLUMN podcasts.tracklist; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.tracklist IS 'tracklist items including link-html, optional track numbers in different formats as on website';


--
-- Name: COLUMN podcasts.comment; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.comment IS 'comment after tracklist - text including html of optional embedded links';


--
-- Name: COLUMN podcasts.cover; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.podcasts.cover IS 'name of the cover image file in the filesystem. must not contain blanks, can contain a path';


--
-- Name: press; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.press (
    date date NOT NULL,
    journal text NOT NULL,
    article text NOT NULL,
    art_link fp_admin.link,
    iso2 character(2),
    author text,
    CONSTRAINT press_article_check CHECK (((article <> ''::text) AND (article = btrim(article)))),
    CONSTRAINT press_author_check CHECK (((author <> ''::text) AND (author = btrim(author)))),
    CONSTRAINT press_journal_check CHECK (((journal <> ''::text) AND (journal = btrim(journal))))
);


--
-- Name: TABLE press; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.press IS 'data for femalepressure.net/press-review. primary key needs to include article but not iso2 which is optional (date, journal, article)';


--
-- Name: COLUMN press.date; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.press.date IS 'date when the journal published the article';


--
-- Name: COLUMN press.art_link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.press.art_link IS 'link to the article can be null if medium is relevant but article does not exist anymore';


--
-- Name: COLUMN press.iso2; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.press.iso2 IS 'iso 3166-2 2 letter country code, references geo.countries';


--
-- Name: projects; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.projects (
    year_from smallint NOT NULL,
    year_to smallint,
    year text GENERATED ALWAYS AS (
CASE
    WHEN (year_to IS NULL) THEN ('since '::text || year_from)
    WHEN (year_from = year_to) THEN (year_from)::text
    ELSE ((year_from || ' - '::text) || year_to)
END) STORED,
    project text NOT NULL,
    img text NOT NULL,
    link text,
    description text NOT NULL,
    current boolean,
    CONSTRAINT projects_check CHECK ((COALESCE(year_to, year_from) >= year_from)),
    CONSTRAINT projects_description_check CHECK (((description <> ''::text) AND (description = btrim(description)))),
    CONSTRAINT projects_img_check CHECK ((img ~ '^\S+.*\.[A-Za-z0-9]{2,4}$'::text)),
    CONSTRAINT projects_link_check CHECK (((link <> ''::text) AND (link = btrim(link)) AND ((link ~ '^/'::text) OR fp_admin.check_cast(link, 'link'::text)))),
    CONSTRAINT projects_project_check CHECK (((project <> ''::text) AND (project = btrim(project)))),
    CONSTRAINT projects_year_from_check CHECK ((year_from < ((date_part('year'::text, CURRENT_DATE))::integer + 3)))
);


--
-- Name: TABLE projects; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.projects IS 'data for femalepressure.net/projects. maintained by (super)admin';


--
-- Name: COLUMN projects.year_from; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.projects.year_from IS 'year of project start';


--
-- Name: COLUMN projects.year_to; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.projects.year_to IS 'year of project end, can be null if the project''s end is not known';


--
-- Name: COLUMN projects.year; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.projects.year IS 'calculated field: if year_to is null then "since year_from", of year_from = year_to then year_from, else "year_from-year_to"';


--
-- Name: COLUMN projects.img; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.projects.img IS 'name of the img file in the filesystem. must not contain blanks, can contain a path';


--
-- Name: COLUMN projects.link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.projects.link IS 'internal or external link to project page or eventually link to a file. not mandatory.';


--
-- Name: COLUMN projects.description; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.projects.description IS 'a short description of the project';


--
-- Name: COLUMN projects.current; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.projects.current IS 'to mark selected projects as current to randomly select from that subset. Value should be true or null.';


--
-- Name: pronouns_catalog; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.pronouns_catalog (
    pronouns character varying(40) NOT NULL,
    rank smallint NOT NULL,
    CONSTRAINT pronouns_catalog_pronouns_check CHECK ((((pronouns)::text <> ''::text) AND ((pronouns)::text = lower(btrim((pronouns)::text))))),
    CONSTRAINT pronouns_catalog_rank_check CHECK ((rank > 0))
);


--
-- Name: TABLE pronouns_catalog; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.pronouns_catalog IS 'catalog of pronouns to support the member when the personal pronouns decision is made';


--
-- Name: COLUMN pronouns_catalog.pronouns; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.pronouns_catalog.pronouns IS 'a set of pronouns, lowercase. referenced by members.pronouns.
the app lets admins add and reorder. delete and rename is only possible if the set is not used yet by any member.
to replace a used set, add the new set, reassign those members, then delete the old set.';


--
-- Name: COLUMN pronouns_catalog.rank; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.pronouns_catalog.rank IS 'for sorting the catalog list. if a new set is inserted without a rank, the next value (in steps by 10) is automatically taken.
if the app sets the rank (admin edits pronouns page), a new item can be placed easily between 2 existing items - therefore the default increment is 10.';


--
-- Name: pronouns_catalog_rank_seq; Type: SEQUENCE; Schema: fp_admin; Owner: -
--

CREATE SEQUENCE fp_admin.pronouns_catalog_rank_seq
    AS smallint
    START WITH 10
    INCREMENT BY 10
    MINVALUE 10
    NO MAXVALUE
    CACHE 1;


--
-- Name: pronouns_catalog_rank_seq; Type: SEQUENCE OWNED BY; Schema: fp_admin; Owner: -
--

ALTER SEQUENCE fp_admin.pronouns_catalog_rank_seq OWNED BY fp_admin.pronouns_catalog.rank;


--
-- Name: sessions; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.sessions (
    token text NOT NULL,
    member_id integer NOT NULL,
    expires_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: TABLE sessions; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.sessions IS 'technical table to make user sessions persistent on the server. used by the app''s session management.';


--
-- Name: COLUMN sessions.token; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sessions.token IS 'primary key, the unique token from the app''s session manangement';


--
-- Name: COLUMN sessions.member_id; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sessions.member_id IS 'foreign key referencing the members table';


--
-- Name: COLUMN sessions.expires_at; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sessions.expires_at IS 'timestamp when the session expires, handled by the app''s session management';


--
-- Name: COLUMN sessions.created_at; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sessions.created_at IS 'timestamp when the session was created. set per default to current_timestamp on insert';


--
-- Name: COLUMN sessions.updated_at; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sessions.updated_at IS 'timestamp when the session was last updated. initiated with the current timestamp, then handled by the app''s session management';


--
-- Name: sourcelinks; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.sourcelinks (
    link fp_admin.link NOT NULL,
    table_name text NOT NULL,
    fld_name text NOT NULL,
    cnt integer NOT NULL,
    loaded timestamp(0) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT sourcelinks_cnt_check CHECK ((cnt > 0))
);


--
-- Name: TABLE sourcelinks; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.sourcelinks IS 'links per source in granularity table and field (to be checked with the link check runner). dynamically loaded using table sources_cat';


--
-- Name: COLUMN sourcelinks.table_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sourcelinks.table_name IS 'unqualified name (all code is supposed to use search_path fp_admin) of the table containing links';


--
-- Name: COLUMN sourcelinks.fld_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sourcelinks.fld_name IS 'name of the field containing the link. must be of data type link (see domain link)';


--
-- Name: COLUMN sourcelinks.cnt; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sourcelinks.cnt IS 'count of occurrencies of this link in the field of a source table. e.g. 5 in table staticlinks means the link exists in 5 files';


--
-- Name: COLUMN sourcelinks.loaded; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sourcelinks.loaded IS 'timestamp without timezone, with pecision of minute. shows when the actual load happened';


--
-- Name: sources_cat; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.sources_cat (
    table_name text NOT NULL,
    fld_name text NOT NULL,
    fld_type text NOT NULL,
    update_ok boolean DEFAULT true NOT NULL,
    excl_regex text
);


--
-- Name: TABLE sources_cat; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.sources_cat IS 'catalog of sources of links (to be checked with the link check runner)';


--
-- Name: COLUMN sources_cat.table_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sources_cat.table_name IS 'unqualified name (all code is supposed to use search_path fp_admin) of the table containing links';


--
-- Name: COLUMN sources_cat.fld_name; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sources_cat.fld_name IS 'name of the field containing the link';


--
-- Name: COLUMN sources_cat.fld_type; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sources_cat.fld_type IS 'data type of the field containing the link. if not ''link'' then certain links may be excluded';


--
-- Name: COLUMN sources_cat.update_ok; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sources_cat.update_ok IS 'info if link replacements in this source should be done by an admin (manually) or all occurrencies at once';


--
-- Name: COLUMN sources_cat.excl_regex; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.sources_cat.excl_regex IS 'regex to exclude some links if the data type of the field is not ''link'' - e.g. projects.link ''^/project''';


--
-- Name: staticlinks; Type: TABLE; Schema: fp_admin; Owner: -
--

CREATE TABLE fp_admin.staticlinks (
    link fp_admin.link NOT NULL,
    file text NOT NULL,
    cnt smallint NOT NULL,
    loaded timestamp(0) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT staticlinks_cnt_check CHECK ((cnt > 0)),
    CONSTRAINT staticlinks_file_check CHECK ((file ~ '^/?[a-zA-Z0-9_](?:[a-zA-Z0-9_.-]*[a-zA-Z0-9_])*(?:/[a-zA-Z0-9_](?:[a-zA-Z0-9_.-]*[a-zA-Z0-9_])*)+$'::text))
);


--
-- Name: TABLE staticlinks; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON TABLE fp_admin.staticlinks IS 'table to be truncated and loaded from file ~/prod/deployment/staticlinks.txt - serves as source for table linkchecks.
staticlinks.txt contains the app''s static links, is built outside the app''s release, and is deployed seperately to the hetzner server.';


--
-- Name: COLUMN staticlinks.link; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.staticlinks.link IS 'the static link hardcoded in the app. data type link ensures that the domain link constraints are matched';


--
-- Name: COLUMN staticlinks.file; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.staticlinks.file IS 'the filename in the github repository (not on the server!) where this link belongs to. must include at least one path item.
the path can be absolute or relative. directory names and file name must consist of [a-zA-Z0-9_.-] and not start or end with dot or dash.';


--
-- Name: COLUMN staticlinks.cnt; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.staticlinks.cnt IS 'count of occurrencies of this link in the file';


--
-- Name: COLUMN staticlinks.loaded; Type: COMMENT; Schema: fp_admin; Owner: -
--

COMMENT ON COLUMN fp_admin.staticlinks.loaded IS 'timestamp without timezone, with pecision of minute. must not show when the file was generated, shows when the actual load happened - therfore this field must not be part of the copy fieldlist';


--
-- Name: admin1_help; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.admin1_help (
    iso2 character(2) NOT NULL,
    country text NOT NULL,
    admin1_len smallint NOT NULL,
    part_full text NOT NULL,
    comment text
);


--
-- Name: TABLE admin1_help; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.admin1_help IS 'help table to translate the current geo.admin1 values to the 2 or 3 character iso 3166-2 admin1 codes + display info';


--
-- Name: COLUMN admin1_help.iso2; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.admin1_help.iso2 IS 'The ISO 3166-1 alpha-2 – two-letter country code';


--
-- Name: COLUMN admin1_help.country; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.admin1_help.country IS 'The country for the iso2 code';


--
-- Name: COLUMN admin1_help.admin1_len; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.admin1_help.admin1_len IS 'The length of the iso 3166-2 admin1 code per country';


--
-- Name: COLUMN admin1_help.comment; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.admin1_help.comment IS 'comment starts with OK -> cities names can be displayed with iso 3166-2 admin1 codes as suffix';


--
-- Name: altnames; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.altnames (
    altname_id integer NOT NULL,
    geo_id integer NOT NULL,
    lang_code character varying(7),
    lang_script text,
    altname text NOT NULL,
    ispreferred boolean,
    isshort boolean,
    iscolloquial boolean,
    ishistoric boolean,
    from_period text,
    to_period text
);


--
-- Name: TABLE altnames; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.altnames IS 'Alternate names with language codes and geo_id - from geonames.org';


--
-- Name: COLUMN altnames.altname_id; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.altname_id IS 'Primary key for the alternate name';


--
-- Name: COLUMN altnames.geo_id; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.geo_id IS 'Id of the city, village, ilsland, ... in table geo';


--
-- Name: COLUMN altnames.lang_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.lang_code IS 'iso 639 language code, 2 or 3 characters, or 4 to 7 character pseudo code (see table languages).
supported language codes (for search terms in the femalepressure website) are
- the six official languages of the UN + German: ar, zh, en, fr, ru, es, de (Arabic, Chinese, English, French, Russian, Spanish, German)
- five useful pseudo codes: post - postal code, iata - 3 letter airport, abbr - abbreviation, link - to mostly wikipedia, wkdt - wikidata id';


--
-- Name: COLUMN altnames.lang_script; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.lang_script IS 'script part of lang_code, splitted off using hyphen, mostly an iso2 country code';


--
-- Name: COLUMN altnames.altname; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.altname IS 'alternate name or name variant';


--
-- Name: COLUMN altnames.ispreferred; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.ispreferred IS 'true if this alternate name is an official/preferred name';


--
-- Name: COLUMN altnames.isshort; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.isshort IS 'true if this is a short name like ''California'' for ''State of California''';


--
-- Name: COLUMN altnames.iscolloquial; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.iscolloquial IS 'true f this alternate name is a colloquial or slang term. Example: ''Big Apple'' for ''New York''';


--
-- Name: COLUMN altnames.ishistoric; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.ishistoric IS 'true if this alternate name is historic and was used in the past. Example ''Bombay'' for ''Mumbai''';


--
-- Name: COLUMN altnames.from_period; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.from_period IS 'from period when the name was used';


--
-- Name: COLUMN altnames.to_period; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.altnames.to_period IS 'to period when the name was used';


--
-- Name: altnames_en; Type: MATERIALIZED VIEW; Schema: geo; Owner: -
--

CREATE MATERIALIZED VIEW geo.altnames_en AS
 SELECT DISTINCT ON (altnames.geo_id) altnames.geo_id,
    altnames.altname,
    altnames.altname_id,
    altnames.lang_code,
    altnames.ispreferred,
    altnames.isshort
   FROM geo.altnames
  WHERE ((altnames.altname ~ '^[[:ascii:]ÄÖÜäöü]+$'::text) AND (((altnames.lang_code)::text = 'en'::text) OR (altnames.lang_code IS NULL)) AND (altnames.iscolloquial IS NULL) AND (altnames.ishistoric IS NULL))
  ORDER BY altnames.geo_id, altnames.lang_code, altnames.ispreferred, altnames.isshort DESC, altnames.altname_id DESC
  WITH NO DATA;


--
-- Name: MATERIALIZED VIEW altnames_en; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON MATERIALIZED VIEW geo.altnames_en IS 'The preferred name for geo items: The first item (ascii + ÄÖÜäöü only) from a list sorted by lang_code (en or null) asc, ispreferred asc, isshort desc, altname_id desc';


--
-- Name: continents; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.continents (
    cont_code character(2) NOT NULL,
    continent text NOT NULL,
    geo_id integer NOT NULL
);


--
-- Name: TABLE continents; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.continents IS 'the continents - referenced in table countries. in geonames.org there is an additional listing of countries for each continent which is different from the reference in countries. E.g. Cyprus is in this listing part of Asia.';


--
-- Name: COLUMN continents.cont_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.continents.cont_code IS 'code for the continent. referenced in table countries';


--
-- Name: COLUMN continents.continent; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.continents.continent IS 'name of the continent';


--
-- Name: COLUMN continents.geo_id; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.continents.geo_id IS 'geo_id from geonames.org, does not reference table geo (no countries and continents in table geo)';


--
-- Name: countries; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.countries (
    iso2 character(2) NOT NULL,
    iso3 character(3) NOT NULL,
    isonum character varying(3) NOT NULL,
    fips character(2),
    country text NOT NULL,
    capital text,
    area_km2 real NOT NULL,
    population bigint NOT NULL,
    cont_code character(2) NOT NULL,
    tld text,
    curr_code text,
    curr_name text,
    phone text,
    post_code_format text,
    post_code_regex text,
    languages text[] NOT NULL,
    geo_id integer NOT NULL,
    neighbours character(2)[],
    equivalentfipscode character(2),
    dependent_on character(2)[],
    flag character(2) GENERATED ALWAYS AS ((chr((ascii("left"((iso2)::text, 1)) + 127397)) || chr((ascii("right"((iso2)::text, 1)) + 127397)))) STORED
);


--
-- Name: TABLE countries; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.countries IS 'country information : iso codes, fips codes, languages, capital ,...
beneath materialized view geo_v table countries is the only other table used  by the app';


--
-- Name: COLUMN countries.iso2; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.iso2 IS 'The countrycode XK temporarily stands for Kosvo:
http://geonames.wordpress.com/2010/03/08/xk-country-code-for-kosovo/
CS (Serbia and Montenegro) with geonameId = 8505033 no longer exists, but is needed for historic geonameIds.
AN (the Netherlands Antilles) was dissolved on 10 October 2010, but is needed for historic geonameIds.';


--
-- Name: COLUMN countries.iso3; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.iso3 IS 'The ISO 3166-1 alpha-3 Three-letter country codes defined in ISO 3166-1
to represent countries, dependent territories, and special areas of geographical interest.
They allow a better visual association between the codes and the country names than the two-letter alpha-2 codes ';


--
-- Name: COLUMN countries.isonum; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.isonum IS 'The ISO 3166-1 Three-digit numeric code to identify countries.
An advantage of numeric codes over alphabetic codes is script (writing system) independence.
Another advantage is that when countries merge or split, they will get a new numeric code, while the alphabetic code stays in use for (a part of) that country. A persistent number is needed in datasets with historical country information.';


--
-- Name: COLUMN countries.fips; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.fips IS 'FIPS (Federal Information Processing Standards of the United States, withdrawn since 2008) country codes for Countries, Dependencies, Areas of Special Sovereignty';


--
-- Name: COLUMN countries.country; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.country IS 'Country (or territorry) name as specified in ISO 3166-1 alpha-2 codes in english';


--
-- Name: COLUMN countries.capital; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.capital IS 'The country''s capital';


--
-- Name: COLUMN countries.area_km2; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.area_km2 IS 'The country''s area in km²';


--
-- Name: COLUMN countries.population; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.population IS 'The country''s population';


--
-- Name: COLUMN countries.cont_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.cont_code IS 'The country''s continent, references table continents';


--
-- Name: COLUMN countries.tld; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.tld IS 'The country''s top level domain (including the leading dot)';


--
-- Name: COLUMN countries.curr_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.curr_code IS 'A number of territories are not included in ISO 4217, because their currencies
are not per se an independent currency, but a variant of another currency. These currencies are:
1. FO : Faroese krona (1:1 pegged to the Danish krone)
2. GG : Guernsey pound (1:1 pegged to the pound sterling)
3. JE : Jersey pound (1:1 pegged to the pound sterling)
4. IM : Isle of Man pound (1:1 pegged to the pound sterling)
5. TV : Tuvaluan dollar (1:1 pegged to the Australian dollar).
6. CK : Cook Islands dollar (1:1 pegged to the New Zealand dollar).
The following non-ISO codes are, however, sometimes used: GGP for the Guernsey pound,
JEP for the Jersey pound and IMP for the Isle of Man pound (http://en.wikipedia.org/wiki/ISO_4217)
A list of currency symbols is available here: http://forum.geonames.org/gforum/posts/list/437.page
another list with fractional units is here: http://forum.geonames.org/gforum/posts/list/1961.page';


--
-- Name: COLUMN countries.curr_name; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.curr_name IS 'Name of the country''s currency';


--
-- Name: COLUMN countries.phone; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.phone IS 'The country''s international dialing code';


--
-- Name: COLUMN countries.post_code_format; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.post_code_format IS 'The country''s post code format - # for a digit, @ for a (capital) character';


--
-- Name: COLUMN countries.post_code_regex; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.post_code_regex IS 'A regular expression for the country''s post code';


--
-- Name: COLUMN countries.languages; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.languages IS 'Lists the languages spoken in a country ordered by the number of speakers.
The language code is a ''locale'' where any two-letter primary-tag is an ISO-639 language abbreviation and any
two-letter initial subtag is an ISO-3166 country code. Example: es-AR is the Spanish variant spoken in Argentina.';


--
-- Name: COLUMN countries.geo_id; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.geo_id IS 'geo_id from geonames.org, does not reference table geo (no countries and continents in geo)';


--
-- Name: COLUMN countries.neighbours; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.neighbours IS 'Array of iso2 country codes of the country''s neighbours';


--
-- Name: COLUMN countries.equivalentfipscode; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.equivalentfipscode IS 'Equivalents for the withdrawn fips code';


--
-- Name: COLUMN countries.dependent_on; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.dependent_on IS 'The controlling state if the country is a dependent area or territory.
As array (for Antarctica), data derived from hierarchy.txt, type dependency';


--
-- Name: COLUMN countries.flag; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.countries.flag IS 'For every capital letter A-Z there is an equivalent regional indicator symbol 🇦-🇿.
Unicode codepoint of A is 65 and of 🇦 127462. The difference of 127397 is consistent for all regional indicators.
An emoji flag is constructed by the text rendering of your operating system using the concationation of
the 2 regional indicators corresponding to the 2 capital characters of the iso2 country code.';


--
-- Name: feature_classes; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.feature_classes (
    f_class character(1) NOT NULL,
    description text NOT NULL
);


--
-- Name: TABLE feature_classes; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.feature_classes IS 'The main structure of the non hirachical geonames entries';


--
-- Name: COLUMN feature_classes.f_class; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.feature_classes.f_class IS 'capital letter, abbriviation of the feature class, referenced in table geo.
View geo_v (all data for the app) contains only class P (populated places) and the islands from class T';


--
-- Name: COLUMN feature_classes.description; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.feature_classes.description IS 'a short description of the feature class';


--
-- Name: feature_codes; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.feature_codes (
    f_class character(1) NOT NULL,
    f_code character varying(5) NOT NULL,
    feature text NOT NULL,
    description text
);


--
-- Name: TABLE feature_codes; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.feature_codes IS 'name and description for feature classes and their feature codes';


--
-- Name: COLUMN feature_codes.f_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.feature_codes.f_code IS 'abbriviation of the feature code with 2-5 capital letters, referenced in table geo';


--
-- Name: COLUMN feature_codes.feature; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.feature_codes.feature IS 'a short description of the feature code';


--
-- Name: COLUMN feature_codes.description; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.feature_codes.description IS 'long description of the feature code';


--
-- Name: geo; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.geo (
    geo_id integer NOT NULL,
    name text NOT NULL,
    asciiname text,
    latitude real NOT NULL,
    longitude real NOT NULL,
    f_class character(1) NOT NULL,
    f_code character varying(5) NOT NULL,
    iso2 character(2) NOT NULL,
    iso2_alt character(2)[],
    admin1 text,
    admin2 text,
    admin3 text,
    admin4 text,
    admin5 text,
    population bigint NOT NULL,
    elevation integer,
    elevmodel integer,
    timezone text,
    moddate date NOT NULL,
    adm1key text GENERATED ALWAYS AS (
CASE
    WHEN (admin1 ~ '[^0]'::text) THEN (((iso2)::text || '.'::text) || admin1)
    ELSE NULL::text
END) STORED,
    adm2key text GENERATED ALWAYS AS (
CASE
    WHEN (admin2 ~ '[^0]'::text) THEN (((((iso2)::text || '.'::text) || regexp_replace(COALESCE(admin1, ''::text), '^0+$'::text, ''::text)) || '.'::text) || admin2)
    ELSE NULL::text
END) STORED,
    adm3key text GENERATED ALWAYS AS (
CASE
    WHEN (admin3 ~ '[^0]'::text) THEN (((((((iso2)::text || '.'::text) || regexp_replace(COALESCE(admin1, ''::text), '^0+$'::text, ''::text)) || '.'::text) || regexp_replace(COALESCE(admin2, ''::text), '^0+$'::text, ''::text)) || '.'::text) || admin3)
    ELSE NULL::text
END) STORED,
    adm4key text GENERATED ALWAYS AS (
CASE
    WHEN (admin4 ~ '[^0]'::text) THEN (((((((((iso2)::text || '.'::text) || regexp_replace(COALESCE(admin1, ''::text), '^0+$'::text, ''::text)) || '.'::text) || regexp_replace(COALESCE(admin2, ''::text), '^0+$'::text, ''::text)) || '.'::text) || regexp_replace(COALESCE(admin3, ''::text), '^0+$'::text, ''::text)) || '.'::text) || admin4)
    ELSE NULL::text
END) STORED,
    adm5key text GENERATED ALWAYS AS (
CASE
    WHEN (admin5 ~ '[^0]'::text) THEN (((((((((((iso2)::text || '.'::text) || regexp_replace(COALESCE(admin1, ''::text), '^0+$'::text, ''::text)) || '.'::text) || regexp_replace(COALESCE(admin2, ''::text), '^0+$'::text, ''::text)) || '.'::text) || regexp_replace(COALESCE(admin3, ''::text), '^0+$'::text, ''::text)) || '.'::text) || regexp_replace(COALESCE(admin4, ''::text), '^0+$'::text, ''::text)) || '.'::text) || admin5)
    ELSE NULL::text
END) STORED,
    adm_f_code text GENERATED ALWAYS AS (
CASE
    WHEN (admin5 ~ '[^0]'::text) THEN 'ADM5'::text
    WHEN (admin4 ~ '[^0]'::text) THEN 'ADM4'::text
    WHEN (admin3 ~ '[^0]'::text) THEN 'ADM3'::text
    WHEN (admin2 ~ '[^0]'::text) THEN 'ADM2'::text
    WHEN (admin1 ~ '[^0]'::text) THEN 'ADM1'::text
    ELSE NULL::text
END) STORED,
    CONSTRAINT geo_admin1_check CHECK ((admin1 !~ '^ |\.| $'::text)),
    CONSTRAINT geo_admin2_check CHECK ((admin2 !~ '^ |\.| $'::text)),
    CONSTRAINT geo_admin3_check CHECK ((admin3 !~ '^ |\.| $'::text)),
    CONSTRAINT geo_admin4_check CHECK ((admin4 !~ '^ |\.| $'::text)),
    CONSTRAINT geo_admin5_check CHECK ((admin5 !~ '^ |\.| $'::text))
);


--
-- Name: TABLE geo; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.geo IS 'amended data from geonames.org - for detail which data are retrieved see geo.lastupdate.sed_explain where tablename = ''geo.geo''';


--
-- Name: COLUMN geo.geo_id; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.geo_id IS 'id of record in geonames database';


--
-- Name: COLUMN geo.name; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.name IS 'name of geographical point';


--
-- Name: COLUMN geo.asciiname; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.asciiname IS 'name in ascii characters';


--
-- Name: COLUMN geo.latitude; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.latitude IS 'latitude in decimal degrees (wgs84 - World Geodetic System 1984)';


--
-- Name: COLUMN geo.longitude; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.longitude IS 'longitude in decimal degrees (wgs84 - World Geodetic System 1984)';


--
-- Name: COLUMN geo.f_class; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.f_class IS 'feature class - see feature_classes (for non hierarchy records only A and P imported)';


--
-- Name: COLUMN geo.f_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.f_code IS 'feature code, maybe null - see table feature_codes';


--
-- Name: COLUMN geo.iso2; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.iso2 IS 'ISO-3166 2-letter country code, see table countries, not null for f_class P';


--
-- Name: COLUMN geo.iso2_alt; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.iso2_alt IS 'array of alternate ISO-3166 2-letter country codes (in load file comma separated)';


--
-- Name: COLUMN geo.admin1; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.admin1 IS 'together with iso2 code for 1st level admin division (states in the US)';


--
-- Name: COLUMN geo.admin2; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.admin2 IS 'code for the 2nd administrative division, a county in the US';


--
-- Name: COLUMN geo.admin3; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.admin3 IS 'code for the 3rd level administrative division';


--
-- Name: COLUMN geo.admin4; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.admin4 IS 'code for the 4th level administrative division';


--
-- Name: COLUMN geo.admin5; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.admin5 IS 'code for the 5th level administrative division, imported from adminCodes5.txt';


--
-- Name: COLUMN geo.population; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.population IS 'population of this location. 0 if not set or unknown or, maybe actually 0';


--
-- Name: COLUMN geo.elevation; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.elevation IS 'elevation in meters';


--
-- Name: COLUMN geo.elevmodel; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.elevmodel IS 'digital elevation model, srtm3 or gtopo30, average elevation of 3''''x3'''' (ca 90mx90m)
or 30''''x30'''' (ca 900mx900m) area in meters. srtm processed by cgiar/ciat.';


--
-- Name: COLUMN geo.timezone; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.timezone IS 'the IANA timezone id, see table timezones, not null for f_class P';


--
-- Name: COLUMN geo.moddate; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.moddate IS 'date of last modification';


--
-- Name: COLUMN geo.adm1key; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.adm1key IS 'calculated field to find names for admin divisions: iso2 + modified admin1 code (null if only zeros), concatenated with a dot, no dots on start or end';


--
-- Name: COLUMN geo.adm2key; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.adm2key IS 'calculated field to find names for admin divisions: iso2 + modified admin1-2 code (null if only zeros), concatenated with a dot, no dots on start or end';


--
-- Name: COLUMN geo.adm3key; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.adm3key IS 'calculated field to find names for admin divisions: iso2 + modified admin1-3 code (null if only zeros), concatenated with a dot, no dots on start or end';


--
-- Name: COLUMN geo.adm4key; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.adm4key IS 'calculated field to find names for admin divisions: iso2 + modified admin1-4 code (null if only zeros), concatenated with a dot, no dots on start or end';


--
-- Name: COLUMN geo.adm5key; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.adm5key IS 'calculated field to find names for admin divisions: iso2 + modified admin1-5 code (null if only zeros), concatenated with a dot, no dots on start or end';


--
-- Name: COLUMN geo.adm_f_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo.adm_f_code IS 'calculated field to find names for admin divisions: the f_code (ADM1-5) in f_class A (administrative divisions) - derived from the highest modified admin1-5 code';


--
-- Name: geo_v; Type: MATERIALIZED VIEW; Schema: geo; Owner: -
--

CREATE MATERIALIZED VIEW geo.geo_v AS
 WITH a1 AS (
         SELECT g.adm1key,
            lower(COALESCE(a.altname, g.name)) AS a1_name,
                CASE
                    WHEN ((g.iso2 = 'US'::bpchar) AND ((g.f_code)::text <> 'PPLC'::text)) THEN substr(g.adm1key, 4)
                    WHEN (g.iso2 = 'CA'::bpchar) THEN ac.altname
                    ELSE NULL::text
                END AS iso2admin1,
            1 AS a1_ind
           FROM ((geo.geo g
             LEFT JOIN geo.altnames_en a USING (geo_id))
             LEFT JOIN geo.altnames ac ON (((ac.geo_id = g.geo_id) AND ((ac.lang_code)::text = 'abbr'::text) AND (length(ac.altname) = 2) AND (g.adm1key ~~ 'CA%'::text))))
          WHERE ((g.f_class = 'A'::bpchar) AND (g.adm_f_code = 'ADM1'::text) AND ((g.f_code)::text = 'ADM1'::text))
        ), a2 AS (
         SELECT g.adm2key,
            lower(COALESCE(a.altname, g.name)) AS a2_name,
            2 AS a2_ind
           FROM (geo.geo g
             LEFT JOIN geo.altnames_en a USING (geo_id))
          WHERE ((g.f_class = 'A'::bpchar) AND (g.adm_f_code = 'ADM2'::text) AND ((g.f_code)::text = 'ADM2'::text))
        ), a3 AS (
         SELECT g.adm3key,
            lower(COALESCE(a.altname, g.name)) AS a3_name,
            3 AS a3_ind
           FROM (geo.geo g
             LEFT JOIN geo.altnames_en a USING (geo_id))
          WHERE ((g.f_class = 'A'::bpchar) AND (g.adm_f_code = 'ADM3'::text) AND ((g.f_code)::text = 'ADM3'::text))
        ), a4 AS (
         SELECT g.adm4key,
            lower(COALESCE(a.altname, g.name)) AS a4_name,
            4 AS a4_ind
           FROM (geo.geo g
             LEFT JOIN geo.altnames_en a USING (geo_id))
          WHERE ((g.f_class = 'A'::bpchar) AND (g.adm_f_code = 'ADM4'::text) AND ((g.f_code)::text = 'ADM4'::text))
        ), a5 AS (
         SELECT g.adm5key,
            lower(COALESCE(a.altname, g.name)) AS a5_name,
            5 AS a5_ind
           FROM (geo.geo g
             LEFT JOIN geo.altnames_en a USING (geo_id))
          WHERE ((g.f_class = 'A'::bpchar) AND (g.adm_f_code = 'ADM5'::text) AND ((g.f_code)::text = 'ADM5'::text))
        ), c AS (
         SELECT g.geo_id,
            lower(concat(COALESCE(a.altname, g.name), (', '::text || a1.iso2admin1))) AS name,
            fp_admin.lt_unaccent(COALESCE(a.altname, g.name)) AS search_name,
            g.population,
            g.f_class,
            g.f_code,
            g.latitude,
            g.longitude,
            g.iso2,
            ARRAY[g.admin1, g.admin2, g.admin3, g.admin4, g.admin5] AS admin1_5,
            ARRAY[a1.adm1key, a2.adm2key, a3.adm3key, a4.adm4key, a5.adm5key] AS adm1_5key,
            GREATEST(a1.a1_ind, a2.a2_ind, a3.a3_ind, a4.a4_ind, a5.a5_ind) AS adm_maxind,
            g.adm_f_code,
            ARRAY[a1.a1_name, a2.a2_name, a3.a3_name, a4.a4_name, a5.a5_name] AS a1_5name,
            count(g.iso2) OVER (PARTITION BY g.iso2, (lower(concat(COALESCE(a.altname, g.name), (', '::text || a1.iso2admin1))))) AS iso2_cnt,
            ARRAY[count(a1.adm1key) OVER (PARTITION BY g.iso2, a1.adm1key, (lower(concat(COALESCE(a.altname, g.name), (', '::text || a1.iso2admin1))))), count(a2.adm2key) OVER (PARTITION BY g.iso2, a1.adm1key, a2.adm2key, (lower(concat(COALESCE(a.altname, g.name), (', '::text || a1.iso2admin1))))), count(a3.adm3key) OVER (PARTITION BY g.iso2, a1.adm1key, a2.adm2key, a3.adm3key, (lower(concat(COALESCE(a.altname, g.name), (', '::text || a1.iso2admin1))))), count(a4.adm4key) OVER (PARTITION BY g.iso2, a1.adm1key, a2.adm2key, a3.adm3key, a4.adm4key, (lower(concat(COALESCE(a.altname, g.name), (', '::text || a1.iso2admin1))))), count(a5.adm5key) OVER (PARTITION BY g.iso2, a1.adm1key, a2.adm2key, a3.adm3key, a4.adm4key, a5.adm5key, (lower(concat(COALESCE(a.altname, g.name), (', '::text || a1.iso2admin1)))))] AS a1_5cnt
           FROM ((((((geo.geo g
             LEFT JOIN geo.altnames_en a ON ((a.geo_id = g.geo_id)))
             LEFT JOIN a1 ON ((a1.adm1key = g.adm1key)))
             LEFT JOIN a2 ON ((a2.adm2key = g.adm2key)))
             LEFT JOIN a3 ON ((a3.adm3key = g.adm3key)))
             LEFT JOIN a4 ON ((a4.adm4key = g.adm4key)))
             LEFT JOIN a5 ON ((a5.adm5key = g.adm5key)))
          WHERE (g.f_class > 'A'::bpchar)
        ), s AS (
         SELECT c_1.geo_id,
                CASE
                    WHEN (c_1.iso2 = ANY ('{US,CA}'::bpchar[])) THEN
                    CASE
                        WHEN (1 < ANY (c_1.a1_5cnt)) THEN
                        CASE
                            WHEN (fp_admin.lt_unaccent(c_1.a1_5name[c_1.adm_maxind]) ~~ ('%'::text || c_1.search_name)) THEN
                            CASE
                                WHEN ((c_1.adm_maxind = 1) OR (array_length(array_remove(c_1.a1_5name[2:5], NULL::text), 1) = 1)) THEN NULL::text
                                ELSE array_to_string(trim_array(array_remove(c_1.a1_5name[2:5], NULL::text), 1), ', '::text)
                            END
                            WHEN (array_length(array_remove(c_1.a1_5name[2:5], NULL::text), 1) <= 3) THEN array_to_string(c_1.a1_5name[2:5], ', '::text)
                            ELSE array_to_string((c_1.a1_5name[2:3] || c_1.a1_5name[5]), ', '::text)
                        END
                        ELSE NULL::text
                    END
                    ELSE
                    CASE
                        WHEN (((1 < c_1.iso2_cnt) OR (1 < ANY (c_1.a1_5cnt))) AND (c_1.adm_maxind IS NOT NULL)) THEN
                        CASE
                            WHEN (fp_admin.lt_unaccent(c_1.a1_5name[c_1.adm_maxind]) ~~ ('%'::text || c_1.search_name)) THEN
                            CASE
                                WHEN ((c_1.adm_maxind = 1) OR (array_length(array_remove(c_1.a1_5name, NULL::text), 1) = 1)) THEN NULL::text
                                WHEN (array_length(trim_array(array_remove(c_1.a1_5name, NULL::text), 1), 1) <= 3) THEN array_to_string(trim_array(array_remove(c_1.a1_5name, NULL::text), 1), ', '::text)
                                ELSE array_to_string(((trim_array(array_remove(c_1.a1_5name, NULL::text), 1))[1:2] || (trim_array(array_remove(c_1.a1_5name, NULL::text), 1))[4]), ', '::text)
                            END
                            WHEN (array_length(array_remove(c_1.a1_5name, NULL::text), 1) <= 3) THEN array_to_string(c_1.a1_5name, ', '::text)
                            ELSE array_to_string((c_1.a1_5name[1:2] || c_1.a1_5name[c_1.adm_maxind]), ', '::text)
                        END
                        ELSE NULL::text
                    END
                END AS state_admin
           FROM c c_1
        )
 SELECT c.geo_id,
    c.name,
    c.search_name,
    lower(cn.country) AS country,
    s.state_admin,
    row_number() OVER (PARTITION BY c.name, (lower(cn.country)), s.state_admin ORDER BY c.population DESC, c.f_class, c.geo_id DESC) AS duplicate_rank,
    t.cont_code,
    lower(t.continent) AS continent,
    c.population,
    c.f_class,
    c.f_code,
    f.feature,
    cn.flag,
    c.latitude,
    c.longitude,
    ((((((('https://www.openstreetmap.org/?mlat='::text || c.latitude) || '&mlon='::text) || c.longitude) || '#map=10/'::text) || c.latitude) || '/'::text) || c.longitude) AS osm_link,
    c.iso2,
    c.adm1_5key,
    c.adm_maxind,
    c.iso2_cnt,
    c.a1_5cnt,
    c.adm_f_code,
    c.admin1_5,
    c.a1_5name
   FROM ((((c
     JOIN s ON ((s.geo_id = c.geo_id)))
     JOIN geo.countries cn ON ((cn.iso2 = c.iso2)))
     JOIN geo.continents t ON ((t.cont_code = cn.cont_code)))
     JOIN geo.feature_codes f ON (((f.f_code)::text = (c.f_code)::text)))
  WITH NO DATA;


--
-- Name: MATERIALIZED VIEW geo_v; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON MATERIALIZED VIEW geo.geo_v IS 'geonames geo data for easy display of the geo items. does not contain administrative divisions! - the most necessary divisions are in the field state_admin. uses view altnames_en to provide names in english';


--
-- Name: COLUMN geo_v.geo_id; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.geo_id IS 'id of record in geonames database';


--
-- Name: COLUMN geo_v.name; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.name IS 'name of geographical point in lower case, including iso2 state code for US and Canada';


--
-- Name: COLUMN geo_v.search_name; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.search_name IS 'unaccented lower case name without iso2 state code, has it''s own index';


--
-- Name: COLUMN geo_v.country; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.country IS 'name of the country in lower case. items without a country, e.g. no man''s land, are not part of the fp data subset';


--
-- Name: COLUMN geo_v.state_admin; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.state_admin IS 'field to reduce the ambiguity of city names. Only set if name + country is ambigous, 3 names are set at most, if the ambiguity persists:
	US and Canada - 1) lower case name of the 2nd order subdivision within the country (county), due to the city''s state code
	US and Canada - 2) lower case name of the 3rd order subdivision within the country
	US and Canada - 3) the finest granularity available, i.e. the 5th or, if 5th not available, the 4th order subdivision within the country
	other countries - 1) lower case name of the 1st order subdivision within the country (state in the US)
	other countries - 2) lower case name of the 2nd order subdivision within the country (county in the US)
	other countries - 3) the finest granularity available, i.e. the 5th down to the 3rd order subdivision within the country, depending on availability.
	general rule for all state_admin: if the last item (highest granularity) contains the search_name, it''s omitted and eventually replaced by the next lower item.
	-> still ambigous cities should be made unique in the respective queries by sort (population desc, f_class asc) and using DISTINCT ON (name, country, state_admin)';


--
-- Name: COLUMN geo_v.duplicate_rank; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.duplicate_rank IS 'rank of duplicates by priority. the geo_id with the highest priority gets rank 1. duplicates are cities with the same name, country and state_admin. priority sort is population desc, f_class, geo_id desc';


--
-- Name: COLUMN geo_v.cont_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.cont_code IS 'for easy use in queries, from table continents';


--
-- Name: COLUMN geo_v.continent; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.continent IS 'the country''s lower case continent (not the other way round - from the continent perspective cyprus would be in asia, not europe 🧐';


--
-- Name: COLUMN geo_v.population; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.population IS 'provided by geonames community. 0 is either correct or equivalent for null';


--
-- Name: COLUMN geo_v.f_class; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.f_class IS 'feature class - see geo.feature_classes (only A and P imported)';


--
-- Name: COLUMN geo_v.f_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.f_code IS 'feature code, maybe null - see table geo.feature_codes';


--
-- Name: COLUMN geo_v.feature; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.feature IS 'name of the feature code';


--
-- Name: COLUMN geo_v.flag; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.flag IS 'the country''s flag, generated from iso2 - see ddl of geo.countries';


--
-- Name: COLUMN geo_v.latitude; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.latitude IS 'latitude in decimal degrees (wgs84 - World Geodetic System 1984)';


--
-- Name: COLUMN geo_v.longitude; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.longitude IS 'longitude in decimal degrees (wgs84 - World Geodetic System 1984)';


--
-- Name: COLUMN geo_v.osm_link; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.osm_link IS 'link to the location of the geographical point in openstreetmap, with marker and zoom factor 10 - between city and state.
	the following google maps link is a hack to get the zoom level working - see https://stackoverflow.com/questions/32806084/google-map-zoom-parameter-in-url-not-working
	zoom level  1: World, 5: Landmass/continent, 10: City, 15: Streets, 20: Buildings
	google maps format for a location link with marker and zoom level 10: https://maps.google.com/?q=48.20849%2C16.37208&ll=48.20849%2C16.37208&z=10
	in fact I prefer osm (openstreetmap) to google maps. openstreetmap format for a location link with marker and zoom level 10: see any osm_link';


--
-- Name: COLUMN geo_v.iso2; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.iso2 IS 'ISO-3166 2-letter country code, see table countries, not null for all records retrieved from geonames';


--
-- Name: COLUMN geo_v.adm1_5key; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.adm1_5key IS 'array of keys to the country''s subdivisions, from 1st order (state in the US) to 5th order - derived from iso2 + admin1_5';


--
-- Name: COLUMN geo_v.adm_maxind; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.adm_maxind IS 'index of the last not null item in the adm1_5key array';


--
-- Name: COLUMN geo_v.iso2_cnt; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.iso2_cnt IS 'count of cities with the same name within the country';


--
-- Name: COLUMN geo_v.a1_5cnt; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.a1_5cnt IS 'array of counts of cities with the same name within the country''s 1st (state in the US) to 5th order subdivision, all values not null';


--
-- Name: COLUMN geo_v.adm_f_code; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.adm_f_code IS 'ident with the f_code for admin entries (ADM1-5), but based on adm1key-adm5key';


--
-- Name: COLUMN geo_v.admin1_5; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.admin1_5 IS 'array of the geonames codes for the country''s subdivisions, from 1st order (state in the US) to 5th order';


--
-- Name: COLUMN geo_v.a1_5name; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.geo_v.a1_5name IS 'array of the admin names in english for the country''s subdivisions, from 1st order (state in the US) to 5th order';


--
-- Name: languages; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.languages (
    lang3 character varying(7),
    lang2 text,
    lang1 character(2),
    language text NOT NULL,
    lang_code character varying(7) GENERATED ALWAYS AS (COALESCE(lang1, (lang2)::bpchar, (lang3)::bpchar)) STORED NOT NULL
);


--
-- Name: TABLE languages; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.languages IS 'languages and pseudo codes (e.g. post for postal codes or iata for airport codes), referenced in table altnames';


--
-- Name: COLUMN languages.lang3; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.languages.lang3 IS 'ISO 639-3 3-letter lang. codes + 4-7 letter pseudo codes for altnames, e.g. post, iata, link';


--
-- Name: COLUMN languages.lang2; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.languages.lang2 IS 'ISO 639-2 3-letter lang. codes. when 2 639-2 codes, the bibliographic (derived from the English name) has an * and the terminological is ident with ISO 639-3 and resembles the ISO 639-1 code';


--
-- Name: COLUMN languages.lang1; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.languages.lang1 IS 'ISO 639-1 2-letter lang. codes, for major languages. prefered code in altnames';


--
-- Name: lastupdate; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.lastupdate (
    schemaname text NOT NULL,
    tablename text NOT NULL,
    source text NOT NULL,
    sourcedate date NOT NULL,
    action geo.upd_action NOT NULL,
    finished timestamp with time zone NOT NULL,
    sed_cmd text,
    sed_explain text
);


--
-- Name: TABLE lastupdate; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.lastupdate IS 'catalog showing the last run of update for each imported table';


--
-- Name: COLUMN lastupdate.schemaname; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.lastupdate.schemaname IS 'The table''s schema';


--
-- Name: COLUMN lastupdate.tablename; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.lastupdate.tablename IS 'The table''s name';


--
-- Name: COLUMN lastupdate.source; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.lastupdate.source IS 'source from where the data were downloaded (url / location)';


--
-- Name: COLUMN lastupdate.sourcedate; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.lastupdate.sourcedate IS 'Date when the download happened. The modification and delete files have the 1 day before as part of their name. This means: Yesterdays data + all changes from yesterday result in todays data.';


--
-- Name: COLUMN lastupdate.action; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.lastupdate.action IS 'update and load have 2 sub actions, upsert (insert + on confilct update) and finish (delete after upsert)
update - the modification and delete files (for tables geo and altnames) are processed
load - the data files themselves, e.g. allCountries.txt are processed with delta upsert and delta delete
create - the table was dropped, newly created and loaded, processing the data files, e.g. allCountries.txt';


--
-- Name: COLUMN lastupdate.finished; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.lastupdate.finished IS 'timestamp when the action for the table was finished';


--
-- Name: COLUMN lastupdate.sed_cmd; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.lastupdate.sed_cmd IS 'sed command to create load files for \\copy. the command is intended for \\setenv sed_cmd :sed_cmd
-> notice :sed_cmd is unquoted! Don''t use double backslashes. the sed call is as follows: sed -En "$sed_cmd" ...';


--
-- Name: COLUMN lastupdate.sed_explain; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.lastupdate.sed_explain IS 'comment to explain the sed_cmd (patterns, actions, etc.)';


--
-- Name: timezones; Type: TABLE; Schema: geo; Owner: -
--

CREATE TABLE geo.timezones (
    iso2 character(2) NOT NULL,
    timezone text NOT NULL,
    gmt_offset real NOT NULL,
    dst_offset real NOT NULL,
    raw_offset real NOT NULL
);


--
-- Name: TABLE timezones; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON TABLE geo.timezones IS 'Table for the IANA timezones, with iso2 country codes';


--
-- Name: COLUMN timezones.iso2; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.timezones.iso2 IS 'The ISO 3166-1 alpha-2 – two-letter country code';


--
-- Name: COLUMN timezones.timezone; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.timezones.timezone IS 'The IANA timezone id (also known as a TZ identifier or tzdata name): a standardized, region-based format maintained by the Internet Assigned Numbers Authority (IANA) to uniquely identify a time zone.
Pattern: Continent/City or Area/Location (e.g., Europe/Vienna, America/New_York, Asia/Tokyo).
Naming Convention: They are usually named after the largest city or a representative region within that time zone.';


--
-- Name: COLUMN timezones.gmt_offset; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.timezones.gmt_offset IS 'GMT offset 1. Jan 2022 (GMT - Greenwich Mean Time)';


--
-- Name: COLUMN timezones.dst_offset; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.timezones.dst_offset IS 'DST offset 1. Jul 2022 (DST - Daylight Saving Time)';


--
-- Name: COLUMN timezones.raw_offset; Type: COMMENT; Schema: geo; Owner: -
--

COMMENT ON COLUMN geo.timezones.raw_offset IS 'rawOffset (independant of DST)';


--
-- Name: members member_id; Type: DEFAULT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members ALTER COLUMN member_id SET DEFAULT nextval('fp_admin.members_member_id_seq'::regclass);


--
-- Name: pronouns_catalog rank; Type: DEFAULT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.pronouns_catalog ALTER COLUMN rank SET DEFAULT nextval('fp_admin.pronouns_catalog_rank_seq'::regclass);


--
-- Name: bookmarks bookmarks_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.bookmarks
    ADD CONSTRAINT bookmarks_pkey PRIMARY KEY (member_id, bookmark_id);


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (category);


--
-- Name: db_deployments db_deployments_checksum_key; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.db_deployments
    ADD CONSTRAINT db_deployments_checksum_key UNIQUE (checksum);


--
-- Name: db_deployments db_deployments_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.db_deployments
    ADD CONSTRAINT db_deployments_pkey PRIMARY KEY (version, file);


--
-- Name: eventartists eventartists_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.eventartists
    ADD CONSTRAINT eventartists_pkey PRIMARY KEY (date, event, location, rank);


--
-- Name: events events_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (date, event, location);


--
-- Name: fieldsgenres_conn fieldsgenres_conn_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.fieldsgenres_conn
    ADD CONSTRAINT fieldsgenres_conn_pkey PRIMARY KEY (member_id, name);


--
-- Name: fieldsgenres fieldsgenres_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.fieldsgenres
    ADD CONSTRAINT fieldsgenres_pkey PRIMARY KEY (name);


--
-- Name: geo_conn geo_conn_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.geo_conn
    ADD CONSTRAINT geo_conn_pkey PRIMARY KEY (member_id, geo_id);


--
-- Name: hist_attributes hist_attributes_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.hist_attributes
    ADD CONSTRAINT hist_attributes_pkey PRIMARY KEY (member_id, attribute, created, value);


--
-- Name: hist_catalog hist_catalog_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.hist_catalog
    ADD CONSTRAINT hist_catalog_pkey PRIMARY KEY (attribute);


--
-- Name: httpcodes httpcodes_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.httpcodes
    ADD CONSTRAINT httpcodes_pkey PRIMARY KEY (status);


--
-- Name: legacy_del legacy_del_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.legacy_del
    ADD CONSTRAINT legacy_del_pkey PRIMARY KEY (member_id);


--
-- Name: linkcheck_changes linkcheck_changes_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkcheck_changes
    ADD CONSTRAINT linkcheck_changes_pkey PRIMARY KEY (link, ts);


--
-- Name: linkcheck_hosts linkcheck_hosts_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkcheck_hosts
    ADD CONSTRAINT linkcheck_hosts_pkey PRIMARY KEY (host);


--
-- Name: linkcheck_rules linkcheck_rules_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkcheck_rules
    ADD CONSTRAINT linkcheck_rules_pkey PRIMARY KEY (rule);


--
-- Name: linkchecks linkchecks_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkchecks
    ADD CONSTRAINT linkchecks_pkey PRIMARY KEY (link);


--
-- Name: links links_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.links
    ADD CONSTRAINT links_pkey PRIMARY KEY (category, link_name);


--
-- Name: log log_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.log
    ADD CONSTRAINT log_pkey PRIMARY KEY (member_id, ts, action);


--
-- Name: max_catalog max_catalog_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.max_catalog
    ADD CONSTRAINT max_catalog_pkey PRIMARY KEY (table_name, type);


--
-- Name: media_catalog media_catalog_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.media_catalog
    ADD CONSTRAINT media_catalog_pkey PRIMARY KEY (name);


--
-- Name: media_dom media_dom_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.media_dom
    ADD CONSTRAINT media_dom_pkey PRIMARY KEY (dom_part);


--
-- Name: members members_email_key; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members
    ADD CONSTRAINT members_email_key UNIQUE (email);


--
-- Name: members members_email_tobe_key; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members
    ADD CONSTRAINT members_email_tobe_key UNIQUE (email_tobe);


--
-- Name: members members_old_login_key; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members
    ADD CONSTRAINT members_old_login_key UNIQUE (old_login);


--
-- Name: members members_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members
    ADD CONSTRAINT members_pkey PRIMARY KEY (member_id);


--
-- Name: members members_slug_key; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members
    ADD CONSTRAINT members_slug_key UNIQUE (slug);


--
-- Name: ml_requests ml_requests_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.ml_requests
    ADD CONSTRAINT ml_requests_pkey PRIMARY KEY (member_id, request);


--
-- Name: names names_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.names
    ADD CONSTRAINT names_pkey PRIMARY KEY (member_id, name_type, rank);


--
-- Name: podcast_embed podcast_embed_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.podcast_embed
    ADD CONSTRAINT podcast_embed_pkey PRIMARY KEY (number, is_special, field, link);


--
-- Name: podcasts podcasts_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.podcasts
    ADD CONSTRAINT podcasts_pkey PRIMARY KEY (number, is_special);


--
-- Name: press press_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.press
    ADD CONSTRAINT press_pkey PRIMARY KEY (date, journal, article);


--
-- Name: projects projects_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.projects
    ADD CONSTRAINT projects_pkey PRIMARY KEY (year_from, project);


--
-- Name: pronouns_catalog pronouns_catalog_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.pronouns_catalog
    ADD CONSTRAINT pronouns_catalog_pkey PRIMARY KEY (pronouns);


--
-- Name: pronouns_catalog pronouns_catalog_rank_key; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.pronouns_catalog
    ADD CONSTRAINT pronouns_catalog_rank_key UNIQUE (rank);


--
-- Name: sessions sessions_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.sessions
    ADD CONSTRAINT sessions_pkey PRIMARY KEY (token);


--
-- Name: sourcelinks sourcelinks_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.sourcelinks
    ADD CONSTRAINT sourcelinks_pkey PRIMARY KEY (link, table_name, fld_name);


--
-- Name: sources_cat sources_cat_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.sources_cat
    ADD CONSTRAINT sources_cat_pkey PRIMARY KEY (table_name, fld_name);


--
-- Name: staticlinks staticlinks_pkey; Type: CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.staticlinks
    ADD CONSTRAINT staticlinks_pkey PRIMARY KEY (link, file);


--
-- Name: admin1_help admin1_help_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.admin1_help
    ADD CONSTRAINT admin1_help_pkey PRIMARY KEY (iso2);


--
-- Name: altnames altnames_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.altnames
    ADD CONSTRAINT altnames_pkey PRIMARY KEY (altname_id);


--
-- Name: continents continents_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.continents
    ADD CONSTRAINT continents_pkey PRIMARY KEY (cont_code);


--
-- Name: countries countries_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.countries
    ADD CONSTRAINT countries_pkey PRIMARY KEY (iso2);


--
-- Name: feature_classes feature_classes_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.feature_classes
    ADD CONSTRAINT feature_classes_pkey PRIMARY KEY (f_class);


--
-- Name: feature_codes feature_codes_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.feature_codes
    ADD CONSTRAINT feature_codes_pkey PRIMARY KEY (f_code);


--
-- Name: geo geo_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.geo
    ADD CONSTRAINT geo_pkey PRIMARY KEY (geo_id);


--
-- Name: languages languages_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.languages
    ADD CONSTRAINT languages_pkey PRIMARY KEY (lang_code);


--
-- Name: lastupdate lastupdate_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.lastupdate
    ADD CONSTRAINT lastupdate_pkey PRIMARY KEY (schemaname, tablename);


--
-- Name: timezones timezones_pkey; Type: CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.timezones
    ADD CONSTRAINT timezones_pkey PRIMARY KEY (timezone);


--
-- Name: geo_conn_geo_id_idx; Type: INDEX; Schema: fp_admin; Owner: -
--

CREATE INDEX geo_conn_geo_id_idx ON fp_admin.geo_conn USING btree (geo_id);


--
-- Name: linkcheck_changes_ts_idx; Type: INDEX; Schema: fp_admin; Owner: -
--

CREATE INDEX linkcheck_changes_ts_idx ON fp_admin.linkcheck_changes USING btree (ts);


--
-- Name: members_member_status_member_id_idx; Type: INDEX; Schema: fp_admin; Owner: -
--

CREATE INDEX members_member_status_member_id_idx ON fp_admin.members USING btree (member_status, member_id);


--
-- Name: names_member_id_name_idx; Type: INDEX; Schema: fp_admin; Owner: -
--

CREATE UNIQUE INDEX names_member_id_name_idx ON fp_admin.names USING btree (member_id, name) WHERE (name_type = ANY (ARRAY['display_name'::fp_admin.name_type, 'alias'::fp_admin.name_type]));


--
-- Name: names_member_id_name_type_name_idx; Type: INDEX; Schema: fp_admin; Owner: -
--

CREATE UNIQUE INDEX names_member_id_name_type_name_idx ON fp_admin.names USING btree (member_id, name_type, name) WHERE (name_type <> 'booking_contact'::fp_admin.name_type);


--
-- Name: names_member_id_name_type_web_link_idx; Type: INDEX; Schema: fp_admin; Owner: -
--

CREATE UNIQUE INDEX names_member_id_name_type_web_link_idx ON fp_admin.names USING btree (member_id, name_type, web_link) WHERE (name_type <> 'booking_contact'::fp_admin.name_type);


--
-- Name: names_member_id_region_project_name_email_web_link_phone_idx; Type: INDEX; Schema: fp_admin; Owner: -
--

CREATE UNIQUE INDEX names_member_id_region_project_name_email_web_link_phone_idx ON fp_admin.names USING btree (member_id, region_project, name, email, web_link, phone) NULLS NOT DISTINCT WHERE (name_type = 'booking_contact'::fp_admin.name_type);


--
-- Name: altnames_en_geo_id_altname_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE UNIQUE INDEX altnames_en_geo_id_altname_idx ON geo.altnames_en USING btree (geo_id, altname);


--
-- Name: altnames_geo_id_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE INDEX altnames_geo_id_idx ON geo.altnames USING btree (geo_id);


--
-- Name: geo_adm1key_geo_id_name_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE UNIQUE INDEX geo_adm1key_geo_id_name_idx ON geo.geo USING btree (adm1key) INCLUDE (geo_id, name) WHERE ((f_class = 'A'::bpchar) AND (adm_f_code = 'ADM1'::text) AND ((f_code)::text = 'ADM1'::text));


--
-- Name: geo_adm2key_geo_id_name_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE UNIQUE INDEX geo_adm2key_geo_id_name_idx ON geo.geo USING btree (adm2key) INCLUDE (geo_id, name) WHERE ((f_class = 'A'::bpchar) AND (adm_f_code = 'ADM2'::text) AND ((f_code)::text = 'ADM2'::text));


--
-- Name: geo_adm3key_geo_id_name_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE UNIQUE INDEX geo_adm3key_geo_id_name_idx ON geo.geo USING btree (adm3key) INCLUDE (geo_id, name) WHERE ((f_class = 'A'::bpchar) AND (adm_f_code = 'ADM3'::text) AND ((f_code)::text = 'ADM3'::text));


--
-- Name: geo_adm4key_geo_id_name_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE UNIQUE INDEX geo_adm4key_geo_id_name_idx ON geo.geo USING btree (adm4key) INCLUDE (geo_id, name) WHERE ((f_class = 'A'::bpchar) AND (adm_f_code = 'ADM4'::text) AND ((f_code)::text = 'ADM4'::text));


--
-- Name: geo_adm5key_geo_id_name_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE UNIQUE INDEX geo_adm5key_geo_id_name_idx ON geo.geo USING btree (adm5key) INCLUDE (geo_id, name) WHERE ((f_class = 'A'::bpchar) AND (adm_f_code = 'ADM5'::text) AND ((f_code)::text = 'ADM5'::text));


--
-- Name: geo_f_class_f_code_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE INDEX geo_f_class_f_code_idx ON geo.geo USING btree (f_class, f_code);


--
-- Name: geo_v_city_search_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE INDEX geo_v_city_search_idx ON geo.geo_v USING btree (search_name text_pattern_ops) INCLUDE (geo_id, name, country, state_admin, population) WHERE ((duplicate_rank = 1) AND ((f_code)::text <> 'PPLX'::text));


--
-- Name: geo_v_geo_id_idx; Type: INDEX; Schema: geo; Owner: -
--

CREATE INDEX geo_v_geo_id_idx ON geo.geo_v USING btree (geo_id);


--
-- Name: names a_set_web_link_sm; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER a_set_web_link_sm BEFORE INSERT OR UPDATE OF web_link, web_link_sm ON fp_admin.names FOR EACH ROW EXECUTE FUNCTION fp_admin.set_web_link_sm();


--
-- Name: names aliases; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER aliases AFTER INSERT OR DELETE OR UPDATE ON fp_admin.names FOR EACH ROW EXECUTE FUNCTION fp_admin.aliases();


--
-- Name: ml_requests check_ml_requests; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER check_ml_requests BEFORE INSERT ON fp_admin.ml_requests FOR EACH ROW EXECUTE FUNCTION fp_admin.check_ml_requests();


--
-- Name: fieldsgenres_conn max_watch; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER max_watch BEFORE INSERT OR DELETE OR UPDATE ON fp_admin.fieldsgenres_conn FOR EACH ROW EXECUTE FUNCTION fp_admin.max_watch();


--
-- Name: geo_conn max_watch; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER max_watch BEFORE INSERT OR DELETE OR UPDATE ON fp_admin.geo_conn FOR EACH ROW EXECUTE FUNCTION fp_admin.max_watch();


--
-- Name: names max_watch; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER max_watch BEFORE INSERT OR DELETE OR UPDATE ON fp_admin.names FOR EACH ROW EXECUTE FUNCTION fp_admin.max_watch();


--
-- Name: linkchecks set_link_sm; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER set_link_sm BEFORE INSERT OR UPDATE OF link, link_sm ON fp_admin.linkchecks FOR EACH ROW EXECUTE FUNCTION fp_admin.set_web_link_sm();


--
-- Name: fieldsgenres update_fieldsgenres_v; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER update_fieldsgenres_v AFTER INSERT OR DELETE OR UPDATE OR TRUNCATE ON fp_admin.fieldsgenres FOR EACH STATEMENT EXECUTE FUNCTION fp_admin.refresh_fieldsgenres_v();


--
-- Name: media_dom update_media_dom; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER update_media_dom AFTER INSERT OR DELETE OR UPDATE ON fp_admin.media_dom FOR EACH ROW EXECUTE FUNCTION fp_admin.update_media_dom();


--
-- Name: members update_members; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER update_members BEFORE INSERT OR DELETE OR UPDATE ON fp_admin.members FOR EACH ROW EXECUTE FUNCTION fp_admin.update_members();


--
-- Name: podcast_embed update_podcast_embed; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER update_podcast_embed AFTER INSERT OR DELETE OR UPDATE ON fp_admin.podcast_embed FOR EACH ROW EXECUTE FUNCTION fp_admin.update_podcast_embed();


--
-- Name: podcasts update_podcasts; Type: TRIGGER; Schema: fp_admin; Owner: -
--

CREATE TRIGGER update_podcasts AFTER INSERT OR DELETE OR UPDATE ON fp_admin.podcasts FOR EACH ROW EXECUTE FUNCTION fp_admin.update_podcasts();


--
-- Name: altnames update_altnames_en; Type: TRIGGER; Schema: geo; Owner: -
--

CREATE TRIGGER update_altnames_en AFTER INSERT OR DELETE OR UPDATE OR TRUNCATE ON geo.altnames FOR EACH STATEMENT EXECUTE FUNCTION geo.refresh_altnames_en();


--
-- Name: altnames update_geo_v; Type: TRIGGER; Schema: geo; Owner: -
--

CREATE TRIGGER update_geo_v AFTER INSERT OR DELETE OR UPDATE OR TRUNCATE ON geo.altnames FOR EACH STATEMENT EXECUTE FUNCTION geo.refresh_geo_v();


--
-- Name: continents update_geo_v; Type: TRIGGER; Schema: geo; Owner: -
--

CREATE TRIGGER update_geo_v AFTER INSERT OR DELETE OR UPDATE OR TRUNCATE ON geo.continents FOR EACH STATEMENT EXECUTE FUNCTION geo.refresh_geo_v();


--
-- Name: countries update_geo_v; Type: TRIGGER; Schema: geo; Owner: -
--

CREATE TRIGGER update_geo_v AFTER INSERT OR DELETE OR UPDATE OR TRUNCATE ON geo.countries FOR EACH STATEMENT EXECUTE FUNCTION geo.refresh_geo_v();


--
-- Name: feature_codes update_geo_v; Type: TRIGGER; Schema: geo; Owner: -
--

CREATE TRIGGER update_geo_v AFTER INSERT OR DELETE OR UPDATE OR TRUNCATE ON geo.feature_codes FOR EACH STATEMENT EXECUTE FUNCTION geo.refresh_geo_v();


--
-- Name: geo update_geo_v; Type: TRIGGER; Schema: geo; Owner: -
--

CREATE TRIGGER update_geo_v AFTER INSERT OR DELETE OR UPDATE OR TRUNCATE ON geo.geo FOR EACH STATEMENT EXECUTE FUNCTION geo.refresh_geo_v();


--
-- Name: bookmarks bookmarks_bookmark_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.bookmarks
    ADD CONSTRAINT bookmarks_bookmark_id_fkey FOREIGN KEY (bookmark_id) REFERENCES fp_admin.members(member_id) ON DELETE CASCADE;


--
-- Name: bookmarks bookmarks_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.bookmarks
    ADD CONSTRAINT bookmarks_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE CASCADE;


--
-- Name: eventartists eventartists_date_event_location_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.eventartists
    ADD CONSTRAINT eventartists_date_event_location_fkey FOREIGN KEY (date, event, location) REFERENCES fp_admin.events(date, event, location) MATCH FULL ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: eventartists eventartists_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.eventartists
    ADD CONSTRAINT eventartists_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE SET NULL;


--
-- Name: fieldsgenres_conn fieldsgenres_conn_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.fieldsgenres_conn
    ADD CONSTRAINT fieldsgenres_conn_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE CASCADE;


--
-- Name: fieldsgenres_conn fieldsgenres_conn_name_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.fieldsgenres_conn
    ADD CONSTRAINT fieldsgenres_conn_name_fkey FOREIGN KEY (name) REFERENCES fp_admin.fieldsgenres(name) ON UPDATE CASCADE;


--
-- Name: fieldsgenres fieldsgenres_parent_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.fieldsgenres
    ADD CONSTRAINT fieldsgenres_parent_fkey FOREIGN KEY (parent) REFERENCES fp_admin.fieldsgenres(name) ON UPDATE CASCADE;


--
-- Name: geo_conn geo_conn_geo_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.geo_conn
    ADD CONSTRAINT geo_conn_geo_id_fkey FOREIGN KEY (geo_id) REFERENCES geo.geo(geo_id);


--
-- Name: geo_conn geo_conn_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.geo_conn
    ADD CONSTRAINT geo_conn_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE CASCADE;


--
-- Name: hist_attributes hist_attributes_attribute_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.hist_attributes
    ADD CONSTRAINT hist_attributes_attribute_fkey FOREIGN KEY (attribute) REFERENCES fp_admin.hist_catalog(attribute) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: hist_attributes hist_attributes_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.hist_attributes
    ADD CONSTRAINT hist_attributes_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE CASCADE;


--
-- Name: linkcheck_changes linkcheck_changes_admin_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkcheck_changes
    ADD CONSTRAINT linkcheck_changes_admin_fkey FOREIGN KEY (admin) REFERENCES fp_admin.members(member_id) ON DELETE SET NULL;


--
-- Name: linkchecks linkchecks_admin_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkchecks
    ADD CONSTRAINT linkchecks_admin_fkey FOREIGN KEY (admin) REFERENCES fp_admin.members(member_id) ON DELETE SET NULL;


--
-- Name: linkchecks linkchecks_link_sm_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkchecks
    ADD CONSTRAINT linkchecks_link_sm_fkey FOREIGN KEY (link_sm) REFERENCES fp_admin.media_catalog(name) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: linkchecks linkchecks_r_admin_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkchecks
    ADD CONSTRAINT linkchecks_r_admin_fkey FOREIGN KEY (r_admin) REFERENCES fp_admin.members(member_id) ON DELETE SET NULL;


--
-- Name: linkchecks linkchecks_rule_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.linkchecks
    ADD CONSTRAINT linkchecks_rule_fkey FOREIGN KEY (rule) REFERENCES fp_admin.linkcheck_rules(rule) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: links links_category_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.links
    ADD CONSTRAINT links_category_fkey FOREIGN KEY (category) REFERENCES fp_admin.categories(category) ON UPDATE CASCADE;


--
-- Name: media_dom media_dom_sm_name_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.media_dom
    ADD CONSTRAINT media_dom_sm_name_fkey FOREIGN KEY (sm_name) REFERENCES fp_admin.media_catalog(name) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: members members_admin_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members
    ADD CONSTRAINT members_admin_id_fkey FOREIGN KEY (admin_id) REFERENCES fp_admin.members(member_id) ON DELETE SET NULL;


--
-- Name: members members_invite_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members
    ADD CONSTRAINT members_invite_id_fkey FOREIGN KEY (inviter_id) REFERENCES fp_admin.members(member_id) ON DELETE SET NULL;


--
-- Name: members members_pronouns_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.members
    ADD CONSTRAINT members_pronouns_fkey FOREIGN KEY (pronouns) REFERENCES fp_admin.pronouns_catalog(pronouns);


--
-- Name: ml_requests ml_requests_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.ml_requests
    ADD CONSTRAINT ml_requests_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE CASCADE;


--
-- Name: names names_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.names
    ADD CONSTRAINT names_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE CASCADE;


--
-- Name: names names_web_link_sm_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.names
    ADD CONSTRAINT names_web_link_sm_fkey FOREIGN KEY (web_link_sm) REFERENCES fp_admin.media_catalog(name) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: podcast_embed podcast_embed_number_is_special_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.podcast_embed
    ADD CONSTRAINT podcast_embed_number_is_special_fkey FOREIGN KEY (number, is_special) REFERENCES fp_admin.podcasts(number, is_special) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: podcasts podcasts_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.podcasts
    ADD CONSTRAINT podcasts_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE SET NULL;


--
-- Name: press press_iso2_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.press
    ADD CONSTRAINT press_iso2_fkey FOREIGN KEY (iso2) REFERENCES geo.countries(iso2);


--
-- Name: sessions sessions_member_id_fkey; Type: FK CONSTRAINT; Schema: fp_admin; Owner: -
--

ALTER TABLE ONLY fp_admin.sessions
    ADD CONSTRAINT sessions_member_id_fkey FOREIGN KEY (member_id) REFERENCES fp_admin.members(member_id) ON DELETE CASCADE;


--
-- Name: altnames altnames_geo_id_fkey; Type: FK CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.altnames
    ADD CONSTRAINT altnames_geo_id_fkey FOREIGN KEY (geo_id) REFERENCES geo.geo(geo_id) ON DELETE CASCADE;


--
-- Name: countries countries_cont_code_fkey; Type: FK CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.countries
    ADD CONSTRAINT countries_cont_code_fkey FOREIGN KEY (cont_code) REFERENCES geo.continents(cont_code);


--
-- Name: feature_codes feature_codes_f_class_fkey; Type: FK CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.feature_codes
    ADD CONSTRAINT feature_codes_f_class_fkey FOREIGN KEY (f_class) REFERENCES geo.feature_classes(f_class);


--
-- Name: geo geo_f_class_fkey; Type: FK CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.geo
    ADD CONSTRAINT geo_f_class_fkey FOREIGN KEY (f_class) REFERENCES geo.feature_classes(f_class);


--
-- Name: geo geo_f_code_fkey; Type: FK CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.geo
    ADD CONSTRAINT geo_f_code_fkey FOREIGN KEY (f_code) REFERENCES geo.feature_codes(f_code);


--
-- Name: geo geo_iso2_fkey; Type: FK CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.geo
    ADD CONSTRAINT geo_iso2_fkey FOREIGN KEY (iso2) REFERENCES geo.countries(iso2);


--
-- Name: geo geo_timezone_fkey; Type: FK CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.geo
    ADD CONSTRAINT geo_timezone_fkey FOREIGN KEY (timezone) REFERENCES geo.timezones(timezone);


--
-- Name: timezones timezones_iso2_fkey; Type: FK CONSTRAINT; Schema: geo; Owner: -
--

ALTER TABLE ONLY geo.timezones
    ADD CONSTRAINT timezones_iso2_fkey FOREIGN KEY (iso2) REFERENCES geo.countries(iso2);


--
-- PostgreSQL database dump complete
--

\unrestrict fp


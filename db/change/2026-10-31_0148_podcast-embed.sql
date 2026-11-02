set search_path to fp_admin;
/* THIS SQL FILE CONTAINS
	- CREATE TABLE MEDIA_CATALOG -> also used by app
	- CREATE TABLE MEDIA_DOM -> also used by app
	- CREATE trigger FUNCTION UPDATE_MEDIA_DOM
	- CREATE after trigger UPDATE_MEDIA_DOM on TABLE MEDIA_DOM
	- CREATE trigger FUNCTION SET_WEB_LINK_SM -> also used by trigger on table names
	- CREATE TABLE LINKCHECKS - one row per link: what the link check found, and what a person decided
	- CREATE TRIGGER SET_LINK_SM on LINKCHECKS
	- CREATE TABLE LINKCHECK_CHANGES - one row per change of result or status, and per verdict
	- CREATE TABLE LINKCHECK_HOSTS - per host: does it answer 404 for a page that was never there
	- CREATE TABLE LINKCHECK_RULES - one row per link-check rule
	- CREATE TABLE HTTPCODES
	- CREATE TABLE STATICLINKS
	- CREATE TABLE SOURCES_CAT - catalog of sources of links
	- CREATE TABLE SOURCELINKS
	- CREATE FUNCTION GET_EMBED_LINKS - extracts embedded external links from href value
	- CREATE FUNCTION REPLACE_EMBED_LINK - replaces an external link in a field with embedded links
	- CREATE TABLE PODCAST_EMBED -> for embedded links in table podcasts
	- CREATE trigger FUNCTION UPDATE_PODCAST_EMBED
	- CREATE TRIGGER UPDATE_PODCAST_EMBED
	- CREATE trigger FUNCTION UPDATE_PODCASTS
	- CREATE TRIGGER UPDATE_PODCASTS
*/
---------------------------------------------------------------------
/* CREATE TABLE MEDIA_CATALOG */
---------------------------------------------------------------------
-- drop table media_catalog;
-- create table media_catalog (
-- 	name text primary key check (name <> '' and name = trim(name)),
-- 	importance real not null default 50
-- );
-- comment on table media_catalog is 'the social media we know, with their importance for sorting. which domains lead to a medium is in media_dom';
-- comment on column media_catalog.name is 'name of the social medium. the domain parts leading to that social medium are in table media_dom. the app shows public/icons/<name>.svg, so every medium needs that file';
-- comment on column media_catalog.importance is '% value (with optional decimal places) to sort the list descending';
---------------------------------------------------------------------
/* CREATE TABLE MEDIA_DOM */
---------------------------------------------------------------------
-- begin;
-- -- create temp table media_dom_tmp (like media_dom);
-- insert into media_dom_tmp select * from media_dom;
-- drop table media_dom;
-- create table media_dom (
-- 	dom_part text primary key
-- 		check(dom_part ~ '^(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)(?:\.(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-))*$'),
-- 	sm_name text not null references media_catalog on update cascade on delete cascade
-- );
-- comment on table media_dom is 'domain parts for social media links';
-- comment on column media_dom.dom_part is 'one or more domain labels splitted with dots. punycode domain parts must be decoded. the checking regex is adapted from the link datatype.
-- if a dom_part is found in the domain part of a link at the end or directly before the top level domain (or effective top level domain eTLD), then the link''s social medium, is determined by that dom_part.
-- a eTLD here is a domain which consists of max 2 labels where the first one is max 4 characters, that can be handled like a top level domain, e.g. co.uk.
-- there are other eTLDs - see Mozilla Public Suffix List - but in this context only the described sub set is considered.
-- regex to check a dom_part (which exists of one or more domain labels, seperated by dots) explained:
-- -- start with the start boundary of the string
-- ^
-- -- negative lookahead: must not start with a dash or the ACE prefix xn--
-- (?!(-|xn--))
-- -- non capturing group of 1-63 label characters:
-- -- allowed ascii in upper/lower case OR allowed ascii in lower mixed with non ascii
-- (?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})
-- -- followed by a negative lookbehind: must not end with a dash
-- (?<!-)
-- -- followed by a non capturing group of zero or more label characters with a leading dot
-- -- the group with the leading dot
-- (?:\.
-- 	-- all from above: negative lookahead, label characters, negative lookbehind
-- 	(?!(-|xn--))(?:[a-zA-Z0-9-]{1,63}|(?:[a-z0-9-]|[^[:ascii:]]){1,63})(?<!-)
-- -- end of the group, * as repetition for zero or more
-- )*
-- -- followed by end of string
-- $';
-- comment on column media_dom.sm_name is 'references the media_catalog.name to whom this dom_part is assigned';
-- insert into media_dom (dom_part, sm_name) select dom_part, name from media_dom_tmp;
-- commit;
------------------------------------------------------------------
/* CREATE trigger FUNCTION UPDATE_MEDIA_DOM */
------------------------------------------------------------------
-- create or replace function update_media_dom() returns trigger as $$
-- /* explanations on this function see comment below */
-- declare
-- 	-- the regex to match a link, %s replaced by the dom_part with escaped dots
-- 	regex_fmt text := '^https?://(?:[^:?/#]+\.)*%s([.:?/#]|$)';
-- begin
-- 	if TG_TABLE_NAME <> 'media_dom'::name or TG_WHEN <> 'AFTER' then
-- 		raise exception 'wrong call by % trigger % on %. only after trigger on table media_dom expected',
-- 			TG_WHEN, TG_NAME, TG_TABLE_NAME;
-- 	end if;
-- 	case TG_OP
-- 		when 'INSERT' then
-- 			update names set web_link = web_link
-- 				where web_link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
-- 			update linkchecks set link = link
-- 				where link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
-- 		when 'UPDATE' then
-- 			if NEW.dom_part <> OLD.dom_part then
-- 				update names set web_link = web_link
-- 					where web_link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'))
-- 					or web_link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
-- 				update linkchecks set link = link
-- 					where link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'))
-- 					or link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
-- 			elsif NEW.sm_name <> OLD.sm_name 
-- 			and exists(select from media_catalog where name = OLD.sm_name) then
-- 				-- only if the update of sm_name is not cascaded from media_catalog!
-- 				update names set web_link = web_link
-- 					where web_link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
-- 				update linkchecks set link = link
-- 					where link ~ format(regex_fmt, replace(NEW.dom_part, '.', '\.'));
-- 			end if;
-- 		when 'DELETE' then
-- 			-- only if the delete is not cascaded from media_catalog!
-- 			if exists(select from media_catalog where name = OLD.sm_name) then
-- 				update names set web_link = web_link
-- 					where web_link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
-- 				update linkchecks set link = link
-- 					where link ~ format(regex_fmt, replace(OLD.dom_part, '.', '\.'));
-- 			end if;
-- 	end case;
-- 	return null;	-- the normal return value for after triggers - they ignore the return value
-- end $$ language plpgsql;
-- comment on function update_media_dom is 'to be called by an after trigger on insert/update/delete on media_dom:
-- the fields names.web_link_sm and linkchecks.link_sm are set by trigger function set_web_link_sm to media_dom.sm_name if a dom_part is found in the link in a proper place.
-- the social media names in names.web_link_sm and linkchecks.link_sm are set dependent on the values in media_dom.dom_part.
-- if there are any changes, the fields names.web_link_sm and linkchecks.link_sm must be updated by a pseudo update of the respective links.
-- these pseudo updates (... where link = link) are done by this trigger function. the tables names and linkchecks must see the new values in media_dom - therefore an after trigger is needed.';
------------------------------------------------------------------
/* CREATE after trigger UPDATE_MEDIA_DOM on TABLE MEDIA_DOM */
------------------------------------------------------------------
-- drop trigger update_media_dom on media_dom;
-- create trigger update_media_dom after insert or update or delete on media_dom
-- for each row execute function update_media_dom();
------------------------------------------------------------------
/* CREATE trigger FUNCTION SET_WEB_LINK_SM -> FOR TABLE NAMES AND LINKCHECKS */
------------------------------------------------------------------
-- create or replace function set_web_link_sm() returns trigger as $$
-- /* to be called on insert/update of names.web_link, names.web_link_sm, linkchecks.link, linkchecks.link_sm.
-- 	Details and what to do if logic changes, see comment */
-- declare
-- 	m_name text;		-- the name of the social medium, e.g. facebook
-- 	new_link text;		-- value of the NEW link field in the calling table
-- 	new_sm text;		-- value of the NEW sm field in the calling table (before update)
-- 	old_sm text;		-- value of the OLD sm field in the calling table (before update)
-- 	sm_fld text;		-- name of the social media field for error message
-- 	search_dom_rv text;	-- reversed domain part of the link between dots (for easy search)
-- 	str_pos int;		-- the start of the reversed dom_part (embedded in dots) in search_dom_rv
-- 	labels text[];		-- array of domain labels, element 1 the TLD and so on
-- begin
-- 	if TG_WHEN <> 'BEFORE' or TG_LEVEL <> 'ROW' or TG_OP <> all('{INSERT, UPDATE}') then
-- 		raise exception 'trigger function set_web_link_sm is supposed to be called by row level before triggers on insert/update';
-- 	end if;
-- 	if TG_TABLE_NAME = 'names'::name then
-- 		new_link := NEW.web_link;
-- 		new_sm := NEW.web_link_sm;
-- 		sm_fld = 'web_link_sm';
-- 		if TG_OP = 'UPDATE' then
-- 			old_sm := OLD.web_link_sm;
-- 		end if;
-- 	elsif TG_TABLE_NAME = 'linkchecks'::name then
-- 		new_link := NEW.link;
-- 		new_sm := NEW.link_sm;
-- 		sm_fld = 'link_sm';
-- 		if TG_OP = 'UPDATE' then
-- 			old_sm := OLD.link_sm;
-- 		end if;
-- 	else
-- 		raise exception 'trigger function set_web_link_sm is not supposed to be called by table %', TG_TABLE_NAME::text;
-- 	end if;
-- 	-- prevent "manual" update of web_link_sm / link_sm 
-- 	if (TG_OP = 'INSERT' and new_sm is not null)
-- 	or (TG_OP = 'UPDATE' and new_sm is distinct from old_sm) then
-- 		raise exception 'the field % must not be updated (only by trigger) and must be null on insert', sm_fld;
-- 	end if;
-- 	-- return if there is no link
-- 	if new_link is null then
-- 		RETURN NEW;
-- 	end if;
-- 	-- set new_sm
-- 	-- get the reversed domain part of the link embedded in dots
-- 	search_dom_rv := '.' || reverse((regexp_match(new_link, 'https?://(([a-zA-Z0-9.-]|[^[:ascii:]])+)'))[1]) || '.';
-- 	-- search the first reversed dom_part (embedded in dots) within search_dom_rv
-- 	select sm_name, strpos(search_dom_rv, '.' || reverse(dom_part)  || '.') into m_name, str_pos
-- 	from media_dom
-- 	where strpos(search_dom_rv, '.' || reverse(dom_part)  || '.') > 0
-- 	order by strpos
-- 	limit 1;
-- 	if str_pos > 1 then
-- 		-- get an array of the labels before the dom_part (element 1 be the TLD and so on)
-- 		-- -> to avoid leading and trailing dot: start at 2, length str_pos - 2
-- 		labels := string_to_array(substr(search_dom_rv, 2, str_pos - 2), '.');
-- 		case array_length(labels, 1)
-- 			when 1 then
-- 				null;	-- do nothing, m_name stays
-- 			when 2 then
-- 				-- only eTLD with max 4 characters in the first label are accepted
-- 				if length(labels[2]) > 4 then
-- 					m_name := null;
-- 				end if;
-- 			else
-- 				-- if the dom_part is more than 2 labels before the end don't take it
-- 				m_name := null;
-- 		end case;
-- 	end if;
-- 	-- set NEW to the value of new_sm
-- 	if TG_TABLE_NAME = 'names'::name then
-- 		NEW.web_link_sm := m_name;
-- 	elsif TG_TABLE_NAME = 'linkchecks'::name then
-- 		NEW.link_sm := m_name;
-- 	end if;
-- 	RETURN NEW;
-- end $$ language plpgsql;
-- comment on function set_web_link_sm is 'on insert or update of names.web_link or linkchecks.link. if a media_dom.dom_part matches the domain part of the link, a match at the end or before the TLD or eTLD (effective top level domain) determines the media_catalog.name in web_link_sm / link_sm
-- IF THE LOGIC CHANGES
-- - The app''s corresponding function must be changed accordingly
-- - Both tables must be pseudo-updated so that this triggerfunction is called for each link:
-- 	update names set web_link = web_link where web_link is not null;
-- 	update linkchecks set link = link where link is not null;';
---------------------------------------------------------------------
/* 	CREATE TABLE LINKCHECKS - one row per link: what the link check found, and what a person decided */
---------------------------------------------------------------------
-- drop table linkchecks;
-- create table linkchecks (
-- 	link link primary key,
-- 	link_sm text references media_catalog on update cascade on delete set null,
-- 	result text check (result in ('ok', 'broken')),
-- 	rule text references linkcheck_rules on update cascade on delete set null,
-- 	evidence text,
-- 	status smallint,
-- 	error text check (error is null or status >= 800),
-- 	redir text,
-- 	location link,
-- 	check_ts timestamp (0),
-- 	check_from text check (check_from in ('local', 'server')),
-- 	since date,
-- 	verdict text check (verdict in ('ok', 'broken')),
-- 	v_ts timestamp (0),
-- 	admin integer references members on delete set null,
-- 	replacement link,
-- 	comment text,
-- 	first_seen date not null default current_date,
-- 	r_admin integer references members on delete set null,
-- 	r_ts timestamp(0) without time zone,
-- 	check ((check_ts is null) = (check_from is null) and (check_ts is null) = (since is null)),
-- 	check ((verdict is null) = (v_ts is null))
-- );
-- comment on table linkchecks is 'one row per link in the sources: what the link check found, and what a person decided.';
-- comment on column linkchecks.link is 'the link, as it is in the sources';
-- comment on column linkchecks.link_sm is 'the social medium the link belongs to. set by trigger, see set_web_link_sm()';
-- comment on column linkchecks.result is 'what the link check found: ok or broken. null: undecided';
-- comment on column linkchecks.rule is 'the rule that reached the result, see scripts/linkcheck/rules/<rule>.ts';
-- comment on column linkchecks.evidence is 'what the rule saw, or why no rule decided';
-- comment on column linkchecks.status is 'the final answer''s http status. 800 + curl''s exit code for a request that failed. null when an api rule decided';
-- comment on column linkchecks.error is 'why the request failed, only with a status of 800 or more';
-- comment on column linkchecks.redir is 'the redirect codes in order, e.g. 302 301 - more than 10 redirects lead to an error';
-- comment on column linkchecks.location is 'endpoint of (a chain of) permanent redirects if the redirect(s) start with a permanent redirect.
-- if the permanent redirect(s) is/are followed by temporary redirect(s) these redirects are only shown in field redir and status is not the status of the location, it is in this case the status of the last redirect in the chain.
-- e.g. a chain of redirects: permanent, permanent, permanent -> this is the location, temporary, temprary, permanent, temporary, permanent -> status ist the status of the link provided by this last redirection';
-- comment on column linkchecks.check_ts is 'when the link was last checked';
-- comment on column linkchecks.check_from is 'where it was checked from: local or server';
-- comment on column linkchecks.since is 'since when the result has been the same: the first check of the current series';
-- comment on column linkchecks.verdict is 'a person''s judgement: ok or broken. it holds while the result has not changed since, i.e. while v_ts >= since';
-- comment on column linkchecks.v_ts is 'when the verdict was given';
-- comment on column linkchecks.admin is 'who gave the verdict';
-- comment on column linkchecks.replacement is 'the link that should take this one''s place, set by a person or from location';
-- comment on column linkchecks.comment is 'a note, usually empty';
-- comment on column linkchecks.first_seen is 'when the link was first found in a source';
-- comment on column linkchecks.r_admin is 'who set the replacement: suggested it, or replaced the link with it';
-- comment on column linkchecks.r_ts is 'when the replacement was set';
------------------------------------------------------------------
/* CREATE TRIGGER SET_LINK_SM on LINKCHECKS */
------------------------------------------------------------------
-- create trigger set_link_sm before insert or update of link, link_sm
-- on linkchecks for each row execute function set_web_link_sm();
---------------------------------------------------------------------
/* 	CREATE TABLE LINKCHECK_CHANGES - one row per change of result or status, and per verdict */
---------------------------------------------------------------------
-- drop table linkcheck_changes;
-- create table linkcheck_changes (
-- 	link link not null,
-- 	ts timestamp (0) not null,
-- 	result text check (result in ('ok', 'broken')),
-- 	status smallint,
-- 	rule text,
-- 	check_from text check (check_from in ('local', 'server')),
-- 	verdict text check (verdict in ('ok', 'broken')),
-- 	admin integer references members on delete set null,
-- 	primary key (link, ts),
-- 	check ((check_from is null) <> (verdict is null))
-- );
-- create index on linkcheck_changes (ts);
-- comment on table linkcheck_changes is 'one row each time a link''s result or status changes, and each time a person gives a verdict. a verdict that contradicts the result points to a rule to improve. kept for one year';
-- comment on column linkcheck_changes.ts is 'when the check or the verdict happened';
-- comment on column linkcheck_changes.result is 'the result: from that check, or the one the verdict was given on';
-- comment on column linkcheck_changes.rule is 'the rule that reached the result. no foreign key, so the history outlives a deleted rule';
-- comment on column linkcheck_changes.check_from is 'set on a check row: local or server';
-- comment on column linkcheck_changes.verdict is 'set on a verdict row: ok or broken';
-- comment on column linkcheck_changes.admin is 'who gave the verdict';
---------------------------------------------------------------------
/* 	CREATE TABLE LINKCHECK_HOSTS - per host: does it answer 404 for a page that was never there */
---------------------------------------------------------------------
-- drop table linkcheck_hosts;
-- create table linkcheck_hosts (
-- 	host text primary key check (host = lower(host) and host !~ '[/@ ]|\.$|:(80|443)$'),
-- 	verdict text not null check (verdict in ('strict', 'soft404')),
-- 	status_live smallint,
-- 	status_invented smallint,
-- 	probe_url link,
-- 	invented_url link,
-- 	checked_from text not null check (checked_from in ('local', 'server')),
-- 	checked_on date not null,
-- 	location_live link,
-- 	location_invented link,
-- 	final_live smallint,
-- 	final_invented smallint,
-- 	constraint linkcheck_hosts_location_live_check
-- 		check (location_live is null or status_live between 300 and 399),
-- 	constraint linkcheck_hosts_location_invented_check
-- 		check (location_invented is null or status_invented between 300 and 399),
-- 	constraint linkcheck_hosts_redirect_check
-- 		check (verdict <> 'redirect' or location_invented is not null)
-- );
-- comment on table linkcheck_hosts is 'per host: does it answer 404 for a page that was never there and what is the result of a redirect. the link check reads it for links no rule decides (H1 to H3). no row means unknown';
-- comment on column linkcheck_hosts.host is 'full hostname, lowercased, default port stripped. subdomains are separate hosts';
-- comment on column linkcheck_hosts.verdict is 'strict: 404s a missing page, so a 200 is a verdict. soft404: answers 200 for a page that does not exist, so a 200 means nothing. redirect: redirects a missing page to location_invented';
-- comment on column linkcheck_hosts.status_live is 'the first answer of the real url after cosmetic redirects (http to https, www, trailing slash)';
-- comment on column linkcheck_hosts.status_invented is 'the first answer of the invented twin after cosmetic redirects (http to https, www, trailing slash)';
-- comment on column linkcheck_hosts.probe_url is 'the real url that was asked';
-- comment on column linkcheck_hosts.invented_url is 'the real url, last path segment replaced by fp-probe-9x7q2nosuch';
-- comment on column linkcheck_hosts.checked_from is 'local or server. the server reaches fewer hosts';
-- comment on column linkcheck_hosts.checked_on is 'date of the probe';
-- comment on column linkcheck_hosts.location_live is 'where the real url is redirected, when status_live is 3xx';
-- comment on column linkcheck_hosts.location_invented is 'where the invented twin is redirected, when status_invented is 3xx';
-- comment on column linkcheck_hosts.final_live is 'the status of the real url after all redirects. 800 + curl''s exit code when the request failed';
-- comment on column linkcheck_hosts.final_invented is 'the status of the invented twin after all redirects. 800 + curl''s exit code when the request failed';
---------------------------------------------------------------------
/* 	CREATE TABLE LINKCHECK_RULES - one row per link-check rule */
---------------------------------------------------------------------
-- drop table linkcheck_rules;
-- create table linkcheck_rules (
-- 	rule text primary key check (rule ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
-- 	active boolean not null default true,
-- 	checked_on date
-- );
-- comment on table linkcheck_rules is 'one row per link-check rule. the rule itself is the file ~/prod/deployment/linkcheck/rules/<rule>.ts; the runner adds a row for every rule it finds without one';
-- comment on column linkcheck_rules.rule is 'the rule''s name, which is also its file name without the extension -> see ~/prod/deployment/linkcheck/rules/<rule>.ts';
-- comment on column linkcheck_rules.active is 'false: the runner skips the rule, no deploy needed';
-- comment on column linkcheck_rules.checked_on is 'the last date the rule passed both its test links, one alive and one dead. written by the check runner';
---------------------------------------------------------------------
/* 	CREATE TABLE HTTPCODES
	good source for further codes: https://www.restapitutorial.com/httpstatuscodes */
---------------------------------------------------------------------
-- drop table httpcodes;
-- create table httpcodes (
-- 	status smallint primary key,
-- 	msg text not null,
-- 	description text not null,
-- 	triggers_retry boolean,
-- 	comment text,
-- 	category smallint not null generated always as (case when status < 10 then status else status / 100 end) stored,
-- 	admin_msg text
-- );
-- comment on table httpcodes is 'list of important http codes and curl errors (in category 8xx) - to analyse link check results';
-- comment on column httpcodes.status is 'the 3 digit http status code or a 1 digit category (first digit of the http code)';
-- comment on column httpcodes.msg is 'the short message';
-- comment on column httpcodes.description is 'further explanation of the code';
-- comment on column httpcodes.triggers_retry is 'a marker for error codes worth being retried';
-- comment on column httpcodes.comment is 'comment, e.g. "retry after the time specified in the retry-after header"';
-- comment on column httpcodes.category is 'calculated number of the category the code belongs to - each category is a separate entry';
-- comment on column httpcodes.admin_msg is 'a short explanation for the link check pages: what the code means and what the check does with it';
---------------------------------------------------------------------
/* 	CREATE TABLE STATICLINKS - source for brokenlinks, loaded with staticlinks.txt */
---------------------------------------------------------------------
-- create table staticlinks (
-- 	link link not null,
-- 	file text not null check(file ~ '^/?[a-zA-Z0-9_](?:[a-zA-Z0-9_.-]*[a-zA-Z0-9_])*(?:/[a-zA-Z0-9_](?:[a-zA-Z0-9_.-]*[a-zA-Z0-9_])*)+$'),
-- 	cnt smallint not null check(cnt > 0),
-- 	loaded timestamp (0) not null default current_timestamp,
-- 	primary key (link, file)
-- );
-- comment on table staticlinks is 'table to be truncated and loaded from file ~/prod/deployment/staticlinks.txt - serves as source for table linkchecks.
-- staticlinks.txt contains the app''s static links, is built outside the app''s release, and is deployed seperately to the hetzner server.';
-- format of the file staticlinks.txt: no header fields, every line contains 3 fields tab seperated: link, file (including path), count';
-- comment on column staticlinks.link is 'the static link hardcoded in the app. data type link ensures that the domain link constraints are matched';
-- comment on column staticlinks.file is 'the filename in the github repository (not on the server!) where this link belongs to. must include at least one path item.
-- the path can be absolute or relative. directory names and file name must consist of [a-zA-Z0-9_.-] and not start or end with dot or dash.';
-- comment on column staticlinks.cnt is 'count of occurrencies of this link in the file';
-- comment on column staticlinks.loaded is 'timestamp without timezone, with pecision of minute. must not show when the file was generated, shows when the actual load happened - therfore this field must not be part of the copy fieldlist';
---------------------------------------------------------------------
/* 	CREATE TABLE SOURCES_CAT - catalog of sources of links */
---------------------------------------------------------------------
-- drop table sources_cat;
-- create table sources_cat (
-- 	table_name text not null,
-- 	fld_name text not null,
-- 	fld_type text not null,
-- 	not_null bool not null default false,
-- 	man_replace bool not null default false,
-- 	man_delete bool not null default false,
-- 	excl_regex text,
-- 	primary key (table_name, fld_name)
-- );
-- comment on table sources_cat is 'catalog of sources of links (to be checked with the link check runner)';
-- comment on column sources_cat.table_name is 'unqualified name (all code is supposed to use search_path fp_admin) of the table containing links';
-- comment on column sources_cat.fld_name is 'name of the field containing the link';
-- comment on column sources_cat.fld_type is 'data type of the field containing the link. if not ''link'' then certain links may be excluded';
-- comment on column sources_cat.not_null is 'info if the link_fld can contain null values -> the query will contain where <link_fld> not null';
-- comment on column sources_cat.man_replace is 'info if link replacements in this source should be done by an admin (manually) or all occurrencies at once';
-- comment on column sources_cat.man_delete is 'info if broken links without replacement in this source should be deleted by an admin (manually) or all occurrencies at once';
-- comment on column sources_cat.excl_regex is 'regex to exclude some links if the data type of the field is not ''link'' - e.g. projects.link ''^/project''';
-- \copy sources_cat (table_name, fld_name, fld_type, not_null) from '~/prod/postgres/fp_admin/brokenlinks/new_design/sources.txt'
---------------------------------------------------------------------
/* 	CREATE TABLE SOURCELINKS */
---------------------------------------------------------------------
-- create table sourcelinks (
-- 	link link not null,
-- 	table_name text not null,
-- 	fld_name text not null,
-- 	cnt int not null check(cnt > 0),
-- 	loaded timestamp (0) not null default current_timestamp,
-- 	primary key (link, table_name, fld_name)
-- );
-- comment on table sourcelinks is 'links per source in granularity table and field (to be checked with the link check runner). dynamically loaded using table sources_cat';
-- comment on column sourcelinks.table_name is 'unqualified name (all code is supposed to use search_path fp_admin) of the table containing links';
-- comment on column sourcelinks.fld_name is 'name of the field containing the link. must be of data type link (see domain link)';
-- comment on column sourcelinks.cnt is 'count of occurrencies of this link in the field of a source table. e.g. 5 in table staticlinks means the link exists in 5 files';
-- comment on column sourcelinks.loaded is 'timestamp without timezone, with pecision of minute. shows when the actual load happened';
---------------------------------------------------------------------
/* 	CREATE FUNCTION GET_EMBED_LINKS - extracts embedded external links from href value */
---------------------------------------------------------------------
-- create or replace function get_embed_links(embed_txt text) returns table(ret_link text, ret_cnt smallint) as $$
-- begin
-- 	return query
-- 	select emb_link, count(*)::smallint
-- 	from (select (regexp_matches(embed_txt, 'href="(http[^"]+)"', 'g'))[1] as emb_link) x
-- 	group by emb_link;
-- end$$ language plpgsql;
-- comment on function get_embed_links is 'returns a table of distinct embedded external href links (ret_link) and the occurrencies of that link in the embed_txt (ret_cnt)';
---------------------------------------------------------------------
/* 	CREATE FUNCTION REPLACE_EMBED_LINK - replaces an external link in a field with embedded links */
---------------------------------------------------------------------
-- create or replace function replace_embed_link(embed_txt text, old_link text, new_link text) returns text as $$
-- begin
-- 	-- replace all occurrencies of "old_link" with "new_link"
-- 	embed_txt := replace(embed_txt, '"' || old_link || '"', '"' || new_link || '"');
-- 	-- replace all occurrencies of >old_link< or >old_link without protocol< with >new_link without protocol<
-- 	return regexp_replace(embed_txt, 
-- 						'>(https?://)?' || regexp_replace(old_link, 'https?://', '') || '<',
-- 						'>' || regexp_replace(new_link, 'https?://', '') || '<', 'g');
-- end$$ language plpgsql;
-- comment on function replace_embed_link is 'returns the text with the embedded links where the old_link is replaced with the new_link.
-- two replacements are done: 1) all occurrencies of old_link in doublequotes are replaced with new_link in doublequotes.
-- 2) all occurrencies of old_link, with or without protocol, in angel brackets, are replaced with new_link without protocol, in angel brackets. >https://example.com< is replaced with >example.com< (this will be in almost all cases the content of an a tag)';
------------------------------------------------------------------
/* CREATE TABLE PODCAST_EMBED -> for embedded links in table podcasts */
------------------------------------------------------------------
-- create table podcast_embed (
-- 	number int not null,
-- 	is_special boolean not null,
-- 	desc_link link,
-- 	track_link link,
-- 	comment_link link,
-- 	cnt smallint not null,
-- 	link link not null generated always as (coalesce(desc_link, track_link, comment_link)) stored,
-- 	check (concat(desc_link, track_link, comment_link) = link),
-- 	foreign key (number, is_special) references podcasts on delete cascade on update cascade,
-- 	primary key (number, is_special, link)
-- );
comment on table podcast_embed is 'table for embedded links in fields of table podcasts - to be loaded into table sourcelinks. only one link per record allowed. if a link is updated then trigger update_podcast_embed to updates the respective podcasts field.
statements for a fresh load of table podcast_embed:
truncate podcast_embed;
insert into podcast_embed (number, is_special, desc_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(description) on true;
insert into podcast_embed (number, is_special, track_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(array_to_string(tracklist, ''<no such 🤪 tag>'')) on true;
insert into podcast_embed (number, is_special, comment_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(comment) on true;';
-- comment on column podcast_embed.number is '1st part of foreign key referencing table podcasts';
-- comment on column podcast_embed.is_special is '2nd part of foreign key referencing table podcasts';
-- comment on column podcast_embed.desc_link is 'a href external http link in podcasts.description';
-- comment on column podcast_embed.track_link is 'a href external http link in podcasts.tracklist';
-- comment on column podcast_embed.desc_link is 'a href external http link in podcasts.comment';
-- comment on column podcast_embed.cnt is 'count of occurrencies of the link in the respective field (only one link per record allowed)';
------------------------------------------------------------------
/* CREATE trigger FUNCTION UPDATE_PODCAST_EMBED */
------------------------------------------------------------------
create or replace function update_podcast_embed() returns trigger as $$
declare
	old_fld text;
	new_fld text;
	old_link text;
	new_link text;
	podcasts_fld text;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE, DELETE}') or TG_TABLE_NAME <> 'podcast_embed'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcast_embed is supposed to be called after delete/insert/update of desc_link, track_link, comment_link on table podcast_embed';
	elsif pg_trigger_depth() > 1 then
		return null;	-- nothing to do if a trigger/referential constraint updates/inserts/deletes on table podcast_embed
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
		return null; -- ok for after triggers
	end if;
	-- update all occurrencies of old_link with new_link in the podcasts_fld
	-- two replacements are done, see function replace_embed_link
	case podcasts_fld
		when 'tracklist' then
			-- convert the tracklist array to a string, replace the link and convert back to array and update
			update podcasts set tracklist = 
				string_to_array(
					replace_embed_link(array_to_string(tracklist, delim), old_fld, new_fld),
					delim)
			where number = NEW.number and is_special = NEW.is_special;
		when 'description' then
			update podcasts set description = replace_embed_link(description, old_fld, new_fld)
			where number = NEW.number and is_special = NEW.is_special;
		when 'comment' then
			update podcasts set comment = replace_embed_link(comment, old_fld, new_fld)
			where number = NEW.number and is_special = NEW.is_special;
	end case;
	return null;  -- ok for after triggers
end$$ language plpgsql;
comment on function update_podcast_embed is 'to be called after update/insert/delete on table podcast_desclinks.
allows and does not act on triggered update/insert/delete
prevents not triggered update/insert/delete except the update of a podcast_embed.desc_link/track_link/comment_link
if the update is not done by a trigger, all instances of this link in the concerned field of table podcast (description/tracklist/comment) are updated as well.
two updates are done -> see function replace_embed_link()
such an update is e.g. done as the result of a link check (where the link is to replace), during the linkcheck process';
------------------------------------------------------------------
/* CREATE TRIGGER UPDATE_PODCAST_EMBED */
------------------------------------------------------------------
-- drop trigger update_podcast_embed on podcast_embed;
create or replace trigger update_podcast_embed after delete or insert or update on podcast_embed
for each row execute function update_podcast_embed();
------------------------------------------------------------------
/* CREATE trigger FUNCTION UPDATE_PODCASTS */
------------------------------------------------------------------
create or replace function update_podcasts() returns trigger as $$
/* to be called after insert/update of description/tracklist/comment - updates table podcast_embed */
declare
	comp_rec record;
	delim constant text := '<no such 🤪 tag>';
begin
	if TG_OP <> all('{INSERT, UPDATE}') or TG_TABLE_NAME <> 'podcasts'::name or TG_WHEN <> 'AFTER' then
		raise exception 'trigger function update_podcasts is supposed to be called after insert/update of description/tracklist/comment on table podcasts';
	elsif pg_trigger_depth() > 1 and TG_OP = 'INSERT' then
		raise exception 'no trigger is supposed to insert into table podcasts';
	elsif pg_trigger_depth() > 1 then
		-- nothing to do if a trigger updates description/tracklist/comment and nothing else
		comp_rec := OLD;
		comp_rec.description := NEW.description;
		comp_rec.tracklist := NEW.tracklist;
		comp_rec.comment := NEW.comment;
		if comp_rec is distinct from NEW then
			raise exception 'a trigger may only update the podcasts fields description/tracklist/comment, no other fields';
		end if;
		return null;	-- ok for after triggers
	end if;
	-- the normal case: a user updates an existing podcast or adds a new one
	case
		when NEW.description <> OLD.description then	-- description is not null
			if TG_OP = 'UPDATE' then
				delete from podcast_embed
				where number = NEW.number and is_special = NEW.is_special and desc_link is not null;
			end if;
			insert into podcast_embed (number, is_special, desc_link, cnt)
			select NEW.number, NEW.is_special, ret_link, ret_cnt
			from get_embed_links(NEW.description);
		when NEW.tracklist <> OLD.tracklist then	-- tracklist is not null
			if TG_OP = 'UPDATE' then
				delete from podcast_embed 
				where number = NEW.number and is_special = NEW.is_special and track_link is not null;
			end if;
			insert into podcast_embed (number, is_special, track_link, cnt)
			select NEW.number, NEW.is_special, ret_link, ret_cnt
			from get_embed_links(array_to_string(NEW.tracklist, delim));
		when NEW.comment is distinct from OLD.comment then	-- comment can be null
			if TG_OP = 'UPDATE' then
				delete from podcast_embed 
				where number = NEW.number and is_special = NEW.is_special and comment_link is not null;
			end if;
			if  NEW.comment is not null then
				insert into podcast_embed (number, is_special, comment_link, cnt)
				select NEW.number, NEW.is_special, ret_link, ret_cnt
				from get_embed_links(NEW.comment);
			end if;
		else
			return null;	-- ok for after triggers, nothing to do
	end case;
end$$ language plpgsql;
comment on function update_podcasts is 'to be called after insert/update of description/tracklist/comment - updates table podcast_embed.
if a trigger caused the update, the function returns silently without updating anything.
such a triggered update can be induced by a not triggered update in table podcast_embed, so the trigger update_podcast_embed updates table podcasts.';
------------------------------------------------------------------
/* CREATE TRIGGER UPDATE_PODCASTS */
------------------------------------------------------------------
-- drop trigger update_podcasts on podcasts;
create or replace trigger update_podcasts after insert or update of description, tracklist, comment on podcasts
for each row execute function update_podcasts();
------------------------------------------------------------------
-- load podcast_embed
alter table podcast_embed disable trigger update_podcast_embed;	-- doesn't allow inserts except by trigger
insert into podcast_embed (number, is_special, desc_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(description) on true;
insert into podcast_embed (number, is_special, track_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(array_to_string(tracklist, '<no such 🤪 tag>')) on true;
insert into podcast_embed (number, is_special, comment_link, cnt)
select number, is_special, ret_link, ret_cnt
from podcasts join get_embed_links(comment) on true;
alter table podcast_embed enable trigger update_podcast_embed;
-- load sourcelinks with podcast_embed links
insert into sourcelinks (link, table_name, fld_name, cnt)
select link, 'podcast_embed', 'desc_link', count(*)
from podcast_embed where desc_link is not null group by link union
select link, 'podcast_embed', 'track_link', count(*)
from podcast_embed where track_link is not null group by link union
select link, 'podcast_embed', 'comment_link', count(*)
from podcast_embed where comment_link is not null group by link;

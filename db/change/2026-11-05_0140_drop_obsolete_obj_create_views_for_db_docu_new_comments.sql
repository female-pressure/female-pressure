set search_path to fp_admin;
-- drop obsolete obj, create views for db docu, new comments
drop schema mig, public cascade;
drop procedure geo.insert_links;
--
-- db_functions
--
create or replace view db_functions as
select pronamespace::regnamespace || '.' || proname || ' RETURNS ' || prorettype::regtype as name,
	pronamespace::regnamespace as schema, proname, oid, 1 as sort
from pg_proc p
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where p.proowner <> 'postgres'::text::regrole
and exists (select from pg_description where objoid = p.oid)
union all
select d.description as name,
	p.pronamespace::regnamespace as schema, p.proname, objoid as oid, 2 as sort
from pg_description d join pg_proc p on p.oid = d.objoid
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where p.proowner <> 'postgres'::text::regrole
order by schema, proname, oid, sort
;
comment on view db_functions is 'for db_functions_html.psql which is to be called by maintenance.sh';
comment on column db_functions.name is 'if sort = 1 then the function name and the return datatype, if sort = 2 then the description';
comment on column db_functions.schema is 'the function/procedure''s schema';
comment on column db_functions.proname is 'the function/procedure''s procedure name';
comment on column db_functions.oid is 'the function/procedure''s object id';
comment on column db_functions.sort is 'a number to structure the html output';
--
-- db_tables
--
create or replace view db_tables as
select c.relnamespace::regnamespace || '.' || c.relname || ' - '
	|| case c.relkind
		when 'r' then 'TABLE' when 'v' then 'VIEW' when 'm' then 'MATERIALIZED VIEW' else '?'
	end as name, null as not_null, null as description, null as data_type, null as default_val,
	c.relnamespace::regnamespace as schema, c.relname, c.oid, -1 as sort
from pg_class c
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where c.relowner <> 'postgres'::text::regrole and c.relkind = any('{r, v, m}')
union all
select regexp_replace(regexp_replace(d.description, '<', '&lt;', 'g'), '>', '&gt;', 'g') as name,
	null as not_null, null as description, null as data_type, null as default_val,
	c.relnamespace::regnamespace as schema, c.relname, c.oid, 0 as sort
from pg_description d join pg_class c on c.oid = d.objoid and d.objsubid = 0
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where c.relowner <> 'postgres'::text::regrole and c.relkind = any('{r, v, m}')
union all
select a.attname as name,
	case a.attnotnull when true then 'YES' when false then null end as not_null,
	regexp_replace(regexp_replace(d.description, '<', '&lt;', 'g'), '>', '&gt;', 'g') as description,
	a.atttypid::regtype || case when a.atttypid = any('{18,1043}') -- 18 = char, 1043 = varchar
							then '(' || (a.atttypmod - 4) || ')' else '' end as data_type,
	pg_get_expr(f.adbin, f.adrelid) as default_val,
	c.relnamespace::regnamespace as schema, c.relname, c.oid, a.attnum as sort
from pg_class c
join pg_attribute a on a.attrelid = c.oid
left join pg_attrdef f on f.adrelid = a.attrelid and f.adnum = a.attnum
left join pg_description d on d.objoid = c.oid and d.objsubid = a.attnum
where a.attnum > 0 and a.attisdropped = false
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
and c.relowner <> 'postgres'::text::regrole and c.relkind = any('{r, v, m}')
order by schema, relname, oid, sort
;
comment on view db_tables is 'for db_tables_html.psql which is to be called by maintenance.sh';
comment on column db_tables.name is 'if sort = -1 then the qualified name and type (TABLE / VIEW / MATERIALIZED VIEW)
if sort = 0 then the table''s / view''s / materialized view''s description
if sort > 0 then the name of a column (in ascending order as the table/v/mat.v is defined)';
comment on column db_tables.not_null is 'YES if the column doesn''t allow null values, null otherwise';
comment on column db_tables.description is 'the column''s description';
comment on column db_tables.data_type is 'the column''s data type -> for custom data types see db_types';
comment on column db_tables.default_val is 'the column''s default value - if a default is defined';
comment on column db_tables.schema is 'the schema this record belongs to';
comment on column db_tables.relname is 'the name of the table/view/materialized view or the name of the column';
comment on column db_tables.oid is 'the record''s object id';
comment on column db_tables.sort is 'a number to structure the html output';
--
-- db_types
--
create or replace view db_types as
select concat(p.typnamespace::regnamespace, '.', p.typname, ' - ',
		case p.typtype
			when 'd' then 'DOMAIN, basetype ' || b.typname
				|| case when b.typname = any('{char,varchar}')
					then '(' || (p.typtypmod - 4)::text || ')' else '' end
			when 'e' then 'ENUM' else '?' end) as name,
	null as enumlabel, null as enumorder,
	p.typnamespace::regnamespace as schema, p.typtype, p.typname, -2 as sort
from pg_type p
left join pg_type b on p.typbasetype = b.oid
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where p.typowner <> 'postgres'::text::regrole and p.typtype = any('{d, e}')
union all						-- description
select regexp_replace(regexp_replace(d.description, '<', '&lt;', 'g'), '>', '&gt;', 'g') as name,
	null as enumlabel, null as enumorder,
	p.typnamespace::regnamespace as schema, p.typtype, p.typname, -1 as sort
from pg_type p
join pg_description d on d.objoid = p.oid
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where p.typowner <> 'postgres'::text::regrole and p.typtype = any('{d, e}')
union all						-- enum sub header
select null as name, 'enumlabel' as enumlabel, 'enumorder' as enumorder,
	p.typnamespace::regnamespace as schema, p.typtype, p.typname, 0 as sort
from pg_type p
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where p.typowner <> 'postgres'::text::regrole and p.typtype = 'e'
union all						-- enum labels
select null as name, enumlabel, enumsortorder::text as enumorder,
	p.typnamespace::regnamespace as schema, p.typtype, p.typname, enumsortorder::int as sort
from pg_type p
join pg_enum e on enumtypid = p.oid
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where p.typowner <> 'postgres'::text::regrole and p.typtype = 'e'
union all						-- domain constraints
select c.conname as name, 
 regexp_replace(regexp_replace(pg_get_constraintdef(c.oid, true), '<', '&lt;', 'g'), '>', '&gt;', 'g') as enumlabel,
	null as enumorder,
	p.typnamespace::regnamespace as schema, p.typtype, p.typname, 500 as sort
from pg_type p
join pg_constraint c on c.contypid = p.oid
-- Within a view definition postgres cannot store a literal constant of the type regrole ('postgres'::regrole)
where p.typowner <> 'postgres'::text::regrole and p.typtype = 'd'
order by schema, typtype, typname, sort
;
comment on view db_types is 'for db_types_html.psql which is to be called by maintenance.sh';
comment on column db_types.name is 'if sort = -2 then the qualified name, type and base type. There are 2 types:
	- ENUM - a enumeration, e.g. disclosure: public, members, privat
	- DOMAIN - a datatype with specific constraints, e.g. link (type for html links)
	each type has a base type, e.g. for link the base type is text
if sort = -1 then the type''s description
if sort >= 0 and < 500 then the name field is empty (null)
if sort = 500 then the name of a DOMAIN constraint';
comment on column db_types.enumlabel is 'if sort = 0 then a header for the ENUM sub table
if sort > 0 and < 500 then the value of the ENUM item
if sort = 500 then the definition of a DOMAIN constraint, else enumlabel is null';
comment on column db_types.enumorder is 'if sort = 0 then a header for the ENUM sub table
if sort > 0 and < 500 then the enum sort order (1 for the first enum value, 2 for the second, ...), else enumorder is null';
comment on column db_types.schema is 'the schema this record belongs to';
comment on column db_types.typtype is 'the short name for the type: e for ENUM, d for DOMAIN';
comment on column db_types.typname is 'the name of the ENUM (enumeration, e.g. disclosure) or of the DOMAIN (e.g. link)';
comment on column db_types.sort is 'a number to structure the html output';
--
-- comments on functions without comment yet
--
comment on function refresh_fieldsgenres_v is 'refreshs the materialized view fieldsgenres_v on any update (insert/update/delete/truncate) of table fieldsgenres';
comment on function geo.distance is 'Distance between 2 Latitude-Longitude points (WGS84), calculated with Haversine formula 
https://www.w3tutorials.net/blog/calculate-distance-between-two-latitude-longitude-points-haversine-formula
Haversine formula calculates the distance on a sphere, not considering that the earth is flattened on the poles
returns distance in kilometers';
comment on function geo.refresh_altnames_en is 'refreshs the materialized view altnames_en on any update (insert/update/delete/truncate) of geo data';
comment on function geo.refresh_geo_v is 'refreshs the materialized view geo_v on any update (insert/update/delete/truncate) of geo data';

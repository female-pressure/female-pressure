-- Function: fp_admin.lt_unaccent(text)
-- returns the given text lower case, trimmed and unaccented, using the default dictionary, i.e. äöü -> aou

CREATE OR REPLACE FUNCTION fp_admin.lt_unaccent(text)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE PARALLEL SAFE STRICT
AS $function$ select lower(fp_admin.unaccent(trim(from $1))); $function$


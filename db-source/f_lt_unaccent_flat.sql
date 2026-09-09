-- Function: fp_admin.lt_unaccent_flat(text)
-- returns only the letters and numeric digits of the result of function lt_unaccent (see comment on lt_unaccent).
-- if there are no letters or numeric digits in the result of lt_unaccent, null is returned.
-- which letters and numeric digits are included depens on the databases LC_CTYPE. The LC_CTYPE of this db is en_US.UTF-8 - that means:
-- all UNICODE letters and numeric digits, e.g. abc123٠١٢٣٤٥٦٧٨٩وَاحِدَة – اثْنَتَان𡨸漢字𭨡倱 and so on are returned. not returned are e.g. emoticons 😀🤮👺♡💚, blanks, dots, #, @, %

CREATE OR REPLACE FUNCTION fp_admin.lt_unaccent_flat(text)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE PARALLEL SAFE STRICT
AS $function$ select nullif(regexp_replace(fp_admin.lt_unaccent($1), '[^[:alnum:]]+', '', 'g'), ''); $function$


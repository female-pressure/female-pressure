-- Function: fp_admin.slug_raw(display_name text)
-- tries to build a slug (last part of a members female::pressure url)
-- by reducing and simplifying the members display_name - see code for the single steps.
-- if a slug cannot be built, e.g. for the display_name '語', null is returned

CREATE OR REPLACE FUNCTION fp_admin.slug_raw(display_name text)
 RETURNS text
 LANGUAGE sql
AS $function$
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
$function$


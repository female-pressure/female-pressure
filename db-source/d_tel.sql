-- Domain: fp_admin.tel
-- + is required. digits may be seperated by 1 blank or 1 dash. count of digits between 8 and 15 (standard E.164)
-- the check of the count of digits can be entered as '... between 8 and 15' - this is then resolved to ... >= 8 and ... <= 15

CREATE DOMAIN fp_admin.tel AS text
  CONSTRAINT tel_check CHECK (((VALUE ~ '^\+[0-9]+(?:[ -]?[0-9]+)*$'::text) AND ((regexp_count(VALUE, '\d'::text) >= 8) AND (regexp_count(VALUE, '\d'::text) <= 15))));

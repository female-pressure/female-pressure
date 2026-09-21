-- Sequence: fp_admin.pronouns_catalog_rank_seq

CREATE SEQUENCE fp_admin.pronouns_catalog_rank_seq
  AS smallint
  START WITH 10
  INCREMENT BY 10
  MINVALUE 10
  MAXVALUE 32767
  CACHE 1
  NO CYCLE;

ALTER SEQUENCE fp_admin.pronouns_catalog_rank_seq OWNED BY fp_admin.pronouns_catalog.rank;

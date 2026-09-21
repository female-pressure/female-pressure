-- Sequence: fp_admin.members_member_id_seq

CREATE SEQUENCE fp_admin.members_member_id_seq
  AS integer
  START WITH 1
  INCREMENT BY 1
  MINVALUE 1
  MAXVALUE 2147483647
  CACHE 1
  NO CYCLE;

ALTER SEQUENCE fp_admin.members_member_id_seq OWNED BY fp_admin.members.member_id;

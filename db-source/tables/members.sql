-- Table: fp_admin.members
-- the main table. besides members it holds applicants and admins. personal info, but no names (see table names)
-- there is a weird timestamp constraint which contains created <= member_since: the case = concerns legacy members (imported from mysql db) only.
-- legacy members have a member_status >= member, but the approved timestamp is always null. the fields created and member_since were calculated for them as date and the case created = membeer_since was allowed. for all other members the rule is created < approved < member_since

CREATE TABLE fp_admin.members (
  member_id integer DEFAULT nextval('members_member_id_seq'::regclass) NOT NULL,
  email mail,
  disclose_email disclosure DEFAULT 'members'::disclosure NOT NULL,
  email_tobe mail,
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
  disclose_first_name disclosure DEFAULT 'members'::disclosure NOT NULL,
  last_name text,
  disclose_last_name disclosure DEFAULT 'private'::disclosure NOT NULL,
  nickname text,
  disclose_nickname disclosure DEFAULT 'members'::disclosure NOT NULL,
  phone tel,
  disclose_phone disclosure DEFAULT 'members'::disclosure NOT NULL,
  pronouns character varying(40),
  disclose_pronouns disclosure DEFAULT 'members'::disclosure NOT NULL,
  blurb text,
  disclose_blurb disclosure DEFAULT 'members'::disclosure NOT NULL,
  display_name_tobe text,
  year_deceased smallint,
  member_status member_status NOT NULL,
  admin_status admin_status,
  invited admin_status,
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
  CONSTRAINT members_pkey PRIMARY KEY (member_id),
  CONSTRAINT members_email_key UNIQUE (email),
  CONSTRAINT members_email_tobe_key UNIQUE (email_tobe),
  CONSTRAINT members_old_login_key UNIQUE (old_login),
  CONSTRAINT members_slug_key UNIQUE (slug),
  CONSTRAINT members_admin_status_check CHECK (((admin_status IS NULL) OR (member_status = ANY ('{admin_only,member}'::member_status[])))),
  CONSTRAINT members_display_name_tobe_check CHECK (((display_name_tobe <> ''::text) AND (display_name_tobe = TRIM(BOTH FROM display_name_tobe)))),
  CONSTRAINT members_first_name_check CHECK (((first_name <> ''::text) AND (first_name = TRIM(BOTH FROM first_name)) AND ((member_id <> ALL ('{1,3681}'::integer[])) OR (first_name <> 'xyz alpha 🤢'::text)))),
  CONSTRAINT members_gender_check CHECK ((special_gender OR (gender_explain IS NOT NULL) OR (invited IS NOT NULL) OR (member_status = 'admin_only'::member_status))),
  CONSTRAINT members_gender_explain_check CHECK (((gender_explain <> ''::text) AND (gender_explain = TRIM(BOTH FROM gender_explain)))),
  CONSTRAINT members_join_motive_check CHECK (((join_motive <> ''::text) AND (join_motive = TRIM(BOTH FROM join_motive)))),
  CONSTRAINT members_last_name_check CHECK (((last_name <> ''::text) AND (last_name = TRIM(BOTH FROM last_name)))),
  CONSTRAINT members_leave_motive_check CHECK (((leave_motive <> ''::text) AND (leave_motive = TRIM(BOTH FROM leave_motive)))),
  CONSTRAINT members_nickname_check CHECK (((nickname <> ''::text) AND (nickname = TRIM(BOTH FROM nickname)))),
  CONSTRAINT members_pw_hash_member_status_check CHECK (((pw_hash IS NULL) = (member_status < 'admin_only'::member_status))),
  CONSTRAINT members_slug_raw_check CHECK ((slug_raw ~ '^[a-z0-9](-?[a-z0-9]+)*$'::text)),
  CONSTRAINT members_ts_check CHECK (((created < approved) AND (created <= member_since) AND (approved < member_since))),
  CONSTRAINT members_year_deceased_check CHECK (((year_deceased >= 1990) AND ((year_deceased)::numeric <= EXTRACT(year FROM CURRENT_DATE))))
);

ALTER TABLE fp_admin.members
  ADD CONSTRAINT members_admin_id_fkey FOREIGN KEY (admin_id) REFERENCES members(member_id) ON DELETE SET NULL;

ALTER TABLE fp_admin.members
  ADD CONSTRAINT members_invite_id_fkey FOREIGN KEY (inviter_id) REFERENCES members(member_id) ON DELETE SET NULL;

ALTER TABLE fp_admin.members
  ADD CONSTRAINT members_pronouns_fkey FOREIGN KEY (pronouns) REFERENCES pronouns_catalog(pronouns);

CREATE INDEX members_member_status_member_id_idx ON fp_admin.members USING btree (member_status, member_id);

COMMENT ON COLUMN fp_admin.members.member_id IS 'do NOT provide a value at insert (don''t mention in field list or set DEFAULT), let the sequence handle the value!';
COMMENT ON COLUMN fp_admin.members.email IS 'unique. not migrated, only for verified addresses. without no login possible. only updated by trigger when email_tobe is verified.';
COMMENT ON COLUMN fp_admin.members.disclose_email IS 'default: members. migration logic: if mailinglist <> old value (from contacts table) then private, else members.';
COMMENT ON COLUMN fp_admin.members.email_tobe IS 'size 40 necessary. unique. only for unverified addresses. migr. source: mailinglist.email -> old value is stored as booking-contact if <> mailinglist';
COMMENT ON COLUMN fp_admin.members.email_verify_hash IS 'verify_token: md5(random()::text) - parameter of verification link sent to the user.
2nd parameter is member_id. stored as crypt(verify_token, gen_salt(''bf''))';
COMMENT ON COLUMN fp_admin.members.email_verify_until IS 'until verify_token is valid -> see table max_catalog type email_verify for the deadline';
COMMENT ON COLUMN fp_admin.members.email_verified IS 'updated by frontend with current timestamp when link with verify_token is clicked.
trigger then updates: email -> email_tobe; email_tobe, email_verify_hash, email_verify_until -> null';
COMMENT ON COLUMN fp_admin.members.old_login IS 'for switch to email as login: when entered instead of email, the email verification process is started. set to null by trigger after email verified.';
COMMENT ON COLUMN fp_admin.members.pw_hash IS 'extension pgcrypto, algorithm bf -> password length up to 72 char. SET: update members set pw_hash = crypt(''new password'', gen_salt(''bf'')) where ...;
CHECK: select pw_hash = crypt(''entered password'') from members where ...;';
COMMENT ON COLUMN fp_admin.members.pw_reset_hash IS 'pw_reset_token: md5(random()::text) - parameter of password reset link sent to the user (unencrypted). 2nd parameter is members.id.
SET: update members set pw_reset_hash = crypt(pw_reset_token, gen_salt(''bf'')) where ...; -> must be updated together with pw_reset_until';
COMMENT ON COLUMN fp_admin.members.pw_reset_until IS 'time until pw_reset_token expires -> see table max_catalog type pw_reset for the deadline.
pw_reset_hash + pw_reset_until NEED to be set to null by frontend: at normal login (user remembered password).
ARE set to null by trigger on update of pw_hash, and ARE set to null as part of maintenance job when expired.';
COMMENT ON COLUMN fp_admin.members.account_hash IS 'must be set when an applicant gets member_status "approved" - to verify the create-account link (/create-account?token=account_hash) sent per email. same logic as for pw_reset and email_verify';
COMMENT ON COLUMN fp_admin.members.account_until IS 'must be set when an applicant gets member_status "approved" - to verify the create-account link sent per email. same logic as for pw_reset and email_verify
-> see table max_catalog type create_account for the deadline. when expired, maintenance.sh deletes the member and sends an email';
COMMENT ON COLUMN fp_admin.members.first_name IS 'migr. source: fp_general.first_name (name split from civil_name by indigo)';
COMMENT ON COLUMN fp_admin.members.disclose_first_name IS 'migration: if first_name is null then members (default), else private (decided by indigo)';
COMMENT ON COLUMN fp_admin.members.last_name IS 'migr. source: fp_general.last_name (name split from civil_name by indigo)';
COMMENT ON COLUMN fp_admin.members.disclose_last_name IS 'migration: always set to private (decided by indigo)';
COMMENT ON COLUMN fp_admin.members.nickname IS 'serious nickname, how the artist is usually called or calls herself. migr. source: fp_general.nickname (name split from civil_name by indigo)';
COMMENT ON COLUMN fp_admin.members.disclose_nickname IS 'migration: if nickname is null then members (default), else private (decided by indigo)';
COMMENT ON COLUMN fp_admin.members.phone IS 'field is not migrated, just to be filled by the members';
COMMENT ON COLUMN fp_admin.members.disclose_phone IS 'default: members. field not migrated, so this is just a suggestion for the user.';
COMMENT ON COLUMN fp_admin.members.pronouns IS 'a value from the pronouns_catalog';
COMMENT ON COLUMN fp_admin.members.disclose_pronouns IS 'default: members';
COMMENT ON COLUMN fp_admin.members.blurb IS 'some text or message members want to share with other members. can be used for a note to self or public message, too, if disclosure is private or public respectively. new, no migration';
COMMENT ON COLUMN fp_admin.members.disclose_blurb IS 'default: members';
COMMENT ON COLUMN fp_admin.members.display_name_tobe IS 'provisional display_name for applicants. on create account this name will be suggested for the real display_name which then is blocked against further changes (interval see max_catalog), if those changes would also change the slug';
COMMENT ON COLUMN fp_admin.members.year_deceased IS 'migr. source: mailinglist.deceased';
COMMENT ON COLUMN fp_admin.members.member_status IS 'ENUM Type - details see docs/db_types.html';
COMMENT ON COLUMN fp_admin.members.admin_status IS 'ENUM Type - details see docs/db_types.html; connection to member_status: only member stati ''admin_only'' and ''member'' are allowed to have an admin_status';
COMMENT ON COLUMN fp_admin.members.invited IS 'this field carries from the beginning the admin_status of the future admin_only - used to update members.admin_status when the members.member_status becomes ''admin_only''';
COMMENT ON COLUMN fp_admin.members.inviter_id IS 'this field carries from the beginning the member_id of the inviting (super)admin. Is logged to table log on approval and on delete. Must not be updated, except by trigger (on delete set null)';
COMMENT ON COLUMN fp_admin.members.last_updated IS 'timestamp of this records last update. value is automatically set by trigger update_members';
COMMENT ON COLUMN fp_admin.members.created IS 'timestamp of this records insert - usually as applicant. automatically set via default current_timestamp.
for migrated (legacy) members migrated from mig.fp_general.date_added. if this is null then 4 days befor members.member_since (this is the average from records in fp_general, outliers adjusted)';
COMMENT ON COLUMN fp_admin.members.approved IS 'timestamp when member_status is updated to approved. set automatically by trigger';
COMMENT ON COLUMN fp_admin.members.member_since IS 'timestamp when member_status is updated to member. set automatically by trigger.
for migrated (legacy) members migrated from mig.fp_general.member_since. if this is null then from fp_general.member_since_estimate. if you are interested in the logic how unknown date values were estimated see comments on table mig.legacy_del_estimate and it''s fields';
COMMENT ON COLUMN fp_admin.members.locked_until IS 'timestamp when an admin chooses to work on a specific applicant (or other future tasks involving a specific member). set by trigger to current_timestamp + locked interval from max_catalog when admin_id is set and to null when admin_id is unset. must not be set by app (app sets the admin_id). observed by maintenance.sh';
COMMENT ON COLUMN fp_admin.members.admin_id IS 'member_id of 1) If invited is null then the id of the admin who has set the last lock (usually to approve or dismiss an applicant) on this record. set by app, unset by app or maintenance.sh.
2) If invited is not null then the id of the superadmin who invited the future admin_only. cannot be updated by the app, only by trigger (if the admin_status of this admin_id is set to null).
checked by trigger: when set - admin_status of the admin_id must not be null; on update of admin_status to null: all admin_ids of this member are set to null as well;
checked by constraint: on delete of the member with the admin_id all admin_ids of this member_id are set to null (on delete set null)';
COMMENT ON COLUMN fp_admin.members.gdpr_consent IS 'general data protection regulation: if not checked by user, no insert/update - see trigger update_members.';
COMMENT ON COLUMN fp_admin.members.special_gender IS 'for applicants only, mandatory answer (yes or no) to the elaborate gender question in the join form. yes - applicant has a special gender. no - an explanation in gender_explain is mandatory. migrated members have yes';
COMMENT ON COLUMN fp_admin.members.gender_explain IS 'for applicants only. explanation of gender, mandatory if special_gender = no (the answer to the gender question)';
COMMENT ON COLUMN fp_admin.members.join_motive IS 'for applicants only. A short description why the applicant wants to join';
COMMENT ON COLUMN fp_admin.members.leave_motive IS 'A short description why the member wants to leave (delete account). not mandatory';
COMMENT ON COLUMN fp_admin.members.subscribe_ml IS 'true: applicant wants to subscribe the mailing list. false or null are treated equally. further use possible to communicate with mailinglist server';
COMMENT ON COLUMN fp_admin.members.slug_raw IS 'the non unique last part of a member''s profile link femalepressure.net/p/<slug> - generated by trigger on insert/update names.display_name according to function slug_raw(display_name). db checks: nullable';
COMMENT ON COLUMN fp_admin.members.slug_cnt IS 'to make the slug (the concatenation of slug_raw and slug_cnt) unique. ident slug_raw are sorted by member_id. then the values are null, 1, 2 ...';
COMMENT ON COLUMN fp_admin.members.slug IS 'generated field by concat(slug_raw, slug_cnt). the unique last part of a member''s canonical profile link';
COMMENT ON COLUMN fp_admin.members.comment IS 'for internal (admin) use only - migr. source: fp_general.comment';

COMMENT ON TABLE fp_admin.members IS 'the main table. besides members it holds applicants and admins. personal info, but no names (see table names)
there is a weird timestamp constraint which contains created <= member_since: the case = concerns legacy members (imported from mysql db) only.
legacy members have a member_status >= member, but the approved timestamp is always null. the fields created and member_since were calculated for them as date and the case created = membeer_since was allowed. for all other members the rule is created < approved < member_since';

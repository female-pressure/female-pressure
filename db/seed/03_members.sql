SET session_replication_role = replica;

COPY fp_admin.members (member_id, email, disclose_email, old_login, pw_hash, first_name, disclose_first_name, last_name, disclose_last_name, nickname, disclose_nickname, disclose_phone, pronouns, disclose_pronouns, disclose_blurb, year_deceased, member_status, admin_status, invited, last_updated, created, approved, member_since, admin_id, gdpr_consent, special_gender, subscribe_ml, slug_raw, slug_cnt) FROM stdin;
1	member1@example.test	private	member1	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Adler	private	\N	members	members	\N	members	members	\N	member	superadmin	\N	2026-10-27 00:00:01.788104+01	1997-12-28 00:00:00+01	\N	1998-01-01 00:00:00+01	\N	t	t	\N	member-1	\N
2	member2@example.test	private	member2	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Adler	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-01-03 00:00:00+01	\N	1998-01-07 00:00:00+01	\N	f	t	\N	member-2	\N
3	member3@example.test	private	member3	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Dana	private	Adler	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-01-10 00:00:00+01	\N	1998-01-14 00:00:00+01	\N	f	t	\N	member-3	\N
5	member5@example.test	members	member5	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Fenna	private	Adler	private	nick5	private	members	\N	members	members	\N	member	\N	\N	\N	1998-01-24 00:00:00+01	\N	1998-01-28 00:00:00+01	\N	f	t	\N	member-5	\N
6	member6@example.test	private	member6	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Gio	private	Adler	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-01-31 00:00:00+01	\N	1998-02-04 00:00:00+01	\N	f	t	\N	member-6	\N
10	member10@example.test	private	member10	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-02-27 00:00:00+01	\N	1998-03-03 00:00:00+01	\N	f	t	\N	member-10	\N
11	member11@example.test	members	member11	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Dana	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-03-06 00:00:00+01	\N	1998-03-10 00:00:00+01	\N	f	t	\N	member-11	\N
14	member14@example.test	members	member14	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Gio	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-03-27 00:00:00+01	\N	1998-03-31 00:00:00+02	\N	f	t	\N	member-14	\N
15	member15@example.test	members	member15	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Hana	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-04-03 00:00:00+02	\N	1998-04-07 00:00:00+02	\N	f	t	\N	member-15	\N
16	member16@example.test	private	member16	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Alex	private	Chen	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-04-10 00:00:00+02	\N	1998-04-14 00:00:00+02	\N	f	t	\N	member-16	\N
97	member97@example.test	private	member97	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Eriksen	private	\N	members	members	\N	members	members	2021	deceased_member	\N	\N	\N	1999-10-18 00:00:00+02	\N	1999-10-22 00:00:00+02	\N	f	t	\N	member-97	\N
126	member126@example.test	private	member126	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Gio	private	Holm	private	\N	members	members	\N	members	members	2022	deceased_member	\N	\N	\N	2000-05-05 00:00:00+02	\N	2000-05-09 00:00:00+02	\N	f	t	\N	member-126	\N
163	member163@example.test	private	member163	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Dana	private	Eriksen	private	\N	members	members	\N	members	members	2021	deceased_member	\N	\N	\N	2001-01-14 00:00:00+01	\N	2001-01-18 00:00:00+01	\N	f	t	\N	member-163	\N
265	member265@example.test	private	member265	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Berg	private	\N	members	members	\N	members	members	2013	deceased_member	\N	\N	\N	2002-02-08 00:00:00+01	\N	2002-02-12 00:00:00+01	\N	f	t	\N	member-265	\N
585	member585@example.test	private	member585	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Berg	private	\N	members	members	\N	members	members	2017	deceased_member	\N	\N	\N	2004-12-01 00:00:00+01	\N	2004-12-05 00:00:00+01	\N	f	t	\N	member-585	\N
761	member761@example.test	private	member761	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Holm	private	\N	members	members	\N	members	members	2017	deceased_member	\N	\N	\N	2005-10-31 00:00:00+01	\N	2005-11-04 00:00:00+01	\N	f	t	\N	member-761	\N
802	member802@example.test	private	member802	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Eriksen	private	\N	members	members	\N	members	members	2021	deceased_member	\N	\N	\N	2006-04-05 00:00:00+02	\N	2006-04-09 00:00:00+02	\N	f	t	\N	member-802	\N
945	member945@example.test	private	member945	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Garcia	private	\N	members	members	\N	members	members	2016	deceased_member	\N	\N	\N	2007-01-16 00:00:00+01	\N	2007-01-20 00:00:00+01	\N	f	t	\N	member-945	\N
1268	member1268@example.test	private	member1268	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Eli	private	Garcia	private	\N	members	members	\N	members	members	2024	deceased_member	\N	\N	\N	2012-07-26 00:00:00+02	\N	2012-07-30 00:00:00+02	\N	f	t	\N	member-1268	\N
1455	member1455@example.test	private	member1455	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Hana	private	Fontaine	private	\N	members	members	\N	members	members	2019	deceased_member	\N	\N	\N	2014-02-03 00:00:00+01	\N	2014-02-07 00:00:00+01	\N	f	t	\N	member-1455	\N
3666	member3666@example.test	private	member3666	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Chen	private	\N	members	members	\N	members	members	\N	member	superadmin	\N	2026-10-27 09:45:24.843401+01	2026-07-23 00:00:00+02	\N	2026-07-23 00:00:00+02	\N	f	t	\N	member-3666	\N
3677	member3677@example.test	private	member3677	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Fenna	private	Duarte	private	\N	private	private	\N	private	private	\N	admin_only	superadmin	\N	2026-10-05 19:33:52.082034+02	2026-10-05 13:47:06.678984+02	2026-10-05 19:29:59.039943+02	\N	\N	t	f	\N	member-3677	\N
3678	member3678@example.test	private	member3678	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Gio	private	Duarte	private	\N	private	private	\N	private	private	\N	admin_only	superadmin	\N	2026-10-05 16:13:38.503107+02	2026-10-05 13:47:27.095702+02	2026-10-05 16:07:21.40218+02	\N	\N	t	f	\N	member-3678	\N
3679	member3679@example.test	private	member3679	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Hana	private	Duarte	private	nick3679	private	private	\N	private	private	\N	admin_only	superadmin	\N	2026-10-05 16:29:25.957904+02	2026-10-05 13:47:43.637561+02	2026-10-05 16:28:23.624219+02	\N	\N	t	f	\N	member-3679	\N
\.

COPY fp_admin.members (member_id, email, pw_hash, first_name, disclose_first_name, last_name, pronouns, disclose_pronouns, member_status, special_gender, slug_raw, gdpr_consent) FROM stdin;
3680	applicant@example.test	\N	Applicant	members	Tester	\N	private	applicant	t	\N	t
3681	approved@example.test	\N	Approved	members	Tester	\N	private	approved	t	\N	t
3682	pronouns@example.test	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Pronouns	members	Tester	they/them/theirs	public	member	t	member-3682	t
\.

COPY fp_admin.names (member_id, name_type, rank, name, web_link) FROM stdin;
3682	display_name	1	Pronouns Tester	\N
3682	link	1	\N	https://example.test/pronouns
\.

COPY fp_admin.geo_conn (member_id, geo_id, rank) FROM stdin;
3682	53654	1
\.

COPY fp_admin.fieldsgenres_conn (member_id, name, rank) FROM stdin;
3682	3d modeling	1
\.

COPY fp_admin.names (member_id, name_type, rank, name, web_link, email, phone, region_project) FROM stdin;
1	display_name	1	Artist 1-display_name-1	\N	\N	\N	\N
1	booking_contact	1	Artist 1-booking_contact-1	https://example.test/1-1	\N	\N	\N
2	display_name	1	Artist 2-display_name-1	\N	\N	\N	\N
3	display_name	1	Artist 3-display_name-1	\N	\N	\N	\N
5	display_name	1	Artist 5-display_name-1	\N	\N	\N	\N
6	display_name	1	Artist 6-display_name-1	\N	\N	\N	\N
6	alias	1	Artist 6-alias-1	\N	\N	\N	\N
10	display_name	1	Artist 10-display_name-1	\N	\N	\N	\N
10	booking_contact	1	Artist 10-booking_contact-1	https://example.test/10-1	\N	\N	\N
11	display_name	1	Artist 11-display_name-1	\N	\N	\N	\N
14	display_name	1	Artist 14-display_name-1	\N	\N	\N	\N
15	display_name	1	Artist 15-display_name-1	\N	\N	\N	\N
16	display_name	1	Artist 16-display_name-1	\N	\N	\N	\N
16	booking_contact	1	Artist 16-booking_contact-1	https://example.test/16-1	\N	\N	\N
97	display_name	1	Artist 97-display_name-1	\N	\N	\N	\N
126	display_name	1	Artist 126-display_name-1	\N	\N	\N	\N
163	display_name	1	Artist 163-display_name-1	\N	\N	\N	\N
265	display_name	1	Artist 265-display_name-1	\N	\N	\N	\N
265	band	1	Artist 265-band-1	\N	\N	\N	\N
585	display_name	1	Artist 585-display_name-1	\N	\N	\N	\N
761	display_name	1	Artist 761-display_name-1	\N	\N	\N	\N
802	display_name	1	Artist 802-display_name-1	\N	\N	\N	\N
802	alias	1	Artist 802-alias-1	\N	\N	\N	\N
945	display_name	1	Artist 945-display_name-1	\N	\N	\N	\N
1268	display_name	1	Artist 1268-display_name-1	\N	\N	\N	\N
1455	display_name	1	Artist 1455-display_name-1	\N	\N	\N	\N
3666	display_name	1	Artist 3666-display_name-1	\N	\N	\N	\N
3677	display_name	1	Artist 3677-display_name-1	\N	\N	\N	\N
3678	display_name	1	Artist 3678-display_name-1	\N	\N	\N	\N
3679	display_name	1	Artist 3679-display_name-1	\N	\N	\N	\N
\.

COPY fp_admin.names (member_id, name_type, rank, web_link) FROM stdin;
1	link	1	https://example.test/1-link-1
1	link	2	https://example.test/1-link-2
1	link	3	https://example.test/1-link-3
1	link	4	https://example.test/1-link-4
1	link	5	https://example.test/1-link-5
1	link	6	https://example.test/1-link-6
1	link	7	https://example.test/1-link-7
1	link	8	https://example.test/1-link-8
2	link	1	https://example.test/2-link-1
3	link	1	https://example.test/3-link-1
3	link	2	https://example.test/3-link-2
5	link	1	https://example.test/5-link-1
5	link	2	https://example.test/5-link-2
6	link	1	https://example.test/6-link-1
6	link	2	https://example.test/6-link-2
10	link	1	https://example.test/10-link-1
10	link	2	https://example.test/10-link-2
11	link	1	https://example.test/11-link-1
14	link	1	https://example.test/14-link-1
14	link	2	https://example.test/14-link-2
15	link	1	https://example.test/15-link-1
15	link	2	https://example.test/15-link-2
16	link	1	https://example.test/16-link-1
16	link	2	https://example.test/16-link-2
97	link	1	https://example.test/97-link-1
126	link	1	https://example.test/126-link-1
126	link	2	https://example.test/126-link-2
163	link	1	https://example.test/163-link-1
163	link	2	https://example.test/163-link-2
265	link	1	https://example.test/265-link-1
585	link	1	https://example.test/585-link-1
761	link	1	https://example.test/761-link-1
802	link	1	https://example.test/802-link-1
802	link	2	https://example.test/802-link-2
945	link	1	https://example.test/945-link-1
945	link	2	https://example.test/945-link-2
1268	link	1	https://example.test/1268-link-1
1268	link	2	https://example.test/1268-link-2
1455	link	1	https://example.test/1455-link-1
3666	link	1	https://example.test/3666-link-1
3666	link	2	https://example.test/3666-link-2
3677	link	1	https://example.test/3677-link-1
3677	link	2	https://example.test/3677-link-2
3677	link	3	https://example.test/3677-link-3
3677	link	4	https://example.test/3677-link-4
3679	link	1	https://example.test/3679-link-1
\.

COPY fp_admin.geo_conn FROM stdin;
1	2761369	1	\N
2	2147714	1	\N
3	2147714	1	\N
5	2761369	1	\N
6	5128581	1	\N
10	2761369	1	\N
11	2761369	1	\N
14	3191648	1	\N
15	2761369	1	\N
16	2761369	1	\N
97	2756253	1	\N
126	2643743	1	\N
163	4990729	1	\N
265	2643743	1	\N
585	5989045	1	\N
761	3165524	1	\N
802	2761369	1	\N
945	5391959	1	\N
1268	4954763	1	\N
1455	2879139	1	\N
3666	2950159	1	\N
3677	2761369	1	\N
3678	2950159	1	\N
3679	2770123	1	\N
\.

COPY fp_admin.fieldsgenres_conn FROM stdin;
1	broken beats	1	\N
1	composer	1	\N
1	computer music	2	\N
1	dj	2	\N
1	electro	3	\N
1	electroacoustic	4	\N
1	experimental electronics	5	\N
1	generative visuals	3	\N
1	live performer	4	\N
1	music producer	5	\N
1	remixer	6	\N
1	techno	6	\N
2	dj	1	\N
2	event management	2	\N
2	progressive house	1	\N
3	dj	1	\N
3	electro	1	\N
3	tech house	2	\N
5	dj	1	\N
5	house	1	\N
5	music producer	2	\N
5	singer	3	\N
5	tech house	2	\N
6	electronica	1	\N
6	music producer	1	\N
10	dj	1	\N
10	music producer	2	\N
10	techno	1	\N
11	animation	1	\N
11	brazil	1	\N
11	dance-punk	2	\N
11	disco	3	\N
11	dj	2	\N
11	easy listening	4	\N
11	electronica	5	\N
11	funk	6	\N
11	latin	7	\N
11	nu jazz	8	\N
11	video installations	3	\N
14	dj	1	\N
14	music producer	2	\N
14	tech house	1	\N
14	techno	2	\N
15	dj	1	\N
15	electro	1	\N
15	event management	2	\N
15	tech house	2	\N
15	techno	3	\N
16	2-step	1	\N
16	bass music	2	\N
16	booking	1	\N
16	broken beats	3	\N
16	dj	2	\N
16	electro	4	\N
16	event management	3	\N
16	ghettotech	5	\N
16	grime	6	\N
16	jungle	7	\N
16	music producer	4	\N
16	remixer	5	\N
16	uk garage	8	\N
97	dj	1	\N
97	electro	1	\N
97	music producer	2	\N
97	techno	2	\N
126	dj	1	\N
126	experimental techno	1	\N
126	music producer	2	\N
163	composer	1	\N
163	dj	2	\N
163	house	1	\N
163	instrumentalist	3	\N
163	music producer	4	\N
163	record label owner	5	\N
163	songwriter	6	\N
163	techno	2	\N
163	vocalist	7	\N
265	broken beats	1	\N
265	dj	1	\N
265	music producer	2	\N
585	dj	1	\N
585	live performer	2	\N
585	music producer	3	\N
585	progressive house	1	\N
585	trance	2	\N
761	acid house	1	\N
761	dj	1	\N
761	electro	2	\N
761	filmmaking	2	\N
761	installations	3	\N
761	interactive art	4	\N
761	techno	3	\N
802	experimental electronics	1	\N
802	live performer	1	\N
802	minimal techno	2	\N
945	acid house	1	\N
945	acid techno	2	\N
945	composer	1	\N
945	deep techno	3	\N
945	detroit techno	4	\N
945	dj	2	\N
945	dub techno	5	\N
945	electro	6	\N
945	house	7	\N
945	live performer	3	\N
945	music producer	4	\N
945	remixer	5	\N
945	tech house	8	\N
945	techno	9	\N
1268	composer	1	\N
1268	dj	2	\N
1268	neue musik	1	\N
1268	record label owner	3	\N
1455	deep techno	1	\N
1455	dj	1	\N
1455	electronica	2	\N
1455	house	3	\N
3666	animation	1	\N
3666	experimental electronics	1	\N
3666	graphic design	2	\N
3666	visuals	3	\N
3677	software development	1	\N
3678	coding	4	\N
3678	music videos	1	\N
3678	video art	2	\N
3678	visuals	3	\N
3679	coding	1	\N
3679	live coding	2	\N
\.

COPY fp_admin.bookmarks FROM stdin;
\.

COPY fp_admin.hist_attributes (member_id, attribute, created, value, value_arr) FROM stdin;
1	display_name	2026-03-05 00:00:00+01	Artist 1	\N
1	slug	2026-03-05 00:00:00+01	member-1	\N
2	display_name	2026-03-05 00:00:00+01	Artist 2	\N
2	slug	2026-03-05 00:00:00+01	member-2	\N
3	display_name	2026-03-05 00:00:00+01	Artist 3	\N
3	slug	2026-03-05 00:00:00+01	member-3	\N
5	display_name	2026-03-05 00:00:00+01	Artist 5	\N
5	slug	2026-03-05 00:00:00+01	member-5	\N
6	aliases	2026-10-05 13:39:48.965442+02	alias6	{alias6}
6	display_name	2026-03-05 00:00:00+01	Artist 6	\N
6	slug	2026-03-05 00:00:00+01	member-6	\N
10	display_name	2026-03-05 00:00:00+01	Artist 10	\N
10	slug	2026-03-05 00:00:00+01	member-10	\N
11	display_name	2026-03-05 00:00:00+01	Artist 11	\N
11	slug	2026-03-05 00:00:00+01	member-11	\N
14	display_name	2026-03-05 00:00:00+01	Artist 14	\N
14	slug	2026-03-05 00:00:00+01	member-14	\N
15	display_name	2026-03-05 00:00:00+01	Artist 15	\N
15	slug	2026-03-05 00:00:00+01	member-15	\N
16	display_name	2026-03-05 00:00:00+01	Artist 16	\N
16	slug	2026-03-05 00:00:00+01	member-16	\N
97	display_name	2026-03-05 00:00:00+01	Artist 97	\N
97	slug	2026-03-05 00:00:00+01	member-97	\N
126	display_name	2026-03-05 00:00:00+01	Artist 126	\N
126	slug	2026-03-05 00:00:00+01	member-126	\N
163	display_name	2026-03-05 00:00:00+01	Artist 163	\N
163	slug	2026-03-05 00:00:00+01	member-163	\N
265	display_name	2026-03-05 00:00:00+01	Artist 265	\N
265	slug	2026-03-05 00:00:00+01	member-265	\N
585	display_name	2026-03-05 00:00:00+01	Artist 585	\N
585	slug	2026-03-05 00:00:00+01	member-585	\N
761	display_name	2026-03-05 00:00:00+01	Artist 761	\N
761	slug	2026-03-05 00:00:00+01	member-761	\N
802	aliases	2026-10-05 13:39:48.965442+02	alias802	{alias802}
802	display_name	2026-03-05 00:00:00+01	Artist 802	\N
802	slug	2026-03-05 00:00:00+01	member-802	\N
945	display_name	2026-03-05 00:00:00+01	Artist 945	\N
945	slug	2026-03-05 00:00:00+01	member-945	\N
1268	display_name	2026-03-05 00:00:00+01	Artist 1268	\N
1268	slug	2026-03-05 00:00:00+01	member-1268	\N
1455	display_name	2026-03-05 00:00:00+01	Artist 1455	\N
1455	slug	2026-03-05 00:00:00+01	member-1455	\N
3666	display_name	2026-03-05 00:00:00+01	Artist 3666	\N
3666	slug	2026-03-05 00:00:00+01	member-3666	\N
3677	display_name	2026-10-05 19:33:52.082034+02	Artist 3677	\N
3677	slug	2026-10-05 19:33:52.082034+02	member-3677	\N
3678	display_name	2026-10-05 16:13:38.503107+02	Artist 3678	\N
3678	slug	2026-10-05 16:13:38.503107+02	member-3678	\N
3679	display_name	2026-10-05 16:29:25.957904+02	Artist 3679	\N
3679	slug	2026-10-05 16:29:25.957904+02	member-3679	\N
\.

UPDATE fp_admin.members SET email_verified = '2026-01-01 00:00:00+01' WHERE email IN ('member1@example.test', 'member3677@example.test', 'pronouns@example.test');
SELECT setval(pg_get_serial_sequence('fp_admin.members', 'member_id'), (SELECT max(member_id) FROM fp_admin.members));

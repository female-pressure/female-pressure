SET session_replication_role = replica;

COPY fp_admin.members (member_id, email, disclose_email, old_login, pw_hash, first_name, disclose_first_name, last_name, disclose_last_name, nickname, disclose_nickname, disclose_phone, pronouns, disclose_pronouns, disclose_blurb, year_deceased, member_status, admin_status, invited, last_updated, created, approved, member_since, admin_id, gdpr_consent, special_gender, subscribe_ml, slug_raw, slug_cnt) FROM stdin;
1	member1@example.test	private	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	members	Adler	private	\N	members	private	she/her/hers	public	members	\N	member	superadmin	\N	2026-11-17 09:53:14.569358+01	1997-12-28 00:00:00+01	\N	1998-01-01 00:00:00+01	\N	t	t	\N	member-1	\N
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
948	member948@example.test	members	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Eli	private	Garcia	private	nick948	private	members	she/her/hers	members	members	\N	member	\N	\N	2026-11-16 15:21:20.084182+01	2007-09-25 00:00:00+02	\N	2007-09-29 00:00:00+02	\N	t	t	\N	member-948	\N
961	member961@example.test	members	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	public	Adler	members	\N	members	members	she/her/hers	members	members	\N	member	\N	\N	2026-11-06 11:30:21.95725+01	2007-12-09 00:00:00+01	\N	2007-12-13 00:00:00+01	\N	t	t	\N	member-961	\N
1268	member1268@example.test	private	member1268	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Eli	private	Garcia	private	\N	members	members	\N	members	members	2024	deceased_member	\N	\N	\N	2012-07-26 00:00:00+02	\N	2012-07-30 00:00:00+02	\N	f	t	\N	member-1268	\N
1309	member1309@example.test	private	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Fenna	private	Duarte	private	\N	members	members	\N	members	members	\N	member	\N	\N	2026-11-05 08:28:21.54185+01	2013-01-27 00:00:00+01	\N	2013-01-31 00:00:00+01	\N	t	t	\N	member-1309	\N
1355	member1355@example.test	private	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Dana	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	2026-11-03 22:22:42.437037+01	2013-08-23 00:00:00+02	\N	2013-08-27 00:00:00+02	\N	t	t	\N	member-1355	\N
1455	member1455@example.test	private	member1455	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Hana	private	Fontaine	private	\N	members	members	\N	members	members	2019	deceased_member	\N	\N	\N	2014-02-03 00:00:00+01	\N	2014-02-07 00:00:00+01	\N	f	t	\N	member-1455	\N
3666	member3666@example.test	private	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Chen	private	\N	members	members	\N	members	members	\N	member	superadmin	\N	2026-11-14 13:33:00.978234+01	2026-07-23 00:00:00+02	\N	2026-07-23 00:00:00+02	\N	t	t	\N	member-3666	\N
\.

COPY fp_admin.members (member_id, email, pw_hash, first_name, disclose_first_name, last_name, pronouns, disclose_pronouns, member_status, admin_status, special_gender, slug_raw, gdpr_consent) FROM stdin;
3690	applicant@example.test	\N	Applicant	members	Tester	\N	private	applicant	\N	t	\N	t
3691	approved@example.test	\N	Approved	members	Tester	\N	private	approved	\N	t	\N	t
3692	pronouns@example.test	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Pronouns	members	Tester	they/them/theirs	public	member	\N	t	pronouns-tester	t
3693	admin-only@example.test	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Admin	members	Tester	\N	private	admin_only	superadmin	t	admin-only-tester	t
\.

COPY fp_admin.names (member_id, name_type, rank, name, web_link) FROM stdin;
3692	display_name	1	Pronouns Tester	\N
3693	display_name	1	Admin Only Tester	\N
3692	link	1	\N	https://example.test/pronouns
\.

COPY fp_admin.geo_conn (member_id, geo_id, rank) FROM stdin;
3692	53654	1
3693	53654	1
\.

COPY fp_admin.fieldsgenres_conn (member_id, name, rank) FROM stdin;
3692	3d modeling	1
3693	3d modeling	1
\.

COPY fp_admin.names (member_id, name_type, rank, name, web_link, email, phone, region_project) FROM stdin;
1	display_name	1	Artist 1-display_name-1	\N	\N	\N	\N
1	affiliation	1	Artist 1-affiliation-1	\N	\N	\N	\N
1	affiliation	2	Artist 1-affiliation-2	https://example.test/1-2	\N	\N	\N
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
948	display_name	1	Artist 948-display_name-1	\N	\N	\N	\N
948	alias	1	Artist 948-alias-1	\N	\N	\N	\N
961	display_name	1	Artist 961-display_name-1	\N	\N	\N	\N
961	band	1	Artist 961-band-1	\N	\N	\N	\N
961	band	2	Artist 961-band-2	\N	\N	\N	\N
961	band	3	Artist 961-band-3	\N	\N	\N	\N
961	affiliation	1	Artist 961-affiliation-1	https://example.test/961-1	\N	\N	\N
961	booking_contact	1	Artist 961-booking_contact-1	https://example.test/961-1	\N	\N	\N
1268	display_name	1	Artist 1268-display_name-1	\N	\N	\N	\N
1309	display_name	1	Artist 1309-display_name-1	\N	\N	\N	\N
1355	display_name	1	Artist 1355-display_name-1	\N	\N	\N	\N
1355	booking_contact	1	Artist 1355-booking_contact-1	https://example.test/1355-1	\N	\N	\N
1455	display_name	1	Artist 1455-display_name-1	\N	\N	\N	\N
3666	display_name	1	Artist 3666-display_name-1	\N	\N	\N	\N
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
948	link	1	https://example.test/948-link-1
948	link	2	https://example.test/948-link-2
961	link	1	https://example.test/961-link-1
961	link	2	https://example.test/961-link-2
961	link	3	https://example.test/961-link-3
961	link	4	https://example.test/961-link-4
961	link	5	https://example.test/961-link-5
961	link	6	https://example.test/961-link-6
961	link	7	https://example.test/961-link-7
961	link	8	https://example.test/961-link-8
961	link	9	https://example.test/961-link-9
1268	link	1	https://example.test/1268-link-1
1268	link	2	https://example.test/1268-link-2
1309	link	1	https://example.test/1309-link-1
1309	link	2	https://example.test/1309-link-2
1355	link	1	https://example.test/1355-link-1
1355	link	2	https://example.test/1355-link-2
1455	link	1	https://example.test/1455-link-1
3666	link	1	https://example.test/3666-link-1
3666	link	2	https://example.test/3666-link-2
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
948	2735943	1	\N
948	2950159	2	\N
961	2950159	1	\N
1268	4954763	1	\N
1309	2950159	1	\N
1355	2950159	1	\N
1455	2879139	1	\N
3666	2950159	1	\N
\.

COPY fp_admin.fieldsgenres_conn FROM stdin;
1	a/v shows	4	\N
1	bass music	3	\N
1	broken beats	4	\N
1	composer	1	\N
1	computer music	5	\N
1	dj	2	\N
1	electro	6	\N
1	electroacoustic	7	\N
1	experimental electronics	2	\N
1	generative visuals	7	\N
1	granular synthesis	8	\N
1	live performer	3	\N
1	multichannel sound	9	\N
1	music producer	5	\N
1	remixer	6	\N
1	techno	1	\N
1	theatre music	10	\N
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
948	acousmatic music	2	\N
948	ambient	7	\N
948	art music	9	\N
948	a/v shows	5	\N
948	drone	6	\N
948	educator	8	\N
948	electroacoustic	3	\N
948	electromagnetic signals	11	\N
948	electronica	8	\N
948	event management	9	\N
948	experimental electronics	5	\N
948	field recordings	4	\N
948	light art	3	\N
948	lighting design	10	\N
948	live coding	12	\N
948	live performer	2	\N
948	multichannel sound	7	\N
948	musique concrète	10	\N
948	neue musik	11	\N
948	sound art	6	\N
948	sound installations	1	\N
948	soundscape	4	\N
948	techno	1	\N
961	ambient	3	\N
961	cover artwork	1	\N
961	dark techno	4	\N
961	deep techno	5	\N
961	dj	2	\N
961	dub techno	2	\N
961	electronica	6	\N
961	experimental electronics	9	\N
961	experimental techno	1	\N
961	granular synthesis	11	\N
961	graphic design	3	\N
961	live performer	4	\N
961	modular synths	9	\N
961	motion design	5	\N
961	music producer	6	\N
961	radio host	10	\N
961	sound design	7	\N
961	soundscape	7	\N
961	techno	8	\N
961	web design	8	\N
1268	composer	1	\N
1268	dj	2	\N
1268	neue musik	1	\N
1268	record label owner	3	\N
1309	composer	1	\N
1309	disco	1	\N
1309	downtempo	2	\N
1309	experimental house	3	\N
1309	instrumentalist	2	\N
1309	live performer	3	\N
1309	music producer	4	\N
1309	singer	5	\N
1309	songwriter	6	\N
1309	vocal house	4	\N
1355	dj	1	\N
1355	electropop	1	\N
1355	live performer	2	\N
1355	music producer	3	\N
1355	singer	4	\N
1455	deep techno	1	\N
1455	dj	1	\N
1455	electronica	2	\N
1455	house	3	\N
3666	animation	1	\N
3666	experimental electronics	1	\N
3666	graphic design	2	\N
3666	visuals	3	\N
\.

COPY fp_admin.bookmarks FROM stdin;
961	1
961	961
\.

COPY fp_admin.hist_attributes (member_id, attribute, created, value, value_arr) FROM stdin;
1	display_name	2026-04-03 00:00:00+02	Artist 1	\N
1	slug	2026-04-03 00:00:00+02	member-1	\N
2	display_name	2026-04-03 00:00:00+02	Artist 2	\N
2	slug	2026-04-03 00:00:00+02	member-2	\N
3	display_name	2026-04-03 00:00:00+02	Artist 3	\N
3	slug	2026-04-03 00:00:00+02	member-3	\N
5	display_name	2026-04-03 00:00:00+02	Artist 5	\N
5	slug	2026-04-03 00:00:00+02	member-5	\N
6	aliases	2026-11-03 17:10:10.812512+01	alias6	{alias6}
6	display_name	2026-04-03 00:00:00+02	Artist 6	\N
6	slug	2026-04-03 00:00:00+02	member-6	\N
10	display_name	2026-04-03 00:00:00+02	Artist 10	\N
10	slug	2026-04-03 00:00:00+02	member-10	\N
11	display_name	2026-04-03 00:00:00+02	Artist 11	\N
11	slug	2026-04-03 00:00:00+02	member-11	\N
14	display_name	2026-04-03 00:00:00+02	Artist 14	\N
14	slug	2026-04-03 00:00:00+02	member-14	\N
15	display_name	2026-04-03 00:00:00+02	Artist 15	\N
15	slug	2026-04-03 00:00:00+02	member-15	\N
16	display_name	2026-04-03 00:00:00+02	Artist 16	\N
16	slug	2026-04-03 00:00:00+02	member-16	\N
97	display_name	2026-04-03 00:00:00+02	Artist 97	\N
97	slug	2026-04-03 00:00:00+02	member-97	\N
126	display_name	2026-04-03 00:00:00+02	Artist 126	\N
126	slug	2026-04-03 00:00:00+02	member-126	\N
163	display_name	2026-04-03 00:00:00+02	Artist 163	\N
163	slug	2026-04-03 00:00:00+02	member-163	\N
265	display_name	2026-04-03 00:00:00+02	Artist 265	\N
265	slug	2026-04-03 00:00:00+02	member-265	\N
585	display_name	2026-04-03 00:00:00+02	Artist 585	\N
585	slug	2026-04-03 00:00:00+02	member-585	\N
761	display_name	2026-04-03 00:00:00+02	Artist 761	\N
761	slug	2026-04-03 00:00:00+02	member-761	\N
802	aliases	2026-11-03 17:10:10.812512+01	alias802	{alias802}
802	display_name	2026-04-03 00:00:00+02	Artist 802	\N
802	slug	2026-04-03 00:00:00+02	member-802	\N
945	display_name	2026-04-03 00:00:00+02	Artist 945	\N
945	slug	2026-04-03 00:00:00+02	member-945	\N
948	aliases	2026-11-16 15:21:20.084182+01	alias948	{alias948}
948	display_name	2026-04-03 00:00:00+02	Artist 948	\N
948	slug	2026-04-03 00:00:00+02	member-948	\N
961	display_name	2026-04-03 00:00:00+02	Artist 961	\N
961	slug	2026-04-03 00:00:00+02	member-961	\N
1268	display_name	2026-04-03 00:00:00+02	Artist 1268	\N
1268	slug	2026-04-03 00:00:00+02	member-1268	\N
1309	display_name	2026-04-03 00:00:00+02	Artist 1309	\N
1309	slug	2026-04-03 00:00:00+02	member-1309	\N
1355	display_name	2026-04-03 00:00:00+02	Artist 1355	\N
1355	slug	2026-04-03 00:00:00+02	member-1355	\N
1455	display_name	2026-04-03 00:00:00+02	Artist 1455	\N
1455	slug	2026-04-03 00:00:00+02	member-1455	\N
3666	display_name	2026-04-03 00:00:00+02	Artist 3666	\N
3666	slug	2026-04-03 00:00:00+02	member-3666	\N
\.

UPDATE fp_admin.members SET email_verified = '2026-01-01 00:00:00+01' WHERE email IN ('member1@example.test', 'admin-only@example.test', 'pronouns@example.test');
SELECT setval(pg_get_serial_sequence('fp_admin.members', 'member_id'), (SELECT max(member_id) FROM fp_admin.members));

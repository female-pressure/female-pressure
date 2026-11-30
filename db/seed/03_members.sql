SET session_replication_role = replica;

COPY fp_admin.members (member_id, email, disclose_email, email_tobe, old_login, pw_hash, first_name, disclose_first_name, last_name, disclose_last_name, nickname, disclose_nickname, disclose_phone, pronouns, disclose_pronouns, disclose_blurb, year_deceased, member_status, admin_status, invited, last_updated, created, approved, member_since, admin_id, gdpr_consent, special_gender, subscribe_ml, slug_raw, slug_cnt) FROM stdin;
1	member1@example.test	private	\N	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	members	Adler	private	\N	members	private	she/her/hers	public	members	\N	member	superadmin	\N	2026-11-30 17:20:10.486921+01	1997-12-28 00:00:00+01	\N	1998-01-01 00:00:00+01	\N	t	t	\N	member-1	\N
2	\N	private	member2@example.test	member2	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Adler	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-01-03 00:00:00+01	\N	1998-01-07 00:00:00+01	\N	f	t	\N	member-2	\N
3	\N	private	member3@example.test	member3	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Dana	private	Adler	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-01-10 00:00:00+01	\N	1998-01-14 00:00:00+01	\N	f	t	\N	member-3	\N
5	\N	members	member5@example.test	member5	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Fenna	private	Adler	private	nick5	private	members	\N	members	members	\N	member	\N	\N	\N	1998-01-24 00:00:00+01	\N	1998-01-28 00:00:00+01	\N	f	t	\N	member-5	\N
6	\N	private	member6@example.test	member6	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Gio	private	Adler	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-01-31 00:00:00+01	\N	1998-02-04 00:00:00+01	\N	f	t	\N	member-6	\N
10	\N	private	member10@example.test	member10	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-02-27 00:00:00+01	\N	1998-03-03 00:00:00+01	\N	f	t	\N	member-10	\N
11	\N	members	member11@example.test	member11	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Dana	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-03-06 00:00:00+01	\N	1998-03-10 00:00:00+01	\N	f	t	\N	member-11	\N
14	\N	members	member14@example.test	member14	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Gio	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-03-27 00:00:00+01	\N	1998-03-31 00:00:00+02	\N	f	t	\N	member-14	\N
15	\N	members	member15@example.test	member15	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Hana	private	Berg	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-04-03 00:00:00+02	\N	1998-04-07 00:00:00+02	\N	f	t	\N	member-15	\N
16	\N	private	member16@example.test	member16	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Alex	private	Chen	private	\N	members	members	\N	members	members	\N	member	\N	\N	\N	1998-04-10 00:00:00+02	\N	1998-04-14 00:00:00+02	\N	f	t	\N	member-16	\N
71	member71@example.test	private	\N	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Hana	private	Adler	private	nick71	private	members	\N	members	members	\N	member	\N	\N	2026-11-30 17:18:58.717519+01	1999-04-23 00:00:00+02	\N	1999-04-27 00:00:00+02	\N	t	t	\N	member-71	\N
97	\N	private	member97@example.test	member97	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Eriksen	private	\N	members	members	\N	members	members	2021	deceased_member	\N	\N	\N	1999-10-18 00:00:00+02	\N	1999-10-22 00:00:00+02	\N	f	t	\N	member-97	\N
126	\N	private	member126@example.test	member126	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Gio	private	Holm	private	\N	members	members	\N	members	members	2022	deceased_member	\N	\N	\N	2000-05-05 00:00:00+02	\N	2000-05-09 00:00:00+02	\N	f	t	\N	member-126	\N
163	\N	private	\N	member163	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Dana	private	Eriksen	private	\N	members	members	\N	members	members	2021	deceased_member	\N	\N	\N	2001-01-14 00:00:00+01	\N	2001-01-18 00:00:00+01	\N	f	t	\N	member-163	\N
265	\N	private	\N	member265	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Berg	private	\N	members	members	\N	members	members	2013	deceased_member	\N	\N	\N	2002-02-08 00:00:00+01	\N	2002-02-12 00:00:00+01	\N	f	t	\N	member-265	\N
585	\N	private	member585@example.test	member585	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Berg	private	\N	members	members	\N	members	members	2017	deceased_member	\N	\N	\N	2004-12-01 00:00:00+01	\N	2004-12-05 00:00:00+01	\N	f	t	\N	member-585	\N
692	member692@example.test	private	\N	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Eli	private	Garcia	private	\N	members	members	she/her/hers	members	members	\N	member	\N	\N	2026-11-24 15:38:22.598999+01	2005-05-26 00:00:00+02	\N	2005-05-30 00:00:00+02	\N	t	t	\N	member-692	\N
761	\N	private	\N	member761	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Holm	private	\N	members	members	\N	members	members	2017	deceased_member	\N	\N	\N	2005-10-31 00:00:00+01	\N	2005-11-04 00:00:00+01	\N	f	t	\N	member-761	\N
802	\N	private	\N	member802	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Eriksen	private	\N	members	members	\N	members	members	2021	deceased_member	\N	\N	\N	2006-04-05 00:00:00+02	\N	2006-04-09 00:00:00+02	\N	f	t	\N	member-802	\N
859	member859@example.test	private	\N	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Dana	private	Duarte	private	\N	members	private	just my name	members	members	\N	member	\N	\N	2026-11-29 17:06:18.605089+01	2007-01-17 00:00:00+01	\N	2007-01-21 00:00:00+01	\N	t	t	\N	member-859	\N
945	\N	private	\N	member945	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Billie	private	Garcia	private	\N	members	members	\N	members	members	2016	deceased_member	\N	\N	\N	2007-01-16 00:00:00+01	\N	2007-01-20 00:00:00+01	\N	f	t	\N	member-945	\N
948	member948@example.test	members	\N	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Eli	private	Garcia	private	nick948	private	members	she/her/hers	members	members	\N	member	\N	\N	2026-11-16 15:21:20.084182+01	2007-09-25 00:00:00+02	\N	2007-09-29 00:00:00+02	\N	t	t	\N	member-948	\N
1236	member1236@example.test	public	\N	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Eli	members	Chen	private	\N	members	members	she/her/hers	public	members	\N	member	admin	\N	2026-11-25 17:52:44.065245+01	2012-03-03 00:00:00+01	\N	2012-03-07 00:00:00+01	\N	t	t	\N	member-1236	\N
1268	\N	private	member1268@example.test	member1268	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Eli	private	Garcia	private	\N	members	members	\N	members	members	2024	deceased_member	\N	\N	\N	2012-07-26 00:00:00+02	\N	2012-07-30 00:00:00+02	\N	f	t	\N	member-1268	\N
1455	\N	private	\N	member1455	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Hana	private	Fontaine	private	\N	members	members	\N	members	members	2019	deceased_member	\N	\N	\N	2014-02-03 00:00:00+01	\N	2014-02-07 00:00:00+01	\N	f	t	\N	member-1455	\N
3666	member3666@example.test	private	\N	\N	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Charlie	private	Chen	private	\N	members	members	\N	members	members	\N	member	superadmin	\N	2026-11-14 13:33:00.978234+01	2026-07-23 00:00:00+02	\N	2026-07-23 00:00:00+02	\N	t	t	\N	member-3666	\N
3696	member3696@example.test	members	\N	\N	\N	Alex	members	Garcia	private	\N	members	members	\N	members	members	\N	approved	\N	\N	2026-11-26 15:59:15.459122+01	2026-11-22 14:39:36.685348+01	2026-11-22 15:08:12.205295+01	\N	\N	t	t	f	member-3696	\N
3714	member3714@example.test	members	\N	\N	\N	Charlie	members	Adler	private	\N	members	members	\N	members	members	\N	approved	\N	\N	2026-11-26 15:59:15.459122+01	2026-11-24 05:41:33.342752+01	2026-11-24 08:57:05.006259+01	\N	\N	t	t	f	member-3714	\N
3716	member3716@example.test	members	\N	\N	\N	Eli	members	Adler	private	\N	members	members	\N	members	members	\N	approved	\N	\N	2026-11-26 15:59:15.459122+01	2026-11-24 10:43:23.016926+01	2026-11-24 10:46:11.38027+01	\N	\N	t	t	t	member-3716	\N
3720	member3720@example.test	members	\N	\N	\N	Alex	members	Berg	private	\N	members	members	\N	members	members	\N	approved	\N	\N	2026-11-26 15:59:15.459122+01	2026-11-24 14:03:44.249259+01	2026-11-24 15:04:37.20959+01	\N	\N	t	t	t	member-3720	\N
3725	member3725@example.test	members	\N	\N	\N	Fenna	members	Berg	private	\N	members	members	\N	members	members	\N	approved	\N	\N	2026-11-26 15:59:15.459122+01	2026-11-26 04:43:16.693066+01	2026-11-26 10:06:23.622499+01	\N	\N	t	t	t	member-3725	\N
3734	member3734@example.test	members	\N	\N	\N	Gio	members	Chen	private	\N	members	members	\N	members	members	\N	approved	\N	\N	2026-11-30 11:11:17.804676+01	2026-11-30 10:32:05.662743+01	2026-11-30 11:11:17.804676+01	\N	\N	t	t	f	member-3734	\N
3735	member3735@example.test	members	\N	\N	\N	Hana	members	Chen	private	\N	members	members	\N	members	members	\N	applicant	\N	\N	\N	2026-11-30 11:39:54.536458+01	\N	\N	\N	t	t	t	member-3735	\N
3737	member3737@example.test	members	\N	\N	\N	Billie	members	Duarte	private	\N	members	members	\N	members	members	\N	applicant	\N	\N	\N	2026-11-30 11:47:02.963372+01	\N	\N	\N	t	t	t	member-3737	\N
3738	member3738@example.test	members	\N	\N	\N	Charlie	members	Duarte	private	\N	members	members	\N	members	members	\N	approved	\N	\N	2026-11-30 17:21:59.652964+01	2026-11-30 17:21:29.446582+01	2026-11-30 17:21:59.652964+01	\N	\N	t	t	f	member-3738	\N
3739	member3739@example.test	members	\N	\N	\N	Dana	members	Duarte	private	\N	members	members	\N	members	members	\N	applicant	\N	admin	\N	2026-11-30 17:22:41.970658+01	\N	\N	\N	f	f	\N	member-3739	\N
\.

COPY fp_admin.members (member_id, email, pw_hash, first_name, disclose_first_name, last_name, pronouns, disclose_pronouns, member_status, admin_status, special_gender, slug_raw, gdpr_consent) FROM stdin;
3740	applicant@example.test	\N	Applicant	members	Tester	\N	private	applicant	\N	t	\N	t
3741	approved@example.test	\N	Approved	members	Tester	\N	private	approved	\N	t	\N	t
3742	pronouns@example.test	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Pronouns	members	Tester	they/them/theirs	public	member	\N	t	pronouns-tester	t
3743	admin-only@example.test	$2a$06$1Iv3A8GRFQ/FSqpdcppgTOMGcyYRBfex9c5DVUOcqFAZ3H73oBD0.	Admin	members	Tester	\N	private	admin_only	superadmin	t	admin-only-tester	t
\.

COPY fp_admin.names (member_id, name_type, rank, name, web_link) FROM stdin;
3742	display_name	1	Pronouns Tester	\N
3743	display_name	1	Admin Only Tester	\N
3742	link	1	\N	https://example.test/pronouns
\.

COPY fp_admin.geo_conn (member_id, geo_id, rank) FROM stdin;
3742	53654	1
3743	53654	1
\.

COPY fp_admin.fieldsgenres_conn (member_id, name, rank) FROM stdin;
3742	3d modeling	1
3743	3d modeling	1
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
71	display_name	1	Artist 71-display_name-1	\N	\N	\N	\N
71	booking_contact	1	Artist 71-booking_contact-1	https://example.test/71-1	\N	\N	\N
97	display_name	1	Artist 97-display_name-1	\N	\N	\N	\N
126	display_name	1	Artist 126-display_name-1	\N	\N	\N	\N
163	display_name	1	Artist 163-display_name-1	\N	\N	\N	\N
265	display_name	1	Artist 265-display_name-1	\N	\N	\N	\N
265	band	1	Artist 265-band-1	\N	\N	\N	\N
585	display_name	1	Artist 585-display_name-1	\N	\N	\N	\N
692	display_name	1	Artist 692-display_name-1	\N	\N	\N	\N
692	affiliation	1	Artist 692-affiliation-1	\N	\N	\N	\N
692	booking_contact	1	Artist 692-booking_contact-1	https://example.test/692-1	\N	\N	\N
761	display_name	1	Artist 761-display_name-1	\N	\N	\N	\N
802	display_name	1	Artist 802-display_name-1	\N	\N	\N	\N
802	alias	1	Artist 802-alias-1	\N	\N	\N	\N
859	display_name	1	Artist 859-display_name-1	\N	\N	\N	\N
859	band	1	Artist 859-band-1	\N	\N	\N	\N
859	booking_contact	1	Artist 859-booking_contact-1	https://example.test/859-1	\N	\N	\N
945	display_name	1	Artist 945-display_name-1	\N	\N	\N	\N
948	display_name	1	Artist 948-display_name-1	\N	\N	\N	\N
948	alias	1	Artist 948-alias-1	\N	\N	\N	\N
1236	display_name	1	Artist 1236-display_name-1	\N	\N	\N	\N
1236	alias	1	Artist 1236-alias-1	\N	\N	\N	\N
1236	affiliation	1	Artist 1236-affiliation-1	https://example.test/1236-1	\N	\N	\N
1268	display_name	1	Artist 1268-display_name-1	\N	\N	\N	\N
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
1	link	9	https://example.test/1-link-9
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
71	link	1	https://example.test/71-link-1
71	link	2	https://example.test/71-link-2
97	link	1	https://example.test/97-link-1
126	link	1	https://example.test/126-link-1
126	link	2	https://example.test/126-link-2
163	link	1	https://example.test/163-link-1
163	link	2	https://example.test/163-link-2
265	link	1	https://example.test/265-link-1
585	link	1	https://example.test/585-link-1
692	link	1	https://example.test/692-link-1
692	link	2	https://example.test/692-link-2
692	link	3	https://example.test/692-link-3
761	link	1	https://example.test/761-link-1
802	link	1	https://example.test/802-link-1
802	link	2	https://example.test/802-link-2
859	link	1	https://example.test/859-link-1
859	link	2	https://example.test/859-link-2
859	link	3	https://example.test/859-link-3
859	link	4	https://example.test/859-link-4
945	link	1	https://example.test/945-link-1
945	link	2	https://example.test/945-link-2
948	link	1	https://example.test/948-link-1
948	link	2	https://example.test/948-link-2
1236	link	1	https://example.test/1236-link-1
1236	link	2	https://example.test/1236-link-2
1236	link	3	https://example.test/1236-link-3
1236	link	4	https://example.test/1236-link-4
1236	link	5	https://example.test/1236-link-5
1236	link	6	https://example.test/1236-link-6
1236	link	7	https://example.test/1236-link-7
1268	link	1	https://example.test/1268-link-1
1268	link	2	https://example.test/1268-link-2
1455	link	1	https://example.test/1455-link-1
3666	link	1	https://example.test/3666-link-1
3666	link	2	https://example.test/3666-link-2
3696	link	1	https://example.test/3696-link-1
3714	link	1	https://example.test/3714-link-1
3716	link	1	https://example.test/3716-link-1
3720	link	1	https://example.test/3720-link-1
3725	link	1	https://example.test/3725-link-1
3734	link	1	https://example.test/3734-link-1
3735	link	1	https://example.test/3735-link-1
3737	link	1	https://example.test/3737-link-1
3738	link	1	https://example.test/3738-link-1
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
71	2818014	1	\N
97	2756253	1	\N
126	2643743	1	\N
163	4990729	1	\N
265	2643743	1	\N
585	5989045	1	\N
692	2654710	1	\N
761	3165524	1	\N
802	2761369	1	\N
859	2950159	1	\N
945	5391959	1	\N
948	2735943	1	\N
948	2950159	2	\N
1236	6077243	1	\N
1268	4954763	1	\N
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
71	chicago house	1	\N
71	detroit techno	2	\N
71	disco	3	\N
71	dj	1	\N
71	experimental house	4	\N
71	film editing	2	\N
71	funky techno	5	\N
71	minimal techno	6	\N
71	music producer	3	\N
71	video installations	4	\N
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
692	collage	12	\N
692	composer	1	\N
692	electro	1	\N
692	electroacoustic	2	\N
692	installations	4	\N
692	label manager	8	\N
692	live performer	9	\N
692	researcher	6	\N
692	sculpture	11	\N
692	sound installations	5	\N
692	sound sculpture	3	\N
692	video art	7	\N
692	visuals	2	\N
692	vocalist	10	\N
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
859	avant-garde music	2	\N
859	composer	6	\N
859	curator	1	\N
859	dj	2	\N
859	drone	4	\N
859	experimental electronics	1	\N
859	experimental techno	5	\N
859	grime	3	\N
859	live performer	3	\N
859	sound art	4	\N
859	sound installations	7	\N
859	theatre music	5	\N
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
1236	acid techno	4	\N
1236	ambient	3	\N
1236	broken techno	5	\N
1236	deep techno	6	\N
1236	detroit techno	7	\N
1236	dj	1	\N
1236	dub techno	8	\N
1236	electro	1	\N
1236	experimental techno	9	\N
1236	live performer	2	\N
1236	melodic techno	10	\N
1236	music producer	3	\N
1236	radio host	4	\N
1236	techno	2	\N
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
3696	composer	1	\N
3696	painting	3	\N
3696	photography	2	\N
3714	dj	1	\N
3714	music producer	2	\N
3716	cover artwork	1	\N
3716	game music	3	\N
3716	motion design	2	\N
3720	ux/ui design	1	\N
3720	web design	2	\N
3725	curator	3	\N
3725	dj	1	\N
3725	music producer	2	\N
3734	dj	3	\N
3734	instrumentalist	2	\N
3734	music producer	1	\N
3735	dj	2	\N
3735	journalist	3	\N
3735	radio host	1	\N
3737	dj	1	\N
3737	educator	2	\N
3738	dj	1	\N
\.

COPY fp_admin.bookmarks FROM stdin;
1	859
859	859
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
71	display_name	2026-04-03 00:00:00+02	Artist 71	\N
71	slug	2026-04-03 00:00:00+02	member-71	\N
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
692	display_name	2026-04-03 00:00:00+02	Artist 692	\N
692	slug	2026-04-03 00:00:00+02	member-692	\N
761	display_name	2026-04-03 00:00:00+02	Artist 761	\N
761	slug	2026-04-03 00:00:00+02	member-761	\N
802	aliases	2026-11-03 17:10:10.812512+01	alias802	{alias802}
802	display_name	2026-04-03 00:00:00+02	Artist 802	\N
802	slug	2026-04-03 00:00:00+02	member-802	\N
859	display_name	2026-04-03 00:00:00+02	Artist 859	\N
859	slug	2026-04-03 00:00:00+02	member-859	\N
945	display_name	2026-04-03 00:00:00+02	Artist 945	\N
945	slug	2026-04-03 00:00:00+02	member-945	\N
948	aliases	2026-11-16 15:21:20.084182+01	alias948	{alias948}
948	display_name	2026-04-03 00:00:00+02	Artist 948	\N
948	slug	2026-04-03 00:00:00+02	member-948	\N
1236	aliases	2026-11-03 17:10:10.812512+01	alias1236	{alias1236}
1236	display_name	2026-04-03 00:00:00+02	Artist 1236	\N
1236	slug	2026-04-03 00:00:00+02	member-1236	\N
1268	display_name	2026-04-03 00:00:00+02	Artist 1268	\N
1268	slug	2026-04-03 00:00:00+02	member-1268	\N
1455	display_name	2026-04-03 00:00:00+02	Artist 1455	\N
1455	slug	2026-04-03 00:00:00+02	member-1455	\N
3666	display_name	2026-04-03 00:00:00+02	Artist 3666	\N
3666	slug	2026-04-03 00:00:00+02	member-3666	\N
\.

UPDATE fp_admin.members SET email_verified = '2026-01-01 00:00:00+01' WHERE email IN ('member1@example.test', 'admin-only@example.test', 'pronouns@example.test');
SELECT setval(pg_get_serial_sequence('fp_admin.members', 'member_id'), (SELECT max(member_id) FROM fp_admin.members));

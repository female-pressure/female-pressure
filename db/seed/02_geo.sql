SET session_replication_role = replica;

COPY geo.geo (geo_id, name, asciiname, latitude, longitude, f_class, f_code, iso2, iso2_alt, admin1, admin2, admin3, admin4, admin5, population, elevation, elevmodel, timezone, moddate) FROM stdin;
53654	Mogadishu	Mogadishu	2.03711	45.34375	P	PPLC	SO	\N	02	\N	\N	\N	\N	2587183	\N	12	Africa/Mogadishu	2025-10-18
71137	Sanaa	Sanaa	15.35452	44.20646	P	PPLC	YE	\N	26	\N	\N	\N	\N	1937451	\N	2253	Asia/Aden	2025-06-14
98182	Baghdad	Baghdad	33.34058	44.40088	P	PPLC	IQ	\N	07	9166668	\N	\N	\N	7216000	\N	41	Asia/Baghdad	2024-02-14
108410	Riyadh	Riyadh	24.68773	46.72185	P	PPLC	SA	\N	10	\N	\N	\N	\N	4205961	\N	612	Asia/Riyadh	2024-03-26
112931	Tehran	Tehran	35.69439	51.42151	P	PPLC	IR	\N	26	\N	\N	\N	\N	7153309	\N	1178	Asia/Tehran	2026-09-07
146268	Nicosia	Nicosia	35.17284	33.35397	P	PPLC	CY	\N	04	\N	\N	\N	\N	200452	\N	155	Asia/Nicosia	2025-06-12
160196	Dodoma	Dodoma	-6.17221	35.73947	P	PPLC	TZ	\N	03	0105	0105272	\N	\N	765179	\N	1125	Africa/Dar_es_Salaam	2024-12-02
162183	Ashgabat	Ashgabat	37.95	58.38333	P	PPLC	TM	\N	S	\N	\N	\N	\N	1030063	\N	219	Asia/Ashgabat	2026-04-15
170654	Damascus	Damascus	33.5102	36.29128	P	PPLC	SY	\N	13	\N	\N	\N	\N	1569394	\N	701	Asia/Damascus	2026-08-27
184745	Nairobi	Nairobi	-1.28333	36.81667	P	PPLC	KE	\N	05	\N	\N	\N	\N	4397073	\N	1684	Africa/Nairobi	2023-12-21
202061	Kigali	Kigali	-1.94995	30.05885	P	PPLC	RW	\N	12	11	1109	110903	\N	1132686	\N	1542	Africa/Kigali	2021-11-09
223817	Djibouti	Djibouti	11.58901	43.14503	P	PPLC	DJ	\N	07	\N	\N	\N	\N	626512	\N	6	Africa/Djibouti	2023-11-29
232422	Kampala	Kampala	0.31628	32.58219	P	PPLC	UG	\N	C	37	8644170	8658346	\N	1680600	\N	1223	Africa/Kampala	2025-12-14
241131	Victoria	Victoria	-4.62001	55.45501	P	PPLC	SC	\N	26	\N	\N	\N	\N	22881	\N	4	Indian/Mahe	2019-09-05
250441	Amman	Amman	31.95522	35.94503	P	PPLC	JO	\N	16	\N	\N	\N	\N	1275857	\N	757	Asia/Amman	2019-09-05
264371	Athens	Athens	37.98376	23.72784	P	PPLC	GR	\N	ESYE31	99	\N	\N	\N	664046	70	84	Europe/Athens	2026-03-11
276781	Beirut	Beirut	33.89332	35.50157	P	PPLC	LB	\N	04	\N	\N	\N	\N	1916100	\N	40	Asia/Beirut	2026-04-04
285787	Kuwait City	Kuwait City	29.367	47.97429	P	PPLC	KW	\N	02	\N	\N	\N	\N	60064	\N	11	Asia/Kuwait	2025-06-12
287286	Muscat	Muscat	23.58413	58.40778	P	PPLC	OM	\N	06	\N	\N	\N	\N	797000	\N	14	Asia/Muscat	2019-09-05
290030	Doha	Doha	25.28545	51.53096	P	PPLC	QA	\N	01	\N	\N	\N	\N	344939	\N	11	Asia/Qatar	2022-11-15
290340	Manama	Manama	26.22787	50.58565	P	PPLC	BH	\N	16	\N	\N	\N	\N	147074	\N	12	Asia/Bahrain	2019-09-05
292968	Abu Dhabi	Abu Dhabi	24.45118	54.39696	P	PPLC	AE	\N	01	101	\N	\N	\N	1807000	\N	6	Asia/Dubai	2026-06-30
323786	Ankara	Ankara	39.91987	32.85427	P	PPLC	TR	\N	68	\N	\N	\N	\N	3517182	850	874	Europe/Istanbul	2026-03-24
343300	Asmara	Asmara	15.33805	38.93184	P	PPLC	ER	\N	05	206	\N	\N	\N	563930	\N	2334	Africa/Asmara	2021-03-10
344979	Addis Ababa	Addis Ababa	9.02497	38.74689	P	PPLC	ET	\N	44	\N	\N	\N	\N	3860000	\N	2405	Africa/Addis_Ababa	2026-02-23
360630	Cairo	Cairo	30.06263	31.24967	P	PPLC	EG	\N	11	\N	\N	\N	\N	9606916	\N	23	Africa/Cairo	2026-08-29
373303	Juba	Juba	4.85165	31.58247	P	PPLC	SS	\N	01	\N	\N	\N	\N	450000	\N	518	Africa/Juba	2020-07-12
379252	Khartoum	Khartoum	15.55177	32.53241	P	PPLC	SD	\N	29	\N	\N	\N	\N	1974647	\N	381	Africa/Khartoum	2025-11-03
426272	Gitega	Gitega	-3.42708	29.92463	P	PPLC	BI	\N	13	7670597	\N	\N	\N	64904	\N	1684	Africa/Bujumbura	2023-11-29
456172	Riga	Riga	56.946	24.10589	P	PPLC	LV	\N	25	0010000	\N	\N	\N	742572	\N	6	Europe/Riga	2019-09-05
524901	Moscow	Moscow	55.75204	37.61781	P	PPLC	RU	\N	48	\N	\N	\N	\N	10381222	\N	155	Europe/Moscow	2025-09-09
587084	Baku	Baku	40.37767	49.89201	P	PPLC	AZ	\N	09	\N	\N	\N	\N	2351300	\N	-23	Asia/Baku	2026-06-02
588409	Tallinn	Tallinn	59.43696	24.75353	P	PPLC	EE	\N	01	0784	0298	\N	\N	394024	\N	12	Europe/Tallinn	2026-02-23
593116	Vilnius	Vilnius	54.68916	25.2798	P	PPLC	LT	\N	65	13	\N	\N	\N	542366	\N	98	Europe/Vilnius	2021-07-25
611717	Tbilisi	Tbilisi	41.69143	44.83412	P	PPLC	GE	\N	51	\N	\N	\N	\N	1049498	\N	433	Asia/Tbilisi	2026-06-11
616052	Yerevan	Yerevan	40.17765	44.5126	P	PPLC	AM	\N	11	\N	\N	\N	\N	1144700	\N	1002	Asia/Yerevan	2026-08-31
618426	Chisinau	Chisinau	47.00902	28.85938	P	PPLC	MD	\N	57	\N	\N	\N	\N	635994	\N	24	Europe/Chisinau	2025-06-12
625144	Minsk	Minsk	53.90019	27.56653	P	PPLC	BY	\N	04	\N	\N	\N	\N	1742124	\N	222	Europe/Minsk	2026-11-21
658225	Helsinki	Helsinki	60.16952	24.93545	P	PPLC	FI	\N	01	011	091	\N	\N	658864	\N	26	Europe/Helsinki	2023-02-13
683506	Bucharest	Bucharest	44.43225	26.10626	P	PPLC	RO	\N	10	179132	11055044	\N	\N	1877155	\N	83	Europe/Bucharest	2026-01-09
703448	Kyiv	Kyiv	50.45466	30.5238	P	PPLC	UA	\N	12	\N	\N	\N	\N	2952301	\N	187	Europe/Kyiv	2026-08-14
727011	Sofia	Sofia	42.69751	23.32415	P	PPLC	BG	\N	42	SOF46	\N	\N	\N	1152556	\N	562	Europe/Sofia	2023-09-08
756135	Warsaw	Warsaw	52.22977	21.01178	P	PPLC	PL	\N	78	1465	146501	\N	\N	1702139	\N	113	Europe/Warsaw	2026-10-28
785842	Skopje	Skopje	41.99646	21.43141	P	PPLC	MK	\N	F6	\N	\N	\N	\N	474889	\N	247	Europe/Skopje	2026-10-04
786714	Pristina	Pristina	42.67272	21.16688	P	PPLC	XK	\N	10097360	20	\N	\N	\N	550000	\N	597	Europe/Belgrade	2022-09-14
792680	Belgrade	Belgrade	44.80401	20.46513	P	PPLC	RS	\N	SE	0	\N	\N	\N	1273651	\N	120	Europe/Belgrade	2026-01-15
890299	Harare	Harare	-17.82772	31.05337	P	PPLC	ZW	\N	10	\N	\N	\N	\N	1542813	\N	1494	Africa/Harare	2025-02-07
909137	Lusaka	Lusaka	-15.40669	28.28713	P	PPLC	ZM	\N	09	\N	\N	\N	\N	2212301	\N	1277	Africa/Lusaka	2025-10-26
921772	Moroni	Moroni	-11.70216	43.25506	P	PPLC	KM	\N	02	\N	\N	\N	\N	74749	\N	27	Indian/Comoro	2023-11-29
921815	Mamoudzou	Mamoudzou	-12.78234	45.22878	P	PPLC	YT	\N	97611	\N	\N	\N	\N	54831	\N	23	Indian/Mayotte	2023-02-01
927967	Lilongwe	Lilongwe	-13.96692	33.78725	P	PPLC	MW	\N	C	11	\N	\N	\N	1115815	\N	1056	Africa/Blantyre	2024-01-18
932505	Maseru	Maseru	-29.31667	27.48333	P	PPLC	LS	\N	14	\N	\N	\N	\N	359753	\N	1552	Africa/Maseru	2023-12-21
933773	Gaborone	Gaborone	-24.65451	25.90859	P	PPLC	BW	\N	14	\N	\N	\N	\N	246325	\N	1011	Africa/Gaborone	2023-11-29
934154	Port Louis	Port Louis	-20.16194	57.49889	P	PPLC	MU	\N	18	\N	\N	\N	\N	155226	\N	3	Indian/Mauritius	2019-09-05
934985	Mbabane	Mbabane	-26.31667	31.13333	P	PPLC	SZ	\N	01	\N	\N	\N	\N	76218	\N	1209	Africa/Mbabane	2019-09-05
935264	Saint-Denis	Saint-Denis	-20.88231	55.4504	P	PPLC	RE	\N	RE	974	9741	97411	\N	154765	\N	44	Indian/Reunion	2024-01-18
964137	Pretoria	Pretoria	-25.74486	28.18783	P	PPLC	ZA	\N	06	TSH	TSH	\N	\N	2112693	\N	1332	Africa/Johannesburg	2024-12-02
1040652	Maputo	Maputo	-25.96553	32.58322	P	PPLC	MZ	\N	11	\N	\N	\N	\N	1254837	\N	70	Africa/Maputo	2024-01-18
1070940	Antananarivo	Antananarivo	-18.91368	47.53613	P	PPLC	MG	\N	11	\N	\N	\N	\N	1349501	\N	1274	Indian/Antananarivo	2026-11-24
1138958	Kabul	Kabul	34.52813	69.17233	P	PPLC	AF	\N	13	101	\N	\N	\N	4434550	\N	1798	Asia/Kabul	2024-11-12
1176615	Islamabad	Islamabad	33.72148	73.04329	P	PPLC	PK	\N	08	\N	\N	\N	\N	601600	\N	579	Asia/Karachi	2019-09-05
1185241	Dhaka	Dhaka	23.7104	90.40744	P	PPLC	BD	\N	81	3026	302640	30264072	\N	10356500	\N	23	Asia/Dhaka	2026-09-07
1221874	Dushanbe	Dushanbe	38.53575	68.77905	P	PPLC	TJ	\N	04	\N	\N	\N	\N	679400	\N	767	Asia/Dushanbe	2016-10-19
1248991	Colombo	Colombo	6.93548	79.84868	P	PPLC	LK	\N	36	11	1103	\N	\N	648034	\N	7	Asia/Colombo	2019-09-05
1252416	Thimphu	Thimphu	27.46609	89.64191	P	PPLC	BT	\N	20	\N	\N	\N	\N	98676	2320	2307	Asia/Thimphu	2019-09-05
1261481	New Delhi	New Delhi	28.62137	77.2148	P	PPLC	IN	\N	07	094	443	\N	\N	317797	\N	211	Asia/Kolkata	2025-07-22
1282027	Male	Male	4.17521	73.50916	P	PPLC	MV	\N	38	\N	\N	\N	\N	103693	\N	8	Indian/Maldives	2025-08-06
1283240	Kathmandu	Kathmandu	27.70169	85.3206	P	PPLC	NP	\N	3	12095484	\N	\N	\N	1442271	1317	1296	Asia/Kathmandu	2019-10-18
1512569	Tashkent	Tashkent	41.26465	69.21627	P	PPLC	UZ	\N	13	\N	\N	\N	\N	1978028	\N	424	Asia/Tashkent	2024-06-22
1526273	Astana	Astana	51.1801	71.44598	P	PPLC	KZ	\N	05	\N	\N	\N	\N	1544142	\N	358	Asia/Almaty	2026-06-12
1528675	Bishkek	Bishkek	42.87	74.59	P	PPLC	KG	\N	01	\N	\N	\N	\N	900000	\N	767	Asia/Bishkek	2025-08-22
1546102	Port-aux-Français	Port-aux-Francais	-49.34916	70.21937	P	PPLC	TF	{FR}	03	\N	\N	\N	\N	45	\N	11	Indian/Kerguelen	2018-08-17
1581130	Hanoi	Hanoi	21.0245	105.84117	P	PPLC	VN	\N	01	\N	\N	\N	\N	8053663	\N	10	Asia/Bangkok	2026-05-07
1609350	Bangkok	Bangkok	13.75398	100.50144	P	PPLC	TH	\N	40	\N	\N	\N	\N	5104476	\N	12	Asia/Bangkok	2024-03-26
1642911	Jakarta	Jakarta	-6.21462	106.84513	P	PPLC	ID	\N	04	\N	\N	\N	\N	8540121	\N	16	Asia/Jakarta	2026-02-23
1645457	Dili	Dili	-8.55861	125.57361	P	PPLC	TL	\N	DI	601	060104	\N	\N	150000	\N	3	Asia/Dili	2019-09-05
1651944	Vientiane	Vientiane	17.96667	102.6	P	PPLC	LA	\N	24	\N	\N	\N	\N	840940	\N	174	Asia/Vientiane	2026-03-29
1668341	Taipei	Taipei	25.05306	121.52639	P	PPLC	TW	\N	04	TPE	\N	\N	\N	7871900	\N	5	Asia/Taipei	2025-02-24
1701668	Manila	Manila	14.6042	120.9822	P	PPLC	PH	\N	NCR	133900000	133905000	\N	\N	1600000	\N	13	Asia/Manila	2025-09-16
1735161	Kuala Lumpur	Kuala Lumpur	3.1412	101.68653	P	PPLC	MY	\N	14	0401	\N	\N	\N	1453975	\N	56	Asia/Kuala_Lumpur	2026-04-29
1816670	Beijing	Beijing	39.9075	116.39723	P	PPLC	CN	\N	22	11876380	\N	\N	\N	18960744	\N	49	Asia/Shanghai	2025-12-15
1819729	Hong Kong	Hong Kong	22.27832	114.17469	P	PPLC	HK	\N	\N	\N	\N	\N	\N	7396076	\N	60	Asia/Hong_Kong	2025-08-25
1820906	Bandar Seri Begawan	Bandar Seri Begawan	4.89035	114.94006	P	PPLC	BN	\N	02	\N	\N	\N	\N	64409	\N	10	Asia/Brunei	2019-09-05
1821274	Macau	Macau	22.20056	113.54611	P	PPLC	MO	\N	02	\N	\N	\N	\N	649335	\N	28	Asia/Macau	2026-11-26
1821306	Phnom Penh	Phnom Penh	11.56245	104.91601	P	PPLC	KH	\N	22	\N	\N	\N	\N	1573544	\N	20	Asia/Phnom_Penh	2025-10-19
1835848	Seoul	Seoul	37.566	126.9784	P	PPLC	KR	\N	11	\N	\N	\N	\N	10349312	\N	38	Asia/Seoul	2024-12-01
1850147	Tokyo	Tokyo	35.6895	139.69171	P	PPLC	JP	\N	40	\N	\N	\N	\N	9733276	\N	44	Asia/Tokyo	2025-07-22
1871859	Pyongyang	Pyongyang	39.03385	125.75432	P	PPLC	KP	\N	12	\N	\N	\N	\N	3222000	\N	43	Asia/Pyongyang	2024-06-19
1880252	Singapore	Singapore	1.28967	103.85007	P	PPLC	SG	\N	\N	\N	\N	\N	\N	5638700	\N	23	Asia/Singapore	2025-07-23
2028462	Ulan Bator	Ulan Bator	47.90771	106.88324	P	PPLC	MN	\N	20	\N	\N	\N	\N	844818	\N	1284	Asia/Ulaanbaatar	2025-08-25
2078127	Flying Fish Cove	Flying Fish Cove	-10.42172	105.67912	P	PPLC	CX	\N	00	\N	\N	\N	\N	1355	\N	135	Indian/Christmas	2026-09-15
2081986	Palikir	Palikir	6.92477	158.16109	P	PPLC	FM	\N	02	SO	\N	\N	\N	6942	90	92	Pacific/Pohnpei	2025-12-03
2088122	Port Moresby	Port Moresby	-9.47723	147.1509	P	PPLC	PG	\N	20	\N	\N	\N	\N	283733	\N	25	Pacific/Port_Moresby	2022-03-06
2108502	Honiara	Honiara	-9.43333	159.95	P	PPLC	SB	\N	14	\N	\N	\N	\N	56298	\N	49	Pacific/Guadalcanal	2025-10-04
2110257	Tarawa	Tarawa	1.3278	172.97696	P	PPLC	KI	\N	01	TW	\N	\N	\N	40311	\N	6	Pacific/Tarawa	2025-05-08
2110394	Funafuti	Funafuti	-8.52425	179.19417	P	PPLC	TV	\N	FUN	\N	\N	\N	\N	6320	\N	7	Pacific/Funafuti	2025-08-02
2113779	Majuro	Majuro	7.08971	171.38026	P	PPLC	MH	\N	190	\N	\N	\N	\N	25400	\N	6	Pacific/Majuro	2025-05-08
2135171	Port-Vila	Port-Vila	-17.73648	168.31366	P	PPLC	VU	\N	18	\N	\N	\N	\N	35901	\N	10	Pacific/Efate	2025-05-08
2139521	Nouméa	Noumea	-22.27407	166.44884	P	PPLC	NC	\N	02	98818	\N	\N	\N	93060	\N	26	Pacific/Noumea	2017-07-27
2147714	Sydney	Sydney	-33.86785	151.20732	P	PPLA	AU	\N	02	\N	\N	\N	\N	5638830	\N	58	Australia/Sydney	2026-06-24
2161314	Kingston	Kingston	-29.05459	167.96628	P	PPLC	NF	{AU}	00	\N	\N	\N	\N	880	\N	71	Pacific/Norfolk	2014-08-18
2172517	Canberra	Canberra	-35.28346	149.12807	P	PPLC	AU	\N	01	\N	\N	\N	\N	367752	\N	571	Australia/Sydney	2019-09-05
2179537	Wellington	Wellington	-41.28664	174.77557	P	PPLC	NZ	\N	G2	047	\N	\N	\N	381900	\N	31	Pacific/Auckland	2019-09-05
2198148	Suva	Suva	-18.13683	178.42531	P	PPLC	FJ	\N	01	12	1204	\N	\N	77366	\N	-9999	Pacific/Fiji	2023-02-23
2210247	Tripoli	Tripoli	32.88743	13.18733	P	PPLC	LY	\N	77	\N	\N	\N	\N	1302947	\N	15	Africa/Tripoli	2026-07-08
2220957	Yaoundé	Yaounde	3.86667	11.51667	P	PPLC	CM	\N	11	\N	\N	\N	\N	1299369	\N	726	Africa/Douala	2024-07-20
2240449	Luanda	Luanda	-8.83682	13.23432	P	PPLC	AO	\N	20	\N	\N	\N	\N	2776168	\N	73	Africa/Luanda	2024-03-26
2253354	Dakar	Dakar	14.6937	-17.44406	P	PPLC	SN	\N	01	\N	\N	\N	\N	2646503	\N	12	Africa/Dakar	2024-07-27
2260535	Brazzaville	Brazzaville	-4.26613	15.28318	P	PPLC	CG	\N	12	\N	\N	\N	\N	1982000	\N	284	Africa/Brazzaville	2025-10-31
2267057	Lisbon	Lisbon	38.72509	-9.1498	P	PPLC	PT	\N	14	1106	\N	\N	\N	517802	\N	68	Europe/Lisbon	2026-02-23
2274895	Monrovia	Monrovia	6.30054	-10.7969	P	PPLC	LR	\N	14	\N	\N	\N	\N	1542549	\N	32	Africa/Monrovia	2025-12-15
2279755	Yamoussoukro	Yamoussoukro	6.82055	-5.27674	P	PPLC	CI	\N	81	\N	\N	\N	\N	275686	\N	214	Africa/Abidjan	2024-01-05
2306104	Accra	Accra	5.55602	-0.1969	P	PPLC	GH	\N	01	304	\N	\N	\N	1963264	\N	33	Africa/Accra	2026-04-29
2314302	Kinshasa	Kinshasa	-4.32758	15.31357	P	PPLC	CD	\N	06	00	\N	\N	\N	16000000	\N	281	Africa/Kinshasa	2023-11-29
2352778	Abuja	Abuja	9.05785	7.49508	P	PPLC	NG	\N	11	15006	\N	\N	\N	2690000	\N	476	Africa/Lagos	2024-04-06
2357048	Ouagadougou	Ouagadougou	12.36566	-1.53388	P	PPLC	BF	\N	03	53	\N	\N	\N	2415266	\N	299	Africa/Ouagadougou	2025-06-20
2365267	Lomé	Lome	6.12874	1.22154	P	PPLC	TG	\N	24	\N	\N	\N	\N	2188376	\N	13	Africa/Lome	2025-10-31
2374775	Bissau	Bissau	11.86357	-15.59767	P	PPLC	GW	\N	11	\N	\N	\N	\N	439704	\N	13	Africa/Bissau	2024-09-05
2377450	Nouakchott	Nouakchott	18.08581	-15.9785	P	PPLC	MR	\N	\N	\N	\N	\N	\N	1184530	\N	10	Africa/Nouakchott	2024-01-18
2389853	Bangui	Bangui	4.36122	18.55496	P	PPLC	CF	\N	18	7731897	\N	\N	\N	812407	\N	351	Africa/Bangui	2023-11-29
2392087	Porto-Novo	Porto-Novo	6.49646	2.60359	P	PPLC	BJ	\N	16	\N	\N	\N	\N	264320	\N	20	Africa/Porto-Novo	2023-11-29
2399697	Libreville	Libreville	0.39241	9.45356	P	PPLC	GA	\N	01	\N	\N	\N	\N	846090	\N	8	Africa/Libreville	2023-12-01
2409306	Freetown	Freetown	8.48714	-13.2356	P	PPLC	SL	\N	04	\N	\N	\N	\N	802639	\N	38	Africa/Freetown	2024-01-18
2410763	São Tomé	Sao Tome	0.33756	6.7299	P	PPLC	ST	\N	02	11203920	\N	\N	\N	53300	\N	140	Africa/Sao_Tome	2025-01-07
2411585	Gibraltar	Gibraltar	36.14474	-5.35257	P	PPLC	GI	\N	00	\N	\N	\N	\N	26544	\N	11	Europe/Gibraltar	2024-09-05
2413876	Banjul	Banjul	13.45274	-16.57803	P	PPLC	GM	\N	01	\N	\N	\N	\N	37274	\N	5	Africa/Banjul	2023-12-01
2422465	Conakry	Conakry	9.53795	-13.67729	P	PPLC	GN	\N	04	8335012	\N	\N	\N	1928389	\N	13	Africa/Conakry	2023-12-20
2427123	N'Djamena	N'Djamena	12.10672	15.0444	P	PPLC	TD	\N	21	\N	\N	\N	\N	1359526	\N	299	Africa/Ndjamena	2023-11-29
2440485	Niamey	Niamey	13.51366	2.1098	P	PPLC	NE	\N	08	\N	\N	\N	\N	1323691	\N	206	Africa/Niamey	2024-01-18
2460596	Bamako	Bamako	12.60915	-7.97522	P	PPLC	ML	\N	01	\N	\N	\N	\N	4227569	\N	374	Africa/Bamako	2025-02-18
2464470	Tunis	Tunis	36.81897	10.16579	P	PPLC	TN	\N	36	\N	\N	\N	\N	693210	\N	23	Africa/Tunis	2026-02-23
2507480	Algiers	Algiers	36.73225	3.08746	P	PPLC	DZ	\N	01	\N	\N	\N	\N	2364230	\N	113	Africa/Algiers	2024-08-05
2538475	Rabat	Rabat	34.01325	-6.83255	P	PPLC	MA	\N	04	421	\N	\N	\N	1655753	\N	46	Africa/Casablanca	2026-08-31
2562305	Valletta	Valletta	35.89968	14.5148	P	PPLC	MT	\N	60	\N	\N	\N	\N	6794	\N	44	Europe/Malta	2019-10-29
2611396	Tórshavn	Torshavn	62.00973	-6.77164	P	PPLC	FO	{DK}	ST	29	\N	\N	\N	13200	\N	1	Atlantic/Faroe	2024-01-07
2618425	Copenhagen	Copenhagen	55.67594	12.56553	P	PPLC	DK	\N	17	101	\N	\N	\N	1153615	\N	14	Europe/Copenhagen	2024-09-05
2643743	London	London	51.50853	-0.12574	P	PPLC	GB	\N	ENG	GLA	\N	\N	\N	8961989	\N	25	Europe/London	2026-08-17
2654710	Brighton	Brighton	50.82838	-0.13947	P	PPL	GB	\N	ENG	B6	\N	\N	\N	283870	\N	29	Europe/London	2026-04-02
2661552	Bern	Bern	46.94809	7.44744	P	PPLC	CH	\N	BE	246	351	\N	\N	121631	\N	549	Europe/Zurich	2019-09-18
2673730	Stockholm	Stockholm	59.32938	18.06871	P	PPLC	SE	\N	26	0180	\N	\N	\N	1515017	\N	17	Europe/Stockholm	2024-06-20
2729907	Longyearbyen	Longyearbyen	78.22334	15.64689	P	PPLC	SJ	{NO}	21	2111	\N	\N	\N	2368	\N	1	Arctic/Longyearbyen	2022-01-04
2735943	Porto	Porto	41.1485	-8.61097	P	PPLA	PT	\N	17	1312	\N	\N	\N	252687	\N	91	Europe/Lisbon	2026-04-14
2756253	Eindhoven	Eindhoven	51.44083	5.47778	P	PPL	NL	\N	06	0772	\N	\N	\N	235691	\N	22	Europe/Amsterdam	2025-10-26
2759794	Amsterdam	Amsterdam	52.37403	4.88969	P	PPLC	NL	\N	07	0363	\N	\N	\N	741636	\N	13	Europe/Amsterdam	2026-02-23
2761369	Vienna	Vienna	48.20849	16.37208	P	PPLC	AT	\N	09	900	\N	\N	\N	1691468	171	193	Europe/Vienna	2025-11-01
2800866	Brussels	Brussels	50.85045	4.34878	P	PPLC	BE	\N	BRU	BRU	21	\N	\N	1019022	\N	28	Europe/Brussels	2024-05-03
2818014	Utting am Ammersee	Utting am Ammersee	48.02608	11.08612	P	PPL	DE	\N	02	091	09181	09181144	\N	3983	\N	561	Europe/Berlin	2020-10-20
2879139	Leipzig	Leipzig	51.33962	12.37129	P	PPLA3	DE	\N	13	00	14713	14713000	0	504971	\N	116	Europe/Berlin	2026-10-18
2950159	Berlin	Berlin	52.52437	13.41053	P	PPLC	DE	\N	16	00	11000	11000000	\N	3426354	74	43	Europe/Berlin	2025-07-22
2960316	Luxembourg	Luxembourg	49.60982	6.13268	P	PPLC	LU	\N	LU	0304	\N	\N	\N	76684	\N	259	Europe/Luxembourg	2026-11-22
2964574	Dublin	Dublin	53.33306	-6.24889	P	PPLC	IE	\N	L	33	\N	\N	\N	1024027	\N	17	Europe/Dublin	2022-03-09
2988507	Paris	Paris	48.85341	2.3488	P	PPLC	FR	\N	11	75	751	75056	\N	2138551	\N	42	Europe/Paris	2026-02-23
2993458	Monaco	Monaco	43.73718	7.42145	P	PPLC	MC	\N	00	\N	\N	\N	\N	32965	\N	-9999	Europe/Monaco	2025-12-13
3041563	Andorra la Vella	Andorra la Vella	42.50779	1.52109	P	PPLC	AD	\N	07	\N	\N	\N	\N	20430	\N	1037	Europe/Andorra	2020-03-03
3041732	Mariehamn	Mariehamn	60.09726	19.93481	P	PPLC	AX	{FI}	211	478	\N	\N	\N	10682	\N	11	Europe/Mariehamn	2024-01-07
3042030	Vaduz	Vaduz	47.14151	9.52154	P	PPLC	LI	\N	11	\N	\N	\N	\N	5197	\N	465	Europe/Vaduz	2013-04-02
3042091	Saint Helier	Saint Helier	49.18804	-2.10491	P	PPLC	JE	{GB}	3237864	\N	\N	\N	\N	28000	\N	11	Europe/Jersey	2021-08-01
3042237	Douglas	Douglas	54.15	-4.48333	P	PPLC	IM	{GB}	9782170	\N	\N	\N	\N	26218	\N	31	Europe/Isle_of_Man	2021-08-01
3042287	Saint Peter Port	Saint Peter Port	49.45981	-2.53527	P	PPLC	GG	\N	6417228	\N	\N	\N	\N	16488	\N	10	Europe/Guernsey	2019-09-05
3054643	Budapest	Budapest	47.49835	19.04045	P	PPLC	HU	\N	05	\N	\N	\N	\N	1741041	\N	104	Europe/Budapest	2026-07-29
3060972	Bratislava	Bratislava	48.14816	17.10674	P	PPLC	SK	\N	02	\N	\N	\N	\N	423737	\N	157	Europe/Bratislava	2026-01-18
3067696	Prague	Prague	50.08804	14.42076	P	PPLC	CZ	\N	52	\N	\N	\N	\N	1165581	\N	202	Europe/Prague	2026-02-23
3117735	Madrid	Madrid	40.4165	-3.70256	P	PPLC	ES	\N	29	M	28079	\N	\N	3255944	\N	665	Europe/Madrid	2026-02-23
3143244	Oslo	Oslo	59.91273	10.74609	P	PPLC	NO	\N	12	0301	\N	\N	\N	1082575	\N	26	Europe/Oslo	2024-08-27
3165524	Turin	Turin	45.07049	7.68682	P	PPLA	IT	\N	12	TO	001272	\N	\N	847287	239	245	Europe/Rome	2026-10-11
3168070	San Marino	San Marino	43.93667	12.44639	P	PPLC	SM	\N	07	\N	\N	\N	\N	4500	\N	683	Europe/San_Marino	2023-08-07
3169070	Rome	Rome	41.89193	12.51133	P	PPLC	IT	\N	07	RM	058091	\N	\N	2318895	20	52	Europe/Rome	2025-07-22
3183875	Tirana	Tirana	41.32744	19.81866	P	PPLC	AL	\N	50	10944420	3183878	\N	\N	418495	\N	113	Europe/Tirane	2026-06-05
3186886	Zagreb	Zagreb	45.81444	15.97798	P	PPLC	HR	\N	21	\N	\N	\N	\N	663592	\N	135	Europe/Zagreb	2023-11-25
3191281	Sarajevo	Sarajevo	43.84864	18.35644	P	PPLC	BA	\N	01	3343737	\N	\N	\N	696731	\N	509	Europe/Sarajevo	2019-09-05
3191648	Rijeka	Rijeka	45.32673	14.44241	P	PPLA	HR	\N	12	3191647	\N	\N	\N	107964	\N	12	Europe/Zagreb	2023-11-25
3193044	Podgorica	Podgorica	42.44124	19.26309	P	PPLC	ME	\N	16	\N	\N	\N	\N	236852	\N	49	Europe/Podgorica	2025-06-12
3196359	Ljubljana	Ljubljana	46.05108	14.50513	P	PPLC	SI	\N	61	\N	\N	\N	\N	272220	\N	295	Europe/Ljubljana	2019-09-05
3352136	Windhoek	Windhoek	-22.55941	17.08323	P	PPLC	NA	\N	21	\N	\N	\N	\N	386219	1700	1656	Africa/Windhoek	2024-01-18
3370903	Jamestown	Jamestown	-15.92488	-5.71816	P	PPLC	SH	\N	02	\N	\N	\N	\N	637	10	256	Atlantic/St_Helena	2024-03-04
3374036	Bridgetown	Bridgetown	13.10732	-59.62021	P	PPLC	BB	\N	08	\N	\N	\N	\N	98511	\N	10	America/Barbados	2021-08-08
3374333	Praia	Praia	14.93152	-23.51254	P	PPLC	CV	\N	14	\N	\N	\N	\N	137868	0	18	Atlantic/Cape_Verde	2026-07-01
3378644	Georgetown	Georgetown	6.80448	-58.15527	P	PPLC	GY	\N	12	\N	\N	\N	\N	235017	\N	3	America/Guyana	2021-08-01
3382160	Cayenne	Cayenne	4.9381	-52.33455	P	PPLC	GF	\N	GF	973	9731	97302	\N	61550	\N	7	America/Cayenne	2024-11-27
3383330	Paramaribo	Paramaribo	5.86638	-55.16682	P	PPLC	SR	\N	16	\N	\N	\N	\N	223757	\N	5	America/Paramaribo	2019-09-05
3413829	Reykjavík	Reykjavik	64.13548	-21.89541	P	PPLC	IS	\N	39	0000	\N	\N	\N	118918	\N	37	Atlantic/Reykjavik	2025-05-08
3421319	Nuuk	Nuuk	64.18347	-51.72157	P	PPLC	GL	\N	07	\N	\N	\N	\N	14798	5	1	America/Nuuk	2024-01-07
3424934	Saint-Pierre	Saint-Pierre	46.77914	-56.1773	P	PPLC	PM	\N	97502	\N	\N	\N	\N	6200	\N	30	America/Miquelon	2025-01-05
3426466	Grytviken	Grytviken	-54.28111	-36.5092	P	PPLC	GS	{GB}	00	\N	\N	\N	\N	2	\N	4	Atlantic/South_Georgia	2018-07-15
3426691	Stanley	Stanley	-51.69382	-57.85701	P	PPLC	FK	\N	00	\N	\N	\N	\N	2213	\N	28	Atlantic/Stanley	2023-10-26
3435910	Buenos Aires	Buenos Aires	-34.61315	-58.37723	P	PPLC	AR	\N	07	\N	\N	\N	\N	2891082	\N	31	America/Argentina/Buenos_Aires	2024-06-19
3439389	Asunción	Asuncion	-25.28646	-57.647	P	PPLC	PY	\N	22	0000	00001005	\N	\N	1482200	\N	113	America/Asuncion	2019-09-05
3441575	Montevideo	Montevideo	-34.90328	-56.18816	P	PPLC	UY	\N	10	02	\N	\N	\N	1270737	\N	34	America/Montevideo	2026-02-23
3469058	Brasília	Brasilia	-15.77972	-47.92972	P	PPLC	BR	\N	07	5300108	\N	\N	\N	2207718	\N	1136	America/Sao_Paulo	2024-06-29
3489854	Kingston	Kingston	17.99702	-76.79358	P	PPLC	JM	\N	17	\N	\N	\N	\N	937700	\N	65	America/Jamaica	2021-08-01
3492908	Santo Domingo	Santo Domingo	18.47186	-69.89232	P	PPLC	DO	\N	34	0101	010101	01010101	01010101004	2201941	\N	24	America/Santo_Domingo	2025-03-09
3513090	Willemstad	Willemstad	12.12246	-68.88641	P	PPLC	CW	\N	\N	\N	\N	\N	\N	125000	\N	1	America/Curacao	2024-01-10
3513392	Philipsburg	Philipsburg	18.026	-63.04582	P	PPLC	SX	\N	\N	\N	\N	\N	\N	1400	\N	0	America/Lower_Princes	2019-09-05
3513563	Kralendijk	Kralendijk	12.15	-68.26667	P	PPLC	BQ	\N	BO	\N	\N	\N	\N	10620	\N	4	America/Kralendijk	2025-05-02
3530597	Mexico City	Mexico City	19.42847	-99.12766	P	PPLC	MX	\N	09	\N	\N	\N	\N	12294193	\N	2240	America/Mexico_City	2024-03-26
3553478	Havana	Havana	23.13302	-82.38304	P	PPLC	CU	\N	02	\N	\N	\N	\N	2163824	\N	41	America/Havana	2025-10-31
3570675	Fort-de-France	Fort-de-France	14.60365	-61.07418	P	PPLC	MQ	\N	MQ	972	9721	97209	\N	89995	\N	5	America/Martinique	2025-04-28
3571824	Nassau	Nassau	25.05823	-77.34306	P	PPLC	BS	\N	23	\N	\N	\N	\N	227940	\N	5	America/Nassau	2019-09-05
3573197	Hamilton	Hamilton	32.2949	-64.78303	P	PPLC	BM	\N	03	\N	\N	\N	\N	902	\N	22	Atlantic/Bermuda	2019-09-05
3573374	The Valley	The Valley	18.21704	-63.05783	P	PPLC	AI	\N	11205396	\N	\N	\N	\N	2035	7	19	America/Anguilla	2019-09-05
3573890	Port of Spain	Port of Spain	10.66668	-61.51889	P	PPLC	TT	\N	05	\N	\N	\N	\N	49031	\N	21	America/Port_of_Spain	2022-12-29
3575551	Basseterre	Basseterre	17.2955	-62.72499	P	PPLC	KN	\N	03	\N	\N	\N	\N	12920	-22	12	America/St_Kitts	2019-09-05
3575635	Roseau	Roseau	15.30174	-61.38808	P	PPLC	DM	\N	04	\N	\N	\N	\N	16571	\N	11	America/Dominica	2023-09-05
3576022	Saint John’s	Saint John's	17.12096	-61.84329	P	PPLC	AG	\N	04	\N	\N	\N	\N	51737	\N	12	America/Antigua	2026-02-02
3576812	Castries	Castries	13.9957	-61.00614	P	PPLC	LC	\N	03	20230000	\N	\N	\N	20000	\N	119	America/St_Lucia	2019-09-05
3576994	Cockburn Town	Cockburn Town	21.46122	-71.14188	P	PPLC	TC	\N	00	\N	\N	\N	\N	3720	\N	7	America/Grand_Turk	2019-09-05
3577154	Oranjestad	Oranjestad	12.52398	-70.02703	P	PPLC	AW	\N	00	\N	\N	\N	\N	29998	5	22	America/Aruba	2024-01-10
3577430	Road Town	Road Town	18.42693	-64.62079	P	PPLC	VG	\N	00	\N	\N	\N	\N	8449	9	9	America/Tortola	2019-09-05
3577887	Kingstown	Kingstown	13.15527	-61.22742	P	PPLC	VC	\N	04	\N	\N	\N	\N	24518	\N	9	America/St_Vincent	2019-09-05
3578069	Plymouth	Plymouth	16.70555	-62.21292	P	PPLC	MS	\N	01	\N	\N	\N	\N	0	\N	77	America/Montserrat	2019-09-05
3578851	Marigot	Marigot	18.06819	-63.08302	P	PPLC	MF	\N	00	\N	\N	\N	\N	5700	\N	9	America/Marigot	2019-09-05
3579132	Gustavia	Gustavia	17.89618	-62.84978	P	PPLC	BL	\N	00	\N	\N	\N	\N	5988	\N	6	America/St_Barthelemy	2019-09-05
3579732	Basse-Terre	Basse-Terre	15.99714	-61.73214	P	PPLC	GP	\N	GP	971	9711	97105	\N	11472	\N	11	America/Guadeloupe	2019-09-05
3579925	Saint George's	Saint George's	12.05288	-61.75226	P	PPLC	GD	\N	03	\N	\N	\N	\N	7500	6	26	America/Grenada	2021-02-20
3580661	George Town	George Town	19.2866	-81.37436	P	PPLC	KY	\N	10346796	\N	\N	\N	\N	29370	\N	3	America/Cayman	2021-08-01
3582672	Belmopan	Belmopan	17.25376	-88.76401	P	PPLC	BZ	\N	02	\N	\N	\N	\N	13381	\N	56	America/Belize	2025-05-15
3583361	San Salvador	San Salvador	13.68935	-89.18718	P	PPLC	SV	\N	10	\N	\N	\N	\N	525990	\N	653	America/El_Salvador	2019-09-05
3598132	Guatemala City	Guatemala City	14.64072	-90.51327	P	PPLC	GT	\N	07	101	\N	\N	\N	994938	\N	1508	America/Guatemala	2020-07-15
3600949	Tegucigalpa	Tegucigalpa	14.0818	-87.20681	P	PPLC	HN	\N	08	0801	\N	\N	\N	850848	\N	944	America/Tegucigalpa	2024-09-12
3617763	Managua	Managua	12.13282	-86.2504	P	PPLC	NI	\N	10	\N	\N	\N	\N	973087	\N	108	America/Managua	2026-01-02
3621849	San José	San Jose	9.93388	-84.08489	P	PPLC	CR	\N	08	101	10103	\N	\N	335007	\N	1133	America/Costa_Rica	2025-05-15
3646738	Caracas	Caracas	10.48801	-66.87919	P	PPLC	VE	\N	25	0101	\N	\N	\N	3000000	\N	887	America/Caracas	2025-11-01
3652462	Quito	Quito	-0.22985	-78.52495	P	PPLC	EC	\N	18	1701	170150	\N	\N	2781641	\N	2854	America/Guayaquil	2025-12-15
3688689	Bogotá	Bogota	4.60971	-74.08175	P	PPLC	CO	\N	34	11001	\N	\N	\N	7674366	\N	2582	America/Bogota	2024-03-26
3703443	Panama City	Panama City	8.9936	-79.51973	P	PPLC	PA	\N	08	0808	080807	\N	\N	408168	\N	17	America/Panama	2026-05-01
3718426	Port-au-Prince	Port-au-Prince	18.54349	-72.33881	P	PPLC	HT	\N	11	3718425	\N	\N	\N	1234742	\N	27	America/Port-au-Prince	2019-09-05
3871336	Santiago	Santiago	-33.45694	-70.64827	P	PPLC	CL	\N	12	131	13101	\N	\N	4837295	\N	556	America/Santiago	2025-06-21
3903987	Sucre	Sucre	-19.03332	-65.26274	P	PPLC	BO	\N	01	\N	\N	\N	\N	224838	\N	2798	America/La_Paz	2021-05-28
3936456	Lima	Lima	-12.04318	-77.02824	P	PPLC	PE	\N	LMA	\N	\N	\N	\N	7737002	\N	152	America/Lima	2023-10-25
4030723	Adamstown	Adamstown	-25.06597	-130.10147	P	PPLC	PN	\N	\N	\N	\N	\N	\N	46	\N	67	Pacific/Pitcairn	2021-08-27
4032402	Nuku‘alofa	Nuku'alofa	-21.13683	-175.20114	P	PPLC	TO	\N	02	11	\N	\N	\N	22400	\N	1	Pacific/Tongatapu	2025-05-08
4033936	Papeete	Papeete	-17.5347	-149.56844	P	PPLC	PF	\N	01	98735	\N	\N	\N	26357	\N	42	Pacific/Tahiti	2024-06-04
4034821	Mata-Utu	Mata-Utu	-13.28163	-176.17453	P	PPLC	WF	\N	98613	\N	\N	\N	\N	1200	\N	15	Pacific/Wallis	2019-09-05
4035413	Apia	Apia	-13.83333	-171.76666	P	PPLC	WS	\N	10	\N	\N	\N	\N	40407	\N	9	Pacific/Apia	2019-09-05
4035715	Avarua	Avarua	-21.2075	-159.77547	P	PPLC	CK	\N	11695425	\N	\N	\N	\N	13373	\N	7	Pacific/Rarotonga	2023-11-08
4036284	Alofi	Alofi	-19.05294	-169.91957	P	PPLC	NU	{NZ}	00	\N	\N	\N	\N	624	\N	51	Pacific/Niue	2026-02-14
4044012	Hagåtña	Hagatna	13.47567	144.74886	P	PPLC	GU	\N	AN	\N	\N	\N	\N	1051	3	5	Pacific/Guam	2011-10-19
4140963	Washington	Washington	38.89511	-77.03637	P	PPLC	US	\N	DC	001	\N	\N	\N	689545	7	6	America/New_York	2026-06-12
4568127	San Juan	San Juan	18.46633	-66.10572	P	PPLC	PR	\N	127	7268975	\N	\N	\N	418140	7	11	America/Puerto_Rico	2019-09-05
4795467	Charlotte Amalie	Charlotte Amalie	18.3419	-64.9307	P	PPLC	VI	\N	030	17200	\N	\N	\N	20000	6	10	America/St_Thomas	2019-09-05
4954763	Wellfleet	Wellfleet	41.93761	-70.0328	P	PPL	US	\N	MA	001	74385	\N	\N	2797	6	10	America/New_York	2026-08-30
4990729	Detroit	Detroit	42.33143	-83.04575	P	PPLA2	US	\N	MI	163	22000	\N	\N	645705	183	192	America/Detroit	2025-06-25
5128581	New York City	New York City	40.71427	-74.00597	P	PPL	US	\N	NY	\N	\N	\N	\N	8804190	10	57	America/New_York	2026-03-07
5391959	San Francisco	San Francisco	37.77493	-122.41942	P	PPLA2	US	\N	CA	075	\N	\N	\N	827526	16	28	America/Los_Angeles	2025-07-22
5881576	Pago Pago	Pago Pago	-14.27806	-170.7025	P	PPLC	AS	\N	010	\N	\N	\N	\N	11500	2	144	Pacific/Pago_Pago	2019-09-05
5989045	Kamloops	Kamloops	50.66648	-120.3192	P	PPL	CA	\N	02	5933	5933042	\N	\N	104460	\N	414	America/Vancouver	2025-08-04
6077243	Montréal	Montreal	45.50884	-73.58781	P	PPLA2	CA	\N	10	06	66023	\N	\N	1762949	\N	216	America/Toronto	2026-02-23
6094817	Ottawa	Ottawa	45.41117	-75.69812	P	PPLC	CA	\N	08	3506	3506008	\N	\N	1017449	\N	71	America/Toronto	2025-08-04
6611854	Nay Pyi Taw	Nay Pyi Taw	19.745	96.12972	P	PPLC	MM	\N	18	MMR018D002	MMR018002	\N	\N	925000	\N	122	Asia/Yangon	2025-05-08
6691831	Vatican City	Vatican City	41.90268	12.45414	P	PPLC	VA	{IT}	\N	\N	\N	\N	\N	829	55	61	Europe/Vatican	2026-02-25
7304591	West Island	West Island	-12.15681	96.82251	P	PPLC	CC	\N	\N	\N	\N	\N	\N	120	\N	12	Indian/Cocos	2026-03-24
7626461	Yaren	Yaren	-0.55085	166.9252	P	PPLC	NR	\N	14	\N	\N	\N	\N	1100	5	6	Pacific/Nauru	2016-10-03
7828758	Saipan	Saipan	15.21233	145.7545	P	PPLC	MP	\N	110	\N	\N	\N	\N	48220	5	211	Pacific/Saipan	2017-12-07
8063361	Ngerulmud	Ngerulmud	7.50077	134.6238	P	PPLC	PW	\N	07	\N	\N	\N	\N	0	\N	72	Pacific/Palau	2026-05-01
12226438	Ciudad de la Paz	Ciudad de la Paz	1.5925	10.82361	P	PPLC	GQ	\N	10	\N	\N	\N	\N	2000	454	646	Africa/Malabo	2026-01-18
\.

COPY geo.altnames FROM stdin;
7909	53654	\N	\N	Xamar	\N	\N	\N	\N	\N	\N
7910	53654	\N	\N	Muqdishow	\N	\N	\N	\N	\N	\N
7911	53654	\N	\N	Mogadiisho	\N	\N	\N	\N	\N	\N
7912	53654	\N	\N	Mogadisho	\N	\N	\N	\N	\N	\N
7913	53654	\N	\N	Muqdishu	\N	\N	\N	\N	\N	\N
7914	53654	\N	\N	Mogadish	\N	\N	\N	\N	\N	\N
7915	53654	\N	\N	Maqdishu	\N	\N	\N	\N	\N	\N
7916	53654	\N	\N	Mogadiscio	\N	\N	\N	\N	\N	\N
7917	53654	\N	\N	Magadiscio	\N	\N	\N	\N	\N	\N
1591957	53654	de	\N	Mogadischu	\N	\N	\N	\N	\N	\N
1591958	53654	en	\N	Mogadishu	\N	\N	\N	\N	\N	\N
1591959	53654	es	\N	Mogadiscio	\N	\N	\N	\N	\N	\N
1591960	53654	ar	\N	مقديشو	\N	\N	\N	\N	\N	\N
1591963	53654	fr	\N	Mogadiscio	\N	\N	\N	\N	\N	\N
1591975	53654	ru	\N	Могадишо	\N	\N	\N	\N	\N	\N
1591978	53654	zh	\N	摩加迪休	\N	\N	\N	\N	\N	\N
1982976	53654	ar	\N	مقديشيو	\N	\N	\N	\N	\N	\N
2920764	53654	link	\N	https://en.wikipedia.org/wiki/Mogadishu	\N	\N	\N	\N	\N	\N
7483999	53654	iata	\N	MGQ	\N	\N	\N	\N	\N	\N
17976496	53654	zh	HK	摩加迪沙	\N	\N	\N	\N	\N	\N
17976502	53654	wkdt	\N	Q2449	\N	\N	\N	\N	\N	\N
18029	71137	\N	\N	Şan‘ā’	\N	\N	\N	\N	\N	\N
18030	71137	\N	\N	San’ah	\N	\N	\N	\N	\N	\N
1984901	71137	de	\N	Sana'a	\N	\N	\N	\N	\N	\N
1984902	71137	es	\N	Sanaá	\N	\N	\N	\N	\N	\N
1984903	71137	fr	\N	Sanaa	\N	\N	\N	\N	\N	\N
1984905	71137	ar	\N	صنعاء	t	\N	\N	\N	\N	\N
1984923	71137	ru	\N	Сана	\N	\N	\N	\N	\N	\N
1984928	71137	zh	CN	萨那	\N	\N	\N	\N	\N	\N
2727926	71137	de	\N	Sanaa	t	\N	\N	\N	\N	\N
2920904	71137	link	\N	https://en.wikipedia.org/wiki/Sana%27a	\N	\N	\N	\N	\N	\N
3159885	71137	en	\N	Sanaa	t	\N	\N	\N	\N	\N
8065538	71137	iata	\N	SAH	\N	\N	\N	\N	\N	\N
10782287	71137	link	\N	http://id.loc.gov/authorities/names/n80086523	\N	\N	\N	\N	\N	\N
20129610	71137	wkdt	\N	Q2471	\N	\N	\N	\N	\N	\N
40283	98182	\N	\N	Baghdād	\N	\N	\N	\N	\N	\N
40284	98182	es	\N	Bagdad	\N	\N	\N	\N	\N	\N
1591484	98182	de	\N	Bagdad	\N	\N	\N	\N	\N	\N
1591485	98182	en	\N	Baghdad	\N	\N	\N	\N	\N	\N
1591486	98182	ar	\N	بغداد	\N	\N	\N	\N	\N	\N
1591494	98182	fr	\N	Bagdad	\N	\N	\N	\N	\N	\N
1591515	98182	ru	\N	Багдад	\N	\N	\N	\N	\N	\N
1591525	98182	zh	CN	巴格达	\N	\N	\N	\N	\N	\N
2920016	98182	link	\N	https://en.wikipedia.org/wiki/Baghdad	\N	\N	\N	\N	\N	\N
3047256	98182	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%B3%D0%B4%D0%B0%D0%B4	\N	\N	\N	\N	\N	\N
5937877	98182	\N	\N	Bagdad	\N	\N	\N	\N	\N	\N
7483363	98182	iata	\N	BGW	\N	\N	\N	\N	\N	\N
17312451	98182	zh	TW	巴格達	\N	\N	\N	\N	\N	\N
17831303	98182	wkdt	\N	Q1530	\N	\N	\N	\N	\N	\N
51432	108410	\N	\N	Riad	\N	\N	\N	\N	\N	\N
51433	108410	\N	\N	Ar Riyādh	\N	\N	\N	\N	\N	\N
51434	108410	\N	\N	Riyad	\N	\N	\N	\N	\N	\N
1591599	108410	de	\N	Riad	\N	\N	\N	\N	\N	\N
1591600	108410	en	\N	Riyadh	\N	\N	\N	\N	\N	\N
1591601	108410	es	\N	Riad	\N	\N	\N	\N	\N	\N
1591602	108410	ar	\N	الرياض	\N	\N	\N	\N	\N	\N
1591609	108410	fr	\N	Riyad	\N	\N	\N	\N	\N	\N
1591623	108410	ru	\N	Эр-Рияд	\N	\N	\N	\N	\N	\N
1591627	108410	zh	\N	利雅德	\N	\N	\N	\N	\N	\N
2921038	108410	link	\N	https://en.wikipedia.org/wiki/Riyadh	\N	\N	\N	\N	\N	\N
3047278	108410	link	\N	https://ru.wikipedia.org/wiki/%D0%AD%D1%80-%D0%A0%D0%B8%D1%8F%D0%B4	\N	\N	\N	\N	\N	\N
7485676	108410	iata	\N	RUH	\N	\N	\N	\N	\N	\N
19253630	108410	wkdt	\N	Q3692	\N	\N	\N	\N	\N	\N
57871	112931	\N	\N	Teheran	\N	\N	\N	\N	\N	\N
1565783	112931	es	\N	Teherán	\N	\N	\N	\N	\N	\N
1591413	112931	de	\N	Teheran	\N	\N	\N	\N	\N	\N
1591414	112931	en	\N	Tehran	\N	\N	\N	\N	\N	\N
1591415	112931	ar	\N	طهران	\N	\N	\N	\N	\N	\N
1591425	112931	fr	\N	Téhéran	\N	\N	\N	\N	\N	\N
1591445	112931	ru	\N	Тегеран	\N	\N	\N	\N	\N	\N
1591453	112931	zh	CN	德黑兰	\N	\N	\N	\N	\N	\N
2921060	112931	link	\N	https://en.wikipedia.org/wiki/Tehran	\N	\N	\N	\N	\N	\N
8065839	112931	iata	\N	THR	\N	\N	\N	\N	\N	\N
10782300	112931	link	\N	http://id.loc.gov/authorities/names/n79039626	\N	\N	\N	\N	\N	\N
15331870	112931	wkdt	\N	Q3616	\N	\N	\N	\N	\N	\N
17312459	112931	zh	TW	德黑蘭	\N	\N	\N	\N	\N	\N
17312461	112931	zh	\N	德黑蘭	\N	\N	\N	\N	\N	\N
17507798	112931	zh	\N	德黑兰	\N	\N	\N	\N	\N	\N
108538	146268	\N	\N	Lefkoşa	\N	\N	\N	\N	\N	\N
1595441	146268	de	\N	Nikosia	t	\N	\N	\N	\N	\N
1595442	146268	en	\N	Nicosia	t	\N	\N	\N	\N	\N
1595443	146268	es	\N	Nicosia	\N	\N	\N	\N	\N	\N
1595444	146268	ar	\N	نيقوسيا	\N	\N	\N	\N	\N	\N
1595452	146268	fr	\N	Nicosie	\N	\N	\N	\N	\N	\N
1595468	146268	ru	\N	Никосия	\N	\N	\N	\N	\N	\N
1633690	146268	zh	CN	尼科西亚	\N	\N	\N	\N	\N	\N
2920186	146268	link	\N	https://en.wikipedia.org/wiki/Nicosia	\N	\N	\N	\N	\N	\N
3047354	146268	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D0%B8%D0%BA%D0%BE%D1%81%D0%B8%D1%8F	\N	\N	\N	\N	\N	\N
3946271	146268	\N	\N	Nicosia	\N	\N	\N	\N	\N	\N
7484558	146268	iata	\N	NIC	\N	\N	\N	\N	\N	\N
7625099	146268	en	\N	Nicosia (Lefkosia)	\N	\N	\N	\N	\N	\N
8197327	146268	zh	\N	尼科西亚	\N	\N	\N	\N	\N	\N
115945	160196	\N	\N	Idodoma	\N	\N	\N	\N	\N	\N
1605544	160196	de	\N	Dodoma	\N	\N	\N	\N	\N	\N
1605545	160196	en	\N	Dodoma	\N	\N	\N	\N	\N	\N
1605546	160196	es	\N	Dodoma	\N	\N	\N	\N	\N	\N
1605547	160196	ar	\N	دودوما	\N	\N	\N	\N	\N	\N
1605551	160196	fr	\N	Dodoma	\N	\N	\N	\N	\N	\N
1605561	160196	ru	\N	Додома	\N	\N	\N	\N	\N	\N
1635117	160196	zh	CN	多多马	\N	\N	\N	\N	\N	\N
2920243	160196	link	\N	https://en.wikipedia.org/wiki/Dodoma	\N	\N	\N	\N	\N	\N
3047384	160196	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D0%BE%D0%B4%D0%BE%D0%BC%D0%B0	\N	\N	\N	\N	\N	\N
7482940	160196	iata	\N	DOD	\N	\N	\N	\N	\N	\N
8711369	160196	zh	\N	多多马	\N	\N	\N	\N	\N	\N
116737	162183	\N	\N	Poltoratsk	\N	\N	\N	t	\N	\N
116738	162183	en	\N	Ashkhabad	\N	\N	\N	\N	\N	\N
116740	162183	en	\N	Ashkabad	\N	\N	\N	\N	\N	\N
1982562	162183	de	\N	Aşgabat	\N	\N	\N	\N	\N	\N
1982563	162183	en	\N	Ashgabat	t	\N	\N	\N	\N	\N
1982564	162183	es	\N	Asjabad	\N	\N	\N	\N	\N	\N
1982566	162183	fr	\N	Achgabat	t	\N	\N	\N	\N	\N
1982592	162183	ru	\N	Ашхабад	t	\N	\N	\N	\N	\N
1982601	162183	zh	\N	阿什哈巴德	\N	\N	\N	\N	\N	\N
2921445	162183	link	\N	https://en.wikipedia.org/wiki/Ashgabat	\N	\N	\N	\N	\N	\N
3047390	162183	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D1%88%D1%85%D0%B0%D0%B1%D0%B0%D0%B4	\N	\N	\N	\N	\N	\N
4020655	162183	\N	\N	Askhabad	\N	\N	\N	\N	\N	\N
4020656	162183	\N	\N	Askabad	\N	\N	\N	\N	\N	\N
4020657	162183	\N	\N	Ashqabad	\N	\N	\N	\N	\N	\N
6103355	162183	\N	\N	Ashkhabad	\N	\N	\N	\N	\N	\N
6103356	162183	\N	\N	Ashkabad	\N	\N	\N	\N	\N	\N
7483898	162183	iata	\N	ASB	\N	\N	\N	\N	\N	\N
8205383	162183	ar	\N	عشق آباد	\N	\N	\N	\N	\N	\N
8514205	162183	de	\N	Aschgabat	t	\N	\N	\N	\N	\N
128870	170654	\N	\N	Dimashq	\N	\N	\N	\N	\N	\N
128871	170654	\N	\N	Al-Shām	\N	\N	\N	\N	\N	\N
128872	170654	\N	\N	Esh Shām	\N	\N	\N	\N	\N	\N
128873	170654	\N	\N	Dammeseq	\N	\N	\N	\N	\N	\N
128874	170654	\N	\N	Cham	\N	\N	\N	\N	\N	\N
128875	170654	\N	\N	Dimashk al-Shām	\N	\N	\N	\N	\N	\N
128876	170654	\N	\N	Damascus	\N	\N	\N	\N	\N	\N
128877	170654	\N	\N	Dimashk	\N	\N	\N	\N	\N	\N
128878	170654	\N	\N	Damas	\N	\N	\N	\N	\N	\N
128879	170654	es	\N	Damasco	t	t	\N	\N	\N	\N
128880	170654	\N	\N	Dimeshki esh Sham	\N	\N	\N	\N	\N	\N
128881	170654	\N	\N	Damaskus	\N	\N	\N	\N	\N	\N
128882	170654	\N	\N	Dimishq	\N	\N	\N	\N	\N	\N
1592590	170654	de	\N	Damaskus	\N	\N	\N	\N	\N	\N
1592591	170654	en	\N	Damascus	\N	\N	\N	\N	\N	\N
1592592	170654	ar	\N	دمشق	\N	\N	\N	\N	\N	\N
1592598	170654	fr	\N	Damas	\N	\N	\N	\N	\N	\N
1592613	170654	ru	\N	Дамаск	\N	\N	\N	\N	\N	\N
1592619	170654	zh	\N	大马士革	\N	\N	\N	\N	\N	\N
2920185	170654	link	\N	https://en.wikipedia.org/wiki/Damascus	\N	\N	\N	\N	\N	\N
7486028	170654	iata	\N	DAM	\N	\N	\N	\N	\N	\N
14902947	170654	wkdt	\N	Q3766	\N	\N	\N	\N	\N	\N
139157	184745	\N	\N	Nairoba	\N	\N	\N	\N	\N	\N
1591907	184745	de	\N	Nairobi	\N	\N	\N	\N	\N	\N
1591908	184745	en	\N	Nairobi	\N	\N	\N	\N	\N	\N
1591909	184745	es	\N	Nairobi	\N	\N	\N	\N	\N	\N
1591911	184745	ar	\N	نيروبي	\N	\N	\N	\N	\N	\N
1591917	184745	fr	\N	Nairobi	\N	\N	\N	\N	\N	\N
1591938	184745	zh	\N	奈洛比	\N	\N	\N	\N	\N	\N
1620720	184745	ru	\N	Найроби	\N	\N	\N	\N	\N	\N
2920443	184745	link	\N	https://en.wikipedia.org/wiki/Nairobi	\N	\N	\N	\N	\N	\N
3047424	184745	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D0%B0%D0%B9%D1%80%D0%BE%D0%B1%D0%B8	\N	\N	\N	\N	\N	\N
4107642	184745	\N	\N	Nairobi	\N	\N	\N	\N	\N	\N
7482646	184745	iata	\N	NBO	\N	\N	\N	\N	\N	\N
10147352	184745	link	\N	http://id.loc.gov/authorities/names/n79011090	\N	\N	\N	\N	\N	\N
17989334	184745	zh	Hans	内罗毕	\N	\N	\N	\N	\N	\N
17989348	184745	zh	MO	內羅比	\N	\N	\N	\N	\N	\N
17989352	184745	zh	MY	内罗毕	\N	\N	\N	\N	\N	\N
17989393	184745	zh	HK	內羅比	\N	\N	\N	\N	\N	\N
17989438	184745	zh	SG	内罗毕	\N	\N	\N	\N	\N	\N
17989449	184745	wkdt	\N	Q3870	\N	\N	\N	\N	\N	\N
143851	202061	\N	\N	Kigale	\N	\N	\N	\N	\N	\N
1593842	202061	de	\N	Kigali	\N	\N	\N	\N	\N	\N
1593843	202061	en	\N	Kigali	\N	\N	\N	\N	\N	\N
1593844	202061	es	\N	Kigali	\N	\N	\N	\N	\N	\N
1593848	202061	fr	\N	Kigali	\N	\N	\N	\N	\N	\N
1628937	202061	ru	\N	Кигали	\N	\N	\N	\N	\N	\N
1634836	202061	zh	\N	吉佳利	\N	\N	\N	\N	\N	\N
2921685	202061	link	\N	https://en.wikipedia.org/wiki/Kigali	\N	\N	\N	\N	\N	\N
3047432	202061	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B8%D0%B3%D0%B0%D0%BB%D0%B8	\N	\N	\N	\N	\N	\N
7484299	202061	iata	\N	KGL	\N	\N	\N	\N	\N	\N
8312918	202061	ar	\N	كيغالي	\N	\N	\N	\N	\N	\N
10782251	202061	link	\N	http://id.loc.gov/authorities/names/n80162336	\N	\N	\N	\N	\N	\N
15425307	202061	wkdt	\N	Q3859	\N	\N	\N	\N	\N	\N
149964	223817	\N	\N	Djibuti	\N	\N	\N	\N	\N	\N
149965	223817	\N	\N	Gibuti	\N	\N	\N	\N	\N	\N
149966	223817	\N	\N	Jibouti	\N	\N	\N	\N	\N	\N
149967	223817	\N	\N	Jibuti	\N	\N	\N	\N	\N	\N
1565802	223817	es	\N	Yibuti	\N	\N	\N	\N	\N	\N
1987179	223817	de	\N	Dschibuti	\N	\N	\N	\N	\N	\N
1987180	223817	fr	\N	Djibouti	\N	\N	\N	\N	\N	\N
1987181	223817	en	\N	Djibouti	\N	\N	\N	\N	\N	\N
1987193	223817	ru	\N	Джибути	\N	\N	\N	\N	\N	\N
1987200	223817	zh	\N	吉布地市	\N	\N	\N	\N	\N	\N
2921738	223817	link	\N	https://en.wikipedia.org/wiki/Djibouti_%28city%29	\N	\N	\N	\N	\N	\N
3047439	223817	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D0%B6%D0%B8%D0%B1%D1%83%D1%82%D0%B8_%28%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%29	\N	\N	\N	\N	\N	\N
7486171	223817	iata	\N	JIB	\N	\N	\N	\N	\N	\N
8706579	223817	ar	\N	جيبوتي	\N	\N	\N	\N	\N	\N
1649367	232422	de	\N	Kampala	\N	\N	\N	\N	\N	\N
1649397	232422	en	\N	Kampala	\N	\N	\N	\N	\N	\N
1649430	232422	fr	\N	Kampala	\N	\N	\N	\N	\N	\N
1649757	232422	es	\N	Kampala	\N	\N	\N	\N	\N	\N
1897567	232422	ar	\N	كامبالا	\N	\N	\N	\N	\N	\N
1897586	232422	ru	\N	Кампала	\N	\N	\N	\N	\N	\N
1897590	232422	zh	\N	坎帕拉	\N	\N	\N	\N	\N	\N
2921758	232422	link	\N	https://en.wikipedia.org/wiki/Kampala	\N	\N	\N	\N	\N	\N
7485410	232422	iata	\N	KLA	\N	\N	\N	\N	\N	\N
10782249	232422	link	\N	http://id.loc.gov/authorities/names/n80076329	\N	\N	\N	\N	\N	\N
14976124	232422	wkdt	\N	Q3894	\N	\N	\N	\N	\N	\N
16658588	232422	ar	\N	كمبالا	t	\N	\N	\N	\N	\N
153502	241131	\N	\N	Port Victoria	\N	\N	\N	\N	\N	\N
1596117	241131	de	\N	Victoria	\N	\N	\N	\N	\N	\N
1596118	241131	en	\N	Victoria	\N	\N	\N	\N	\N	\N
1596119	241131	es	\N	Victoria	\N	\N	\N	\N	\N	\N
1596123	241131	fr	\N	Victoria	\N	\N	\N	\N	\N	\N
1596130	241131	ru	\N	Виктория	\N	\N	\N	\N	\N	\N
2921802	241131	link	\N	https://en.wikipedia.org/wiki/Victoria%2C_Seychelles	\N	\N	\N	\N	\N	\N
4313180	241131	\N	\N	Victoria	\N	\N	\N	\N	\N	\N
8618437	241131	\N	\N	Mahé	\N	\N	\N	\N	\N	\N
9351136	241131	ar	\N	فيكتوريا	\N	\N	\N	\N	\N	\N
9351167	241131	zh	\N	维多利亚	\N	\N	\N	\N	\N	\N
15638422	241131	wkdt	\N	Q3940	\N	\N	\N	\N	\N	\N
160912	250441	\N	\N	Rabbah	\N	\N	\N	\N	\N	\N
160913	250441	\N	\N	Rabbath Ammon	\N	\N	\N	\N	\N	\N
1565787	250441	es	\N	Ammán	t	t	\N	\N	\N	\N
1592897	250441	de	\N	Amman	\N	\N	\N	\N	\N	\N
1592898	250441	en	\N	Amman	\N	\N	\N	\N	\N	\N
1592899	250441	ar	\N	عمّان	t	\N	\N	\N	\N	\N
1592907	250441	fr	\N	Amman	\N	\N	\N	\N	\N	\N
1592925	250441	ru	\N	Амман	\N	\N	\N	\N	\N	\N
1592930	250441	zh	\N	安曼	\N	\N	\N	\N	\N	\N
2920819	250441	link	\N	https://en.wikipedia.org/wiki/Amman	\N	\N	\N	\N	\N	\N
3047451	250441	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%BC%D0%BC%D0%B0%D0%BD	\N	\N	\N	\N	\N	\N
7482060	250441	iata	\N	AMM	\N	\N	\N	\N	\N	\N
8207854	250441	es	\N	Amán	\N	t	\N	\N	\N	\N
16015686	250441	wkdt	\N	Q3805	\N	\N	\N	\N	\N	\N
177544	264371	\N	\N	Atene	\N	\N	\N	\N	\N	\N
177545	264371	\N	\N	Afini	\N	\N	\N	\N	\N	\N
177546	264371	\N	\N	Athen	\N	\N	\N	\N	\N	\N
177548	264371	\N	\N	Athénes	\N	\N	\N	\N	\N	\N
177549	264371	\N	\N	Athinia	\N	\N	\N	\N	\N	\N
177550	264371	\N	\N	Athína	\N	\N	\N	\N	\N	\N
177551	264371	\N	\N	Athenai	\N	\N	\N	\N	\N	\N
1565763	264371	es	\N	Atenas	\N	\N	\N	\N	\N	\N
1593953	264371	de	\N	Athen	\N	\N	\N	\N	\N	\N
1593954	264371	en	\N	Athens	\N	\N	\N	\N	\N	\N
1593956	264371	ar	\N	أثينا	\N	\N	\N	\N	\N	\N
1593970	264371	fr	\N	Athènes	\N	\N	\N	\N	\N	\N
1593996	264371	ru	\N	Афины	\N	\N	\N	\N	\N	\N
1594007	264371	zh	\N	雅典	\N	\N	\N	\N	\N	\N
2919841	264371	link	\N	https://en.wikipedia.org/wiki/Athens	\N	\N	\N	\N	\N	\N
6634018	264371	iata	\N	ATH	\N	\N	\N	\N	\N	\N
11212745	264371	\N	\N	Αθήνα	\N	\N	\N	\N	\N	\N
15784914	264371	wkdt	\N	Q1524	\N	\N	\N	\N	\N	\N
186896	276781	\N	\N	Beyrouth	\N	\N	\N	\N	\N	\N
186897	276781	\N	\N	Beiroūt	\N	\N	\N	\N	\N	\N
186898	276781	\N	\N	Bayrūt	\N	\N	\N	\N	\N	\N
1592289	276781	de	\N	Beirut	\N	\N	\N	\N	\N	\N
1592290	276781	en	\N	Beirut	\N	\N	\N	\N	\N	\N
1592291	276781	es	\N	Beirut	\N	\N	\N	\N	\N	\N
1592292	276781	ar	\N	بيروت	t	\N	\N	\N	\N	\N
1592301	276781	fr	\N	Beyrouth	\N	\N	\N	\N	\N	\N
1592317	276781	ru	\N	Бейрут	\N	\N	\N	\N	\N	\N
1592323	276781	zh	CN	贝鲁特	\N	\N	\N	\N	\N	\N
1842728	276781	ar	\N	بَيْرُوت	\N	\N	\N	\N	\N	\N
2919858	276781	link	\N	https://en.wikipedia.org/wiki/Beirut	\N	\N	\N	\N	\N	\N
7484228	276781	iata	\N	BEY	\N	\N	\N	\N	\N	\N
8191639	276781	zh	\N	贝鲁特	\N	\N	\N	\N	\N	\N
19712995	276781	wkdt	\N	Q3820	\N	\N	\N	\N	\N	\N
198527	285787	\N	\N	Al Kuwayt	\N	\N	\N	\N	\N	\N
198528	285787	\N	\N	Koweit	\N	\N	\N	\N	\N	\N
198529	285787	\N	\N	Kuweit	\N	\N	\N	\N	\N	\N
198530	285787	\N	\N	Madīnat al Kuwayt	\N	\N	\N	\N	\N	\N
198531	285787	\N	\N	Al Kuwait	\N	\N	\N	\N	\N	\N
198532	285787	\N	\N	Kuwayt	\N	\N	\N	\N	\N	\N
1565791	285787	es	\N	Ciudad de Kuwait	\N	\N	\N	\N	\N	\N
1595878	285787	de	\N	Kuwait-Stadt	\N	\N	\N	\N	\N	\N
1595879	285787	en	\N	Kuwait City	t	\N	\N	\N	\N	\N
1595880	285787	ar	\N	مدينة الكويت	\N	\N	\N	\N	\N	\N
1629184	285787	zh	\N	科威特市	\N	\N	\N	\N	\N	\N
1635758	285787	es	\N	Kuwait	\N	\N	\N	\N	\N	\N
1635759	285787	ru	\N	Эль-Кувейт	\N	\N	\N	\N	\N	\N
1649411	285787	fr	\N	Koweït	\N	\N	\N	\N	\N	\N
1846327	285787	ar	\N	اَلْكُوَيْت	\N	\N	\N	\N	\N	\N
2922484	285787	link	\N	https://en.wikipedia.org/wiki/Kuwait_City	\N	\N	\N	\N	\N	\N
3047542	285787	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D1%83%D0%B2%D0%B5%D0%B9%D1%82_%28%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%29	\N	\N	\N	\N	\N	\N
4466517	285787	en	\N	Kuwait	\N	\N	\N	\N	\N	\N
7482718	285787	iata	\N	KWI	\N	\N	\N	\N	\N	\N
10782254	285787	link	\N	http://id.loc.gov/authorities/names/n81102869	\N	\N	\N	\N	\N	\N
14970251	285787	wkdt	\N	Q35178	\N	\N	\N	\N	\N	\N
199590	287286	\N	\N	Masqaţ	\N	\N	\N	\N	\N	\N
199591	287286	\N	\N	Maskat	\N	\N	\N	\N	\N	\N
199592	287286	\N	\N	Masquat	\N	\N	\N	\N	\N	\N
199593	287286	\N	\N	Mascat	\N	\N	\N	\N	\N	\N
1565795	287286	es	\N	Mascate	\N	\N	\N	\N	\N	\N
1593747	287286	de	\N	Maskat	\N	\N	\N	\N	\N	\N
1593748	287286	en	\N	Muscat	\N	\N	\N	\N	\N	\N
1593753	287286	fr	\N	Mascate	\N	\N	\N	\N	\N	\N
1635529	287286	ru	\N	Маскат	\N	\N	\N	\N	\N	\N
1635530	287286	zh	CN	马斯喀特	\N	\N	\N	\N	\N	\N
2922500	287286	link	\N	https://en.wikipedia.org/wiki/Muscat%2C_Oman	\N	\N	\N	\N	\N	\N
3047545	287286	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D1%81%D0%BA%D0%B0%D1%82	\N	\N	\N	\N	\N	\N
5724346	287286	ar	\N	مسقط	\N	\N	\N	\N	\N	\N
7486757	287286	iata	\N	MCT	\N	\N	\N	\N	\N	\N
8210295	287286	zh	\N	马斯喀特	\N	\N	\N	\N	\N	\N
11328968	287286	ar	\N	مسقط، عمان	\N	\N	\N	\N	\N	\N
201996	290030	\N	\N	Ad Dawḩah	\N	\N	\N	\N	\N	\N
201997	290030	\N	\N	Ad Doha	\N	\N	\N	\N	\N	\N
201998	290030	\N	\N	Ad Dawḩa	\N	\N	\N	\N	\N	\N
201999	290030	\N	\N	Ad Dowhah	\N	\N	\N	\N	\N	\N
202000	290030	\N	\N	Dawḩat al Qaţar	\N	\N	\N	\N	\N	\N
1595097	290030	de	\N	Doha	\N	\N	\N	\N	\N	\N
1595098	290030	en	\N	Doha	\N	\N	\N	\N	\N	\N
1595099	290030	es	\N	Doha	\N	\N	\N	\N	\N	\N
1595100	290030	ar	\N	الدوحة	\N	\N	\N	\N	\N	\N
1595106	290030	fr	\N	Doha	\N	\N	\N	\N	\N	\N
1595117	290030	ru	\N	Доха	\N	\N	\N	\N	\N	\N
1622062	290030	zh	\N	多哈	\N	\N	\N	\N	\N	\N
1846954	290030	ar	\N	اَلدَّوْحَة	\N	\N	\N	\N	\N	\N
2922521	290030	link	\N	https://en.wikipedia.org/wiki/Doha	\N	\N	\N	\N	\N	\N
3047550	290030	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D0%BE%D1%85%D0%B0	\N	\N	\N	\N	\N	\N
7484141	290030	iata	\N	DOH	\N	\N	\N	\N	\N	\N
17432050	290030	link	\N	https://visitqatar.com	\N	\N	\N	\N	\N	\N
202500	290340	\N	\N	Al Manāmah	\N	\N	\N	\N	\N	\N
202501	290340	\N	\N	Manameh	\N	\N	\N	\N	\N	\N
202502	290340	\N	\N	Menama	\N	\N	\N	\N	\N	\N
202503	290340	\N	\N	Al Manāma	\N	\N	\N	\N	\N	\N
1595589	290340	de	\N	Manama	\N	\N	\N	\N	\N	\N
1595590	290340	en	\N	Manama	\N	\N	\N	\N	\N	\N
1595591	290340	es	\N	Manama	\N	\N	\N	\N	\N	\N
1595594	290340	ar	\N	المنامة	\N	\N	\N	\N	\N	\N
1595600	290340	fr	\N	Manama	\N	\N	\N	\N	\N	\N
1595618	290340	ru	\N	Манама	\N	\N	\N	\N	\N	\N
1595625	290340	zh	CN	麦纳麦	\N	\N	\N	\N	\N	\N
1847257	290340	ar	\N	اَلْمَنَامَة	\N	\N	\N	\N	\N	\N
2922532	290340	link	\N	https://en.wikipedia.org/wiki/Manama	\N	\N	\N	\N	\N	\N
3047553	290340	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D0%BD%D0%B0%D0%BC%D0%B0	\N	\N	\N	\N	\N	\N
8065838	290340	iata	\N	WGF	\N	\N	\N	\N	\N	\N
8290435	290340	zh	\N	麦纳麦	\N	\N	\N	\N	\N	\N
204679	292968	\N	\N	Abū Z̧aby	\N	\N	\N	\N	\N	\N
204680	292968	\N	\N	Abū Z̧abyo	\N	\N	\N	\N	\N	\N
204681	292968	\N	\N	Abū Z̧abye	\N	\N	\N	\N	\N	\N
204682	292968	\N	\N	Abū Z̧abī	\N	\N	\N	\N	\N	\N
204683	292968	\N	\N	Abu Ḑabi	\N	\N	\N	\N	\N	\N
1594508	292968	de	\N	Abu Dhabi	\N	\N	\N	\N	\N	\N
1594509	292968	en	\N	Abu Dhabi	t	t	\N	\N	\N	\N
1594510	292968	es	\N	Abu Dabi	\N	\N	\N	\N	\N	\N
1594511	292968	ar	\N	أبوظبي	t	t	\N	\N	\N	\N
1594520	292968	fr	\N	Abou Dabi	\N	\N	\N	\N	\N	\N
1594537	292968	ru	\N	Абу-Даби	\N	\N	\N	\N	\N	\N
1594541	292968	zh	\N	阿布扎比	\N	\N	\N	\N	\N	\N
2922558	292968	link	\N	https://en.wikipedia.org/wiki/Abu_Dhabi	\N	\N	\N	\N	\N	\N
3047564	292968	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%B1%D1%83-%D0%94%D0%B0%D0%B1%D0%B8	\N	\N	\N	\N	\N	\N
7486253	292968	iata	\N	AUH	\N	\N	\N	\N	\N	\N
16400934	292968	en	\N	Abu Dhabi Island and Internal Islands City	\N	\N	\N	\N	\N	\N
16400935	292968	ar	\N	جزيرة أبوظبي وجزر داخلية اخرى	\N	\N	\N	\N	\N	\N
226033	323786	\N	\N	Engüri	\N	\N	\N	\N	\N	\N
226034	323786	es	\N	Angora	\N	\N	\N	\N	\N	\N
226036	323786	\N	\N	Ankura	\N	\N	\N	\N	\N	\N
226037	323786	\N	\N	Ankyra	\N	\N	\N	\N	\N	\N
226038	323786	\N	\N	Anguriyah	\N	\N	\N	\N	\N	\N
1591653	323786	de	\N	Ankara	\N	\N	\N	\N	\N	\N
1591654	323786	en	\N	Ankara	\N	\N	\N	\N	\N	\N
1591655	323786	es	\N	Ankara	t	\N	\N	\N	\N	\N
1591656	323786	ar	\N	أنقرة	\N	\N	\N	\N	\N	\N
1591668	323786	fr	\N	Ankara	\N	\N	\N	\N	\N	\N
1591690	323786	ru	\N	Анкара	\N	\N	\N	\N	\N	\N
1591697	323786	zh	\N	安卡拉	\N	\N	\N	\N	\N	\N
5424023	323786	link	\N	https://en.wikipedia.org/wiki/Ankara	\N	\N	\N	\N	\N	\N
6634041	323786	iata	\N	ANK	\N	\N	\N	\N	\N	\N
19253702	323786	wkdt	\N	Q3640	\N	\N	\N	\N	\N	\N
1594616	343300	de	\N	Asmara	\N	\N	\N	\N	\N	\N
1594617	343300	en	\N	Asmara	\N	\N	\N	\N	\N	\N
1594618	343300	es	\N	Asmara	\N	\N	\N	\N	\N	\N
1594619	343300	ar	\N	أسمرة	\N	\N	\N	\N	\N	\N
1594624	343300	fr	\N	Asmara	\N	\N	\N	\N	\N	\N
1594634	343300	ru	\N	Асмэра	\N	\N	\N	\N	\N	\N
1594639	343300	zh	\N	阿斯馬拉	\N	\N	\N	\N	\N	\N
1634340	343300	zh	TW	阿斯馬拉	\N	\N	\N	\N	\N	\N
2920003	343300	link	\N	https://en.wikipedia.org/wiki/Asmara	\N	\N	\N	\N	\N	\N
3047677	343300	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D1%81%D0%BC%D1%8D%D1%80%D0%B0	\N	\N	\N	\N	\N	\N
7485759	343300	iata	\N	ASM	\N	\N	\N	\N	\N	\N
16246328	343300	link	\N	https://ar.wikipedia.org/wiki/%D8%A3%D8%B3%D9%85%D8%B1%D8%A9	\N	\N	\N	\N	\N	\N
237481	344979	\N	\N	Addis Abeba	\N	\N	\N	\N	\N	\N
237482	344979	\N	\N	Addis Abbaba	\N	\N	\N	\N	\N	\N
1591871	344979	de	\N	Addis Abeba	\N	\N	\N	\N	\N	\N
1591872	344979	en	\N	Addis Ababa	\N	\N	\N	\N	\N	\N
1591873	344979	es	\N	Addis Abeba	\N	\N	\N	\N	\N	\N
1591875	344979	ar	\N	أديس أبابا	\N	\N	\N	\N	\N	\N
1591883	344979	fr	\N	Addis-Abeba	\N	\N	\N	\N	\N	\N
1591901	344979	ru	\N	Аддис-Абеба	\N	\N	\N	\N	\N	\N
1591906	344979	zh	TW	阿迪斯阿貝巴	\N	\N	\N	\N	\N	\N
1620426	344979	es	\N	Adís Abeba	\N	\N	\N	\N	\N	\N
2920265	344979	link	\N	https://en.wikipedia.org/wiki/Addis_Ababa	\N	\N	\N	\N	\N	\N
7483236	344979	iata	\N	ADD	\N	\N	\N	\N	\N	\N
10772131	344979	link	\N	http://id.loc.gov/authorities/names/n79061184	\N	\N	\N	\N	\N	\N
16784733	344979	\N	\N	Finfinne	\N	\N	\N	\N	\N	\N
16784734	344979	\N	\N	Addis Abäba	\N	\N	\N	\N	\N	\N
19334991	344979	wkdt	\N	Q3624	\N	\N	\N	\N	\N	\N
252897	360630	\N	\N	Al Qāhirah	\N	\N	\N	\N	\N	\N
252898	360630	\N	\N	El Kahirah	\N	\N	\N	\N	\N	\N
252899	360630	\N	\N	El-Qâhira	\N	\N	\N	\N	\N	\N
252900	360630	\N	\N	Le Caire	\N	\N	\N	\N	\N	\N
252901	360630	\N	\N	El Kahira	\N	\N	\N	\N	\N	\N
252902	360630	\N	\N	Masr	\N	\N	\N	\N	\N	\N
252904	360630	\N	\N	Misr	\N	\N	\N	\N	\N	\N
1565786	360630	es	\N	El Cairo	t	\N	\N	\N	\N	\N
1591242	360630	de	\N	Kairo	t	\N	\N	\N	\N	\N
1591243	360630	en	\N	Cairo	t	\N	\N	\N	\N	\N
1591246	360630	ar	\N	القاهرة	\N	\N	\N	\N	\N	\N
1591256	360630	fr	\N	Le Caire	t	\N	\N	\N	\N	\N
1591280	360630	ru	\N	Каир	\N	\N	\N	\N	\N	\N
1591290	360630	zh	CN	开罗	\N	\N	\N	\N	\N	\N
2728200	360630	es	\N	Cairo	\N	t	\N	\N	\N	\N
2919892	360630	link	\N	https://en.wikipedia.org/wiki/Cairo	\N	\N	\N	\N	\N	\N
7483990	360630	iata	\N	CAI	\N	\N	\N	\N	\N	\N
10782222	360630	link	\N	http://id.loc.gov/authorities/names/n79055723	\N	\N	\N	\N	\N	\N
17312456	360630	zh	TW	開羅	\N	\N	\N	\N	\N	\N
19253605	360630	wkdt	\N	Q85	\N	\N	\N	\N	\N	\N
261752	373303	\N	\N	Goba	\N	\N	\N	\N	\N	\N
261753	373303	\N	\N	Uula	\N	\N	\N	\N	\N	\N
3058772	373303	ru	\N	Джуба	t	\N	\N	\N	\N	\N
4703434	373303	en	\N	Juba	\N	\N	\N	\N	\N	\N
5795766	373303	link	\N	https://en.wikipedia.org/wiki/Juba_(Southern_Sudan)	\N	\N	\N	\N	\N	\N
5795767	373303	fr	\N	Djouba	\N	\N	\N	\N	\N	\N
7483125	373303	iata	\N	JUB	\N	\N	\N	\N	\N	\N
9710032	373303	de	\N	Dschuba	\N	\N	\N	\N	\N	\N
9710033	373303	de	\N	Juba	t	\N	\N	\N	\N	\N
16327775	373303	link	\N	https://ar.wikipedia.org/wiki/%D8%AC%D9%88%D8%A8%D8%A7	\N	\N	\N	\N	\N	\N
16327776	373303	ar	\N	جوبا	t	\N	\N	\N	\N	\N
265320	379252	\N	\N	Al Kharţūm	\N	\N	\N	\N	\N	\N
265321	379252	\N	\N	Khartoun	\N	\N	\N	\N	\N	\N
265322	379252	\N	\N	Cartum	\N	\N	\N	\N	\N	\N
265323	379252	\N	\N	Al Khurţūm	\N	\N	\N	\N	\N	\N
1565801	379252	es	\N	Jartum	\N	\N	\N	\N	\N	\N
1592227	379252	de	\N	Khartum	\N	\N	\N	\N	\N	\N
1592228	379252	en	\N	Khartoum	\N	\N	\N	\N	\N	\N
1592229	379252	ar	\N	خرطوم	\N	\N	\N	\N	\N	\N
1592237	379252	fr	\N	Khartoum	\N	\N	\N	\N	\N	\N
1592253	379252	ru	\N	Хартум	\N	\N	\N	\N	\N	\N
1592257	379252	zh	\N	喀土穆	\N	\N	\N	\N	\N	\N
2920532	379252	link	\N	https://en.wikipedia.org/wiki/Khartoum	\N	\N	\N	\N	\N	\N
7483986	379252	iata	\N	KRT	\N	\N	\N	\N	\N	\N
16932895	379252	ar	\N	ااالخرطوم	\N	\N	\N	\N	\N	\N
19253455	379252	wkdt	\N	Q1963	\N	\N	\N	\N	\N	\N
272586	426272	\N	\N	Kitega	\N	\N	\N	t	\N	\N
1613561	426272	de	\N	Gitega	\N	\N	\N	\N	\N	\N
1613562	426272	en	\N	Gitega	\N	\N	\N	\N	\N	\N
1613563	426272	es	\N	Gitega	\N	\N	\N	\N	\N	\N
3038078	426272	ru	\N	Гитеге	\N	\N	\N	\N	\N	\N
4808951	426272	\N	\N	Gitega	\N	\N	\N	\N	\N	\N
7483389	426272	iata	\N	GID	\N	\N	\N	\N	\N	\N
13931017	426272	link	\N	https://en.wikipedia.org/wiki/Gitega	\N	\N	\N	\N	\N	\N
15480623	426272	wkdt	\N	Q167551	\N	\N	\N	\N	\N	\N
279514	456172	\N	\N	Rija	\N	\N	\N	\N	\N	\N
1593862	456172	de	\N	Riga	\N	\N	\N	\N	\N	\N
1593863	456172	en	\N	Riga	\N	\N	\N	\N	\N	\N
1593864	456172	es	\N	Riga	\N	\N	\N	\N	\N	\N
1593865	456172	ar	\N	ريغا	\N	\N	\N	\N	\N	\N
1593873	456172	fr	\N	Riga	t	\N	\N	\N	\N	\N
1593894	456172	ru	\N	Рига	\N	\N	\N	\N	\N	\N
1593900	456172	zh	CN	里加	\N	\N	\N	\N	\N	\N
1895177	456172	fr	\N	Rīga	\N	\N	\N	\N	\N	\N
2923563	456172	link	\N	https://en.wikipedia.org/wiki/Riga	\N	\N	\N	\N	\N	\N
3047787	456172	link	\N	https://ru.wikipedia.org/wiki/%D0%A0%D0%B8%D0%B3%D0%B0	\N	\N	\N	\N	\N	\N
6634062	456172	iata	\N	RIX	\N	\N	\N	\N	\N	\N
311864	524901	\N	\N	Moskva	t	\N	\N	\N	\N	\N
311865	524901	de	\N	Moskau	\N	\N	\N	\N	\N	\N
311867	524901	fr	\N	Moscou	t	t	\N	\N	\N	\N
1565771	524901	es	\N	Moscú	t	\N	\N	\N	\N	\N
1590979	524901	en	\N	Moscow	t	t	\N	\N	\N	\N
1590983	524901	ar	\N	موسكو	\N	\N	\N	\N	\N	\N
1591039	524901	zh	\N	莫斯科	\N	\N	\N	\N	\N	\N
2080519	524901	iata	\N	MOW	\N	\N	\N	\N	\N	\N
2729045	524901	ru	\N	Москва	t	\N	\N	\N	\N	\N
2923985	524901	link	\N	https://en.wikipedia.org/wiki/Moscow	\N	\N	\N	\N	\N	\N
3048316	524901	link	\N	https://uk.wikipedia.org/wiki/%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0	\N	\N	\N	\N	\N	\N
3812971	524901	\N	\N	Москва	\N	\N	\N	\N	\N	\N
3812972	524901	\N	\N	Moskwa	\N	\N	\N	\N	\N	\N
6004953	524901	\N	\N	Moskau	\N	\N	\N	\N	\N	\N
6004954	524901	\N	\N	Moscou	\N	\N	\N	\N	\N	\N
10782266	524901	link	\N	http://id.loc.gov/authorities/names/n79076156	\N	\N	\N	\N	\N	\N
17312482	524901	zh	TW	莫斯科	\N	\N	\N	\N	\N	\N
17419555	524901	wkdt	\N	Q649	\N	\N	\N	\N	\N	\N
341165	587084	\N	\N	Bakı	\N	\N	\N	\N	\N	\N
341166	587084	\N	\N	Baky	\N	\N	\N	\N	\N	\N
1593227	587084	de	\N	Baku	\N	\N	\N	\N	\N	\N
1593228	587084	en	\N	Baku	\N	\N	\N	\N	\N	\N
1593229	587084	es	\N	Bakú	\N	\N	\N	\N	\N	\N
1593230	587084	ar	\N	باكو	\N	\N	\N	\N	\N	\N
1593241	587084	fr	\N	Bakou	\N	\N	\N	\N	\N	\N
1593257	587084	ru	\N	Баку	\N	\N	\N	\N	\N	\N
1593264	587084	zh	CN	巴库	\N	\N	\N	\N	\N	\N
2920223	587084	link	\N	https://en.wikipedia.org/wiki/Baku	\N	\N	\N	\N	\N	\N
7483577	587084	iata	\N	BAK	\N	\N	\N	\N	\N	\N
10782214	587084	link	\N	http://id.loc.gov/authorities/names/n79110308	\N	\N	\N	\N	\N	\N
19525121	587084	wkdt	\N	Q9248	\N	\N	\N	\N	\N	\N
343021	588409	\N	\N	Kolyvan	\N	\N	\N	\N	\N	\N
343022	588409	\N	\N	Revel'	\N	\N	\N	\N	\N	\N
343023	588409	\N	\N	Kallinn	\N	\N	\N	\N	\N	\N
343024	588409	\N	\N	Tallin	\N	\N	\N	\N	\N	\N
343026	588409	\N	\N	Tallina	\N	\N	\N	\N	\N	\N
343027	588409	\N	\N	Reval	\N	\N	\N	t	1219	1918
343028	588409	\N	\N	Talinas	\N	\N	\N	\N	\N	\N
343029	588409	\N	\N	Tallinna	\N	\N	\N	\N	\N	\N
1649731	588409	es	\N	Tallin	\N	\N	\N	\N	\N	\N
1894605	588409	fr	\N	Tallinn	\N	\N	\N	\N	\N	\N
1894606	588409	de	\N	Tallinn	t	\N	\N	\N	\N	\N
1894607	588409	en	\N	Tallinn	\N	\N	\N	\N	\N	\N
1894611	588409	ar	\N	تالين	\N	\N	\N	\N	\N	\N
1894648	588409	ru	\N	Таллин	\N	\N	\N	\N	\N	\N
1894660	588409	zh	\N	塔林	\N	\N	\N	\N	\N	\N
2080520	588409	iata	\N	TLL	\N	\N	\N	\N	\N	\N
2920074	588409	link	\N	https://en.wikipedia.org/wiki/Tallinn	\N	\N	\N	\N	\N	\N
11947298	588409	de	\N	Reval	\N	\N	\N	t	1219	1918
13901148	588409	ru	\N	Таллинн	\N	\N	\N	\N	\N	\N
15325983	588409	wkdt	\N	Q1770	\N	\N	\N	\N	\N	\N
16401504	588409	en	\N	Revel	\N	\N	\N	t	1219	1918
349425	593116	\N	\N	Vil'nyus	\N	\N	\N	\N	\N	\N
349426	593116	\N	\N	Vil'no	\N	\N	\N	\N	\N	\N
349427	593116	de	\N	Wilna	\N	\N	\N	t	\N	\N
349428	593116	\N	\N	Wilno	\N	\N	\N	\N	\N	\N
349429	593116	\N	\N	Vilna	\N	\N	\N	\N	\N	\N
349430	593116	\N	\N	Vilnia	\N	\N	\N	\N	\N	\N
1980018	593116	de	\N	Vilnius	t	\N	\N	\N	\N	\N
1980019	593116	fr	\N	Vilnius	\N	\N	\N	\N	\N	\N
1980020	593116	en	\N	Vilnius	\N	\N	\N	\N	\N	\N
1980021	593116	es	\N	Vilna	\N	\N	\N	\N	\N	\N
1980024	593116	ar	\N	فيلنيوس	\N	\N	\N	\N	\N	\N
1980067	593116	ru	\N	Вильнюс	\N	\N	\N	\N	\N	\N
1980079	593116	zh	\N	维尔纽斯	\N	\N	\N	\N	\N	\N
2920159	593116	link	\N	https://en.wikipedia.org/wiki/Vilnius	\N	\N	\N	\N	\N	\N
3048888	593116	link	\N	https://ru.wikipedia.org/wiki/%D0%92%D0%B8%D0%BB%D1%8C%D0%BD%D1%8E%D1%81	\N	\N	\N	\N	\N	\N
7481974	593116	iata	\N	VNO	\N	\N	\N	\N	\N	\N
367446	611717	\N	\N	Tbilsi	\N	\N	\N	\N	\N	\N
367447	611717	\N	\N	Tblisi	\N	\N	\N	\N	\N	\N
367448	611717	\N	\N	Tpilisi	\N	\N	\N	\N	\N	\N
367449	611717	\N	\N	Tiflis	\N	\N	\N	\N	\N	\N
1895303	611717	de	\N	Tiflis	\N	\N	\N	\N	\N	\N
1895306	611717	fr	\N	Tbilissi	\N	\N	\N	\N	\N	\N
1895307	611717	es	\N	Tiflis	\N	\N	\N	\N	\N	\N
1895308	611717	ar	\N	تبليسي	\N	\N	\N	\N	\N	\N
1895340	611717	ru	\N	Тбилиси	\N	\N	\N	\N	\N	\N
1895350	611717	zh	\N	第比利斯	\N	\N	\N	\N	\N	\N
2919954	611717	link	\N	https://en.wikipedia.org/wiki/Tbilisi	\N	\N	\N	\N	\N	\N
7484462	611717	iata	\N	TBS	\N	\N	\N	\N	\N	\N
7636299	611717	en	\N	Tbilisi	\N	\N	\N	\N	\N	\N
370715	616052	\N	\N	Ayrivan	\N	\N	\N	t	\N	\N
370716	616052	\N	\N	Yervandavan	\N	\N	\N	t	\N	\N
370717	616052	\N	\N	Erevan	\N	\N	\N	\N	\N	\N
370718	616052	\N	\N	Revan	\N	\N	\N	t	\N	\N
370719	616052	\N	\N	Iravan	\N	\N	\N	t	\N	\N
370720	616052	\N	\N	Erivan	\N	\N	\N	\N	\N	\N
370721	616052	\N	\N	Erewan	\N	\N	\N	\N	\N	\N
370722	616052	\N	\N	Ereun	\N	\N	\N	t	\N	\N
1593265	616052	de	\N	Jerewan	\N	\N	\N	\N	\N	\N
1593266	616052	en	\N	Yerevan	\N	\N	\N	\N	\N	\N
1593267	616052	es	\N	Ereván	\N	\N	\N	\N	\N	\N
1593268	616052	ar	\N	يريفان	\N	\N	\N	\N	\N	\N
1593279	616052	fr	\N	Erevan	\N	\N	\N	\N	\N	\N
1593294	616052	ru	\N	Ереван	t	\N	\N	\N	1936	\N
1593299	616052	zh	TW	葉里溫	\N	\N	\N	\N	\N	\N
2920149	616052	link	\N	https://en.wikipedia.org/wiki/Yerevan	\N	\N	\N	\N	\N	\N
7483225	616052	iata	\N	EVN	\N	\N	\N	\N	\N	\N
10782309	616052	link	\N	http://id.loc.gov/authorities/names/n79142628	\N	\N	\N	\N	\N	\N
15616873	616052	wkdt	\N	Q1953	\N	\N	\N	\N	\N	\N
20848923	616052	ru	\N	Эривань	\N	\N	\N	t	\N	1936
376085	618426	\N	\N	Kischinew	\N	\N	\N	\N	\N	\N
376086	618426	\N	\N	Kishinef	\N	\N	\N	\N	\N	\N
376087	618426	\N	\N	Kishiniv	\N	\N	\N	\N	\N	\N
376088	618426	\N	\N	Kishinëv	\N	\N	\N	\N	\N	\N
376089	618426	\N	\N	Kiscinev	\N	\N	\N	\N	\N	\N
1981508	618426	de	\N	Chişinău	\N	\N	\N	\N	\N	\N
1981509	618426	es	\N	Chișinău	\N	\N	\N	\N	\N	\N
1981510	618426	en	\N	Chișinău	\N	\N	\N	\N	\N	\N
1981511	618426	fr	\N	Chişinău	\N	\N	\N	\N	\N	\N
1981513	618426	ar	\N	كيشيناو	\N	\N	\N	\N	\N	\N
1981545	618426	ru	\N	Кишинёв	t	\N	\N	\N	\N	\N
1981553	618426	zh	CN	基希讷乌	\N	\N	\N	\N	\N	\N
2920117	618426	link	\N	https://en.wikipedia.org/wiki/Chi%C5%9Fin%C4%83u	\N	\N	\N	\N	\N	\N
3049075	618426	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B8%D1%88%D0%B8%D0%BD%D1%91%D0%B2	\N	\N	\N	\N	\N	\N
8065707	618426	iata	\N	KIV	\N	\N	\N	t	\N	\N
10389296	618426	ru	\N	Кишинэу	\N	\N	\N	\N	\N	\N
11845404	618426	en	\N	Chisinau	\N	\N	\N	\N	\N	\N
17272851	618426	de	\N	Chișinău	\N	\N	\N	\N	\N	\N
17795021	618426	iata	\N	RMO	\N	\N	\N	\N	\N	\N
379735	625144	\N	\N	Myenyesk	\N	\N	\N	\N	\N	\N
379736	625144	\N	\N	Myensk	\N	\N	\N	\N	\N	\N
1592417	625144	de	\N	Minsk	\N	\N	\N	\N	\N	\N
1592418	625144	en	\N	Minsk	\N	\N	\N	\N	\N	\N
1592419	625144	es	\N	Minsk	\N	\N	\N	\N	\N	\N
1592420	625144	ar	\N	مينسك	\N	\N	\N	\N	\N	\N
1592432	625144	fr	\N	Minsk	\N	\N	\N	\N	\N	\N
1592451	625144	ru	\N	Минск	\N	\N	\N	\N	\N	\N
1592461	625144	zh	\N	明斯克	\N	\N	\N	\N	\N	\N
1633134	625144	zh	CN	明斯克市	\N	\N	\N	\N	\N	\N
2920084	625144	link	\N	https://en.wikipedia.org/wiki/Minsk	\N	\N	\N	\N	\N	\N
4175111	625144	\N	\N	Minsk	\N	\N	\N	\N	\N	\N
7481826	625144	iata	\N	MSQ	\N	\N	\N	\N	\N	\N
18157847	625144	wkdt	\N	Q2280	\N	\N	\N	\N	\N	\N
389939	658225	ru	\N	Khel'sinki	\N	\N	\N	\N	\N	\N
389940	658225	\N	\N	Helsinki	\N	\N	\N	\N	\N	\N
1565774	658225	es	\N	Helsinki	\N	\N	\N	\N	\N	\N
1594640	658225	de	\N	Helsinki	\N	\N	\N	\N	\N	\N
1594641	658225	en	\N	Helsinki	\N	\N	\N	\N	\N	\N
1594643	658225	ar	\N	هلسنكي	\N	\N	\N	\N	\N	\N
1594653	658225	fr	\N	Helsinki	\N	\N	\N	\N	\N	\N
1594677	658225	ru	\N	Хельсинки	t	\N	\N	\N	\N	\N
1594684	658225	zh	\N	赫尔辛基	\N	\N	\N	\N	\N	\N
2925487	658225	link	\N	https://en.wikipedia.org/wiki/Helsinki	\N	\N	\N	\N	\N	\N
3049202	658225	link	\N	https://ru.wikipedia.org/wiki/%D0%A5%D0%B5%D0%BB%D1%8C%D1%81%D0%B8%D0%BD%D0%BA%D0%B8	\N	\N	\N	\N	\N	\N
6634020	658225	iata	\N	HEL	\N	\N	\N	\N	\N	\N
16471373	658225	en	\N	Helsingfors	\N	\N	\N	t	\N	\N
17312483	658225	zh	TW	赫爾辛基	\N	\N	\N	\N	\N	\N
403667	683506	\N	\N	Bukarest	\N	\N	\N	\N	\N	\N
403668	683506	es	\N	Bucarest	\N	\N	\N	\N	\N	\N
1592324	683506	de	\N	Bukarest	\N	\N	\N	\N	\N	\N
1592325	683506	en	\N	Bucharest	t	\N	\N	\N	\N	\N
1592333	683506	fr	\N	Bucarest	\N	\N	\N	\N	\N	\N
1592353	683506	ru	\N	Бухарест	\N	\N	\N	\N	\N	\N
1592362	683506	zh	\N	布加勒斯特	\N	\N	\N	\N	\N	\N
1633086	683506	ar	\N	بوخارست	\N	\N	\N	\N	\N	\N
2080516	683506	iata	\N	BUH	\N	\N	\N	\N	\N	\N
2925829	683506	link	\N	https://en.wikipedia.org/wiki/Bucharest	\N	\N	\N	\N	\N	\N
20401986	683506	wkdt	\N	Q19660	\N	\N	\N	\N	\N	\N
1894877	703448	de	\N	Kyiw	\N	\N	\N	\N	\N	\N
1894878	703448	fr	\N	Kyiv	\N	\N	\N	\N	\N	\N
1894880	703448	es	\N	Kyiv	\N	\N	\N	\N	\N	\N
1894881	703448	en	\N	Kiev	\N	\N	\N	t	\N	\N
1894882	703448	ar	\N	كييف	\N	\N	\N	\N	\N	\N
1894918	703448	ru	\N	Киев	t	\N	\N	\N	\N	\N
1894929	703448	zh	TW	基輔	\N	\N	\N	\N	\N	\N
2920092	703448	link	\N	https://en.wikipedia.org/wiki/Kyiv	\N	\N	\N	\N	\N	\N
6582529	703448	en	\N	Kyiv	t	\N	\N	\N	\N	\N
6634043	703448	iata	\N	IEV	\N	\N	\N	\N	\N	\N
7297530	703448	link	\N	https://uk.wikipedia.org/wiki/%D0%9A%D0%B8%D1%97%D0%B2	\N	\N	\N	\N	\N	\N
12153386	703448	de	\N	Kiew	\N	\N	\N	\N	\N	\N
16725109	703448	wkdt	\N	Q1899	\N	\N	\N	\N	\N	\N
16796209	703448	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B8%D0%B5%D0%B2	\N	\N	\N	\N	\N	\N
17433213	703448	fr	\N	Kiev	t	\N	\N	\N	\N	\N
17433268	703448	ru	\N	Киевом	\N	\N	\N	\N	\N	\N
17433285	703448	ru	\N	Киеву	\N	\N	\N	\N	\N	\N
19918071	703448	de	\N	Kyjiw	t	\N	\N	\N	\N	\N
433981	727011	\N	\N	Sredets	\N	\N	\N	\N	\N	\N
433982	727011	\N	\N	Sofija	\N	\N	\N	\N	\N	\N
1565754	727011	es	\N	Sofía	\N	\N	\N	\N	\N	\N
1593137	727011	de	\N	Sofia	\N	\N	\N	\N	\N	\N
1593138	727011	en	\N	Sofia	\N	\N	\N	\N	\N	\N
1593140	727011	ar	\N	صوفيا	\N	\N	\N	\N	\N	\N
1593153	727011	fr	\N	Sofia	\N	\N	\N	\N	\N	\N
1593176	727011	ru	\N	София	\N	\N	\N	\N	\N	\N
1593185	727011	zh	TW	索菲亞	\N	\N	\N	\N	\N	\N
2180286	727011	post	\N	1000	\N	\N	\N	\N	\N	\N
5423931	727011	link	\N	https://en.wikipedia.org/wiki/Sofia	\N	\N	\N	\N	\N	\N
6634075	727011	iata	\N	SOF	\N	\N	\N	\N	\N	\N
8192827	727011	zh	\N	索菲亞	\N	\N	\N	\N	\N	\N
15245549	727011	wkdt	\N	Q472	\N	\N	\N	\N	\N	\N
462825	756135	fr	\N	Varsovie	\N	\N	\N	\N	\N	\N
462826	756135	de	\N	Warschau	\N	\N	\N	\N	\N	\N
462827	756135	\N	\N	Varshava	\N	\N	\N	\N	\N	\N
462828	756135	\N	\N	Varsavia	\N	\N	\N	\N	\N	\N
1565769	756135	es	\N	Varsovia	\N	\N	\N	\N	\N	\N
1619065	756135	en	\N	Warsaw	\N	\N	\N	\N	\N	\N
1619066	756135	ar	\N	وارسو	\N	\N	\N	\N	\N	\N
1619104	756135	ru	\N	Варшава	\N	\N	\N	\N	\N	\N
1619113	756135	zh	CN	华沙	\N	\N	\N	\N	\N	\N
1632828	756135	zh	\N	華沙	\N	\N	\N	\N	\N	\N
2928107	756135	link	\N	https://en.wikipedia.org/wiki/Warsaw	\N	\N	\N	\N	\N	\N
6634032	756135	iata	\N	WAW	\N	\N	\N	\N	\N	\N
7625098	756135	\N	\N	Warszaw	\N	\N	\N	\N	\N	\N
10782307	756135	link	\N	http://id.loc.gov/authorities/names/n79018894	\N	\N	\N	\N	\N	\N
16454026	756135	wkdt	\N	Q270	\N	\N	\N	\N	\N	\N
17312445	756135	zh	TW	華沙	\N	\N	\N	\N	\N	\N
20699756	756135	\N	\N	Wawa	\N	\N	t	\N	\N	\N
20699757	756135	\N	\N	Phoenix City	\N	\N	t	\N	\N	\N
20699758	756135	\N	\N	Paris of the North	\N	\N	t	\N	\N	\N
20739638	756135	\N	\N	W-wa	\N	\N	t	\N	\N	\N
20739639	756135	\N	\N	Wwa	\N	\N	t	\N	\N	\N
483911	785842	\N	\N	Skopie	\N	\N	\N	\N	\N	\N
483912	785842	\N	\N	Skoplie	\N	\N	\N	\N	\N	\N
483913	785842	\N	\N	Skoplje	\N	\N	\N	\N	\N	\N
483914	785842	\N	\N	Shkup	\N	\N	\N	\N	\N	\N
483915	785842	\N	\N	Skopeia	\N	\N	\N	\N	\N	\N
483916	785842	\N	\N	Usküb	\N	\N	\N	\N	\N	\N
1594838	785842	de	\N	Skopje	\N	\N	\N	\N	\N	\N
1594839	785842	en	\N	Skopje	\N	\N	\N	\N	\N	\N
1594840	785842	es	\N	Skopje	\N	\N	\N	\N	\N	\N
1594841	785842	ar	\N	سكوبيه	\N	\N	\N	\N	\N	\N
1594848	785842	fr	\N	Skopje	\N	\N	\N	\N	\N	\N
1594867	785842	ru	\N	Скопье	\N	\N	\N	\N	\N	\N
1594873	785842	zh	CN	斯科普里	\N	\N	\N	\N	\N	\N
1880949	785842	\N	\N	Skopje	\N	\N	\N	\N	\N	\N
2928751	785842	link	\N	https://en.wikipedia.org/wiki/Skopje	\N	\N	\N	\N	\N	\N
7482798	785842	iata	\N	SKP	\N	\N	\N	\N	\N	\N
8186986	785842	zh	\N	斯科普里	\N	\N	\N	\N	\N	\N
16331372	785842	ar	\N	إسكوبية	t	\N	\N	\N	\N	\N
1631207	786714	en	\N	Pristina	t	\N	\N	\N	\N	\N
1631212	786714	fr	\N	Pristina	t	\N	\N	\N	\N	\N
1631218	786714	ru	\N	Приштина	\N	\N	\N	\N	\N	\N
1634657	786714	es	\N	Priština	\N	\N	\N	\N	\N	\N
1634662	786714	fr	\N	Priština	\N	\N	\N	\N	\N	\N
1987045	786714	zh	\N	普里什蒂纳	\N	\N	\N	\N	\N	\N
2928779	786714	link	\N	https://en.wikipedia.org/wiki/Pristina	\N	\N	\N	\N	\N	\N
3049941	786714	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D1%80%D0%B8%D1%88%D1%82%D0%B8%D0%BD%D0%B0	\N	\N	\N	\N	\N	\N
8065593	786714	iata	\N	PRN	\N	\N	\N	\N	\N	\N
8194035	786714	ar	\N	بريشتينا	\N	\N	\N	\N	\N	\N
8234185	786714	en	\N	Prishtina	\N	\N	\N	\N	\N	\N
489472	792680	\N	\N	Beograd	\N	\N	\N	\N	\N	\N
489473	792680	\N	\N	Singidunum	\N	\N	\N	\N	\N	\N
489474	792680	\N	\N	Belgrad	\N	\N	\N	\N	\N	\N
489475	792680	\N	\N	Belgrado	\N	\N	\N	\N	\N	\N
1596757	792680	de	\N	Belgrad	\N	\N	\N	\N	\N	\N
1596758	792680	en	\N	Belgrade	t	\N	\N	\N	\N	\N
1596759	792680	es	\N	Belgrado	\N	\N	\N	\N	\N	\N
1596760	792680	ar	\N	بلغراد	\N	\N	\N	\N	\N	\N
1596771	792680	fr	\N	Belgrade	\N	\N	\N	\N	\N	\N
1596790	792680	ru	\N	Белград	\N	\N	\N	\N	\N	\N
1596798	792680	zh	CN	贝尔格莱德	\N	\N	\N	\N	\N	\N
2928951	792680	link	\N	https://en.wikipedia.org/wiki/Belgrade	\N	\N	\N	\N	\N	\N
7483427	792680	iata	\N	BEG	\N	\N	\N	\N	\N	\N
20402638	792680	wkdt	\N	Q3711	\N	\N	\N	\N	\N	\N
505617	890299	\N	\N	Salisbury	\N	\N	\N	t	18900912	19820418
1649371	890299	de	\N	Harare	\N	\N	\N	\N	\N	\N
1649401	890299	en	\N	Harare	\N	\N	\N	\N	\N	\N
1649436	890299	fr	\N	Harare	\N	\N	\N	\N	\N	\N
1649763	890299	es	\N	Harare	\N	\N	\N	\N	\N	\N
3038683	890299	ru	\N	Хараре	\N	\N	\N	\N	\N	\N
5424026	890299	link	\N	https://en.wikipedia.org/wiki/Harare	\N	\N	\N	\N	\N	\N
7481657	890299	iata	\N	HRE	\N	\N	\N	\N	\N	\N
8224728	890299	ar	\N	هراري	\N	\N	\N	\N	\N	\N
8224755	890299	zh	\N	哈拉雷	\N	\N	\N	\N	\N	\N
10782239	890299	link	\N	http://id.loc.gov/authorities/names/n83024955	\N	\N	\N	\N	\N	\N
14940216	890299	wkdt	\N	Q3921	\N	\N	\N	\N	\N	\N
1592963	909137	de	\N	Lusaka	\N	\N	\N	\N	\N	\N
1592964	909137	en	\N	Lusaka	\N	\N	\N	\N	\N	\N
1592965	909137	es	\N	Lusaka	\N	\N	\N	\N	\N	\N
1592968	909137	fr	\N	Lusaka	\N	\N	\N	\N	\N	\N
1592981	909137	ru	\N	Лусака	\N	\N	\N	\N	\N	\N
1592984	909137	zh	\N	路沙卡	\N	\N	\N	\N	\N	\N
2920467	909137	link	\N	https://en.wikipedia.org/wiki/Lusaka	\N	\N	\N	\N	\N	\N
7484022	909137	iata	\N	LUN	\N	\N	\N	\N	\N	\N
8232508	909137	ar	\N	لوساكا	\N	\N	\N	\N	\N	\N
20347654	909137	wkdt	\N	Q3881	\N	\N	\N	\N	\N	\N
1595968	921772	de	\N	Moroni	\N	\N	\N	\N	\N	\N
1595969	921772	en	\N	Moroni	\N	\N	\N	\N	\N	\N
1595970	921772	es	\N	Moroni	\N	\N	\N	\N	\N	\N
1595971	921772	ar	\N	موروني	t	\N	\N	\N	\N	\N
1595975	921772	fr	\N	Moroni	\N	\N	\N	\N	\N	\N
1628697	921772	ru	\N	Морони	\N	\N	\N	\N	\N	\N
1634829	921772	zh	\N	莫洛尼	\N	\N	\N	\N	\N	\N
2929336	921772	link	\N	https://en.wikipedia.org/wiki/Moroni%2C_Comoros	\N	\N	\N	\N	\N	\N
3049986	921772	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%BE%D1%80%D0%BE%D0%BD%D0%B8	\N	\N	\N	\N	\N	\N
7481479	921772	iata	\N	YVA	\N	\N	\N	\N	\N	\N
15750749	921772	wkdt	\N	Q3901	\N	\N	\N	\N	\N	\N
16644465	921772	link	\N	https://ar.wikipedia.org/wiki/%D9%85%D9%88%D8%B1%D9%88%D9%86%D9%8A	\N	\N	\N	\N	\N	\N
515364	921815	\N	\N	Mamoutzou	\N	\N	\N	\N	\N	\N
515365	921815	\N	\N	Mambutzou	\N	\N	\N	\N	\N	\N
515366	921815	\N	\N	Mamutzu	\N	\N	\N	\N	\N	\N
1649370	921815	de	\N	Mamoutzou	\N	\N	\N	\N	\N	\N
1649400	921815	en	\N	Mamoutzou	\N	\N	\N	\N	\N	\N
1649435	921815	fr	\N	Mamoutzou	\N	\N	\N	\N	\N	\N
1649762	921815	es	\N	Mamoudzou	\N	\N	\N	\N	\N	\N
1922394	921815	fr	\N	Mamoudzou	t	\N	\N	\N	\N	\N
1922396	921815	de	\N	Mamoudzou	t	\N	\N	\N	\N	\N
1922397	921815	en	\N	Mamoudzou	t	\N	\N	\N	\N	\N
2729565	921815	post	\N	97600	\N	\N	\N	\N	\N	\N
2929343	921815	link	\N	https://en.wikipedia.org/wiki/Mamoudzou	\N	\N	\N	\N	\N	\N
3038697	921815	ru	\N	Мамудзу	t	\N	\N	\N	\N	\N
4140482	921815	\N	\N	Mamoudzou	\N	\N	\N	\N	\N	\N
12187435	921815	post	\N	97605	\N	\N	\N	\N	\N	\N
12187436	921815	post	\N	97650	\N	\N	\N	\N	\N	\N
12187624	921815	post	\N	97680	\N	\N	\N	\N	\N	\N
1594441	927967	de	\N	Lilongwe	\N	\N	\N	\N	\N	\N
1594442	927967	en	\N	Lilongwe	\N	\N	\N	\N	\N	\N
1594443	927967	es	\N	Lilongwe	\N	\N	\N	\N	\N	\N
1594446	927967	fr	\N	Lilongwe	\N	\N	\N	\N	\N	\N
1622464	927967	es	\N	Lilongüe	\N	\N	\N	\N	\N	\N
1622467	927967	ru	\N	Лилонгве	\N	\N	\N	\N	\N	\N
1635032	927967	zh	\N	利隆圭	\N	\N	\N	\N	\N	\N
2920069	927967	link	\N	https://en.wikipedia.org/wiki/Lilongwe	\N	\N	\N	\N	\N	\N
3049992	927967	link	\N	https://ru.wikipedia.org/wiki/%D0%9B%D0%B8%D0%BB%D0%BE%D0%BD%D0%B3%D0%B2%D0%B5	\N	\N	\N	\N	\N	\N
4261792	927967	\N	\N	Lilongwe	\N	\N	\N	\N	\N	\N
7486370	927967	iata	\N	LLW	\N	\N	\N	\N	\N	\N
8709853	927967	ar	\N	ليلونغوي	\N	\N	\N	\N	\N	\N
1595673	932505	de	\N	Maseru	\N	\N	\N	\N	\N	\N
1595674	932505	en	\N	Maseru	\N	\N	\N	\N	\N	\N
1595675	932505	es	\N	Maseru	\N	\N	\N	\N	\N	\N
1595676	932505	ar	\N	ماسيرو	\N	\N	\N	\N	\N	\N
1595680	932505	fr	\N	Maseru	\N	\N	\N	\N	\N	\N
1595693	932505	zh	CN	马塞卢	\N	\N	\N	\N	\N	\N
1634738	932505	ru	\N	Масеру	\N	\N	\N	\N	\N	\N
2929438	932505	link	\N	https://en.wikipedia.org/wiki/Maseru	\N	\N	\N	\N	\N	\N
3049995	932505	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D1%81%D0%B5%D1%80%D1%83	\N	\N	\N	\N	\N	\N
4303233	932505	\N	\N	Maseru	\N	\N	\N	\N	\N	\N
7482033	932505	iata	\N	MSU	\N	\N	\N	\N	\N	\N
8712363	932505	zh	\N	马塞卢	\N	\N	\N	\N	\N	\N
14974095	932505	wkdt	\N	Q3909	\N	\N	\N	\N	\N	\N
518121	933773	\N	\N	Gaberones	\N	\N	\N	\N	\N	\N
518122	933773	\N	\N	Gaberones Village	\N	\N	\N	\N	\N	\N
1595417	933773	de	\N	Gaborone	\N	\N	\N	\N	\N	\N
1595418	933773	en	\N	Gaborone	\N	\N	\N	\N	\N	\N
1595419	933773	es	\N	Gaborone	\N	\N	\N	\N	\N	\N
1595423	933773	fr	\N	Gaborone	\N	\N	\N	\N	\N	\N
1595440	933773	zh	CN	嘉柏隆里	\N	\N	\N	\N	\N	\N
1622207	933773	ru	\N	Габороне	\N	\N	\N	\N	\N	\N
2929493	933773	link	\N	https://en.wikipedia.org/wiki/Gaborone	\N	\N	\N	\N	\N	\N
3049997	933773	link	\N	https://ru.wikipedia.org/wiki/%D0%93%D0%B0%D0%B1%D0%BE%D1%80%D0%BE%D0%BD%D0%B5	\N	\N	\N	\N	\N	\N
7483594	933773	iata	\N	GBE	\N	\N	\N	\N	\N	\N
8196424	933773	ar	\N	جابورون	\N	\N	\N	\N	\N	\N
8196428	933773	zh	\N	嘉柏隆里	\N	\N	\N	\N	\N	\N
15775938	933773	wkdt	\N	Q3919	\N	\N	\N	\N	\N	\N
518388	934154	\N	\N	Port Louis Town	\N	\N	\N	\N	\N	\N
1595572	934154	de	\N	Port Louis	\N	\N	\N	\N	\N	\N
1595573	934154	en	\N	Port Louis	\N	\N	\N	\N	\N	\N
1595576	934154	fr	\N	Port-Louis	\N	\N	\N	\N	\N	\N
1635435	934154	es	\N	Puerto Louis	\N	\N	\N	\N	\N	\N
1635437	934154	ru	\N	Порт-Луи	\N	\N	\N	\N	\N	\N
1635438	934154	zh	\N	路易港	\N	\N	\N	\N	\N	\N
1986177	934154	ar	\N	بور لويس	\N	\N	\N	\N	\N	\N
2929511	934154	link	\N	https://en.wikipedia.org/wiki/Port_Louis	\N	\N	\N	\N	\N	\N
3050002	934154	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D1%80%D1%82-%D0%9B%D1%83%D0%B8	\N	\N	\N	\N	\N	\N
4308011	934154	\N	\N	Port Louis	\N	\N	\N	\N	\N	\N
1595832	934985	de	\N	Mbabane	\N	\N	\N	\N	\N	\N
1595833	934985	en	\N	Mbabane	\N	\N	\N	\N	\N	\N
1595834	934985	es	\N	Mbabane	\N	\N	\N	\N	\N	\N
1595839	934985	fr	\N	Mbabane	\N	\N	\N	\N	\N	\N
1635088	934985	ru	\N	Мбабане	\N	\N	\N	\N	\N	\N
1635089	934985	zh	\N	墨巴本	\N	\N	\N	\N	\N	\N
2929541	934985	link	\N	https://en.wikipedia.org/wiki/Mbabane	\N	\N	\N	\N	\N	\N
3050005	934985	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B1%D0%B0%D0%B1%D0%B0%D0%BD%D0%B5	\N	\N	\N	\N	\N	\N
4311929	934985	\N	\N	Mbabane	\N	\N	\N	\N	\N	\N
7484951	934985	iata	\N	QMN	\N	\N	\N	\N	\N	\N
9332156	934985	ar	\N	مبابان	\N	\N	\N	\N	\N	\N
1595626	935264	de	\N	Saint-Denis	\N	\N	\N	\N	\N	\N
1595627	935264	en	\N	Saint-Denis	\N	\N	\N	\N	\N	\N
1595629	935264	fr	\N	Saint-Denis	\N	\N	\N	\N	\N	\N
1649750	935264	es	\N	Saint-Denis	\N	\N	\N	\N	\N	\N
2417033	935264	post	\N	97400	t	\N	\N	\N	\N	\N
2729403	935264	post	\N	97417	\N	\N	\N	\N	\N	\N
2729404	935264	post	\N	97490	\N	\N	\N	\N	\N	\N
2929562	935264	link	\N	https://en.wikipedia.org/wiki/Saint-Denis%2C_R%C3%A9union	\N	\N	\N	\N	\N	\N
3038725	935264	ru	\N	Сен-Дени	\N	\N	\N	\N	\N	\N
3050007	935264	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%BD-%D0%94%D0%B5%D0%BD%D0%B8_%28%D0%A0%D0%B5%D1%8E%D0%BD%D1%8C%D0%BE%D0%BD%29	\N	\N	\N	\N	\N	\N
7003756	935264	post	\N	97401 CEDEX	\N	\N	\N	\N	\N	\N
7003757	935264	post	\N	97402 CEDEX	\N	\N	\N	\N	\N	\N
7003758	935264	post	\N	97403 CEDEX	\N	\N	\N	\N	\N	\N
7003759	935264	post	\N	97404 CEDEX	\N	\N	\N	\N	\N	\N
7003760	935264	post	\N	97405 CEDEX	\N	\N	\N	\N	\N	\N
7003761	935264	post	\N	97406 CEDEX 9	\N	\N	\N	\N	\N	\N
7003762	935264	post	\N	97408 CEDEX 9	\N	\N	\N	\N	\N	\N
7003763	935264	post	\N	97409 CEDEX 9	\N	\N	\N	\N	\N	\N
7003782	935264	post	\N	97461 CEDEX	\N	\N	\N	\N	\N	\N
7003783	935264	post	\N	97462 CEDEX	\N	\N	\N	\N	\N	\N
7003784	935264	post	\N	97463 CEDEX	\N	\N	\N	\N	\N	\N
7003785	935264	post	\N	97464 CEDEX	\N	\N	\N	\N	\N	\N
7003786	935264	post	\N	97465 CEDEX	\N	\N	\N	\N	\N	\N
7003787	935264	post	\N	97466 CEDEX	\N	\N	\N	\N	\N	\N
7003788	935264	post	\N	97467 CEDEX	\N	\N	\N	\N	\N	\N
7003789	935264	post	\N	97468 CEDEX	\N	\N	\N	\N	\N	\N
7003790	935264	post	\N	97469 CEDEX	\N	\N	\N	\N	\N	\N
7003791	935264	post	\N	97471 CEDEX	\N	\N	\N	\N	\N	\N
7003792	935264	post	\N	97472 CEDEX	\N	\N	\N	\N	\N	\N
7003793	935264	post	\N	97473 CEDEX	\N	\N	\N	\N	\N	\N
7003794	935264	post	\N	97474 CEDEX	\N	\N	\N	\N	\N	\N
7003795	935264	post	\N	97475 CEDEX	\N	\N	\N	\N	\N	\N
7003796	935264	post	\N	97476 CEDEX	\N	\N	\N	\N	\N	\N
7003797	935264	post	\N	97477 CEDEX	\N	\N	\N	\N	\N	\N
7003798	935264	post	\N	97478 CEDEX	\N	\N	\N	\N	\N	\N
7003799	935264	post	\N	97479 CEDEX	\N	\N	\N	\N	\N	\N
7003800	935264	post	\N	97481 CEDEX	\N	\N	\N	\N	\N	\N
7003801	935264	post	\N	97482 CEDEX	\N	\N	\N	\N	\N	\N
7003802	935264	post	\N	97483 CEDEX	\N	\N	\N	\N	\N	\N
7003803	935264	post	\N	97484 CEDEX	\N	\N	\N	\N	\N	\N
7003804	935264	post	\N	97485 CEDEX	\N	\N	\N	\N	\N	\N
7003805	935264	post	\N	97486 CEDEX	\N	\N	\N	\N	\N	\N
7003806	935264	post	\N	97487 CEDEX	\N	\N	\N	\N	\N	\N
7003807	935264	post	\N	97488 CEDEX	\N	\N	\N	\N	\N	\N
7003808	935264	post	\N	97489 CEDEX	\N	\N	\N	\N	\N	\N
7003816	935264	post	\N	97499 CEDEX 9	\N	\N	\N	\N	\N	\N
7003817	935264	post	\N	97701 CEDEX 9	\N	\N	\N	\N	\N	\N
7003818	935264	post	\N	97702 CEDEX 9	\N	\N	\N	\N	\N	\N
7003819	935264	post	\N	97703 CEDEX 9	\N	\N	\N	\N	\N	\N
7003820	935264	post	\N	97704 CEDEX 9	\N	\N	\N	\N	\N	\N
7003821	935264	post	\N	97705 CEDEX 9	\N	\N	\N	\N	\N	\N
7003822	935264	post	\N	97706 CEDEX 9	\N	\N	\N	\N	\N	\N
7003823	935264	post	\N	97707 CEDEX 9	\N	\N	\N	\N	\N	\N
7003824	935264	post	\N	97708 CEDEX 9	\N	\N	\N	\N	\N	\N
7003825	935264	post	\N	97709 CEDEX 9	\N	\N	\N	\N	\N	\N
7003826	935264	post	\N	97711 CEDEX 9	\N	\N	\N	\N	\N	\N
7003827	935264	post	\N	97712 CEDEX 9	\N	\N	\N	\N	\N	\N
7003828	935264	post	\N	97713 CEDEX 9	\N	\N	\N	\N	\N	\N
7003829	935264	post	\N	97714 CEDEX 9	\N	\N	\N	\N	\N	\N
7003830	935264	post	\N	97715 CEDEX 9	\N	\N	\N	\N	\N	\N
7003831	935264	post	\N	97716 CEDEX 9	\N	\N	\N	\N	\N	\N
7003832	935264	post	\N	97717 CEDEX 9	\N	\N	\N	\N	\N	\N
7003833	935264	post	\N	97718 CEDEX 9	\N	\N	\N	\N	\N	\N
7003834	935264	post	\N	97719 CEDEX 9	\N	\N	\N	\N	\N	\N
7003835	935264	post	\N	97743 CEDEX 9	\N	\N	\N	\N	\N	\N
7003837	935264	post	\N	97801 CEDEX 9	\N	\N	\N	\N	\N	\N
7003838	935264	post	\N	97802 CEDEX 9	\N	\N	\N	\N	\N	\N
7003839	935264	post	\N	97803 CEDEX 9	\N	\N	\N	\N	\N	\N
7003840	935264	post	\N	97804 CEDEX 9	\N	\N	\N	\N	\N	\N
7003841	935264	post	\N	97805 CEDEX 9	\N	\N	\N	\N	\N	\N
7003842	935264	post	\N	97806 CEDEX 9	\N	\N	\N	\N	\N	\N
11213670	935264	iata	\N	RUN	\N	\N	\N	\N	\N	\N
16339720	935264	de	\N	Saint-Denis (Réunion)	\N	\N	\N	\N	\N	\N
1897750	964137	en	\N	Pretoria	\N	\N	\N	\N	\N	\N
1897751	964137	de	\N	Pretoria	\N	\N	\N	\N	\N	\N
1897752	964137	es	\N	Pretoria	\N	\N	\N	\N	\N	\N
1897753	964137	fr	\N	Pretoria	\N	\N	\N	\N	\N	\N
1897777	964137	ru	\N	Претория	\N	\N	\N	\N	\N	\N
1983303	964137	ar	\N	بريتوريا	\N	\N	\N	\N	\N	\N
2256515	964137	\N	\N	Tshwane	\N	\N	\N	\N	\N	\N
2929700	964137	link	\N	https://en.wikipedia.org/wiki/Pretoria	\N	\N	\N	\N	\N	\N
3050012	964137	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D1%80%D0%B5%D1%82%D0%BE%D1%80%D0%B8%D1%8F	\N	\N	\N	\N	\N	\N
3075154	964137	\N	\N	Pta	\N	\N	\N	\N	\N	\N
7484019	964137	iata	\N	PRY	\N	\N	\N	\N	\N	\N
8195834	964137	zh	\N	比勒陀利亞	\N	\N	\N	\N	\N	\N
10782280	964137	link	\N	http://id.loc.gov/authorities/names/n79023000	\N	\N	\N	\N	\N	\N
18094079	964137	zh	Hans	比勒陀利亚	\N	\N	\N	\N	\N	\N
18094080	964137	zh	Hant	普利托利亞	\N	\N	\N	\N	\N	\N
18094166	964137	wkdt	\N	Q3926	\N	\N	\N	\N	\N	\N
540110	1040652	\N	\N	Can Pfumo	\N	\N	\N	\N	\N	\N
540111	1040652	\N	\N	Kapfumo	\N	\N	\N	\N	\N	\N
540112	1040652	\N	\N	Mabutu	\N	\N	\N	\N	\N	\N
1593063	1040652	de	\N	Maputo	\N	\N	\N	\N	\N	\N
1593064	1040652	en	\N	Maputo	\N	\N	\N	\N	\N	\N
1593065	1040652	es	\N	Maputo	\N	\N	\N	\N	\N	\N
1593070	1040652	fr	\N	Maputo	\N	\N	\N	\N	\N	\N
1634332	1040652	ru	\N	Мапуту	\N	\N	\N	\N	\N	\N
1634333	1040652	zh	CN	马普托	\N	\N	\N	\N	\N	\N
2930034	1040652	link	\N	https://en.wikipedia.org/wiki/Maputo	\N	\N	\N	\N	\N	\N
3050027	1040652	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D0%BF%D1%83%D1%82%D1%83	\N	\N	\N	\N	\N	\N
4592784	1040652	\N	\N	Maputo	\N	\N	\N	\N	\N	\N
7481497	1040652	iata	\N	MPM	\N	\N	\N	\N	\N	\N
8202596	1040652	ar	\N	مابوتو	\N	\N	\N	\N	\N	\N
8202598	1040652	zh	\N	马普托	\N	\N	\N	\N	\N	\N
16660011	1040652	wkdt	\N	Q3889	t	\N	\N	\N	\N	\N
16660076	1040652	link	\N	https://pt.wikipedia.org/wiki/Maputo	t	\N	\N	\N	\N	\N
548364	1070940	\N	\N	Tananarive	\N	\N	\N	\N	\N	\N
548365	1070940	\N	\N	Antananarivu	\N	\N	\N	\N	\N	\N
1592791	1070940	de	\N	Antananarivo	\N	\N	\N	\N	\N	\N
1592792	1070940	en	\N	Antananarivo	\N	\N	\N	\N	\N	\N
1592793	1070940	es	\N	Antananarivo	\N	\N	\N	\N	\N	\N
1592794	1070940	ar	\N	أنتاناناريفو	\N	\N	\N	\N	\N	\N
1592800	1070940	fr	\N	Tananarive	\N	\N	\N	\N	\N	\N
1592818	1070940	ru	\N	Антананариву	t	\N	\N	\N	\N	\N
1592822	1070940	zh	\N	塔那那利佛	\N	\N	\N	\N	\N	\N
2920638	1070940	link	\N	https://en.wikipedia.org/wiki/Antananarivo	\N	\N	\N	\N	\N	\N
3050029	1070940	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%BD%D1%82%D0%B0%D0%BD%D0%B0%D0%BD%D0%B0%D1%80%D0%B8%D0%B2%D1%83	\N	\N	\N	\N	\N	\N
7352365	1070940	ru	\N	Тананариве	\N	\N	\N	t	\N	\N
7483569	1070940	iata	\N	TNR	\N	\N	\N	\N	\N	\N
8181280	1070940	\N	\N	Tana	\N	t	t	\N	\N	\N
20984287	1070940	fr	\N	Antananarivo	t	\N	\N	\N	\N	\N
582191	1138958	\N	\N	Kābol	\N	\N	\N	\N	\N	\N
582192	1138958	\N	\N	Kubha	\N	\N	\N	\N	\N	\N
582193	1138958	\N	\N	Cabul	\N	\N	\N	\N	\N	\N
582194	1138958	\N	\N	Kaboul	\N	\N	\N	\N	\N	\N
582195	1138958	\N	\N	Caubul	\N	\N	\N	\N	\N	\N
582196	1138958	\N	\N	Kabura	\N	\N	\N	\N	\N	\N
582197	1138958	\N	\N	Cabool	\N	\N	\N	\N	\N	\N
1591798	1138958	de	\N	Kabul	\N	\N	\N	\N	\N	\N
1591799	1138958	en	\N	Kabul	\N	\N	\N	\N	\N	\N
1591800	1138958	es	\N	Kabul	\N	\N	\N	\N	\N	\N
1591801	1138958	ar	\N	كابل	\N	\N	\N	\N	\N	\N
1591812	1138958	fr	\N	Kaboul	\N	\N	\N	\N	\N	\N
1591833	1138958	ru	\N	Кабул	\N	\N	\N	\N	\N	\N
1591841	1138958	zh	CN	喀布尔	\N	\N	\N	\N	\N	\N
2920453	1138958	link	\N	https://en.wikipedia.org/wiki/Kabul	\N	\N	\N	\N	\N	\N
3050041	1138958	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D0%B1%D1%83%D0%BB	\N	\N	\N	\N	\N	\N
7484316	1138958	iata	\N	KBL	\N	\N	\N	\N	\N	\N
8191764	1138958	zh	\N	喀布尔	\N	\N	\N	\N	\N	\N
8655941	1138958	link	\N	http://id.loc.gov/authorities/names/n80056678.html	\N	\N	\N	\N	\N	\N
14900590	1138958	wkdt	\N	Q5838	\N	\N	\N	\N	\N	\N
619673	1176615	\N	\N	Islāmābād	\N	\N	\N	\N	\N	\N
619674	1176615	\N	\N	Islamahbad	\N	\N	\N	\N	\N	\N
1649358	1176615	de	\N	Islamabad	\N	\N	\N	\N	\N	\N
1649388	1176615	en	\N	Islamabad	t	\N	\N	\N	\N	\N
1649420	1176615	fr	\N	Islamabad	\N	\N	\N	\N	\N	\N
1649746	1176615	es	\N	Islamabad	\N	\N	\N	\N	\N	\N
2729256	1176615	ru	\N	Исламабад	\N	\N	\N	\N	\N	\N
5391872	1176615	link	\N	https://en.wikipedia.org/wiki/Islamabad	\N	\N	\N	\N	\N	\N
7588724	1176615	ar	\N	إسلام آباد	\N	\N	\N	\N	\N	\N
7588754	1176615	zh	CN	伊斯兰堡	\N	\N	\N	\N	\N	\N
8112346	1176615	iata	\N	ISB	\N	\N	\N	\N	\N	\N
8182954	1176615	zh	\N	伊斯兰堡	\N	\N	\N	\N	\N	\N
623914	1185241	\N	\N	Mujib City	\N	\N	\N	\N	\N	\N
623915	1185241	\N	\N	Dacca	\N	\N	\N	\N	\N	\N
623916	1185241	\N	\N	Dakah	\N	\N	\N	\N	\N	\N
1982724	1185241	es	\N	Daca	\N	\N	\N	\N	\N	\N
1982725	1185241	en	\N	Dhaka	\N	\N	\N	\N	\N	\N
1982727	1185241	de	\N	Dhaka	\N	\N	\N	\N	\N	\N
1982728	1185241	fr	\N	Dacca	\N	\N	\N	\N	\N	\N
1982729	1185241	ar	\N	دكا	\N	\N	\N	\N	\N	\N
1982754	1185241	ru	\N	Дакка	\N	\N	\N	\N	\N	\N
1982763	1185241	zh	CN	达卡	\N	\N	\N	\N	\N	\N
2930777	1185241	link	\N	https://en.wikipedia.org/wiki/Dhaka	\N	\N	\N	\N	\N	\N
7482356	1185241	iata	\N	DAC	\N	\N	\N	\N	\N	\N
8192193	1185241	zh	\N	达卡	\N	\N	\N	\N	\N	\N
10147350	1185241	link	\N	http://id.loc.gov/authorities/names/n81019948	\N	\N	\N	\N	\N	\N
17312484	1185241	zh	TW	達卡	\N	\N	\N	\N	\N	\N
17556633	1185241	de	\N	Dakka	\N	\N	\N	\N	\N	\N
19253739	1185241	wkdt	\N	Q1354	\N	\N	\N	\N	\N	\N
634841	1221874	\N	\N	Djuschambe	\N	\N	\N	\N	\N	\N
634842	1221874	\N	\N	Dyushambe	\N	\N	\N	\N	\N	\N
634843	1221874	\N	\N	Dushambe	\N	\N	\N	\N	\N	\N
634844	1221874	\N	\N	Jushambe	\N	\N	\N	\N	\N	\N
634845	1221874	\N	\N	Stalinabad	\N	\N	\N	\N	\N	\N
1594685	1221874	de	\N	Duschanbe	\N	\N	\N	\N	\N	\N
1594686	1221874	en	\N	Dushanbe	\N	\N	\N	\N	\N	\N
1594687	1221874	es	\N	Dushanbe	\N	\N	\N	\N	\N	\N
1594695	1221874	fr	\N	Douchanbé	\N	\N	\N	\N	\N	\N
1594706	1221874	ru	\N	Душанбе	\N	\N	\N	\N	\N	\N
1594710	1221874	zh	\N	杜尚别	\N	\N	\N	\N	\N	\N
2930849	1221874	link	\N	https://en.wikipedia.org/wiki/Dushanbe	\N	\N	\N	\N	\N	\N
3050106	1221874	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D1%83%D1%88%D0%B0%D0%BD%D0%B1%D0%B5	\N	\N	\N	\N	\N	\N
7481897	1221874	iata	\N	DYU	\N	\N	\N	\N	\N	\N
641384	1248991	\N	\N	Columbo	\N	\N	\N	\N	\N	\N
1594414	1248991	de	\N	Colombo	\N	\N	\N	\N	\N	\N
1594415	1248991	en	\N	Colombo	\N	\N	\N	\N	\N	\N
1594416	1248991	es	\N	Colombo	\N	\N	\N	\N	\N	\N
1594420	1248991	fr	\N	Colombo	\N	\N	\N	\N	\N	\N
1594434	1248991	ru	\N	Коломбо	\N	\N	\N	\N	\N	\N
1594440	1248991	zh	TW	可倫坡	\N	\N	\N	\N	\N	\N
1897867	1248991	ar	\N	كولمبو	\N	\N	\N	\N	\N	\N
2920512	1248991	link	\N	https://en.wikipedia.org/wiki/Colombo	\N	\N	\N	\N	\N	\N
3050112	1248991	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D0%BB%D0%BE%D0%BC%D0%B1%D0%BE	\N	\N	\N	\N	\N	\N
7483885	1248991	iata	\N	CMB	\N	\N	\N	\N	\N	\N
8194092	1248991	zh	\N	可倫坡	\N	\N	\N	\N	\N	\N
642134	1252416	\N	\N	Thimbu	\N	\N	\N	\N	\N	\N
642135	1252416	\N	\N	Thimpu	\N	\N	\N	\N	\N	\N
642136	1252416	\N	\N	Thimpago	\N	\N	\N	\N	\N	\N
1596528	1252416	de	\N	Thimphu	\N	\N	\N	\N	\N	\N
1596529	1252416	en	\N	Thimphu	\N	\N	\N	\N	\N	\N
1596530	1252416	es	\N	Thimphu	\N	\N	\N	\N	\N	\N
1596534	1252416	fr	\N	Thimphou	\N	\N	\N	\N	\N	\N
1596546	1252416	ru	\N	Тхимпху	\N	\N	\N	\N	\N	\N
1596550	1252416	zh	\N	廷布	\N	\N	\N	\N	\N	\N
1622233	1252416	es	\N	Timbu	t	\N	\N	\N	\N	\N
1985794	1252416	ar	\N	تيمفو	\N	\N	\N	\N	\N	\N
2920775	1252416	link	\N	https://en.wikipedia.org/wiki/Thimphu	\N	\N	\N	\N	\N	\N
3050116	1252416	link	\N	https://ru.wikipedia.org/wiki/%D0%A2%D1%85%D0%B8%D0%BC%D0%BF%D1%85%D1%83	\N	\N	\N	\N	\N	\N
645356	1261481	\N	\N	New Dilli	\N	\N	\N	\N	\N	\N
1595197	1261481	de	\N	Neu-Delhi	\N	\N	\N	\N	\N	\N
1595198	1261481	en	\N	New Delhi	t	\N	\N	\N	\N	\N
1595199	1261481	es	\N	Nueva Delhi	\N	\N	\N	\N	\N	\N
1595201	1261481	ar	\N	نيودلهي	\N	\N	\N	\N	\N	\N
1595207	1261481	fr	\N	New Delhi	t	\N	\N	\N	\N	\N
1595223	1261481	ru	\N	Нью-Дели	\N	\N	\N	\N	\N	\N
1595230	1261481	zh	CN	新德里	\N	\N	\N	\N	\N	\N
2920643	1261481	link	\N	https://en.wikipedia.org/wiki/New_Delhi	\N	\N	\N	\N	\N	\N
3050138	1261481	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D1%8C%D1%8E-%D0%94%D0%B5%D0%BB%D0%B8	\N	\N	\N	\N	\N	\N
16515531	1261481	ar	\N	دلهي الجديدة	t	\N	\N	\N	\N	\N
17312467	1261481	zh	TW	新德里	\N	\N	\N	\N	\N	\N
17312468	1261481	zh	\N	新德里	\N	\N	\N	\N	\N	\N
19253720	1261481	wkdt	\N	Q987	\N	\N	\N	\N	\N	\N
654931	1282027	\N	\N	Maale	\N	\N	\N	\N	\N	\N
1595781	1282027	de	\N	Malé	\N	\N	\N	\N	\N	\N
1595782	1282027	en	\N	Malé	\N	\N	\N	\N	\N	\N
1595783	1282027	es	\N	Malé	\N	\N	\N	\N	\N	\N
1595786	1282027	fr	\N	Malé	\N	\N	\N	\N	\N	\N
1595801	1282027	zh	\N	馬累	\N	\N	\N	\N	\N	\N
1634527	1282027	ru	\N	Мале	t	\N	\N	\N	\N	\N
1634528	1282027	zh	\N	瑪律	\N	\N	\N	\N	\N	\N
2934471	1282027	link	\N	https://en.wikipedia.org/wiki/Mal%C3%A9	\N	\N	\N	\N	\N	\N
3050195	1282027	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D0%BB%D0%B5	\N	\N	\N	\N	\N	\N
7482572	1282027	iata	\N	MLE	\N	\N	\N	\N	\N	\N
20274189	1282027	zh	\N	马累	\N	\N	\N	\N	\N	\N
655582	1283240	\N	\N	Kantipura	\N	\N	\N	\N	\N	\N
655583	1283240	\N	\N	Kantipur	\N	\N	\N	\N	\N	\N
655584	1283240	\N	\N	Katmandu	\N	\N	\N	\N	\N	\N
655585	1283240	\N	\N	Khatmandu	\N	\N	\N	\N	\N	\N
1593765	1283240	de	\N	Kathmandu	\N	\N	\N	\N	\N	\N
1593766	1283240	en	\N	Kathmandu	\N	\N	\N	\N	\N	\N
1593767	1283240	es	\N	Katmandú	\N	\N	\N	\N	\N	\N
1593768	1283240	ar	\N	كاتماندو	\N	\N	\N	\N	\N	\N
1593775	1283240	fr	\N	Katmandou	t	\N	\N	\N	\N	\N
1593792	1283240	ru	\N	Катманду	\N	\N	\N	\N	\N	\N
1593796	1283240	zh	TW	加德滿都	\N	\N	\N	\N	\N	\N
2427872	1283240	fr	\N	Kathmandou	\N	\N	\N	\N	\N	\N
2919891	1283240	link	\N	https://en.wikipedia.org/wiki/Kathmandu	\N	\N	\N	\N	\N	\N
3050206	1283240	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D1%82%D0%BC%D0%B0%D0%BD%D0%B4%D1%83	\N	\N	\N	\N	\N	\N
7481751	1283240	iata	\N	KTM	\N	\N	\N	\N	\N	\N
8699467	1283240	zh	\N	加德滿都	\N	\N	\N	\N	\N	\N
737041	1512569	\N	\N	Toshkent	\N	\N	\N	\N	\N	\N
737042	1512569	\N	\N	Tashkend	\N	\N	\N	\N	\N	\N
1592169	1512569	de	\N	Taschkent	\N	\N	\N	\N	\N	\N
1592170	1512569	en	\N	Tashkent	\N	\N	\N	\N	\N	\N
1592171	1512569	es	\N	Taskent	\N	\N	\N	\N	\N	\N
1592172	1512569	ar	\N	طشقند	\N	\N	\N	\N	\N	\N
1592180	1512569	fr	\N	Tachkent	\N	\N	\N	\N	\N	\N
1592194	1512569	ru	\N	Ташкент	\N	\N	\N	\N	\N	\N
1620593	1512569	zh	CN	塔什干	\N	\N	\N	\N	\N	\N
2920063	1512569	link	\N	https://en.wikipedia.org/wiki/Tashkent	\N	\N	\N	\N	\N	\N
3050485	1512569	link	\N	https://ru.wikipedia.org/wiki/%D0%A2%D0%B0%D1%88%D0%BA%D0%B5%D0%BD%D1%82	\N	\N	\N	\N	\N	\N
7482930	1512569	iata	\N	TAS	\N	\N	\N	\N	\N	\N
8192880	1512569	zh	\N	塔什干	\N	\N	\N	\N	\N	\N
19466878	1512569	wkdt	\N	Q269	\N	\N	\N	\N	\N	\N
749212	1526273	\N	\N	Astana	\N	\N	\N	t	1998	2019-03-23
749213	1526273	en	\N	Tselinograd	\N	\N	\N	t	1961	1992
749214	1526273	\N	\N	Aqmola	\N	\N	\N	t	1992	1998
749215	1526273	\N	\N	Qaraötkel	\N	\N	\N	\N	\N	\N
749216	1526273	\N	\N	Akmola	\N	\N	\N	t	1992	1998
749217	1526273	\N	\N	Akmolinsk	\N	\N	\N	t	\N	1961
1595068	1526273	de	\N	Astana	\N	\N	\N	t	1998	2019-03-23
1595069	1526273	en	\N	Astana	\N	\N	\N	t	1998	2019-03-23
1595070	1526273	es	\N	Astaná	\N	\N	\N	t	1998	2019-03-23
1595071	1526273	ar	\N	أسطانا	\N	\N	\N	t	1998	2019
1595080	1526273	fr	\N	Astana	\N	\N	\N	t	1998	2019-03-23
1595091	1526273	ru	\N	Астана	t	\N	\N	\N	20220917	\N
1595096	1526273	zh	CN	阿斯塔纳	\N	\N	\N	t	1998	2019
2919836	1526273	link	\N	https://en.wikipedia.org/wiki/Astana	\N	\N	\N	\N	\N	\N
3050542	1526273	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D1%83%D1%80-%D0%A1%D1%83%D0%BB%D1%82%D0%B0%D0%BD	\N	\N	\N	\N	\N	\N
7484156	1526273	iata	\N	TSE	\N	\N	\N	t	\N	2020-06-01
16253363	1526273	ar	\N	نور سلطان	\N	\N	\N	t	\N	\N
16253364	1526273	ar	\N	أستانة	\N	\N	\N	t	1998	2019
16253365	1526273	ar	\N	آستانا	\N	\N	\N	t	1998	2019
16253371	1526273	ar	\N	استانا	\N	\N	\N	t	1998	2019
16253435	1526273	ru	\N	Нур-Султан	\N	\N	\N	t	2019-03-23	2022-09-17
16253438	1526273	en	\N	Nur-Sultan	\N	\N	\N	t	2019-03-23	2022-09-17
16253444	1526273	en	\N	Akmolinsk	\N	\N	\N	t	1832	1961
16253446	1526273	es	\N	Nur-Sultán	\N	\N	\N	t	2019-03-23	2022-09-17
16253447	1526273	fr	\N	Nour-Soultan	\N	\N	\N	t	2019-03-23	2022-09-17
16253457	1526273	de	\N	Nur-Sultan	\N	\N	\N	t	2019-03-23	2022-09-17
16432902	1526273	post	\N	010000	t	\N	\N	\N	\N	\N
16632114	1526273	wkdt	\N	Q1520	\N	\N	\N	\N	\N	\N
16636516	1526273	iata	\N	NQZ	\N	\N	\N	\N	\N	\N
17416736	1526273	\N	\N	Bozok	\N	\N	\N	t	\N	\N
17417324	1526273	es	\N	Astaná	t	\N	\N	\N	2022-09-17	\N
17417326	1526273	fr	\N	Astana	t	\N	\N	\N	2022-09-17	\N
17417327	1526273	de	\N	Astana	t	\N	\N	\N	2022-09-17	\N
17417333	1526273	en	\N	Astana	t	\N	\N	\N	2022-09-17	\N
17417345	1526273	\N	\N	Astana	t	\N	\N	\N	2022-09-17	\N
750625	1528675	\N	\N	Pishpek	\N	\N	\N	\N	\N	\N
750626	1528675	\N	\N	Frunze	\N	\N	\N	\N	\N	\N
750627	1528675	\N	\N	Pishkek	\N	\N	\N	\N	\N	\N
1596551	1528675	de	\N	Bischkek	\N	\N	\N	\N	\N	\N
1596552	1528675	en	\N	Bishkek	\N	\N	\N	\N	\N	\N
1596553	1528675	es	\N	Biskek	\N	\N	\N	\N	\N	\N
1596554	1528675	ar	\N	بيشكك	\N	\N	\N	\N	\N	\N
1596561	1528675	fr	\N	Bichkek	\N	\N	\N	\N	\N	\N
1596576	1528675	ru	\N	Бишкек	t	\N	\N	\N	\N	\N
1596580	1528675	zh	\N	比什凯克	\N	\N	\N	\N	\N	\N
2935100	1528675	link	\N	https://en.wikipedia.org/wiki/Bishkek	\N	\N	\N	\N	\N	\N
3050556	1528675	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA	\N	\N	\N	\N	\N	\N
7486025	1528675	iata	\N	FRU	\N	\N	\N	\N	\N	\N
2426660	1546102	ru	\N	Порт-о-Франсэ	\N	\N	\N	\N	\N	\N
2935140	1546102	link	\N	https://en.wikipedia.org/wiki/Port-aux-Fran%C3%A7ais	\N	\N	\N	\N	\N	\N
3050575	1546102	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D1%80%D1%82-%D0%BE-%D0%A4%D1%80%D0%B0%D0%BD%D1%81%D1%8D	\N	\N	\N	\N	\N	\N
9468193	1546102	zh	\N	法兰西港	\N	\N	\N	\N	\N	\N
11462001	1546102	ru	\N	Порт-о-Франсе	\N	\N	\N	\N	\N	\N
13503064	1546102	en	\N	Port-aux-Français	\N	\N	\N	\N	\N	\N
13857782	1546102	fr	\N	Port-aux-Français	\N	\N	\N	\N	\N	\N
15249503	1546102	wkdt	\N	Q839559	\N	\N	\N	\N	\N	\N
766315	1581130	\N	\N	Keicho	\N	\N	\N	\N	\N	\N
1592723	1581130	de	\N	Hanoi	\N	\N	\N	\N	\N	\N
1592724	1581130	en	\N	Hanoi	t	\N	\N	\N	\N	\N
1592725	1581130	es	\N	Hanoi	\N	\N	\N	\N	\N	\N
1592733	1581130	fr	\N	Hanoï	t	\N	\N	\N	\N	\N
1592747	1581130	ru	\N	Ханой	\N	\N	\N	\N	\N	\N
1592753	1581130	zh	TW	河內	\N	\N	\N	\N	\N	\N
1620897	1581130	es	\N	Hanói	t	\N	\N	\N	\N	\N
1896115	1581130	ar	\N	هانوي	\N	\N	\N	\N	\N	\N
2919973	1581130	link	\N	https://en.wikipedia.org/wiki/Hanoi	\N	\N	\N	\N	\N	\N
3050588	1581130	link	\N	https://ru.wikipedia.org/wiki/%D0%A5%D0%B0%D0%BD%D0%BE%D0%B9	\N	\N	\N	\N	\N	\N
7948276	1581130	iata	\N	HAN	\N	\N	\N	\N	\N	\N
8699581	1581130	zh	\N	河內市	\N	\N	\N	\N	\N	\N
19262615	1581130	wkdt	\N	Q1858	\N	\N	\N	\N	\N	\N
20675505	1581130	fr	\N	Kecho	\N	\N	\N	t	\N	\N
775724	1609350	\N	\N	Siayuthia	\N	\N	\N	\N	\N	\N
775725	1609350	\N	\N	Bankok	\N	\N	\N	\N	\N	\N
775727	1609350	\N	\N	Krungdeb	\N	\N	\N	\N	\N	\N
1591526	1609350	de	\N	Bangkok	\N	\N	\N	\N	\N	\N
1591527	1609350	en	\N	Bangkok	t	\N	\N	\N	\N	\N
1591528	1609350	es	\N	Bangkok	\N	\N	\N	\N	\N	\N
1591531	1609350	ar	\N	بانكوك	\N	\N	\N	\N	\N	\N
1591540	1609350	fr	\N	Bangkok	\N	\N	\N	\N	\N	\N
1591560	1609350	ru	\N	Бангкок	t	\N	\N	\N	\N	\N
1591567	1609350	zh	CN	曼谷	\N	\N	\N	\N	\N	\N
2920056	1609350	link	\N	https://en.wikipedia.org/wiki/Bangkok	\N	\N	\N	\N	\N	\N
3050600	1609350	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%BD%D0%B3%D0%BA%D0%BE%D0%BA	\N	\N	\N	\N	\N	\N
6633984	1609350	iata	\N	BKK	\N	\N	\N	\N	\N	\N
7355182	1609350	en	\N	The City of Angels	\N	\N	t	\N	\N	\N
8183517	1609350	zh	\N	曼谷	\N	\N	\N	\N	\N	\N
10583746	1609350	\N	\N	Krung Thep	\N	\N	\N	\N	\N	\N
10583747	1609350	\N	\N	Phra Nakhon	\N	\N	\N	\N	\N	\N
10583748	1609350	\N	\N	Changwat Phra Nakhon	\N	\N	\N	\N	\N	\N
10583749	1609350	\N	\N	Amphoe Phra Nakhon	\N	\N	\N	\N	\N	\N
10583750	1609350	\N	\N	Krung Thep Maha Nakhon	\N	\N	\N	\N	\N	\N
10583751	1609350	\N	\N	Bangkok Metropolis	\N	\N	\N	\N	\N	\N
10782217	1609350	link	\N	http://id.loc.gov/authorities/names/n79065460	\N	\N	\N	\N	\N	\N
11017942	1609350	\N	\N	Krung Thep Maha Nakhon Amon Rattanakosin Mahintarayutthaya Maha Dilok Phop Noppharat Ratchathani Buri Rom Udom Ratchaniwet Maha Sathan Amon Phiman Awatan Sathit Sakka Thattiya Witsanukam Prasit	\N	\N	\N	\N	\N	\N
17312471	1609350	zh	TW	曼谷	\N	\N	\N	\N	\N	\N
19253621	1609350	wkdt	\N	Q1861	\N	\N	\N	\N	\N	\N
809382	1642911	\N	\N	Jogkarta	\N	\N	\N	\N	\N	\N
809383	1642911	\N	\N	Dki Jakarta	\N	\N	\N	\N	\N	\N
809384	1642911	\N	\N	Jacarta	\N	\N	\N	\N	\N	\N
809385	1642911	\N	\N	Djogkarta	\N	\N	\N	\N	\N	\N
1591114	1642911	de	\N	Jakarta	\N	\N	\N	\N	\N	\N
1591115	1642911	en	\N	Jakarta	\N	\N	\N	\N	1972	\N
1591116	1642911	es	\N	Yakarta	\N	\N	\N	\N	\N	\N
1591118	1642911	ar	\N	جاكارتا	\N	\N	\N	\N	\N	\N
1591126	1642911	fr	\N	Jakarta	\N	\N	\N	\N	\N	\N
1591144	1642911	ru	\N	Джакарта	\N	\N	\N	\N	\N	\N
1591150	1642911	zh	CN	雅加达	\N	\N	\N	\N	\N	\N
2080525	1642911	iata	\N	JKT	\N	\N	\N	\N	\N	\N
2935734	1642911	link	\N	https://en.wikipedia.org/wiki/Jakarta	\N	\N	\N	\N	\N	\N
8190607	1642911	zh	\N	雅加达	\N	\N	\N	\N	\N	\N
13634202	1642911	en	\N	Djakarta	\N	\N	\N	t	1949	1972
13634203	1642911	en	\N	Batavia	\N	\N	\N	t	1619	1949
13634204	1642911	\N	\N	Jayakarta	\N	\N	\N	t	1527	1619
13634205	1642911	\N	\N	Sunda Kelapa	\N	\N	\N	t	397	1527
13634206	1642911	en	\N	Big Durian	\N	\N	t	\N	\N	\N
17312275	1642911	zh	TW	雅加達	\N	\N	\N	\N	\N	\N
19253736	1642911	wkdt	\N	Q3630	\N	\N	\N	\N	\N	\N
19713167	1642911	en	\N	New York Van Java	\N	\N	t	\N	\N	\N
19714151	1642911	zh	CN	巴达威亚	\N	\N	\N	\N	1619	1949
19714165	1642911	zh	Hant	勿礁維	\N	\N	\N	t	1619	1949
19714166	1642911	zh	Hant	勿礁维	\N	\N	\N	t	1619	1949
19714167	1642911	en	\N	Sundapura	\N	\N	\N	t	358	669
19714168	1642911	en	\N	Sunda Kelapa	\N	\N	\N	t	669	1527
812083	1645457	\N	\N	Nova Dili	\N	\N	\N	\N	\N	\N
812084	1645457	\N	\N	Dily	\N	\N	\N	\N	\N	\N
812085	1645457	\N	\N	Delhi	\N	\N	\N	\N	\N	\N
812086	1645457	\N	\N	Dilhi	\N	\N	\N	\N	\N	\N
812087	1645457	\N	\N	Dilly	\N	\N	\N	\N	\N	\N
812088	1645457	\N	\N	Dilli	\N	\N	\N	\N	\N	\N
1616077	1645457	de	\N	Dili	\N	\N	\N	\N	\N	\N
1616078	1645457	en	\N	Dili	\N	\N	\N	\N	\N	\N
1616079	1645457	es	\N	Dili	\N	\N	\N	\N	\N	\N
1616083	1645457	fr	\N	Dili	\N	\N	\N	\N	\N	\N
1616099	1645457	zh	\N	帝力	\N	\N	\N	\N	\N	\N
1634089	1645457	ru	\N	Дили	\N	\N	\N	\N	\N	\N
2935754	1645457	link	\N	https://en.wikipedia.org/wiki/Dili	\N	\N	\N	\N	\N	\N
3050632	1645457	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D0%B8%D0%BB%D0%B8	\N	\N	\N	\N	\N	\N
7485733	1645457	iata	\N	DIL	\N	\N	\N	\N	\N	\N
8310686	1645457	ar	\N	ديلي	\N	\N	\N	\N	\N	\N
15581595	1645457	wkdt	\N	Q9310	\N	\N	\N	\N	\N	\N
819866	1651944	\N	\N	Nakhon Viangchan	\N	\N	\N	\N	\N	\N
819867	1651944	\N	\N	Vieng-Chan	\N	\N	\N	\N	\N	\N
819868	1651944	\N	\N	Vien Can	\N	\N	\N	\N	\N	\N
819869	1651944	\N	\N	Vien Chang	\N	\N	\N	\N	\N	\N
819870	1651944	\N	\N	Wei-t’ien	\N	\N	\N	\N	\N	\N
819871	1651944	\N	\N	Wiang Chan	\N	\N	\N	\N	\N	\N
819872	1651944	\N	\N	Vieng-Cæn	\N	\N	\N	\N	\N	\N
819873	1651944	\N	\N	Vientane	\N	\N	\N	\N	\N	\N
1595473	1651944	de	\N	Vientiane	\N	\N	\N	\N	\N	\N
1595474	1651944	en	\N	Vientiane	\N	\N	\N	\N	\N	\N
1595475	1651944	es	\N	Vientiane	\N	\N	\N	\N	\N	\N
1595478	1651944	fr	\N	Vientiane	\N	\N	\N	\N	\N	\N
1595489	1651944	ru	\N	Вьентьян	\N	\N	\N	\N	\N	\N
1595493	1651944	zh	\N	永珍	\N	\N	\N	\N	\N	\N
1622809	1651944	es	\N	Vientián	\N	\N	\N	\N	\N	\N
2427887	1651944	\N	\N	Viang chan	\N	\N	\N	\N	\N	\N
2920380	1651944	link	\N	https://en.wikipedia.org/wiki/Vientiane	\N	\N	\N	\N	\N	\N
3050642	1651944	link	\N	https://ru.wikipedia.org/wiki/%D0%92%D1%8C%D0%B5%D0%BD%D1%82%D1%8C%D1%8F%D0%BD	\N	\N	\N	\N	\N	\N
7482114	1651944	iata	\N	VTE	\N	\N	\N	\N	\N	\N
8231477	1651944	ar	\N	فيينتيان	\N	\N	\N	\N	\N	\N
14964724	1651944	wkdt	\N	Q9326	\N	\N	\N	\N	\N	\N
831289	1668341	\N	\N	T’ai-pei	\N	\N	\N	\N	\N	\N
831290	1668341	\N	\N	Pan-ch’iao-chieh	\N	\N	\N	\N	\N	\N
831291	1668341	\N	\N	Taipeh	\N	\N	\N	\N	\N	\N
831292	1668341	\N	\N	Pan Kiao	\N	\N	\N	\N	\N	\N
831293	1668341	\N	\N	T’ai-pei Shih	\N	\N	\N	\N	\N	\N
831294	1668341	\N	\N	Pan-ch’iao	\N	\N	\N	\N	\N	\N
831295	1668341	\N	\N	T’ai-pei-hsien	\N	\N	\N	\N	\N	\N
831296	1668341	\N	\N	Pan-ch’iao-chen	\N	\N	\N	\N	\N	\N
1591151	1668341	de	\N	Taipeh	\N	\N	\N	\N	\N	\N
1591152	1668341	en	\N	Taipei	t	\N	\N	\N	\N	\N
1591153	1668341	es	\N	Taipéi	t	\N	\N	\N	\N	\N
1591159	1668341	fr	\N	Taipei	\N	\N	\N	\N	\N	\N
1591170	1668341	ru	\N	Тайбэй	\N	\N	\N	\N	\N	\N
1591175	1668341	zh	TW	臺北市	\N	\N	\N	\N	\N	\N
1621324	1668341	zh	\N	台北市	t	\N	\N	\N	\N	\N
1634257	1668341	es	\N	Taipei	\N	\N	\N	\N	\N	\N
2935836	1668341	link	\N	https://en.wikipedia.org/wiki/Taipei	\N	\N	\N	\N	\N	\N
3988001	1668341	\N	\N	Taipei	\N	\N	\N	\N	\N	\N
3988002	1668341	\N	\N	Taibei Shi	\N	\N	\N	\N	\N	\N
3988003	1668341	\N	\N	Taibei Shih	\N	\N	\N	\N	\N	\N
6076361	1668341	zh	\N	臺北市	\N	\N	\N	\N	\N	\N
7485467	1668341	iata	\N	TPE	\N	\N	\N	\N	\N	\N
16826314	1668341	wkdt	\N	Q1867	\N	\N	\N	\N	\N	\N
19917015	1668341	ar	\N	تايبيه	\N	\N	\N	\N	\N	\N
1590939	1701668	de	\N	Manila	\N	\N	\N	\N	\N	\N
1590940	1701668	en	\N	Manila	t	\N	\N	\N	\N	\N
1590941	1701668	es	\N	Manila	\N	\N	\N	\N	\N	\N
1590942	1701668	ar	\N	مانيلا	\N	\N	\N	\N	\N	\N
1590951	1701668	fr	\N	Manille	\N	\N	\N	\N	\N	\N
1590971	1701668	ru	\N	Манила	\N	\N	\N	\N	\N	\N
1590978	1701668	zh	CN	马尼拉	\N	\N	\N	\N	\N	\N
5424024	1701668	link	\N	https://en.wikipedia.org/wiki/Manila	\N	\N	\N	\N	\N	\N
8065868	1701668	iata	\N	MNL	\N	\N	\N	\N	\N	\N
8340377	1701668	en	\N	City of Manila	\N	\N	\N	\N	\N	\N
10782261	1701668	link	\N	http://id.loc.gov/authorities/names/n79056525	\N	\N	\N	\N	\N	\N
17312279	1701668	zh	\N	馬尼拉	\N	\N	\N	\N	\N	\N
17312280	1701668	zh	TW	馬尼拉	\N	\N	\N	\N	\N	\N
20332922	1701668	en	\N	Manila City	\N	\N	\N	\N	\N	\N
857493	1735161	\N	\N	Kuala Lumpor	\N	\N	\N	\N	\N	\N
1592697	1735161	de	\N	Kuala Lumpur	\N	\N	\N	\N	\N	\N
1592698	1735161	en	\N	Kuala Lumpur	t	\N	\N	\N	\N	\N
1592699	1735161	es	\N	Kuala Lumpur	\N	\N	\N	\N	\N	\N
1592703	1735161	fr	\N	Kuala Lumpur	\N	\N	\N	\N	\N	\N
1592718	1735161	ru	\N	Куала-Лумпур	\N	\N	\N	\N	\N	\N
1592722	1735161	zh	\N	吉隆坡	\N	\N	\N	\N	\N	\N
2920488	1735161	link	\N	https://en.wikipedia.org/wiki/Kuala_Lumpur	\N	\N	\N	\N	\N	\N
6634000	1735161	iata	\N	KUL	\N	\N	\N	\N	\N	\N
8188317	1735161	ar	\N	كوالالمبور	\N	\N	\N	\N	\N	\N
10782253	1735161	link	\N	http://id.loc.gov/authorities/names/n79011077	\N	\N	\N	\N	\N	\N
19262586	1735161	en	\N	KL	\N	\N	\N	\N	\N	\N
19713115	1735161	\N	\N	Wilayah Persekutuan Kuala Lumpur	\N	\N	\N	\N	\N	\N
19713116	1735161	\N	\N	Federal Territory of Kuala Lumpur	\N	\N	\N	\N	\N	\N
20347947	1735161	wkdt	\N	Q1865	\N	\N	\N	\N	\N	\N
911155	1816670	\N	\N	Peping	\N	\N	\N	\N	\N	\N
911156	1816670	\N	\N	Beijing Shi	\N	\N	\N	\N	\N	\N
911157	1816670	\N	\N	Pekin	\N	\N	\N	\N	\N	\N
911158	1816670	\N	\N	Pei-p'ing	\N	\N	\N	\N	\N	\N
911159	1816670	\N	\N	Pei-ching-shih	\N	\N	\N	\N	\N	\N
911160	1816670	\N	\N	Pei-ching	\N	\N	\N	\N	\N	\N
911161	1816670	\N	\N	Pei-p'ing-shih	\N	\N	\N	\N	\N	\N
911162	1816670	\N	\N	Peking	\N	\N	\N	\N	\N	\N
1591291	1816670	de	\N	Peking	\N	\N	\N	\N	\N	\N
1591292	1816670	en	\N	Beijing	\N	\N	\N	\N	\N	\N
1591293	1816670	es	\N	Pekín	\N	\N	\N	\N	\N	\N
1591295	1816670	ar	\N	بكين	\N	\N	\N	\N	\N	\N
1591306	1816670	fr	\N	Pékin	\N	\N	\N	\N	\N	\N
1591331	1816670	ru	\N	Пекин	\N	\N	\N	\N	\N	\N
1591342	1816670	zh	\N	北京	\N	\N	\N	\N	\N	\N
1632904	1816670	zh	\N	北京市	\N	\N	\N	\N	\N	\N
2080580	1816670	iata	\N	BJS	\N	\N	\N	\N	\N	\N
2920082	1816670	link	\N	https://en.wikipedia.org/wiki/Beijing	\N	\N	\N	\N	\N	\N
10782219	1816670	link	\N	http://id.loc.gov/authorities/names/n79076155	\N	\N	\N	\N	\N	\N
15393159	1816670	wkdt	\N	Q956	\N	\N	\N	\N	\N	\N
16753441	1816670	de	\N	Beijing	t	\N	\N	\N	\N	\N
19337705	1816670	\N	\N	Beijing City	\N	\N	\N	\N	\N	\N
1649349	1819729	de	\N	Hongkong	t	\N	\N	\N	\N	\N
1649379	1819729	en	\N	Hong Kong	\N	\N	\N	\N	\N	\N
1649409	1819729	fr	\N	Hong Kong	\N	\N	\N	\N	\N	\N
1649736	1819729	es	\N	Hong Kong	\N	\N	\N	\N	\N	\N
2426896	1819729	ru	\N	Гонконг	\N	\N	\N	\N	\N	\N
5423937	1819729	link	\N	https://en.wikipedia.org/wiki/Hong_Kong	\N	\N	\N	\N	\N	\N
6633981	1819729	iata	\N	HKG	\N	\N	\N	\N	\N	\N
7411717	1819729	zh	\N	香港	\N	\N	\N	\N	\N	\N
10782241	1819729	link	\N	http://id.loc.gov/authorities/names/n92004431	\N	\N	\N	\N	\N	\N
11284507	1819729	ar	\N	هونغ كونغ	\N	\N	\N	\N	\N	\N
19747259	1819729	abbr	\N	HK	\N	\N	\N	\N	\N	\N
914759	1820906	en	\N	Brunei Town	\N	\N	\N	t	\N	\N
914760	1820906	en	\N	Brunei	\N	\N	\N	t	\N	\N
914761	1820906	en	\N	Bruni	\N	\N	\N	t	\N	\N
1595852	1820906	de	\N	Bandar Seri Begawan	\N	\N	\N	\N	\N	\N
1595853	1820906	en	\N	Bandar Seri Begawan	\N	\N	\N	\N	\N	\N
1595854	1820906	es	\N	Bandar Seri Begawan	\N	\N	\N	\N	\N	\N
1595859	1820906	fr	\N	Bandar Seri Begawan	\N	\N	\N	\N	\N	\N
1595874	1820906	ru	\N	Бандар-Сери-Бегаван	\N	\N	\N	\N	\N	\N
1621321	1820906	zh	\N	斯里巴加湾市	\N	\N	\N	\N	\N	\N
1634111	1820906	zh	\N	斯里巴加灣市	\N	\N	\N	\N	\N	\N
2937931	1820906	link	\N	https://en.wikipedia.org/wiki/Bandar_Seri_Begawan	\N	\N	\N	\N	\N	\N
3050747	1820906	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%BD%D0%B4%D0%B0%D1%80-%D0%A1%D0%B5%D1%80%D0%B8-%D0%91%D0%B5%D0%B3%D0%B0%D0%B2%D0%B0%D0%BD	\N	\N	\N	\N	\N	\N
7482808	1820906	iata	\N	BWN	\N	\N	\N	\N	\N	\N
8227171	1820906	ar	\N	بندر سري بكاوان	\N	\N	\N	\N	\N	\N
915216	1821274	\N	\N	Macao	\N	\N	\N	\N	\N	\N
915218	1821274	\N	\N	Cidade de Macau	\N	\N	\N	\N	\N	\N
1649354	1821274	de	\N	Macao	\N	\N	\N	\N	\N	\N
1649384	1821274	en	\N	Macao	\N	\N	\N	\N	\N	\N
1649416	1821274	fr	\N	Macao	\N	\N	\N	\N	\N	\N
1649741	1821274	es	\N	Macao	\N	\N	\N	\N	\N	\N
2212617	1821274	\N	\N	Macau	\N	\N	\N	\N	\N	\N
2212618	1821274	zh	\N	澳门	\N	\N	\N	\N	\N	\N
2426675	1821274	ru	\N	Макао	\N	\N	\N	\N	\N	\N
2920103	1821274	link	\N	https://en.wikipedia.org/wiki/Macau	\N	\N	\N	\N	\N	\N
3050748	1821274	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D0%BA%D0%B0%D0%BE	\N	\N	\N	\N	\N	\N
4330308	1821274	\N	\N	Aomen	\N	\N	\N	\N	\N	\N
7485978	1821274	iata	\N	MFM	\N	\N	\N	\N	\N	\N
7581374	1821274	ar	\N	ماكاو	\N	\N	\N	\N	\N	\N
7581376	1821274	zh	TW	澳門	\N	\N	\N	\N	\N	\N
20984374	1821274	zh	Hant	澳门	\N	\N	\N	\N	\N	\N
915290	1821306	\N	\N	Ville de Phnom Penh	\N	\N	\N	\N	\N	\N
915291	1821306	\N	\N	Nam Van	\N	\N	\N	\N	\N	\N
915292	1821306	\N	\N	Pnom Penh	\N	\N	\N	\N	\N	\N
915293	1821306	\N	\N	Nam-Vang	\N	\N	\N	\N	\N	\N
915295	1821306	\N	\N	Phnom Pen	\N	\N	\N	\N	\N	\N
1592568	1821306	de	\N	Phnom Penh	\N	\N	\N	\N	\N	\N
1592569	1821306	en	\N	Phnom Penh	\N	\N	\N	\N	\N	\N
1592570	1821306	es	\N	Nom Pen	\N	\N	\N	\N	\N	\N
1592573	1821306	fr	\N	Phnom Penh	\N	\N	\N	\N	\N	\N
1592584	1821306	ru	\N	Пномпень	\N	\N	\N	\N	\N	\N
1592589	1821306	zh	CN	金边	\N	\N	\N	\N	\N	\N
2428547	1821306	es	\N	Phon Phen	\N	\N	\N	\N	\N	\N
2937938	1821306	link	\N	https://en.wikipedia.org/wiki/Phnom_Penh	\N	\N	\N	\N	\N	\N
7484126	1821306	iata	\N	PNH	\N	\N	\N	\N	\N	\N
7877359	1821306	\N	\N	Krong Chaktomuk	\N	\N	\N	\N	\N	\N
8201159	1821306	ar	\N	بنوم بنه	\N	\N	\N	\N	\N	\N
8201165	1821306	zh	\N	金边	\N	\N	\N	\N	\N	\N
20347379	1821306	wkdt	\N	Q1850	\N	\N	\N	\N	\N	\N
931175	1835848	\N	\N	Sŏul	\N	\N	\N	\N	\N	\N
931179	1835848	\N	\N	Sye-ul	\N	\N	\N	\N	\N	\N
931180	1835848	\N	\N	Seul	\N	\N	\N	\N	\N	\N
931181	1835848	\N	\N	Wō-jō	\N	\N	\N	\N	\N	\N
931183	1835848	\N	\N	Syou-ouen	\N	\N	\N	\N	\N	\N
931185	1835848	\N	\N	Wang-ching	\N	\N	\N	\N	\N	\N
1591072	1835848	de	\N	Seoul	\N	\N	\N	\N	\N	\N
1591074	1835848	es	\N	Seúl	\N	\N	\N	\N	\N	\N
1591083	1835848	fr	\N	Séoul	\N	\N	\N	\N	\N	\N
1591103	1835848	ru	\N	Сеул	\N	\N	\N	\N	\N	\N
2080526	1835848	iata	\N	SEL	\N	\N	\N	\N	\N	\N
2920589	1835848	link	\N	https://en.wikipedia.org/wiki/Seoul	\N	\N	\N	\N	\N	\N
7586236	1835848	ar	\N	سيول	\N	\N	\N	\N	\N	\N
8544765	1835848	en	\N	Hanyang	\N	\N	\N	t	\N	\N
8544766	1835848	en	\N	Seoul	t	\N	\N	\N	\N	\N
8544817	1835848	en	\N	Seoul-si	\N	\N	\N	\N	\N	\N
8666644	1835848	zh	\N	首尔特别市	t	\N	\N	\N	\N	\N
8666645	1835848	zh	\N	首尔	\N	\N	\N	\N	\N	\N
10782290	1835848	link	\N	http://id.loc.gov/authorities/names/n79066627	\N	\N	\N	\N	\N	\N
17312277	1835848	zh	TW	首爾	\N	\N	\N	\N	\N	\N
19253606	1835848	wkdt	\N	Q8684	\N	\N	\N	\N	\N	\N
947984	1850147	en	\N	Edo	\N	\N	\N	t	\N	\N
1649350	1850147	de	\N	Tokyo	\N	\N	\N	\N	\N	\N
1649380	1850147	en	\N	Tokyo	t	\N	\N	\N	\N	\N
1649410	1850147	fr	\N	Tokyo	t	\N	\N	\N	\N	\N
1649737	1850147	es	\N	Tokio	\N	\N	\N	\N	\N	\N
1979124	1850147	de	\N	Tokio	t	\N	\N	\N	\N	\N
1979127	1850147	ar	\N	طوكيو	\N	\N	\N	\N	\N	\N
1979167	1850147	ru	\N	Токио	\N	\N	\N	\N	\N	\N
1979181	1850147	zh	\N	東京	t	t	\N	\N	\N	\N
1979182	1850147	zh	TW	東京	\N	\N	\N	\N	\N	\N
2080518	1850147	iata	\N	TYO	\N	\N	\N	\N	\N	\N
3050815	1850147	link	\N	https://uk.wikipedia.org/wiki/%D0%A2%D0%BE%D0%BA%D1%96%D0%BE	\N	\N	\N	\N	\N	\N
7235462	1850147	link	\N	https://en.wikipedia.org/wiki/Tokyo	\N	\N	\N	\N	\N	\N
8552514	1850147	link	\N	https://no.wikipedia.org/wiki/Tokyo	\N	\N	\N	\N	\N	\N
8552517	1850147	link	\N	https://es.wikipedia.org/wiki/Tokyo	\N	\N	\N	\N	\N	\N
8552518	1850147	link	\N	https://de.wikipedia.org/wiki/Tokyo	\N	\N	\N	\N	\N	\N
8552519	1850147	link	\N	https://fr.wikipedia.org/wiki/Tokyo	\N	\N	\N	\N	\N	\N
8552520	1850147	link	\N	https://ru.wikipedia.org/wiki/Tokyo	\N	\N	\N	\N	\N	\N
8552524	1850147	link	\N	https://tr.wikipedia.org/wiki/Tokyo	\N	\N	\N	\N	\N	\N
10782303	1850147	link	\N	http://id.loc.gov/authorities/names/n79034998	\N	\N	\N	\N	\N	\N
15362396	1850147	wkdt	\N	Q1490	\N	\N	\N	\N	\N	\N
17312444	1850147	zh	CN	东京	\N	\N	\N	\N	\N	\N
967837	1871859	\N	\N	Heijō	\N	\N	\N	\N	\N	\N
967838	1871859	\N	\N	Pingyang	\N	\N	\N	\N	\N	\N
967839	1871859	\N	\N	Hpyeng-yang	\N	\N	\N	\N	\N	\N
967840	1871859	\N	\N	Phyeng-yang	\N	\N	\N	\N	\N	\N
967841	1871859	\N	\N	Heizyō	\N	\N	\N	\N	\N	\N
967842	1871859	\N	\N	P-hjöng-jang	\N	\N	\N	\N	\N	\N
967843	1871859	\N	\N	Heizyō Hu	\N	\N	\N	\N	\N	\N
967845	1871859	\N	\N	Heijō-fu	\N	\N	\N	\N	\N	\N
967846	1871859	\N	\N	Phyong-yang	\N	\N	\N	\N	\N	\N
967847	1871859	\N	\N	Pienyang	\N	\N	\N	\N	\N	\N
1591768	1871859	de	\N	Pjöngjang	\N	\N	\N	\N	\N	\N
1591770	1871859	es	\N	Pionyang	\N	\N	\N	\N	\N	\N
1591771	1871859	ar	\N	بيونغيانغ	\N	\N	\N	\N	\N	\N
1591776	1871859	fr	\N	Pyongyang	\N	\N	\N	\N	\N	\N
1591792	1871859	ru	\N	Пхеньян	\N	\N	\N	\N	\N	\N
1591797	1871859	zh	\N	平壤	\N	\N	\N	\N	\N	\N
2920160	1871859	link	\N	https://en.wikipedia.org/wiki/Pyongyang	\N	\N	\N	\N	\N	\N
7484726	1871859	iata	\N	FNJ	\N	\N	\N	\N	\N	\N
8545779	1871859	en	\N	Pyongyang	t	\N	\N	\N	\N	\N
8545780	1871859	en	\N	Pyongyang-si	\N	\N	\N	\N	\N	\N
8545781	1871859	en	\N	P'yŏngyang-si	\N	\N	\N	\N	\N	\N
8545782	1871859	en	\N	P'yŏngyang	\N	\N	\N	\N	\N	\N
19466734	1871859	wkdt	\N	Q18808	\N	\N	\N	\N	\N	\N
973077	1880252	\N	\N	Singapore City	\N	\N	\N	\N	\N	\N
1649362	1880252	de	\N	Singapur	\N	\N	\N	\N	\N	\N
1649392	1880252	en	\N	Singapore	\N	\N	\N	\N	\N	\N
1649424	1880252	fr	\N	Singapour	\N	\N	\N	\N	\N	\N
1649751	1880252	es	\N	Singapur	\N	\N	\N	\N	\N	\N
2426895	1880252	ru	\N	Сингапур	\N	\N	\N	\N	\N	\N
2919999	1880252	link	\N	https://en.wikipedia.org/wiki/Singapore	\N	\N	\N	\N	\N	\N
3050861	1880252	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B8%D0%BD%D0%B3%D0%B0%D0%BF%D1%83%D1%80	\N	\N	\N	\N	\N	\N
6633989	1880252	iata	\N	SIN	\N	\N	\N	\N	\N	\N
11284607	1880252	ar	\N	سنغافورة	\N	\N	\N	\N	\N	\N
11284608	1880252	zh	\N	新加坡	\N	\N	\N	\N	\N	\N
17312464	1880252	zh	TW	新加坡	\N	\N	\N	\N	\N	\N
19253418	1880252	wkdt	\N	Q334	\N	\N	\N	\N	\N	\N
19713407	1880252	en	\N	Temasek	\N	\N	\N	t	\N	\N
19713408	1880252	zh	CN	新加坡	t	\N	\N	\N	\N	\N
19713409	1880252	zh	\N	Dānmǎxī	\N	\N	\N	t	\N	\N
19713410	1880252	\N	\N	Syonan-to	\N	\N	\N	t	\N	\N
19713411	1880252	\N	\N	Little Red Dot	\N	\N	t	\N	\N	\N
19713412	1880252	\N	\N	Garden City	\N	\N	t	\N	\N	\N
19745743	1880252	abbr	\N	SG	\N	t	\N	\N	\N	\N
1551774	2028462	\N	\N	Da Hüryee	\N	\N	\N	t	\N	1911
1551775	2028462	\N	\N	Da Khure	\N	\N	\N	t	\N	1911
1551776	2028462	\N	\N	Da-Kure	\N	\N	\N	t	\N	1911
1551777	2028462	\N	\N	K'u-lun	\N	\N	\N	t	\N	\N
1551778	2028462	\N	\N	Örgöö	\N	\N	\N	\N	\N	\N
1551779	2028462	\N	\N	Ourga	\N	\N	\N	\N	\N	\N
1551780	2028462	\N	\N	Ulaan Baatar Hoto	\N	\N	\N	\N	\N	\N
1551781	2028462	\N	\N	Ulaanbaator	\N	\N	\N	\N	\N	\N
1551782	2028462	\N	\N	Ulaanbaator hota	\N	\N	\N	\N	\N	\N
1551783	2028462	\N	\N	Ulaanbaatur	\N	\N	\N	\N	\N	\N
1551784	2028462	\N	\N	Ulan Bator	\N	\N	\N	\N	\N	\N
1551785	2028462	\N	\N	Ulan Bator Hoto	\N	\N	\N	\N	\N	\N
1551786	2028462	\N	\N	Ulan-Bator Khoto	\N	\N	\N	\N	\N	\N
1551787	2028462	\N	\N	Uranbatoru	\N	\N	\N	\N	\N	\N
1551788	2028462	\N	\N	Urga	\N	\N	\N	\N	\N	\N
1551789	2028462	\N	\N	Uruga	\N	\N	\N	\N	\N	\N
1982163	2028462	de	\N	Ulaanbaatar	t	\N	\N	\N	\N	\N
1982165	2028462	en	\N	Ulan Bator	\N	\N	\N	\N	\N	\N
1982166	2028462	es	\N	Ulán Bator	t	\N	\N	\N	\N	\N
1982167	2028462	fr	\N	Oulan-Bator	\N	\N	\N	\N	\N	\N
1982169	2028462	ar	\N	أولان باتور	\N	\N	\N	\N	\N	\N
1982196	2028462	ru	\N	Улан-Батор	\N	\N	\N	\N	\N	\N
1982205	2028462	zh	\N	乌兰巴托	\N	\N	\N	\N	\N	\N
2920081	2028462	link	\N	https://en.wikipedia.org/wiki/Ulan_Bator	\N	\N	\N	\N	\N	\N
3050975	2028462	link	\N	https://ru.wikipedia.org/wiki/%D0%A3%D0%BB%D0%B0%D0%BD-%D0%91%D0%B0%D1%82%D0%BE%D1%80	\N	\N	\N	\N	\N	\N
7483503	2028462	iata	\N	ULN	\N	\N	\N	\N	\N	\N
7625100	2028462	en	\N	Ulaan Baatar	\N	\N	\N	\N	\N	\N
10782304	2028462	link	\N	http://id.loc.gov/authorities/names/n82211486	\N	\N	\N	\N	\N	\N
13896386	2028462	en	\N	Ulaanbaatar	t	\N	\N	\N	\N	\N
17556186	2028462	wkdt	\N	Q23430	\N	\N	\N	\N	\N	\N
20309097	2028462	zh	\N	库伦	\N	\N	\N	t	1778	1924
20309098	2028462	zh	TW	库倫	\N	\N	\N	t	1778	1924
1024060	2078127	\N	\N	The Settlement	\N	\N	t	\N	\N	\N
1649346	2078127	de	\N	The Settlement	\N	\N	t	\N	\N	\N
1649376	2078127	en	\N	The Settlement	\N	\N	t	\N	\N	\N
1649406	2078127	fr	\N	The Settlement	\N	\N	t	\N	\N	\N
1649730	2078127	es	\N	Flying Fish Cove	t	\N	\N	\N	\N	\N
1922415	2078127	de	\N	Flying Fish Cove	t	\N	\N	\N	\N	\N
1922417	2078127	fr	\N	Flying Fish Cove	t	\N	\N	\N	\N	\N
1922418	2078127	en	\N	Flying Fish Cove	t	\N	\N	\N	\N	\N
2939763	2078127	link	\N	https://en.wikipedia.org/wiki/Flying_Fish_Cove	\N	\N	\N	\N	\N	\N
8514142	2078127	post	\N	6798	\N	\N	\N	\N	\N	\N
11105925	2078127	\N	\N	Flying Fish Cove	t	\N	\N	\N	\N	\N
11461357	2078127	ar	\N	فلاينغ فيش كوف	\N	\N	\N	\N	\N	\N
11461371	2078127	ru	\N	Флайинг-Фиш-Коув	\N	\N	\N	\N	\N	\N
11461372	2078127	zh	\N	飞鱼湾	\N	\N	\N	\N	\N	\N
13359478	2078127	\N	\N	Kampong	\N	\N	\N	\N	\N	\N
15579297	2078127	wkdt	\N	Q30980	\N	\N	\N	\N	\N	\N
1030513	2081986	\N	\N	Pallikir	\N	\N	\N	\N	\N	\N
1649347	2081986	de	\N	Palikir	\N	\N	\N	\N	\N	\N
1649377	2081986	en	\N	Palikir	t	\N	\N	\N	\N	\N
1649407	2081986	fr	\N	Palikir	\N	\N	\N	\N	\N	\N
1649732	2081986	es	\N	Palikir	\N	\N	\N	\N	\N	\N
1901034	2081986	ru	\N	Паликир	\N	\N	\N	\N	\N	\N
1901037	2081986	zh	\N	帕利基尔	\N	\N	\N	\N	\N	\N
2939851	2081986	link	\N	https://en.wikipedia.org/wiki/Palikir	\N	\N	\N	\N	\N	\N
3051054	2081986	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D0%BB%D0%B8%D0%BA%D0%B8%D1%80	\N	\N	\N	\N	\N	\N
1595231	2088122	de	\N	Port Moresby	\N	\N	\N	\N	\N	\N
1595232	2088122	en	\N	Port Moresby	\N	\N	\N	\N	\N	\N
1595233	2088122	es	\N	Puerto Moresby	\N	\N	\N	\N	\N	\N
1595237	2088122	fr	\N	Port Moresby	\N	\N	\N	\N	\N	\N
1622859	2088122	zh	CN	莫尔兹比港	\N	\N	\N	\N	\N	\N
1899537	2088122	ru	\N	Порт-Морсби	\N	\N	\N	\N	\N	\N
2939895	2088122	link	\N	https://en.wikipedia.org/wiki/Port_Moresby	\N	\N	\N	\N	\N	\N
3051056	2088122	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D1%80%D1%82-%D0%9C%D0%BE%D1%80%D1%81%D0%B1%D0%B8	\N	\N	\N	\N	\N	\N
7482592	2088122	iata	\N	POM	\N	\N	\N	\N	\N	\N
8705060	2088122	ar	\N	بورت مورسبي	\N	\N	\N	\N	\N	\N
8705083	2088122	zh	\N	莫尔兹比港	\N	\N	\N	\N	\N	\N
1595895	2108502	de	\N	Honiara	\N	\N	\N	\N	\N	\N
1595896	2108502	en	\N	Honiara	\N	\N	\N	\N	\N	\N
1595897	2108502	es	\N	Honiara	\N	\N	\N	\N	\N	\N
1595905	2108502	fr	\N	Honiara	\N	\N	\N	\N	\N	\N
1621356	2108502	ar	\N	هونيارا	\N	\N	\N	\N	\N	\N
1621357	2108502	zh	\N	霍尼亚拉	\N	\N	\N	\N	\N	\N
1634273	2108502	zh	\N	霍尼亞拉	\N	\N	\N	\N	\N	\N
1897957	2108502	ru	\N	Хониара	\N	\N	\N	\N	\N	\N
2940035	2108502	link	\N	https://en.wikipedia.org/wiki/Honiara	\N	\N	\N	\N	\N	\N
3051065	2108502	link	\N	https://ru.wikipedia.org/wiki/%D0%A5%D0%BE%D0%BD%D0%B8%D0%B0%D1%80%D0%B0	\N	\N	\N	\N	\N	\N
4255763	2108502	\N	\N	Honiara	\N	\N	\N	\N	\N	\N
7482067	2108502	iata	\N	HIR	\N	\N	\N	\N	\N	\N
1041272	2110257	\N	\N	Tarawa	t	\N	\N	\N	\N	\N
1595957	2110257	en	\N	South Tarawa	\N	\N	\N	\N	\N	\N
1595960	2110257	fr	\N	Tarawa-Sud	\N	\N	\N	\N	\N	\N
1595967	2110257	ru	\N	Южная Тарава	\N	\N	\N	\N	\N	\N
3047051	2110257	link	\N	https://en.wikipedia.org/wiki/South_Tarawa	\N	\N	\N	\N	\N	\N
3051079	2110257	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%B8%D1%80%D0%B8%D0%BA%D0%B8	\N	\N	\N	\N	\N	\N
5580483	2110257	en	\N	Tarawa	t	\N	\N	\N	\N	\N
7481835	2110257	iata	\N	TRW	\N	\N	\N	\N	\N	\N
9709809	2110257	de	\N	Süd-Tarawa	\N	\N	\N	\N	\N	\N
9709817	2110257	de	\N	Tarawa	t	\N	\N	\N	\N	\N
9709824	2110257	fr	\N	Tarawa	t	\N	\N	\N	\N	\N
16078194	2110257	link	\N	https://en.wikipedia.org/wiki/Tarawa	\N	\N	\N	\N	\N	\N
1041352	2110394	\N	\N	Fongafale	\N	\N	\N	\N	\N	\N
1649429	2110394	fr	\N	Funafuti	\N	\N	\N	\N	\N	\N
1649756	2110394	es	\N	Fongafale (atolón de Funafuti)	\N	\N	\N	\N	\N	\N
5704343	2110394	link	\N	https://en.wikipedia.org/wiki/Funafuti	\N	\N	\N	\N	\N	\N
8065535	2110394	iata	\N	FUN	\N	\N	\N	\N	\N	\N
9709978	2110394	de	\N	Funafuti	t	\N	\N	\N	\N	\N
9709979	2110394	en	\N	Funafuti	t	\N	\N	\N	\N	\N
1649415	2113779	fr	\N	Majuro	\N	\N	\N	\N	\N	\N
1649740	2113779	es	\N	Majuro	\N	\N	\N	\N	\N	\N
3040365	2113779	ru	\N	Маджуро	\N	\N	\N	\N	\N	\N
3332249	2113779	link	\N	https://en.wikipedia.org/wiki/Majuro	\N	\N	\N	\N	\N	\N
7485501	2113779	iata	\N	MAJ	\N	\N	\N	\N	\N	\N
9708945	2113779	de	\N	Majuro	t	\N	\N	\N	\N	\N
9708946	2113779	en	\N	Majuro	t	\N	\N	\N	\N	\N
11996974	2113779	post	\N	96960	\N	\N	\N	\N	\N	\N
1057923	2135171	\N	\N	Fila	\N	\N	\N	\N	\N	\N
1057924	2135171	\N	\N	Vila	\N	\N	\N	\N	\N	\N
1057925	2135171	\N	\N	Port Fila	\N	\N	\N	t	\N	\N
1596015	2135171	de	\N	Port Vila	\N	\N	\N	\N	\N	\N
1596016	2135171	en	\N	Port Vila	t	\N	\N	\N	\N	\N
1596017	2135171	es	\N	Port Vila	\N	\N	\N	\N	\N	\N
1596022	2135171	fr	\N	Port-Vila	\N	\N	\N	\N	\N	\N
1596036	2135171	zh	TW	維拉港	\N	\N	\N	\N	\N	\N
1899180	2135171	ru	\N	Порт-Вила	t	\N	\N	\N	\N	\N
2940533	2135171	link	\N	https://en.wikipedia.org/wiki/Port_Vila	\N	\N	\N	\N	\N	\N
3051169	2135171	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D1%80%D1%82-%D0%92%D0%B8%D0%BB%D0%B0	\N	\N	\N	\N	\N	\N
7948177	2135171	iata	\N	VLI	\N	\N	\N	\N	\N	\N
1059345	2139521	\N	\N	Port de France	\N	\N	\N	\N	\N	\N
1059346	2139521	\N	\N	Numea	\N	\N	\N	\N	\N	\N
1649356	2139521	de	\N	Noumea	\N	\N	\N	\N	\N	\N
1649386	2139521	en	\N	Noumea	t	\N	\N	\N	\N	\N
1649418	2139521	fr	\N	Noumea	\N	\N	\N	\N	\N	\N
1649744	2139521	es	\N	Numea	\N	\N	\N	\N	\N	\N
1907260	2139521	fr	\N	Nouméa	t	\N	\N	\N	\N	\N
1907261	2139521	de	\N	Nouméa	\N	\N	\N	\N	\N	\N
1992488	2139521	ru	\N	Нумеа	t	\N	\N	\N	\N	\N
2940565	2139521	link	\N	https://en.wikipedia.org/wiki/Noum%C3%A9a	\N	\N	\N	\N	\N	\N
3051192	2139521	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D1%83%D0%BC%D0%B5%D0%B0	\N	\N	\N	\N	\N	\N
7582658	2139521	ar	\N	نوميا	\N	\N	\N	\N	\N	\N
7582669	2139521	zh	\N	努美阿	\N	\N	\N	\N	\N	\N
8041296	2139521	iata	\N	NOU	\N	\N	\N	\N	\N	\N
1597122	2147714	de	\N	Sydney	\N	\N	\N	\N	\N	\N
1597124	2147714	es	\N	Sydney	\N	\N	\N	\N	\N	\N
1597125	2147714	ar	\N	سيدني	\N	\N	\N	\N	\N	\N
1597135	2147714	fr	\N	Sydney	\N	\N	\N	\N	\N	\N
1597155	2147714	ru	\N	Сидней	t	\N	\N	\N	\N	\N
1597167	2147714	zh	\N	悉尼	\N	\N	\N	\N	\N	\N
2432475	2147714	es	\N	Sídney	t	\N	\N	\N	\N	\N
2920129	2147714	link	\N	https://en.wikipedia.org/wiki/Sydney	\N	\N	\N	\N	\N	\N
3051195	2147714	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B8%D0%B4%D0%BD%D0%B5%D0%B9	\N	\N	\N	\N	\N	\N
3058744	2147714	en	\N	Sydney City	\N	\N	\N	\N	\N	\N
3059201	2147714	en	\N	Syd	\N	\N	\N	\N	\N	\N
3059202	2147714	en	\N	Sydney	t	\N	\N	\N	\N	\N
6633994	2147714	iata	\N	SYD	\N	\N	\N	\N	\N	\N
10782297	2147714	link	\N	http://id.loc.gov/authorities/names/n79021855	\N	\N	\N	\N	\N	\N
15726562	2147714	wkdt	\N	Q3130	\N	\N	\N	\N	\N	\N
2000043	2161314	es	\N	Kingston	\N	\N	\N	\N	\N	\N
2000045	2161314	de	\N	Kingston	\N	\N	\N	\N	\N	\N
2000046	2161314	en	\N	Kingston	\N	\N	\N	\N	\N	\N
2000052	2161314	ru	\N	Кингстон	\N	\N	\N	\N	\N	\N
2941550	2161314	link	\N	https://en.wikipedia.org/wiki/Kingston%2C_Norfolk_Island	\N	\N	\N	\N	\N	\N
3057779	2161314	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B8%D0%BD%D0%B3%D1%81%D1%82%D0%BE%D0%BD_%28%D0%BE%D1%81%D1%82%D1%80%D0%BE%D0%B2_%D0%9D%D0%BE%D1%80%D1%84%D0%BE%D0%BB%D0%BA%29	\N	\N	\N	\N	\N	\N
8514056	2161314	post	\N	2899	\N	\N	\N	\N	\N	\N
9452219	2161314	zh	\N	金斯敦	\N	\N	\N	\N	\N	\N
9708972	2161314	fr	\N	Kingston	\N	\N	\N	\N	\N	\N
11474361	2161314	ar	\N	كينغستون	\N	\N	\N	\N	\N	\N
15658310	2161314	wkdt	\N	Q30963	\N	\N	\N	\N	\N	\N
1595161	2172517	de	\N	Canberra	\N	\N	\N	\N	\N	\N
1595162	2172517	en	\N	Canberra	\N	\N	\N	\N	\N	\N
1595163	2172517	es	\N	Canberra	t	\N	\N	\N	\N	\N
1595174	2172517	fr	\N	Canberra	\N	\N	\N	\N	\N	\N
1595190	2172517	ru	\N	Канберра	\N	\N	\N	\N	\N	\N
1595196	2172517	zh	\N	堪培拉	\N	\N	\N	\N	\N	\N
2175970	2172517	es	\N	Camberra	\N	\N	\N	\N	\N	\N
2920124	2172517	link	\N	https://en.wikipedia.org/wiki/Canberra	\N	\N	\N	\N	\N	\N
3051209	2172517	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D0%BD%D0%B1%D0%B5%D1%80%D1%80%D0%B0	\N	\N	\N	\N	\N	\N
5883290	2172517	ar	\N	كانبرا	\N	\N	\N	\N	\N	\N
7481877	2172517	iata	\N	CBR	\N	\N	\N	\N	\N	\N
1649357	2179537	de	\N	Wellington	\N	\N	\N	\N	\N	\N
1649387	2179537	en	\N	Wellington	\N	\N	\N	\N	\N	\N
1649419	2179537	fr	\N	Wellington	\N	\N	\N	\N	\N	\N
1649745	2179537	es	\N	Wellington	\N	\N	\N	\N	\N	\N
2430099	2179537	ru	\N	Веллингтон	\N	\N	\N	\N	\N	\N
3076177	2179537	link	\N	https://en.wikipedia.org/wiki/Wellington	\N	\N	\N	\N	\N	\N
7481533	2179537	iata	\N	WLG	\N	\N	\N	\N	\N	\N
7587113	2179537	ar	\N	ويلينغتون	\N	\N	\N	\N	\N	\N
7587146	2179537	zh	CN	惠灵顿	\N	\N	\N	\N	\N	\N
8698023	2179537	zh	\N	惠灵顿	\N	\N	\N	\N	\N	\N
14968479	2179537	wkdt	\N	Q23661	\N	\N	\N	\N	\N	\N
1067492	2198148	\N	\N	Suva City	\N	\N	\N	\N	\N	\N
1596598	2198148	de	\N	Suva	\N	\N	\N	\N	\N	\N
1596599	2198148	en	\N	Suva	\N	\N	\N	\N	\N	\N
1596600	2198148	es	\N	Suva	\N	\N	\N	\N	\N	\N
1596601	2198148	ar	\N	سوفا	\N	\N	\N	\N	\N	\N
1596606	2198148	fr	\N	Suva	\N	\N	\N	\N	\N	\N
1596617	2198148	ru	\N	Сува	\N	\N	\N	\N	\N	\N
1596620	2198148	zh	TW	蘇瓦	\N	\N	\N	\N	\N	\N
2943062	2198148	link	\N	https://en.wikipedia.org/wiki/Suva	\N	\N	\N	\N	\N	\N
3051254	2198148	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D1%83%D0%B2%D0%B0	\N	\N	\N	\N	\N	\N
7485318	2198148	iata	\N	SUV	\N	\N	\N	\N	\N	\N
8214800	2198148	zh	\N	蘇瓦	\N	\N	\N	\N	\N	\N
1070609	2210247	\N	\N	Ţarābulus	\N	\N	\N	\N	\N	\N
1070610	2210247	\N	\N	Oea	\N	\N	\N	\N	\N	\N
1070611	2210247	\N	\N	Aea	\N	\N	\N	\N	\N	\N
1070612	2210247	\N	\N	Ţarābulus al Gharb	\N	\N	\N	\N	\N	\N
1070613	2210247	\N	\N	Ea	\N	\N	\N	\N	\N	\N
1070614	2210247	\N	\N	Taràbles	\N	\N	\N	\N	\N	\N
1070615	2210247	\N	\N	Tarabulus el Gharb	\N	\N	\N	\N	\N	\N
1565785	2210247	es	\N	Trípoli	\N	\N	\N	\N	\N	\N
1649351	2210247	de	\N	Tripolis	\N	\N	\N	\N	\N	\N
1649381	2210247	en	\N	Tripoli	\N	\N	\N	\N	\N	\N
1649413	2210247	fr	\N	Tripoli	\N	\N	\N	\N	\N	\N
1799121	2210247	ar	\N	طَرَابُلُس	\N	\N	\N	\N	\N	\N
3040679	2210247	ru	\N	Триполи	\N	\N	\N	\N	\N	\N
5424028	2210247	link	\N	https://en.wikipedia.org/wiki/Tripoli	\N	\N	\N	\N	\N	\N
7481957	2210247	iata	\N	TIP	\N	\N	\N	\N	\N	\N
8199602	2210247	ar	\N	طرابلس	\N	\N	\N	\N	\N	\N
8199659	2210247	zh	\N	的黎波里	\N	\N	\N	\N	\N	\N
1079274	2220957	\N	\N	Jaúnde	\N	\N	\N	\N	\N	\N
1565806	2220957	es	\N	Yaundé	\N	\N	\N	\N	\N	\N
1592823	2220957	de	\N	Yaoundé	\N	\N	\N	\N	\N	\N
1592824	2220957	en	\N	Yaoundé	\N	\N	\N	\N	\N	\N
1592825	2220957	es	\N	Yaoundé	\N	\N	\N	\N	\N	\N
1592829	2220957	fr	\N	Yaoundé	\N	\N	\N	\N	\N	\N
1634680	2220957	ru	\N	Яунде	\N	\N	\N	\N	\N	\N
1634682	2220957	zh	CN	雅温得	\N	\N	\N	\N	\N	\N
2943195	2220957	link	\N	https://en.wikipedia.org/wiki/Yaound%C3%A9	\N	\N	\N	\N	\N	\N
3051270	2220957	link	\N	https://ru.wikipedia.org/wiki/%D0%AF%D1%83%D0%BD%D0%B4%D0%B5	\N	\N	\N	\N	\N	\N
3666219	2220957	\N	\N	Yaoundé	\N	\N	\N	\N	\N	\N
8065671	2220957	iata	\N	YAO	\N	\N	\N	\N	\N	\N
8224591	2220957	ar	\N	ياوندي	\N	\N	\N	\N	\N	\N
8224605	2220957	zh	\N	雅温得	\N	\N	\N	\N	\N	\N
19524600	2220957	wkdt	\N	Q3808	\N	\N	\N	\N	\N	\N
1084908	2240449	\N	\N	São Paolo de Loanda	\N	\N	\N	\N	\N	\N
1084910	2240449	\N	\N	São Paulo de Luanda	\N	\N	\N	\N	\N	\N
1084911	2240449	\N	\N	São Paulo de Loanda	\N	\N	\N	\N	\N	\N
1084912	2240449	\N	\N	São Paulo da Assunção de Luanda	\N	\N	\N	\N	\N	\N
1591842	2240449	de	\N	Luanda	\N	\N	\N	\N	\N	\N
1591843	2240449	en	\N	Luanda	\N	\N	\N	\N	\N	\N
1591844	2240449	es	\N	Luanda	\N	\N	\N	\N	\N	\N
1591850	2240449	fr	\N	Luanda	\N	\N	\N	\N	\N	\N
1591868	2240449	ru	\N	Луанда	\N	\N	\N	\N	\N	\N
1634026	2240449	zh	CN	罗安达	\N	\N	\N	\N	\N	\N
2943276	2240449	link	\N	https://en.wikipedia.org/wiki/Luanda	\N	\N	\N	\N	\N	\N
3051281	2240449	link	\N	https://ru.wikipedia.org/wiki/%D0%9B%D1%83%D0%B0%D0%BD%D0%B4%D0%B0	\N	\N	\N	\N	\N	\N
3240094	2240449	\N	\N	Luanda	\N	\N	\N	\N	\N	\N
7482648	2240449	iata	\N	LAD	\N	\N	\N	\N	\N	\N
8205452	2240449	ar	\N	لواندا	\N	\N	\N	\N	\N	\N
8205457	2240449	zh	\N	罗安达	\N	\N	\N	\N	\N	\N
10011512	2240449	\N	\N	St Paul de Loanda	\N	\N	\N	\N	\N	\N
10011523	2240449	\N	\N	Saint Paul de Loanda	\N	\N	\N	\N	\N	\N
17312478	2240449	zh	TW	盧安達	\N	\N	\N	\N	\N	\N
19253613	2240449	wkdt	\N	Q3897	\N	\N	\N	\N	\N	\N
1649365	2253354	de	\N	Dakar	\N	\N	\N	\N	\N	\N
1649395	2253354	en	\N	Dakar	\N	\N	\N	\N	\N	\N
1649427	2253354	fr	\N	Dakar	\N	\N	\N	\N	\N	\N
1649754	2253354	es	\N	Dakar	\N	\N	\N	\N	\N	\N
2729253	2253354	ru	\N	Дакар	\N	\N	\N	\N	\N	\N
2919864	2253354	link	\N	https://en.wikipedia.org/wiki/Dakar	\N	\N	\N	\N	\N	\N
3051286	2253354	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D0%B0%D0%BA%D0%B0%D1%80	\N	\N	\N	\N	\N	\N
7483961	2253354	iata	\N	DKR	\N	\N	\N	\N	\N	\N
8200539	2253354	ar	\N	داكار	\N	\N	\N	\N	\N	\N
8200540	2253354	zh	\N	達喀爾	\N	\N	\N	\N	\N	\N
19525126	2253354	wkdt	\N	Q3718	\N	\N	\N	\N	\N	\N
1093084	2260535	\N	\N	N'Tamo	\N	\N	\N	\N	\N	\N
1093085	2260535	\N	\N	Maya-Maya	\N	\N	\N	\N	\N	\N
1592871	2260535	de	\N	Brazzaville	\N	\N	\N	\N	\N	\N
1592872	2260535	en	\N	Brazzaville	\N	\N	\N	\N	\N	\N
1592873	2260535	es	\N	Brazzaville	\N	\N	\N	\N	\N	\N
1592874	2260535	ar	\N	برازافيل	\N	\N	\N	\N	\N	\N
1592878	2260535	fr	\N	Brazzaville	\N	\N	\N	\N	\N	\N
1592894	2260535	ru	\N	Браззавиль	\N	\N	\N	\N	\N	\N
1621733	2260535	zh	CN	布拉柴维尔	\N	\N	\N	\N	\N	\N
2920245	2260535	link	\N	https://en.wikipedia.org/wiki/Brazzaville	\N	\N	\N	\N	\N	\N
7482802	2260535	iata	\N	BZV	\N	\N	\N	\N	\N	\N
20347762	2260535	wkdt	\N	Q3844	\N	\N	\N	\N	\N	\N
1093813	2267057	de	\N	Lissabon	\N	\N	\N	\N	\N	\N
1565761	2267057	es	\N	Lisboa	\N	\N	\N	\N	\N	\N
1594793	2267057	en	\N	Lisbon	t	\N	\N	\N	\N	\N
1594794	2267057	ar	\N	لشبونة	\N	\N	\N	\N	\N	\N
1594805	2267057	fr	\N	Lisbonne	\N	\N	\N	\N	\N	\N
1594830	2267057	ru	\N	Лиссабон	\N	\N	\N	\N	\N	\N
1594837	2267057	zh	CN	里斯本	\N	\N	\N	\N	\N	\N
2920060	2267057	link	\N	https://en.wikipedia.org/wiki/Lisbon	\N	\N	\N	\N	\N	\N
6113619	2267057	\N	\N	Olisipo	\N	\N	\N	t	\N	\N
6113620	2267057	\N	\N	Felicitas Julia	\N	\N	\N	t	\N	\N
6634019	2267057	iata	\N	LIS	\N	\N	\N	\N	\N	\N
1593560	2274895	de	\N	Monrovia	\N	\N	\N	\N	\N	\N
1593561	2274895	en	\N	Monrovia	\N	\N	\N	\N	\N	\N
1593562	2274895	es	\N	Monrovia	\N	\N	\N	\N	\N	\N
1593563	2274895	ar	\N	مونروفيا	\N	\N	\N	\N	\N	\N
1593566	2274895	fr	\N	Monrovia	\N	\N	\N	\N	\N	\N
1593580	2274895	zh	\N	蒙罗维亚	\N	\N	\N	\N	\N	\N
1635039	2274895	ru	\N	Монровия	\N	\N	\N	\N	\N	\N
1635040	2274895	zh	\N	蒙羅維亞	\N	\N	\N	\N	\N	\N
2920569	2274895	link	\N	https://en.wikipedia.org/wiki/Monrovia	\N	\N	\N	\N	\N	\N
7481692	2274895	iata	\N	MLW	\N	\N	\N	\N	\N	\N
20368531	2274895	wkdt	\N	Q3748	\N	\N	\N	\N	\N	\N
1098778	2279755	\N	\N	Yamoussokro	\N	\N	\N	\N	\N	\N
1098779	2279755	\N	\N	Yamussukro	\N	\N	\N	\N	\N	\N
1595494	2279755	de	\N	Yamoussoukro	\N	\N	\N	\N	\N	\N
1595495	2279755	en	\N	Yamoussoukro	\N	\N	\N	\N	\N	\N
1595496	2279755	es	\N	Yamusukro	\N	\N	\N	\N	\N	\N
1595501	2279755	fr	\N	Yamoussoukro	\N	\N	\N	\N	\N	\N
1595516	2279755	zh	CN	亚穆苏克罗	\N	\N	\N	\N	\N	\N
1634391	2279755	ru	\N	Ямусукро	\N	\N	\N	\N	\N	\N
2920783	2279755	link	\N	https://en.wikipedia.org/wiki/Yamoussoukro	\N	\N	\N	\N	\N	\N
3051318	2279755	link	\N	https://ru.wikipedia.org/wiki/%D0%AF%D0%BC%D1%83%D1%81%D1%83%D0%BA%D1%80%D0%BE	\N	\N	\N	\N	\N	\N
4128839	2279755	\N	\N	Yamoussoukro	\N	\N	\N	\N	\N	\N
7485032	2279755	iata	\N	ASK	\N	\N	\N	\N	\N	\N
8206812	2279755	ar	\N	ياموسوكرو	\N	\N	\N	\N	\N	\N
8206819	2279755	zh	\N	亚穆苏克罗	\N	\N	\N	\N	\N	\N
1109923	2306104	\N	\N	Akra	\N	\N	\N	\N	\N	\N
1592258	2306104	de	\N	Accra	\N	\N	\N	\N	\N	\N
1592259	2306104	en	\N	Accra	\N	\N	\N	\N	\N	\N
1592260	2306104	es	\N	Accra	\N	\N	\N	\N	\N	\N
1592266	2306104	fr	\N	Accra	\N	\N	\N	\N	\N	\N
1592282	2306104	ru	\N	Аккра	\N	\N	\N	\N	\N	\N
1592288	2306104	zh	CN	阿克拉	\N	\N	\N	\N	\N	\N
2920294	2306104	link	\N	https://en.wikipedia.org/wiki/Accra	\N	\N	\N	\N	\N	\N
7483820	2306104	iata	\N	ACC	\N	\N	\N	\N	\N	\N
8198125	2306104	ar	\N	أكرا	\N	\N	\N	\N	\N	\N
8198149	2306104	zh	\N	阿克拉	\N	\N	\N	\N	\N	\N
10772132	2306104	link	\N	http://id.loc.gov/authorities/names/n79059515	\N	\N	\N	\N	\N	\N
20347348	2306104	wkdt	\N	Q3761	\N	\N	\N	\N	\N	\N
1112338	2314302	\N	\N	Leopoldstad	\N	\N	\N	\N	\N	\N
1112339	2314302	\N	\N	Léopoldville	\N	\N	\N	\N	\N	\N
1591176	2314302	de	\N	Kinshasa	\N	\N	\N	\N	\N	\N
1591177	2314302	en	\N	Kinshasa	\N	\N	\N	\N	\N	\N
1591178	2314302	es	\N	Kinsasa	\N	\N	\N	\N	\N	\N
1591181	2314302	fr	\N	Kinshasa	\N	\N	\N	\N	\N	\N
1591199	2314302	ru	\N	Киншаса	\N	\N	\N	\N	\N	\N
1591203	2314302	zh	\N	金夏沙	\N	\N	\N	\N	\N	\N
1982774	2314302	ar	\N	كينشاسا	\N	\N	\N	\N	\N	\N
2920115	2314302	link	\N	https://en.wikipedia.org/wiki/Kinshasa	\N	\N	\N	\N	\N	\N
3051336	2314302	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B8%D0%BD%D1%88%D0%B0%D1%81%D0%B0	\N	\N	\N	\N	\N	\N
7483595	2314302	iata	\N	FIH	\N	\N	\N	\N	\N	\N
15776457	2314302	wkdt	\N	Q3838	\N	\N	\N	\N	\N	\N
17312488	2314302	zh	TW	金夏沙	\N	\N	\N	\N	\N	\N
17312489	2314302	zh	TW	雷堡城	\N	\N	\N	t	\N	\N
1594572	2352778	de	\N	Abuja	\N	\N	\N	\N	\N	\N
1594573	2352778	en	\N	Abuja	\N	\N	\N	\N	\N	\N
1594574	2352778	es	\N	Abuja	\N	\N	\N	\N	\N	\N
1594580	2352778	fr	\N	Abuja	\N	\N	\N	\N	\N	\N
1594594	2352778	ru	\N	Абуджа	\N	\N	\N	\N	\N	\N
1594598	2352778	zh	CN	阿布贾	\N	\N	\N	\N	\N	\N
1621354	2352778	es	\N	Abuya	\N	\N	\N	\N	\N	\N
1982936	2352778	ar	\N	أبوجا	\N	\N	\N	\N	\N	\N
2943964	2352778	link	\N	https://en.wikipedia.org/wiki/Abuja	\N	\N	\N	\N	\N	\N
3051345	2352778	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%B1%D1%83%D0%B4%D0%B6%D0%B0	\N	\N	\N	\N	\N	\N
7948554	2352778	iata	\N	ABV	\N	\N	\N	\N	\N	\N
8225614	2352778	zh	\N	阿布贾	\N	\N	\N	\N	\N	\N
19254516	2352778	wkdt	\N	Q3787	\N	\N	\N	\N	\N	\N
1120229	2357048	\N	\N	Ouagadouga	\N	\N	\N	\N	\N	\N
1593351	2357048	de	\N	Ouagadougou	\N	\N	\N	\N	\N	\N
1593352	2357048	en	\N	Ouagadougou	\N	\N	\N	\N	\N	\N
1593353	2357048	es	\N	Uagadugú	\N	\N	\N	\N	\N	\N
1593354	2357048	ar	\N	واغادوغو	\N	\N	\N	\N	\N	\N
1593357	2357048	fr	\N	Ouagadougou	\N	\N	\N	\N	\N	\N
1593376	2357048	zh	\N	瓦加杜古	\N	\N	\N	\N	\N	\N
1634107	2357048	ru	\N	Уагадугу	\N	\N	\N	\N	\N	\N
2187178	2357048	\N	\N	Uagadougou	\N	\N	\N	\N	\N	\N
2920230	2357048	link	\N	https://en.wikipedia.org/wiki/Ouagadougou	\N	\N	\N	\N	\N	\N
3051349	2357048	link	\N	https://ru.wikipedia.org/wiki/%D0%A3%D0%B0%D0%B3%D0%B0%D0%B4%D1%83%D0%B3%D1%83	\N	\N	\N	\N	\N	\N
7482733	2357048	iata	\N	OUA	\N	\N	\N	\N	\N	\N
10782269	2357048	link	\N	http://id.loc.gov/authorities/names/no2010010661	\N	\N	\N	\N	\N	\N
14975456	2357048	wkdt	\N	Q3777	\N	\N	\N	\N	\N	\N
1593817	2365267	de	\N	Lomé	t	\N	\N	\N	\N	\N
1593818	2365267	en	\N	Lomé	t	\N	\N	\N	\N	\N
1593819	2365267	es	\N	Lomé	\N	\N	\N	\N	\N	\N
1593820	2365267	ar	\N	لومي	\N	\N	\N	\N	\N	\N
1593825	2365267	fr	\N	Lomé	t	\N	\N	\N	\N	\N
1621734	2365267	ru	\N	Ломе	\N	\N	\N	\N	\N	\N
1634031	2365267	zh	\N	洛美	\N	\N	\N	\N	\N	\N
5424027	2365267	link	\N	https://en.wikipedia.org/wiki/Lom%C3%A9	\N	\N	\N	\N	\N	\N
8065647	2365267	iata	\N	LFW	\N	\N	\N	\N	\N	\N
20347727	2365267	wkdt	\N	Q3792	\N	\N	\N	\N	\N	\N
1124768	2374775	\N	\N	São José de Bissáu	\N	\N	\N	\N	\N	\N
1124769	2374775	\N	\N	Bissao	\N	\N	\N	\N	\N	\N
1595012	2374775	de	\N	Bissau	\N	\N	\N	\N	\N	\N
1595013	2374775	en	\N	Bissau	\N	\N	\N	\N	\N	\N
1595018	2374775	fr	\N	Bissau	\N	\N	\N	\N	\N	\N
1634638	2374775	ru	\N	Бисау	\N	\N	\N	\N	\N	\N
1649735	2374775	es	\N	Bissau	\N	\N	\N	\N	\N	\N
1898574	2374775	es	\N	Bisáu	\N	\N	\N	\N	\N	\N
1898576	2374775	zh	\N	比绍	\N	\N	\N	\N	\N	\N
2944082	2374775	link	\N	https://en.wikipedia.org/wiki/Bissau	\N	\N	\N	\N	\N	\N
3051353	2374775	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B8%D1%81%D0%B0%D1%83	\N	\N	\N	\N	\N	\N
4260980	2374775	\N	\N	Bissau	\N	\N	\N	\N	\N	\N
7484220	2374775	iata	\N	OXB	\N	\N	\N	\N	\N	\N
8722696	2374775	ar	\N	بيساو	\N	\N	\N	\N	\N	\N
1126196	2377450	\N	\N	Nouakchot	\N	\N	\N	\N	\N	\N
1126197	2377450	\N	\N	Nouakchat	\N	\N	\N	\N	\N	\N
1594394	2377450	de	\N	Nouakchott	\N	\N	\N	\N	\N	\N
1594395	2377450	en	\N	Nouakchott	\N	\N	\N	\N	\N	\N
1594396	2377450	es	\N	Nuakchot	\N	\N	\N	\N	\N	\N
1594397	2377450	ar	\N	نواكشوط	\N	\N	\N	\N	\N	\N
1594400	2377450	fr	\N	Nouakchott	\N	\N	\N	\N	\N	\N
1628936	2377450	zh	CN	努瓦克肖特	\N	\N	\N	\N	\N	\N
1634631	2377450	ru	\N	Нуакшот	\N	\N	\N	\N	\N	\N
2944092	2377450	link	\N	https://en.wikipedia.org/wiki/Nouakchott	\N	\N	\N	\N	\N	\N
3051354	2377450	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D1%83%D0%B0%D0%BA%D1%88%D0%BE%D1%82	\N	\N	\N	\N	\N	\N
7484074	2377450	iata	\N	NKC	\N	\N	\N	\N	\N	\N
8205714	2377450	zh	\N	努瓦克肖特	\N	\N	\N	\N	\N	\N
15655999	2377450	wkdt	\N	Q3688	\N	\N	\N	\N	\N	\N
1594711	2389853	de	\N	Bangui	\N	\N	\N	\N	\N	\N
1594712	2389853	en	\N	Bangui	\N	\N	\N	\N	\N	\N
1594713	2389853	es	\N	Bangui	\N	\N	\N	\N	\N	\N
1594717	2389853	fr	\N	Bangui	\N	\N	\N	\N	\N	\N
1634521	2389853	ru	\N	Банги	\N	\N	\N	\N	\N	\N
1898492	2389853	zh	\N	班基	\N	\N	\N	\N	\N	\N
2944138	2389853	link	\N	https://en.wikipedia.org/wiki/Bangui	\N	\N	\N	\N	\N	\N
3051357	2389853	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%BD%D0%B3%D0%B8	\N	\N	\N	\N	\N	\N
7483100	2389853	iata	\N	BGF	\N	\N	\N	\N	\N	\N
1595335	2392087	de	\N	Porto Novo	\N	\N	\N	\N	\N	\N
1595336	2392087	en	\N	Porto-Novo	\N	\N	\N	\N	\N	\N
1595337	2392087	es	\N	Porto Novo	\N	\N	\N	\N	\N	\N
1595341	2392087	fr	\N	Porto Novo	\N	\N	\N	\N	\N	\N
1595351	2392087	ru	\N	Порто-Ново	\N	\N	\N	\N	\N	\N
1595354	2392087	zh	\N	新港	\N	\N	\N	\N	\N	\N
1635548	2392087	zh	\N	波多诺伏	\N	\N	\N	\N	\N	\N
2944148	2392087	link	\N	https://en.wikipedia.org/wiki/Porto-Novo	\N	\N	\N	\N	\N	\N
3051358	2392087	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D1%80%D1%82%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE	\N	\N	\N	\N	\N	\N
9353144	2392087	ar	\N	بورتو نوفو	\N	\N	\N	\N	\N	\N
1594599	2399697	de	\N	Libreville	\N	\N	\N	\N	\N	\N
1594600	2399697	en	\N	Libreville	\N	\N	\N	\N	\N	\N
1594601	2399697	es	\N	Libreville	\N	\N	\N	\N	\N	\N
1594605	2399697	fr	\N	Libreville	\N	\N	\N	\N	\N	\N
1635749	2399697	ru	\N	Либревиль	\N	\N	\N	\N	\N	\N
1635750	2399697	zh	CN	利伯维尔	\N	\N	\N	\N	\N	\N
2944203	2399697	link	\N	https://en.wikipedia.org/wiki/Libreville	\N	\N	\N	\N	\N	\N
3051360	2399697	link	\N	https://ru.wikipedia.org/wiki/%D0%9B%D0%B8%D0%B1%D1%80%D0%B5%D0%B2%D0%B8%D0%BB%D1%8C	\N	\N	\N	\N	\N	\N
4312681	2399697	\N	\N	Libreville	\N	\N	\N	\N	\N	\N
7482599	2399697	iata	\N	LBV	\N	\N	\N	\N	\N	\N
8293703	2399697	ar	\N	ليبرفيل	\N	\N	\N	\N	\N	\N
8293713	2399697	zh	\N	利伯维尔	\N	\N	\N	\N	\N	\N
1133049	2409306	\N	\N	Saint George	\N	\N	\N	\N	\N	\N
1593730	2409306	de	\N	Freetown	\N	\N	\N	\N	\N	\N
1593731	2409306	en	\N	Freetown	\N	\N	\N	\N	\N	\N
1593732	2409306	es	\N	Freetown	\N	\N	\N	\N	\N	\N
1593736	2409306	fr	\N	Freetown	\N	\N	\N	\N	\N	\N
1593744	2409306	ru	\N	Фритаун	\N	\N	\N	\N	\N	\N
1593746	2409306	zh	\N	自由市	\N	\N	\N	\N	\N	\N
1984641	2409306	zh	\N	弗里敦	\N	\N	\N	\N	\N	\N
2944254	2409306	link	\N	https://en.wikipedia.org/wiki/Freetown	\N	\N	\N	\N	\N	\N
3051363	2409306	link	\N	https://ru.wikipedia.org/wiki/%D0%A4%D1%80%D0%B8%D1%82%D0%B0%D1%83%D0%BD	\N	\N	\N	\N	\N	\N
7483083	2409306	iata	\N	FNA	\N	\N	\N	\N	\N	\N
8213497	2409306	ar	\N	فريتاون	\N	\N	\N	\N	\N	\N
16453175	2409306	ar	\N	فريتون	t	\N	\N	\N	\N	\N
1133240	2410763	\N	\N	Sào Thomé	\N	\N	\N	\N	\N	\N
1133241	2410763	\N	\N	Salazar	\N	\N	\N	\N	\N	\N
1595920	2410763	de	\N	São Tomé	\N	\N	\N	\N	\N	\N
1595921	2410763	en	\N	São Tomé	\N	\N	\N	\N	\N	\N
1595922	2410763	es	\N	Santo Tomé	\N	\N	\N	\N	\N	\N
1595925	2410763	fr	\N	São Tomé	\N	\N	\N	\N	\N	\N
1900779	2410763	ru	\N	Сан-Томе	\N	\N	\N	\N	\N	\N
2944265	2410763	link	\N	https://en.wikipedia.org/wiki/S%C3%A3o_Tom%C3%A9	\N	\N	\N	\N	\N	\N
9339835	2410763	ar	\N	ساو تومي	\N	\N	\N	\N	\N	\N
9339868	2410763	zh	\N	圣多美	\N	\N	\N	\N	\N	\N
13265868	2410763	iata	\N	TMS	\N	\N	\N	\N	\N	\N
15562113	2410763	wkdt	\N	Q3932	\N	\N	\N	\N	\N	\N
19809246	2410763	en	\N	Saint Anna de Chaves	\N	\N	\N	t	\N	\N
1133471	2411585	\N	\N	Gibraltar	\N	\N	\N	\N	\N	\N
1596068	2411585	de	\N	Gibraltar	\N	\N	\N	\N	\N	\N
1596069	2411585	en	\N	Gibraltar	\N	\N	\N	\N	\N	\N
1596070	2411585	es	\N	Gibraltar	t	\N	\N	\N	\N	\N
1596071	2411585	ar	\N	محمية جبل طارق	\N	\N	\N	\N	\N	\N
1596083	2411585	fr	\N	Gibraltar	\N	\N	\N	\N	\N	\N
1596106	2411585	ru	\N	Гибралтар	\N	\N	\N	\N	\N	\N
1596116	2411585	zh	\N	直布罗陀	\N	\N	\N	\N	\N	\N
5423935	2411585	link	\N	https://en.wikipedia.org/wiki/Gibraltar	\N	\N	\N	\N	\N	\N
7483675	2411585	iata	\N	GIB	\N	\N	\N	\N	\N	\N
16471306	2411585	link	\N	https://ar.wikipedia.org/wiki/%D8%AC%D8%A8%D9%84_%D8%B7%D8%A7%D8%B1%D9%82	\N	\N	\N	\N	\N	\N
16471307	2411585	ar	\N	جبل طارق	t	\N	\N	\N	\N	\N
1134321	2413876	en	\N	Bathurst	\N	\N	t	\N	\N	\N
1596037	2413876	de	\N	Banjul	\N	\N	\N	\N	\N	\N
1596038	2413876	en	\N	Banjul	t	\N	\N	\N	\N	\N
1596039	2413876	es	\N	Banjul	\N	\N	\N	\N	\N	\N
1596041	2413876	ar	\N	بانجول	\N	\N	\N	\N	\N	\N
1596046	2413876	fr	\N	Banjul	\N	\N	\N	\N	\N	\N
1596061	2413876	zh	\N	班珠尔	\N	\N	\N	\N	\N	\N
1621360	2413876	ru	\N	Банжул	\N	\N	\N	\N	\N	\N
1634245	2413876	zh	\N	班竹	\N	\N	\N	\N	\N	\N
5423936	2413876	link	\N	https://en.wikipedia.org/wiki/Banjul	\N	\N	\N	\N	\N	\N
7484315	2413876	iata	\N	BJL	\N	\N	\N	\N	\N	\N
10782218	2413876	link	\N	http://id.loc.gov/authorities/names/n80117263	\N	\N	\N	\N	\N	\N
1136553	2422465	\N	\N	Konakry	\N	\N	\N	\N	\N	\N
1136554	2422465	\N	\N	Konakri	\N	\N	\N	\N	\N	\N
1592394	2422465	de	\N	Conakry	\N	\N	\N	\N	\N	\N
1592395	2422465	en	\N	Conakry	\N	\N	\N	\N	\N	\N
1592396	2422465	es	\N	Conakry	\N	\N	\N	\N	\N	\N
1592403	2422465	fr	\N	Conakry	\N	\N	\N	\N	\N	\N
1634349	2422465	ru	\N	Конакри	\N	\N	\N	\N	\N	\N
1634351	2422465	zh	CN	科納克里	\N	\N	\N	\N	\N	\N
2944361	2422465	link	\N	https://en.wikipedia.org/wiki/Conakry	\N	\N	\N	\N	\N	\N
3051373	2422465	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D0%BD%D0%B0%D0%BA%D1%80%D0%B8	\N	\N	\N	\N	\N	\N
7481558	2422465	iata	\N	CKY	\N	\N	\N	\N	\N	\N
1137605	2427123	\N	\N	Lamy	\N	\N	\N	t	\N	\N
1137606	2427123	\N	\N	Ndjemena	\N	\N	\N	\N	\N	\N
1137607	2427123	\N	\N	Fort-Lamy	\N	\N	\N	t	\N	\N
1594263	2427123	de	\N	N’Djamena	\N	\N	\N	\N	\N	\N
1594264	2427123	en	\N	N'Djamena	t	\N	\N	\N	\N	\N
1594265	2427123	es	\N	N'Djamena	\N	\N	\N	\N	\N	\N
1594266	2427123	ar	\N	أنجمينا	\N	\N	\N	\N	\N	\N
1594271	2427123	fr	\N	Ndjamena	\N	\N	\N	\N	\N	\N
1634480	2427123	ru	\N	Нджамена	\N	\N	\N	\N	\N	\N
1634482	2427123	zh	TW	恩賈梅納	\N	\N	\N	\N	\N	\N
1898666	2427123	es	\N	Yamena	t	\N	\N	\N	\N	\N
2944374	2427123	link	\N	https://en.wikipedia.org/wiki/N%27Djamena	\N	\N	\N	\N	\N	\N
3051375	2427123	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D0%B4%D0%B6%D0%B0%D0%BC%D0%B5%D0%BD%D0%B0	\N	\N	\N	\N	\N	\N
7483810	2427123	iata	\N	NDJ	\N	\N	\N	\N	\N	\N
16245727	2427123	ar	\N	انجمينا	t	\N	\N	\N	\N	\N
16245728	2427123	ar	\N	نجامينا	\N	\N	\N	\N	\N	\N
16245729	2427123	ar	\N	إنجامينا	\N	\N	\N	\N	\N	\N
16245730	2427123	ar	\N	فور لامي	\N	\N	\N	t	\N	\N
16245731	2427123	link	\N	https://ar.wikipedia.org/wiki/%D8%A7%D9%86%D8%AC%D9%85%D9%8A%D9%86%D8%A7	\N	\N	\N	\N	\N	\N
16245732	2427123	wkdt	\N	Q3659	\N	\N	\N	\N	\N	\N
16245737	2427123	\N	\N	Injamīnā	\N	\N	\N	\N	\N	\N
16245738	2427123	\N	\N	Inǧamīnā	\N	\N	\N	\N	\N	\N
16245739	2427123	de	\N	Indschamina	\N	\N	\N	\N	\N	\N
16245740	2427123	\N	\N	Niǧāmīnā	\N	\N	\N	\N	\N	\N
1593797	2440485	de	\N	Niamey	\N	\N	\N	\N	\N	\N
1593798	2440485	en	\N	Niamey	\N	\N	\N	\N	\N	\N
1593799	2440485	es	\N	Niamey	\N	\N	\N	\N	\N	\N
1593803	2440485	fr	\N	Niamey	\N	\N	\N	\N	\N	\N
1593816	2440485	zh	TW	尼亞美	\N	\N	\N	\N	\N	\N
1635508	2440485	ru	\N	Ниамей	\N	\N	\N	\N	\N	\N
1985494	2440485	ar	\N	نيامي	\N	\N	\N	\N	\N	\N
2920246	2440485	link	\N	https://en.wikipedia.org/wiki/Niamey	\N	\N	\N	\N	\N	\N
3051382	2440485	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D0%B8%D0%B0%D0%BC%D0%B5%D0%B9	\N	\N	\N	\N	\N	\N
7484085	2440485	iata	\N	NIM	\N	\N	\N	\N	\N	\N
8231391	2440485	zh	\N	尼亞美	\N	\N	\N	\N	\N	\N
15232190	2440485	wkdt	\N	Q3674	\N	\N	\N	\N	\N	\N
1149554	2460596	\N	\N	Bammaco	\N	\N	\N	\N	\N	\N
1149555	2460596	\N	\N	Bamaku	\N	\N	\N	\N	\N	\N
1149556	2460596	\N	\N	Bammako	\N	\N	\N	\N	\N	\N
1592843	2460596	de	\N	Bamako	\N	\N	\N	\N	\N	\N
1592844	2460596	en	\N	Bamako	\N	\N	\N	\N	\N	\N
1592845	2460596	es	\N	Bamako	\N	\N	\N	\N	\N	\N
1592847	2460596	ar	\N	باماكو	\N	\N	\N	\N	\N	\N
1592853	2460596	fr	\N	Bamako	\N	\N	\N	\N	\N	\N
1592867	2460596	ru	\N	Бамако	\N	\N	\N	\N	\N	\N
1634053	2460596	zh	TW	巴馬科	\N	\N	\N	\N	\N	\N
2919854	2460596	link	\N	https://en.wikipedia.org/wiki/Bamako	\N	\N	\N	\N	\N	\N
3051386	2460596	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D0%BC%D0%B0%D0%BA%D0%BE	\N	\N	\N	\N	\N	\N
4367997	2460596	\N	\N	Bamako	\N	\N	\N	\N	\N	\N
7486361	2460596	iata	\N	BKO	\N	\N	\N	\N	\N	\N
10782215	2460596	link	\N	http://id.loc.gov/authorities/names/n50077818	\N	\N	\N	\N	\N	\N
19254122	2460596	wkdt	\N	Q3703	\N	\N	\N	\N	\N	\N
1152529	2464470	\N	\N	Tunis-Ville	\N	\N	\N	\N	\N	\N
1152530	2464470	\N	\N	Tunes	\N	\N	\N	\N	\N	\N
1152531	2464470	\N	\N	Tunisi	\N	\N	\N	\N	\N	\N
1152532	2464470	es	\N	Tunez	\N	\N	\N	\N	\N	\N
1594366	2464470	de	\N	Tunis	\N	\N	\N	\N	\N	\N
1594367	2464470	en	\N	Tunis	\N	\N	\N	\N	\N	\N
1594368	2464470	es	\N	Túnez	t	\N	\N	\N	\N	\N
1594369	2464470	ar	\N	تونس	\N	\N	\N	\N	\N	\N
1594377	2464470	fr	\N	Tunis	\N	\N	\N	\N	\N	\N
1594390	2464470	ru	\N	Тунис	\N	\N	\N	\N	\N	\N
1594393	2464470	zh	\N	突尼斯	\N	\N	\N	\N	\N	\N
1897478	2464470	zh	\N	突尼斯市	\N	\N	\N	\N	\N	\N
2919953	2464470	link	\N	https://en.wikipedia.org/wiki/Tunis	\N	\N	\N	\N	\N	\N
7481651	2464470	iata	\N	TUN	\N	\N	\N	\N	\N	\N
1176394	2507480	fr	\N	Alger	t	t	\N	\N	\N	\N
1176395	2507480	es	\N	Argel	\N	\N	\N	\N	\N	\N
1176396	2507480	\N	\N	Algier	\N	\N	\N	\N	\N	\N
1176397	2507480	\N	\N	Al-jezair	\N	\N	\N	\N	\N	\N
1176398	2507480	\N	\N	Algeri	\N	\N	\N	\N	\N	\N
1176399	2507480	\N	\N	Al Jazair	\N	\N	\N	\N	\N	\N
1592201	2507480	de	\N	Algier	\N	\N	\N	\N	\N	\N
1592202	2507480	en	\N	Algiers	\N	\N	\N	\N	\N	\N
1592203	2507480	ar	\N	الجزائر	t	\N	\N	\N	\N	\N
1592222	2507480	ru	\N	Алжир	\N	\N	\N	\N	\N	\N
1592226	2507480	zh	TW	阿爾及爾	\N	\N	\N	\N	\N	\N
2920730	2507480	link	\N	https://en.wikipedia.org/wiki/Algiers	\N	\N	\N	\N	\N	\N
3051405	2507480	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%BB%D0%B6%D0%B8%D1%80_%28%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%29	\N	\N	\N	\N	\N	\N
7481971	2507480	iata	\N	ALG	\N	\N	\N	\N	\N	\N
8189962	2507480	zh	\N	阿爾及爾	\N	\N	\N	\N	\N	\N
10782168	2507480	link	\N	http://id.loc.gov/authorities/names/n79058668	\N	\N	\N	\N	\N	\N
16331856	2507480	ar	\N	الجزائر العاصمة	\N	\N	\N	\N	\N	\N
16331857	2507480	ar	\N	الجزائر (مدينة)	\N	\N	\N	\N	\N	\N
16331858	2507480	ar	\N	مدينة الجزائر	\N	\N	\N	\N	\N	\N
16331859	2507480	link	\N	https://ar.wikipedia.org/wiki/%D8%A7%D9%84%D8%AC%D8%B2%D8%A7%D8%A6%D8%B1_(%D9%85%D8%AF%D9%8A%D9%86%D8%A9)	\N	\N	\N	\N	\N	\N
19466885	2507480	wkdt	\N	Q3561	\N	\N	\N	\N	\N	\N
1592513	2538475	de	\N	Rabat	\N	\N	\N	\N	\N	\N
1592514	2538475	en	\N	Rabat	\N	\N	\N	\N	\N	\N
1592515	2538475	es	\N	Rabat	\N	t	\N	\N	\N	\N
1592516	2538475	ar	\N	رباط	\N	\N	\N	\N	\N	\N
1592523	2538475	fr	\N	Rabat	\N	\N	\N	\N	\N	\N
1592536	2538475	ru	\N	Рабат	\N	\N	\N	\N	\N	\N
1592540	2538475	zh	\N	拉巴特	\N	\N	\N	\N	\N	\N
1634011	2538475	ar	\N	الرباط	\N	\N	\N	\N	\N	\N
2947271	2538475	link	\N	https://en.wikipedia.org/wiki/Rabat	\N	\N	\N	\N	\N	\N
3051499	2538475	link	\N	https://ru.wikipedia.org/wiki/%D0%A0%D0%B0%D0%B1%D0%B0%D1%82	\N	\N	\N	\N	\N	\N
3255567	2538475	\N	\N	Rabat	\N	\N	\N	\N	\N	\N
7483259	2538475	iata	\N	RBA	\N	\N	\N	\N	\N	\N
20847913	2538475	\N	\N	ar-Ribāṭ	\N	\N	\N	\N	\N	\N
20847917	2538475	\N	\N	al-Rabāṭ	\N	\N	\N	\N	\N	\N
20847922	2538475	\N	\N	ar-Rabāṭ	\N	\N	\N	\N	\N	\N
20847928	2538475	\N	\N	al-Ribāṭ	\N	\N	\N	\N	\N	\N
1208024	2562305	\N	\N	La Valette	\N	\N	\N	\N	\N	\N
1208025	2562305	\N	\N	Valetta	\N	\N	\N	\N	\N	\N
1596268	2562305	de	\N	Valletta	\N	\N	\N	\N	\N	\N
1596269	2562305	en	\N	Valletta	t	\N	\N	\N	\N	\N
1596270	2562305	es	\N	Valletta	\N	\N	\N	\N	\N	\N
1596271	2562305	ar	\N	فاليتا	\N	\N	\N	\N	\N	\N
1596276	2562305	fr	\N	La Valette	\N	\N	\N	\N	\N	\N
1596293	2562305	ru	\N	Валлетта	t	\N	\N	\N	\N	\N
1633777	2562305	zh	CN	瓦莱塔	\N	\N	\N	\N	\N	\N
1895688	2562305	es	\N	La Valeta	\N	\N	\N	\N	\N	\N
2920400	2562305	link	\N	https://en.wikipedia.org/wiki/Valletta	\N	\N	\N	\N	\N	\N
3051509	2562305	link	\N	https://ru.wikipedia.org/wiki/%D0%92%D0%B0%D0%BB%D0%BB%D0%B5%D1%82%D1%82%D0%B0	\N	\N	\N	\N	\N	\N
4698701	2562305	\N	\N	Valletta	\N	\N	\N	\N	\N	\N
8193309	2562305	zh	\N	瓦莱塔	\N	\N	\N	\N	\N	\N
16453387	2562305	iata	\N	MLA	\N	\N	\N	\N	\N	\N
16453391	2562305	wkdt	\N	Q23800	\N	\N	\N	\N	\N	\N
1213372	2611396	\N	\N	Thorshavn	\N	\N	\N	\N	\N	\N
1213373	2611396	\N	\N	Havn	\N	\N	\N	\N	\N	\N
1596215	2611396	de	\N	Tórshavn	\N	\N	\N	\N	\N	\N
1596216	2611396	en	\N	Tórshavn	\N	\N	\N	\N	\N	\N
1596222	2611396	fr	\N	Tórshavn	\N	\N	\N	\N	\N	\N
1629986	2611396	es	\N	Tórshavn	\N	\N	\N	\N	\N	\N
1899689	2611396	ru	\N	Торсхавн	\N	\N	\N	\N	\N	\N
2947559	2611396	link	\N	https://en.wikipedia.org/wiki/T%C3%B3rshavn	\N	\N	\N	\N	\N	\N
3051527	2611396	link	\N	https://ru.wikipedia.org/wiki/%D0%A2%D0%BE%D1%80%D1%81%D1%85%D0%B0%D0%B2%D0%BD	\N	\N	\N	\N	\N	\N
3941214	2611396	\N	\N	Tórshavn	\N	\N	\N	\N	\N	\N
8195566	2611396	ar	\N	توشهافن	\N	\N	\N	\N	\N	\N
8195568	2611396	zh	\N	托爾斯港	\N	\N	\N	\N	\N	\N
17755739	2611396	wkdt	\N	Q10704	\N	\N	\N	\N	\N	\N
1216350	2618425	\N	\N	Kjobenhavn	\N	\N	\N	\N	\N	\N
1565745	2618425	es	\N	Copenhague	\N	\N	\N	\N	\N	\N
1593300	2618425	de	\N	Kopenhagen	\N	\N	\N	\N	\N	\N
1593301	2618425	en	\N	Copenhagen	\N	\N	\N	\N	\N	\N
1593303	2618425	ar	\N	كوبنهاغن	\N	\N	\N	\N	\N	\N
1593318	2618425	fr	\N	Copenhague	\N	\N	\N	\N	\N	\N
1593344	2618425	ru	\N	Копенгаген	\N	\N	\N	\N	\N	\N
1593350	2618425	zh	\N	哥本哈根	\N	\N	\N	\N	\N	\N
2919893	2618425	link	\N	https://en.wikipedia.org/wiki/Copenhagen	\N	\N	\N	\N	\N	\N
3051542	2618425	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%BE%D0%BF%D0%B5%D0%BD%D0%B3%D0%B0%D0%B3%D0%B5%D0%BD	\N	\N	\N	\N	\N	\N
6634011	2618425	iata	\N	CPH	\N	\N	\N	\N	\N	\N
7948218	2618425	\N	\N	Kobenhavn	\N	\N	\N	\N	\N	\N
15646128	2618425	wkdt	\N	Q1748	\N	\N	\N	\N	\N	\N
1565728	2643743	es	\N	Londres	\N	\N	\N	\N	\N	\N
1591343	2643743	de	\N	London	\N	\N	\N	\N	\N	\N
1591344	2643743	en	\N	London	t	\N	\N	\N	\N	\N
1591349	2643743	ar	\N	لندن	\N	\N	\N	\N	\N	\N
1591363	2643743	fr	\N	Londres	t	t	\N	\N	\N	\N
1591397	2643743	ru	\N	Лондон	\N	\N	\N	\N	\N	\N
1591412	2643743	zh	CN	伦敦	\N	\N	\N	\N	\N	\N
2080510	2643743	iata	\N	LON	\N	\N	\N	\N	\N	\N
2919903	2643743	link	\N	https://en.wikipedia.org/wiki/London	\N	\N	\N	\N	\N	\N
3173887	2643743	\N	\N	London	\N	\N	\N	\N	\N	\N
8185513	2643743	zh	\N	伦敦	\N	\N	\N	\N	\N	\N
10782258	2643743	link	\N	http://id.loc.gov/authorities/names/n79005665	\N	\N	\N	\N	\N	\N
15886483	2643743	wkdt	\N	Q84	\N	\N	\N	\N	\N	\N
16432734	2643743	zh	TW	倫敦	\N	\N	\N	\N	\N	\N
16432735	2643743	zh	\N	倫敦	t	\N	\N	\N	\N	\N
1612499	2654710	de	\N	Brighton	\N	\N	\N	\N	\N	\N
1612500	2654710	en	\N	Brighton	\N	\N	\N	\N	\N	\N
1612502	2654710	ar	\N	برايتون	\N	\N	\N	\N	\N	\N
1612504	2654710	fr	\N	Brighton	\N	\N	\N	\N	\N	\N
1612511	2654710	zh	CN	布赖顿	\N	\N	\N	\N	\N	\N
1639872	2654710	es	\N	Brighton	\N	\N	\N	\N	\N	\N
1901965	2654710	ru	\N	Брайтон	\N	\N	\N	\N	\N	\N
2952822	2654710	link	\N	https://en.wikipedia.org/wiki/Brighton	\N	\N	\N	\N	\N	\N
3051745	2654710	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D1%80%D0%B0%D0%B9%D1%82%D0%BE%D0%BD	\N	\N	\N	\N	\N	\N
3175481	2654710	\N	\N	Brighton	\N	\N	\N	\N	\N	\N
7486220	2654710	iata	\N	BSH	\N	\N	\N	\N	\N	\N
8203038	2654710	zh	\N	布赖顿	\N	\N	\N	\N	\N	\N
15555740	2654710	wkdt	\N	Q131491	\N	\N	\N	\N	\N	\N
1227415	2661552	es	\N	Berna	\N	\N	\N	\N	\N	\N
1227416	2661552	fr	\N	Berne	\N	\N	\N	\N	\N	\N
1595631	2661552	de	\N	Bundesstadt	\N	\N	\N	\N	\N	\N
1595632	2661552	en	\N	Berne	\N	\N	\N	\N	\N	\N
1595634	2661552	ar	\N	برن	\N	\N	\N	\N	\N	\N
1595665	2661552	ru	\N	Берн	\N	\N	\N	\N	\N	\N
1595672	2661552	zh	\N	伯尔尼	\N	\N	\N	\N	\N	\N
1633144	2661552	zh	\N	伯恩	\N	\N	\N	\N	\N	\N
2954238	2661552	link	\N	https://en.wikipedia.org/wiki/Bern	\N	\N	\N	\N	\N	\N
3052142	2661552	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B5%D1%80%D0%BD	\N	\N	\N	\N	\N	\N
3058729	2661552	de	\N	Bern	t	\N	\N	\N	\N	\N
7483401	2661552	iata	\N	BRN	\N	\N	\N	\N	\N	\N
8040243	2661552	post	\N	3000	\N	\N	\N	\N	\N	\N
8040244	2661552	post	\N	3004	\N	\N	\N	\N	\N	\N
8040245	2661552	post	\N	3005	\N	\N	\N	\N	\N	\N
8040246	2661552	post	\N	3006	\N	\N	\N	\N	\N	\N
8040247	2661552	post	\N	3007	\N	\N	\N	\N	\N	\N
8040248	2661552	post	\N	3008	\N	\N	\N	\N	\N	\N
8040249	2661552	post	\N	3010	\N	\N	\N	\N	\N	\N
8040250	2661552	post	\N	3011	\N	\N	\N	\N	\N	\N
8040251	2661552	post	\N	3012	\N	\N	\N	\N	\N	\N
8040252	2661552	post	\N	3013	\N	\N	\N	\N	\N	\N
8040253	2661552	post	\N	3014	\N	\N	\N	\N	\N	\N
8040254	2661552	post	\N	3015	\N	\N	\N	\N	\N	\N
8040255	2661552	post	\N	3018	\N	\N	\N	\N	\N	\N
8040256	2661552	post	\N	3019	\N	\N	\N	\N	\N	\N
8040257	2661552	post	\N	3020	\N	\N	\N	\N	\N	\N
8040258	2661552	post	\N	3027	\N	\N	\N	\N	\N	\N
8490409	2661552	en	\N	Bern	t	t	\N	\N	\N	\N
16432736	2661552	zh	TW	伯恩	\N	\N	\N	\N	\N	\N
1229871	2673730	\N	\N	Tukholma	\N	\N	\N	\N	\N	\N
1565775	2673730	es	\N	Estocolmo	\N	\N	\N	\N	\N	\N
1592985	2673730	de	\N	Stockholm	\N	\N	\N	\N	\N	\N
1592986	2673730	en	\N	Stockholm	\N	\N	\N	\N	\N	\N
1592987	2673730	ar	\N	ستوكهولم	\N	\N	\N	\N	\N	\N
1593002	2673730	fr	\N	Stockholm	\N	\N	\N	\N	\N	\N
1593026	2673730	ru	\N	Стокгольм	\N	\N	\N	\N	\N	\N
1593035	2673730	zh	CN	斯德哥尔摩	\N	\N	\N	\N	\N	\N
2080508	2673730	iata	\N	STO	\N	\N	\N	\N	\N	\N
2954364	2673730	link	\N	https://en.wikipedia.org/wiki/Stockholm	\N	\N	\N	\N	\N	\N
3052175	2673730	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D1%82%D0%BE%D0%BA%D0%B3%D0%BE%D0%BB%D1%8C%D0%BC	\N	\N	\N	\N	\N	\N
8697234	2673730	zh	\N	斯德哥尔摩	\N	\N	\N	\N	\N	\N
14992266	2673730	wkdt	\N	Q1754	\N	\N	\N	\N	\N	\N
17312463	2673730	zh	TW	斯德哥爾摩	\N	\N	\N	\N	\N	\N
1596446	2729907	de	\N	Longyearbyen	t	\N	\N	\N	\N	\N
1596447	2729907	en	\N	Longyearbyen	t	\N	\N	\N	\N	\N
1596448	2729907	es	\N	Longyearbyen	\N	\N	\N	\N	\N	\N
1596450	2729907	fr	\N	Longyearbyen	t	\N	\N	\N	\N	\N
2954715	2729907	link	\N	https://en.wikipedia.org/wiki/Longyearbyen	\N	\N	\N	\N	\N	\N
3052200	2729907	link	\N	https://ru.wikipedia.org/wiki/%D0%9B%D0%BE%D0%BD%D0%B3%D1%8C%D0%B8%D1%80	\N	\N	\N	\N	\N	\N
7486713	2729907	iata	\N	LYR	\N	\N	\N	\N	\N	\N
8201452	2729907	ar	\N	لونغياربين	\N	\N	\N	\N	\N	\N
8201465	2729907	ru	\N	Лонгйир	\N	\N	\N	\N	\N	\N
8201466	2729907	zh	\N	朗伊爾城	\N	\N	\N	\N	\N	\N
16489982	2729907	ar	\N	لونقييربين	t	\N	\N	\N	\N	\N
1243694	2735943	\N	\N	Oporto	\N	\N	\N	\N	\N	\N
1983499	2735943	es	\N	Oporto	\N	\N	\N	\N	\N	\N
1983500	2735943	en	\N	Porto	\N	\N	\N	\N	\N	\N
1983501	2735943	de	\N	Porto	\N	\N	\N	\N	\N	\N
1983502	2735943	fr	\N	Porto	\N	\N	\N	\N	\N	\N
1983503	2735943	ar	\N	بورتو	\N	\N	\N	\N	\N	\N
1983529	2735943	ru	\N	Порту	\N	\N	\N	\N	\N	\N
1983533	2735943	zh	TW	波圖	\N	\N	\N	\N	\N	\N
3052206	2735943	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D1%80%D1%82%D1%83	\N	\N	\N	\N	\N	\N
4122776	2735943	\N	\N	Porto	\N	\N	\N	\N	\N	\N
6634059	2735943	iata	\N	OPO	\N	\N	\N	\N	\N	\N
13633886	2735943	link	\N	https://en.wikipedia.org/wiki/Porto	\N	\N	\N	\N	\N	\N
1607884	2756253	de	\N	Eindhoven	\N	\N	\N	\N	\N	\N
1607885	2756253	en	\N	Eindhoven	\N	\N	\N	\N	\N	\N
1607889	2756253	fr	\N	Eindhoven	\N	\N	\N	\N	\N	\N
1631135	2756253	es	\N	Eindhoven	\N	\N	\N	\N	\N	\N
1902723	2756253	ru	\N	Эйндховен	\N	\N	\N	\N	\N	\N
5707546	2756253	link	\N	https://en.wikipedia.org/wiki/Eindhoven	\N	\N	\N	\N	\N	\N
7484135	2756253	iata	\N	EIN	\N	\N	\N	\N	\N	\N
8197673	2756253	ar	\N	آيندهوفن	\N	\N	\N	\N	\N	\N
8197680	2756253	zh	\N	埃因霍温	\N	\N	\N	\N	\N	\N
13441082	2756253	post	\N	5611	\N	\N	\N	\N	\N	\N
13441083	2756253	post	\N	5612	\N	\N	\N	\N	\N	\N
13441084	2756253	post	\N	5613	\N	\N	\N	\N	\N	\N
13441085	2756253	post	\N	5614	\N	\N	\N	\N	\N	\N
13441086	2756253	post	\N	5615	\N	\N	\N	\N	\N	\N
13441087	2756253	post	\N	5616	\N	\N	\N	\N	\N	\N
13441088	2756253	post	\N	5617	\N	\N	\N	\N	\N	\N
13441089	2756253	post	\N	5621	\N	\N	\N	\N	\N	\N
13441090	2756253	post	\N	5622	\N	\N	\N	\N	\N	\N
13441091	2756253	post	\N	5623	\N	\N	\N	\N	\N	\N
13441092	2756253	post	\N	5624	\N	\N	\N	\N	\N	\N
13441093	2756253	post	\N	5625	\N	\N	\N	\N	\N	\N
13441094	2756253	post	\N	5626	\N	\N	\N	\N	\N	\N
13441095	2756253	post	\N	5627	\N	\N	\N	\N	\N	\N
13441096	2756253	post	\N	5628	\N	\N	\N	\N	\N	\N
13441097	2756253	post	\N	5629	\N	\N	\N	\N	\N	\N
13441098	2756253	post	\N	5631	\N	\N	\N	\N	\N	\N
13441099	2756253	post	\N	5632	\N	\N	\N	\N	\N	\N
13441100	2756253	post	\N	5633	\N	\N	\N	\N	\N	\N
13441101	2756253	post	\N	5641	\N	\N	\N	\N	\N	\N
13441102	2756253	post	\N	5642	\N	\N	\N	\N	\N	\N
13441103	2756253	post	\N	5643	\N	\N	\N	\N	\N	\N
13441104	2756253	post	\N	5644	\N	\N	\N	\N	\N	\N
13441105	2756253	post	\N	5645	\N	\N	\N	\N	\N	\N
13441106	2756253	post	\N	5646	\N	\N	\N	\N	\N	\N
13441107	2756253	post	\N	5647	\N	\N	\N	\N	\N	\N
13441108	2756253	post	\N	5651	\N	\N	\N	\N	\N	\N
13441109	2756253	post	\N	5652	\N	\N	\N	\N	\N	\N
13441110	2756253	post	\N	5653	\N	\N	\N	\N	\N	\N
13441111	2756253	post	\N	5654	\N	\N	\N	\N	\N	\N
13441112	2756253	post	\N	5655	\N	\N	\N	\N	\N	\N
13441113	2756253	post	\N	5656	\N	\N	\N	\N	\N	\N
13441114	2756253	post	\N	5657	\N	\N	\N	\N	\N	\N
13441115	2756253	post	\N	5658	\N	\N	\N	\N	\N	\N
15340983	2756253	wkdt	\N	Q33434749	\N	\N	\N	\N	\N	\N
1593902	2759794	en	\N	Amsterdam	\N	\N	\N	\N	\N	\N
1593905	2759794	ar	\N	أمستردام	\N	\N	\N	\N	\N	\N
1593915	2759794	\N	\N	Amstardām	\N	\N	\N	\N	\N	\N
1593917	2759794	fr	\N	Amsterdam	\N	\N	\N	\N	\N	\N
1593942	2759794	ru	\N	Амстердам	\N	\N	\N	\N	\N	\N
1593946	2759794	\N	\N	Âmesterdâm	\N	\N	\N	\N	\N	\N
1593952	2759794	zh	\N	阿姆斯特丹	\N	\N	\N	\N	\N	\N
1619154	2759794	es	\N	Ámsterdam	t	\N	\N	\N	\N	\N
1978504	2759794	\N	\N	Āmǔsītèdān	\N	\N	\N	\N	\N	\N
2920015	2759794	link	\N	https://en.wikipedia.org/wiki/Amsterdam	\N	\N	\N	\N	\N	\N
6633982	2759794	iata	\N	AMS	\N	\N	\N	\N	\N	\N
7139711	2759794	link	\N	https://en.wikipedia.org/wiki/Government_of_Amsterdam	\N	\N	\N	\N	\N	\N
13441834	2759794	post	\N	1011	\N	\N	\N	\N	\N	\N
13441835	2759794	post	\N	1012	\N	\N	\N	\N	\N	\N
13441836	2759794	post	\N	1013	\N	\N	\N	\N	\N	\N
13441837	2759794	post	\N	1014	\N	\N	\N	\N	\N	\N
13441838	2759794	post	\N	1015	\N	\N	\N	\N	\N	\N
13441839	2759794	post	\N	1016	\N	\N	\N	\N	\N	\N
13441840	2759794	post	\N	1017	\N	\N	\N	\N	\N	\N
13441841	2759794	post	\N	1018	\N	\N	\N	\N	\N	\N
13441842	2759794	post	\N	1019	\N	\N	\N	\N	\N	\N
13441843	2759794	post	\N	1021	\N	\N	\N	\N	\N	\N
13441844	2759794	post	\N	1022	\N	\N	\N	\N	\N	\N
13441845	2759794	post	\N	1023	\N	\N	\N	\N	\N	\N
13441846	2759794	post	\N	1024	\N	\N	\N	\N	\N	\N
13441847	2759794	post	\N	1025	\N	\N	\N	\N	\N	\N
13441848	2759794	post	\N	1026	\N	\N	\N	\N	\N	\N
13441849	2759794	post	\N	1027	\N	\N	\N	\N	\N	\N
13441850	2759794	post	\N	1028	\N	\N	\N	\N	\N	\N
13441851	2759794	post	\N	1031	\N	\N	\N	\N	\N	\N
13441852	2759794	post	\N	1032	\N	\N	\N	\N	\N	\N
13441853	2759794	post	\N	1033	\N	\N	\N	\N	\N	\N
13441854	2759794	post	\N	1034	\N	\N	\N	\N	\N	\N
13441855	2759794	post	\N	1035	\N	\N	\N	\N	\N	\N
13441856	2759794	post	\N	1036	\N	\N	\N	\N	\N	\N
13441857	2759794	post	\N	1037	\N	\N	\N	\N	\N	\N
13441858	2759794	post	\N	1041	\N	\N	\N	\N	\N	\N
13441859	2759794	post	\N	1042	\N	\N	\N	\N	\N	\N
13441860	2759794	post	\N	1043	\N	\N	\N	\N	\N	\N
13441861	2759794	post	\N	1044	\N	\N	\N	\N	\N	\N
13441862	2759794	post	\N	1045	\N	\N	\N	\N	\N	\N
13441863	2759794	post	\N	1046	\N	\N	\N	\N	\N	\N
13441864	2759794	post	\N	1047	\N	\N	\N	\N	\N	\N
13441865	2759794	post	\N	1051	\N	\N	\N	\N	\N	\N
13441866	2759794	post	\N	1052	\N	\N	\N	\N	\N	\N
13441867	2759794	post	\N	1053	\N	\N	\N	\N	\N	\N
13441868	2759794	post	\N	1054	\N	\N	\N	\N	\N	\N
13441869	2759794	post	\N	1055	\N	\N	\N	\N	\N	\N
13441870	2759794	post	\N	1056	\N	\N	\N	\N	\N	\N
13441871	2759794	post	\N	1057	\N	\N	\N	\N	\N	\N
13441872	2759794	post	\N	1058	\N	\N	\N	\N	\N	\N
13441873	2759794	post	\N	1059	\N	\N	\N	\N	\N	\N
13441874	2759794	post	\N	1060	\N	\N	\N	\N	\N	\N
13441875	2759794	post	\N	1061	\N	\N	\N	\N	\N	\N
13441876	2759794	post	\N	1062	\N	\N	\N	\N	\N	\N
13441877	2759794	post	\N	1063	\N	\N	\N	\N	\N	\N
13441878	2759794	post	\N	1064	\N	\N	\N	\N	\N	\N
13441879	2759794	post	\N	1065	\N	\N	\N	\N	\N	\N
13441880	2759794	post	\N	1066	\N	\N	\N	\N	\N	\N
13441881	2759794	post	\N	1067	\N	\N	\N	\N	\N	\N
13441882	2759794	post	\N	1068	\N	\N	\N	\N	\N	\N
13441883	2759794	post	\N	1069	\N	\N	\N	\N	\N	\N
13441884	2759794	post	\N	1071	\N	\N	\N	\N	\N	\N
13441885	2759794	post	\N	1072	\N	\N	\N	\N	\N	\N
13441886	2759794	post	\N	1073	\N	\N	\N	\N	\N	\N
13441887	2759794	post	\N	1074	\N	\N	\N	\N	\N	\N
13441888	2759794	post	\N	1075	\N	\N	\N	\N	\N	\N
13441889	2759794	post	\N	1076	\N	\N	\N	\N	\N	\N
13441890	2759794	post	\N	1077	\N	\N	\N	\N	\N	\N
13441891	2759794	post	\N	1078	\N	\N	\N	\N	\N	\N
13441892	2759794	post	\N	1079	\N	\N	\N	\N	\N	\N
13441893	2759794	post	\N	1081	\N	\N	\N	\N	\N	\N
13441894	2759794	post	\N	1082	\N	\N	\N	\N	\N	\N
13441895	2759794	post	\N	1083	\N	\N	\N	\N	\N	\N
13441896	2759794	post	\N	1086	\N	\N	\N	\N	\N	\N
13441897	2759794	post	\N	1087	\N	\N	\N	\N	\N	\N
13441898	2759794	post	\N	1091	\N	\N	\N	\N	\N	\N
13441899	2759794	post	\N	1092	\N	\N	\N	\N	\N	\N
13441900	2759794	post	\N	1093	\N	\N	\N	\N	\N	\N
13441901	2759794	post	\N	1094	\N	\N	\N	\N	\N	\N
13441902	2759794	post	\N	1095	\N	\N	\N	\N	\N	\N
13441903	2759794	post	\N	1096	\N	\N	\N	\N	\N	\N
13441904	2759794	post	\N	1097	\N	\N	\N	\N	\N	\N
13441905	2759794	post	\N	1098	\N	\N	\N	\N	\N	\N
13441906	2759794	post	\N	1101	\N	\N	\N	\N	\N	\N
13441907	2759794	post	\N	1102	\N	\N	\N	\N	\N	\N
13441908	2759794	post	\N	1103	\N	\N	\N	\N	\N	\N
13441909	2759794	post	\N	1104	\N	\N	\N	\N	\N	\N
13441910	2759794	post	\N	1105	\N	\N	\N	\N	\N	\N
13441911	2759794	post	\N	1106	\N	\N	\N	\N	\N	\N
13441912	2759794	post	\N	1107	\N	\N	\N	\N	\N	\N
13441913	2759794	post	\N	1108	\N	\N	\N	\N	\N	\N
13441914	2759794	post	\N	1109	\N	\N	\N	\N	\N	\N
17312490	2759794	zh	TW	阿姆斯特丹	\N	\N	\N	\N	\N	\N
17458770	2759794	de	\N	Amsterdam	\N	\N	\N	\N	\N	\N
1248615	2761369	de	\N	Wien	t	\N	\N	\N	\N	\N
1248618	2761369	fr	\N	Vienne	\N	\N	\N	\N	\N	\N
1565748	2761369	es	\N	Viena	t	\N	\N	\N	\N	\N
1649373	2761369	en	\N	Vienna	\N	\N	\N	\N	\N	\N
2256523	2761369	ru	\N	Вена	\N	\N	\N	\N	\N	\N
6634014	2761369	iata	\N	VIE	\N	\N	\N	\N	\N	\N
7824843	2761369	link	\N	https://en.wikipedia.org/wiki/Vienna	\N	\N	\N	\N	\N	\N
10782308	2761369	link	\N	http://id.loc.gov/authorities/names/n79018895	\N	\N	\N	\N	\N	\N
10929362	2761369	ar	\N	فيينا	\N	\N	\N	\N	\N	\N
16387267	2761369	post	\N	1010	\N	\N	\N	\N	\N	\N
16387268	2761369	post	\N	1020	\N	\N	\N	\N	\N	\N
16387269	2761369	post	\N	1030	\N	\N	\N	\N	\N	\N
16387270	2761369	post	\N	1040	\N	\N	\N	\N	\N	\N
16387271	2761369	post	\N	1050	\N	\N	\N	\N	\N	\N
16387272	2761369	post	\N	1060	\N	\N	\N	\N	\N	\N
16387273	2761369	post	\N	1070	\N	\N	\N	\N	\N	\N
16387274	2761369	post	\N	1080	\N	\N	\N	\N	\N	\N
16387275	2761369	post	\N	1090	\N	\N	\N	\N	\N	\N
16387276	2761369	post	\N	1100	\N	\N	\N	\N	\N	\N
16387277	2761369	post	\N	1110	\N	\N	\N	\N	\N	\N
16387278	2761369	post	\N	1120	\N	\N	\N	\N	\N	\N
16387279	2761369	post	\N	1130	\N	\N	\N	\N	\N	\N
16387280	2761369	post	\N	1140	\N	\N	\N	\N	\N	\N
16387281	2761369	post	\N	1150	\N	\N	\N	\N	\N	\N
16387282	2761369	post	\N	1160	\N	\N	\N	\N	\N	\N
16387283	2761369	post	\N	1170	\N	\N	\N	\N	\N	\N
16387284	2761369	post	\N	1180	\N	\N	\N	\N	\N	\N
16387285	2761369	post	\N	1190	\N	\N	\N	\N	\N	\N
16387286	2761369	post	\N	1200	\N	\N	\N	\N	\N	\N
16387287	2761369	post	\N	1210	\N	\N	\N	\N	\N	\N
16387288	2761369	post	\N	1220	\N	\N	\N	\N	\N	\N
16387289	2761369	post	\N	1230	\N	\N	\N	\N	\N	\N
17312439	2761369	zh	\N	維也納	\N	\N	\N	\N	\N	\N
17418859	2761369	wkdt	\N	Q1741	\N	\N	\N	\N	\N	\N
20347862	2761369	ru	\N	Відень	\N	\N	\N	\N	\N	\N
1260587	2800866	fr	\N	Bruxelles	t	\N	\N	\N	\N	\N
1565733	2800866	es	\N	Bruselas	\N	\N	\N	\N	\N	\N
1593466	2800866	de	\N	Brüssel	\N	\N	\N	\N	\N	\N
1593467	2800866	en	\N	Brussels	t	t	\N	\N	\N	\N
1593469	2800866	ar	\N	بروكسل	\N	\N	\N	\N	\N	\N
1593507	2800866	ru	\N	Брюссель	\N	\N	\N	\N	\N	\N
1593515	2800866	zh	CN	布鲁塞尔	\N	\N	\N	\N	\N	\N
2427161	2800866	post	\N	1000	\N	\N	\N	\N	\N	\N
2920116	2800866	link	\N	https://en.wikipedia.org/wiki/Brussels	\N	\N	\N	\N	\N	\N
3052817	2800866	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D1%80%D1%8E%D1%81%D1%81%D0%B5%D0%BB%D1%8C	\N	\N	\N	\N	\N	\N
6634017	2800866	iata	\N	BRU	\N	\N	\N	\N	\N	\N
7169335	2800866	link	\N	https://en.wikipedia.org/wiki/City_of_Brussels	\N	\N	\N	\N	\N	\N
11284782	2800866	en	\N	City of Brussels	\N	\N	\N	\N	\N	\N
16933001	2800866	zh	\N	布鲁塞尔	\N	\N	\N	\N	\N	\N
17312453	2800866	zh	TW	布魯塞爾	\N	\N	\N	\N	\N	\N
17312454	2800866	zh	TW	比律悉	\N	\N	\N	t	\N	\N
16708738	2818014	de	\N	Utting am Ammersee	\N	\N	\N	\N	\N	\N
16708739	2818014	de	\N	Utting	\N	\N	\N	\N	\N	\N
1619986	2879139	de	\N	Leipzig	\N	\N	\N	\N	\N	\N
1619987	2879139	en	\N	Leipzig	\N	\N	\N	\N	\N	\N
1619988	2879139	es	\N	Leipzig	\N	\N	\N	\N	\N	\N
1620001	2879139	fr	\N	Leipzig	\N	\N	\N	\N	\N	\N
1620021	2879139	ru	\N	Лейпциг	\N	\N	\N	\N	\N	\N
1620026	2879139	zh	CN	莱比锡	\N	\N	\N	\N	\N	\N
1633136	2879139	ar	\N	لايبزيغ	\N	\N	\N	\N	\N	\N
1960580	2879139	\N	\N	Lipsk	\N	\N	\N	\N	\N	\N
8065486	2879139	iata	\N	LEJ	\N	\N	\N	\N	\N	\N
8185373	2879139	zh	\N	莱比锡	\N	\N	\N	\N	\N	\N
10782256	2879139	link	\N	http://id.loc.gov/authorities/names/n79125883	\N	\N	\N	\N	\N	\N
16241587	2879139	link	\N	https://en.wikipedia.org/wiki/Leipzig	\N	\N	\N	\N	\N	\N
16712325	2879139	post	\N	04303	\N	\N	\N	\N	\N	\N
17206991	2879139	post	\N	04135	\N	\N	\N	\N	\N	\N
1565741	2950159	es	\N	Berlín	\N	\N	\N	\N	\N	\N
1591698	2950159	de	\N	Berlin	t	\N	\N	\N	\N	\N
1591699	2950159	en	\N	Berlin	\N	\N	\N	\N	\N	\N
1591704	2950159	ar	\N	برلين	\N	\N	\N	\N	\N	\N
1591722	2950159	fr	\N	Berlin	\N	\N	\N	\N	\N	\N
1591753	2950159	ru	\N	Берлин	\N	\N	\N	\N	\N	\N
1591767	2950159	zh	\N	柏林	\N	\N	\N	\N	\N	\N
2080514	2950159	iata	\N	BER	\N	\N	\N	\N	\N	\N
2960872	2950159	link	\N	https://en.wikipedia.org/wiki/Berlin	\N	\N	\N	\N	\N	\N
3054480	2950159	link	\N	https://uk.wikipedia.org/wiki/%D0%91%D0%B5%D1%80%D0%BB%D1%96%D0%BD	\N	\N	\N	\N	\N	\N
11948234	2950159	post	\N	10967	\N	\N	\N	\N	\N	\N
16711577	2950159	post	\N	13347	\N	\N	\N	\N	\N	\N
17312472	2950159	zh	TW	柏林	\N	\N	\N	\N	\N	\N
19262601	2950159	wkdt	\N	Q64	\N	\N	\N	\N	\N	\N
1271383	2960316	\N	\N	Letzeburg	\N	\N	\N	\N	\N	\N
1271384	2960316	de	\N	Luxemburg	\N	\N	\N	\N	\N	\N
1565739	2960316	es	\N	Luxemburgo	\N	\N	\N	\N	\N	\N
1895865	2960316	es	\N	Ciudad de Luxemburgo	\N	\N	\N	\N	\N	\N
1895866	2960316	fr	\N	Luxembourg	t	t	\N	\N	\N	\N
1895867	2960316	en	\N	Luxembourg	t	\N	\N	\N	\N	\N
1895870	2960316	ar	\N	لوكسمبورغ	\N	\N	\N	\N	\N	\N
1895897	2960316	ru	\N	Люксембург	t	\N	\N	\N	\N	\N
1960589	2960316	\N	\N	Lucilinburhuc	\N	\N	\N	\N	\N	\N
2919906	2960316	link	\N	https://en.wikipedia.org/wiki/Luxembourg_%28city%29	\N	\N	\N	\N	\N	\N
3054605	2960316	link	\N	https://ru.wikipedia.org/wiki/%D0%9B%D1%8E%D0%BA%D1%81%D0%B5%D0%BC%D0%B1%D1%83%D1%80%D0%B3_%28%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%29	\N	\N	\N	\N	\N	\N
4219517	2960316	\N	\N	Luxembourg	\N	\N	\N	\N	\N	\N
6127809	2960316	\N	\N	Luxemburg	\N	\N	\N	\N	\N	\N
7483133	2960316	iata	\N	LUX	\N	\N	\N	\N	\N	\N
8490739	2960316	fr	\N	Ville de Luxembourg	\N	\N	\N	\N	\N	\N
8490740	2960316	de	\N	Stadt Luxemburg	\N	\N	\N	\N	\N	\N
8699852	2960316	zh	\N	盧森堡市	\N	\N	\N	\N	\N	\N
13387001	2960316	post	\N	L-1111	\N	\N	\N	\N	\N	\N
13387002	2960316	post	\N	L-1112	\N	\N	\N	\N	\N	\N
13387003	2960316	post	\N	L-1113	\N	\N	\N	\N	\N	\N
13387004	2960316	post	\N	L-1114	\N	\N	\N	\N	\N	\N
13387005	2960316	post	\N	L-1115	\N	\N	\N	\N	\N	\N
13387006	2960316	post	\N	L-1116	\N	\N	\N	\N	\N	\N
13387007	2960316	post	\N	L-1117	\N	\N	\N	\N	\N	\N
13387008	2960316	post	\N	L-1118	\N	\N	\N	\N	\N	\N
13387009	2960316	post	\N	L-1119	\N	\N	\N	\N	\N	\N
13387010	2960316	post	\N	L-1120	\N	\N	\N	\N	\N	\N
13387011	2960316	post	\N	L-1121	\N	\N	\N	\N	\N	\N
13387012	2960316	post	\N	L-1122	\N	\N	\N	\N	\N	\N
13387013	2960316	post	\N	L-1123	\N	\N	\N	\N	\N	\N
13387014	2960316	post	\N	L-1124	\N	\N	\N	\N	\N	\N
13387015	2960316	post	\N	L-1125	\N	\N	\N	\N	\N	\N
13387016	2960316	post	\N	L-1126	\N	\N	\N	\N	\N	\N
13387017	2960316	post	\N	L-1127	\N	\N	\N	\N	\N	\N
13387018	2960316	post	\N	L-1128	\N	\N	\N	\N	\N	\N
13387019	2960316	post	\N	L-1129	\N	\N	\N	\N	\N	\N
13387020	2960316	post	\N	L-1130	\N	\N	\N	\N	\N	\N
13387021	2960316	post	\N	L-1131	\N	\N	\N	\N	\N	\N
13387022	2960316	post	\N	L-1132	\N	\N	\N	\N	\N	\N
13387023	2960316	post	\N	L-1133	\N	\N	\N	\N	\N	\N
13387024	2960316	post	\N	L-1134	\N	\N	\N	\N	\N	\N
13387025	2960316	post	\N	L-1135	\N	\N	\N	\N	\N	\N
13387026	2960316	post	\N	L-1136	\N	\N	\N	\N	\N	\N
13387027	2960316	post	\N	L-1138	\N	\N	\N	\N	\N	\N
13387028	2960316	post	\N	L-1139	\N	\N	\N	\N	\N	\N
13387029	2960316	post	\N	L-1140	\N	\N	\N	\N	\N	\N
13387030	2960316	post	\N	L-1141	\N	\N	\N	\N	\N	\N
13387031	2960316	post	\N	L-1142	\N	\N	\N	\N	\N	\N
13387032	2960316	post	\N	L-1143	\N	\N	\N	\N	\N	\N
13387033	2960316	post	\N	L-1144	\N	\N	\N	\N	\N	\N
13387034	2960316	post	\N	L-1145	\N	\N	\N	\N	\N	\N
13387035	2960316	post	\N	L-1146	\N	\N	\N	\N	\N	\N
13387036	2960316	post	\N	L-1147	\N	\N	\N	\N	\N	\N
13387037	2960316	post	\N	L-1148	\N	\N	\N	\N	\N	\N
13387038	2960316	post	\N	L-1149	\N	\N	\N	\N	\N	\N
13387039	2960316	post	\N	L-1150	\N	\N	\N	\N	\N	\N
13387040	2960316	post	\N	L-1151	\N	\N	\N	\N	\N	\N
13387041	2960316	post	\N	L-1152	\N	\N	\N	\N	\N	\N
13387042	2960316	post	\N	L-1159	\N	\N	\N	\N	\N	\N
13387043	2960316	post	\N	L-1160	\N	\N	\N	\N	\N	\N
13387044	2960316	post	\N	L-1161	\N	\N	\N	\N	\N	\N
13387045	2960316	post	\N	L-1208	\N	\N	\N	\N	\N	\N
13387046	2960316	post	\N	L-1210	\N	\N	\N	\N	\N	\N
13387047	2960316	post	\N	L-1211	\N	\N	\N	\N	\N	\N
13387048	2960316	post	\N	L-1212	\N	\N	\N	\N	\N	\N
13387049	2960316	post	\N	L-1213	\N	\N	\N	\N	\N	\N
13387050	2960316	post	\N	L-1214	\N	\N	\N	\N	\N	\N
13387051	2960316	post	\N	L-1215	\N	\N	\N	\N	\N	\N
13387052	2960316	post	\N	L-1217	\N	\N	\N	\N	\N	\N
13387053	2960316	post	\N	L-1218	\N	\N	\N	\N	\N	\N
13387054	2960316	post	\N	L-1219	\N	\N	\N	\N	\N	\N
13387055	2960316	post	\N	L-1220	\N	\N	\N	\N	\N	\N
13387056	2960316	post	\N	L-1221	\N	\N	\N	\N	\N	\N
13387057	2960316	post	\N	L-1222	\N	\N	\N	\N	\N	\N
13387058	2960316	post	\N	L-1224	\N	\N	\N	\N	\N	\N
13387059	2960316	post	\N	L-1225	\N	\N	\N	\N	\N	\N
13387060	2960316	post	\N	L-1226	\N	\N	\N	\N	\N	\N
13387061	2960316	post	\N	L-1227	\N	\N	\N	\N	\N	\N
13387062	2960316	post	\N	L-1229	\N	\N	\N	\N	\N	\N
13387063	2960316	post	\N	L-1230	\N	\N	\N	\N	\N	\N
13387064	2960316	post	\N	L-1233	\N	\N	\N	\N	\N	\N
13387065	2960316	post	\N	L-1234	\N	\N	\N	\N	\N	\N
13387066	2960316	post	\N	L-1235	\N	\N	\N	\N	\N	\N
13387067	2960316	post	\N	L-1236	\N	\N	\N	\N	\N	\N
13387068	2960316	post	\N	L-1237	\N	\N	\N	\N	\N	\N
13387069	2960316	post	\N	L-1238	\N	\N	\N	\N	\N	\N
13387070	2960316	post	\N	L-1240	\N	\N	\N	\N	\N	\N
13387071	2960316	post	\N	L-1241	\N	\N	\N	\N	\N	\N
13387072	2960316	post	\N	L-1242	\N	\N	\N	\N	\N	\N
13387073	2960316	post	\N	L-1243	\N	\N	\N	\N	\N	\N
13387074	2960316	post	\N	L-1244	\N	\N	\N	\N	\N	\N
13387075	2960316	post	\N	L-1246	\N	\N	\N	\N	\N	\N
13387076	2960316	post	\N	L-1247	\N	\N	\N	\N	\N	\N
13387077	2960316	post	\N	L-1248	\N	\N	\N	\N	\N	\N
13387078	2960316	post	\N	L-1249	\N	\N	\N	\N	\N	\N
13387079	2960316	post	\N	L-1250	\N	\N	\N	\N	\N	\N
13387080	2960316	post	\N	L-1251	\N	\N	\N	\N	\N	\N
13387081	2960316	post	\N	L-1252	\N	\N	\N	\N	\N	\N
13387082	2960316	post	\N	L-1253	\N	\N	\N	\N	\N	\N
13387083	2960316	post	\N	L-1254	\N	\N	\N	\N	\N	\N
13387084	2960316	post	\N	L-1255	\N	\N	\N	\N	\N	\N
13387085	2960316	post	\N	L-1256	\N	\N	\N	\N	\N	\N
13387086	2960316	post	\N	L-1257	\N	\N	\N	\N	\N	\N
13387087	2960316	post	\N	L-1258	\N	\N	\N	\N	\N	\N
13387088	2960316	post	\N	L-1260	\N	\N	\N	\N	\N	\N
13387089	2960316	post	\N	L-1261	\N	\N	\N	\N	\N	\N
13387090	2960316	post	\N	L-1262	\N	\N	\N	\N	\N	\N
13387091	2960316	post	\N	L-1263	\N	\N	\N	\N	\N	\N
13387092	2960316	post	\N	L-1264	\N	\N	\N	\N	\N	\N
13387093	2960316	post	\N	L-1265	\N	\N	\N	\N	\N	\N
13387094	2960316	post	\N	L-1266	\N	\N	\N	\N	\N	\N
13387095	2960316	post	\N	L-1267	\N	\N	\N	\N	\N	\N
13387096	2960316	post	\N	L-1268	\N	\N	\N	\N	\N	\N
13387097	2960316	post	\N	L-1269	\N	\N	\N	\N	\N	\N
13387098	2960316	post	\N	L-1270	\N	\N	\N	\N	\N	\N
13387099	2960316	post	\N	L-1271	\N	\N	\N	\N	\N	\N
13387100	2960316	post	\N	L-1272	\N	\N	\N	\N	\N	\N
13387101	2960316	post	\N	L-1273	\N	\N	\N	\N	\N	\N
13387102	2960316	post	\N	L-1275	\N	\N	\N	\N	\N	\N
13387103	2960316	post	\N	L-1277	\N	\N	\N	\N	\N	\N
13387104	2960316	post	\N	L-1278	\N	\N	\N	\N	\N	\N
13387105	2960316	post	\N	L-1279	\N	\N	\N	\N	\N	\N
13387106	2960316	post	\N	L-1280	\N	\N	\N	\N	\N	\N
13387107	2960316	post	\N	L-1281	\N	\N	\N	\N	\N	\N
13387108	2960316	post	\N	L-1309	\N	\N	\N	\N	\N	\N
13387109	2960316	post	\N	L-1310	\N	\N	\N	\N	\N	\N
13387110	2960316	post	\N	L-1311	\N	\N	\N	\N	\N	\N
13387111	2960316	post	\N	L-1312	\N	\N	\N	\N	\N	\N
13387112	2960316	post	\N	L-1313	\N	\N	\N	\N	\N	\N
13387113	2960316	post	\N	L-1314	\N	\N	\N	\N	\N	\N
13387114	2960316	post	\N	L-1316	\N	\N	\N	\N	\N	\N
13387115	2960316	post	\N	L-1317	\N	\N	\N	\N	\N	\N
13387116	2960316	post	\N	L-1318	\N	\N	\N	\N	\N	\N
13387117	2960316	post	\N	L-1319	\N	\N	\N	\N	\N	\N
13387118	2960316	post	\N	L-1320	\N	\N	\N	\N	\N	\N
13387119	2960316	post	\N	L-1321	\N	\N	\N	\N	\N	\N
13387120	2960316	post	\N	L-1322	\N	\N	\N	\N	\N	\N
13387121	2960316	post	\N	L-1323	\N	\N	\N	\N	\N	\N
13387122	2960316	post	\N	L-1324	\N	\N	\N	\N	\N	\N
13387123	2960316	post	\N	L-1325	\N	\N	\N	\N	\N	\N
13387124	2960316	post	\N	L-1326	\N	\N	\N	\N	\N	\N
13387125	2960316	post	\N	L-1327	\N	\N	\N	\N	\N	\N
13387126	2960316	post	\N	L-1328	\N	\N	\N	\N	\N	\N
13387127	2960316	post	\N	L-1329	\N	\N	\N	\N	\N	\N
13387128	2960316	post	\N	L-1330	\N	\N	\N	\N	\N	\N
13387129	2960316	post	\N	L-1331	\N	\N	\N	\N	\N	\N
13387130	2960316	post	\N	L-1332	\N	\N	\N	\N	\N	\N
13387131	2960316	post	\N	L-1333	\N	\N	\N	\N	\N	\N
13387132	2960316	post	\N	L-1335	\N	\N	\N	\N	\N	\N
13387133	2960316	post	\N	L-1336	\N	\N	\N	\N	\N	\N
13387134	2960316	post	\N	L-1337	\N	\N	\N	\N	\N	\N
13387135	2960316	post	\N	L-1338	\N	\N	\N	\N	\N	\N
13387136	2960316	post	\N	L-1340	\N	\N	\N	\N	\N	\N
13387137	2960316	post	\N	L-1341	\N	\N	\N	\N	\N	\N
13387138	2960316	post	\N	L-1342	\N	\N	\N	\N	\N	\N
13387139	2960316	post	\N	L-1343	\N	\N	\N	\N	\N	\N
13387140	2960316	post	\N	L-1344	\N	\N	\N	\N	\N	\N
13387141	2960316	post	\N	L-1345	\N	\N	\N	\N	\N	\N
13387142	2960316	post	\N	L-1346	\N	\N	\N	\N	\N	\N
13387143	2960316	post	\N	L-1347	\N	\N	\N	\N	\N	\N
13387144	2960316	post	\N	L-1349	\N	\N	\N	\N	\N	\N
13387145	2960316	post	\N	L-1351	\N	\N	\N	\N	\N	\N
13387146	2960316	post	\N	L-1352	\N	\N	\N	\N	\N	\N
13387147	2960316	post	\N	L-1354	\N	\N	\N	\N	\N	\N
13387148	2960316	post	\N	L-1355	\N	\N	\N	\N	\N	\N
13387149	2960316	post	\N	L-1356	\N	\N	\N	\N	\N	\N
13387150	2960316	post	\N	L-1357	\N	\N	\N	\N	\N	\N
13387151	2960316	post	\N	L-1358	\N	\N	\N	\N	\N	\N
13387152	2960316	post	\N	L-1359	\N	\N	\N	\N	\N	\N
13387153	2960316	post	\N	L-1361	\N	\N	\N	\N	\N	\N
13387154	2960316	post	\N	L-1362	\N	\N	\N	\N	\N	\N
13387155	2960316	post	\N	L-1364	\N	\N	\N	\N	\N	\N
13387156	2960316	post	\N	L-1365	\N	\N	\N	\N	\N	\N
13387157	2960316	post	\N	L-1367	\N	\N	\N	\N	\N	\N
13387158	2960316	post	\N	L-1368	\N	\N	\N	\N	\N	\N
13387159	2960316	post	\N	L-1369	\N	\N	\N	\N	\N	\N
13387160	2960316	post	\N	L-1370	\N	\N	\N	\N	\N	\N
13387161	2960316	post	\N	L-1371	\N	\N	\N	\N	\N	\N
13387162	2960316	post	\N	L-1372	\N	\N	\N	\N	\N	\N
13387163	2960316	post	\N	L-1374	\N	\N	\N	\N	\N	\N
13387164	2960316	post	\N	L-1375	\N	\N	\N	\N	\N	\N
13387165	2960316	post	\N	L-1409	\N	\N	\N	\N	\N	\N
13387166	2960316	post	\N	L-1411	\N	\N	\N	\N	\N	\N
13387167	2960316	post	\N	L-1412	\N	\N	\N	\N	\N	\N
13387168	2960316	post	\N	L-1413	\N	\N	\N	\N	\N	\N
13387169	2960316	post	\N	L-1414	\N	\N	\N	\N	\N	\N
13387170	2960316	post	\N	L-1415	\N	\N	\N	\N	\N	\N
13387171	2960316	post	\N	L-1416	\N	\N	\N	\N	\N	\N
13387172	2960316	post	\N	L-1417	\N	\N	\N	\N	\N	\N
13387173	2960316	post	\N	L-1418	\N	\N	\N	\N	\N	\N
13387174	2960316	post	\N	L-1419	\N	\N	\N	\N	\N	\N
13387175	2960316	post	\N	L-1420	\N	\N	\N	\N	\N	\N
13387176	2960316	post	\N	L-1421	\N	\N	\N	\N	\N	\N
13387177	2960316	post	\N	L-1424	\N	\N	\N	\N	\N	\N
13387178	2960316	post	\N	L-1425	\N	\N	\N	\N	\N	\N
13387179	2960316	post	\N	L-1426	\N	\N	\N	\N	\N	\N
13387180	2960316	post	\N	L-1427	\N	\N	\N	\N	\N	\N
13387181	2960316	post	\N	L-1428	\N	\N	\N	\N	\N	\N
13387182	2960316	post	\N	L-1429	\N	\N	\N	\N	\N	\N
13387183	2960316	post	\N	L-1430	\N	\N	\N	\N	\N	\N
13387184	2960316	post	\N	L-1431	\N	\N	\N	\N	\N	\N
13387185	2960316	post	\N	L-1432	\N	\N	\N	\N	\N	\N
13387186	2960316	post	\N	L-1433	\N	\N	\N	\N	\N	\N
13387187	2960316	post	\N	L-1434	\N	\N	\N	\N	\N	\N
13387188	2960316	post	\N	L-1449	\N	\N	\N	\N	\N	\N
13387189	2960316	post	\N	L-1450	\N	\N	\N	\N	\N	\N
13387190	2960316	post	\N	L-1451	\N	\N	\N	\N	\N	\N
13387191	2960316	post	\N	L-1452	\N	\N	\N	\N	\N	\N
13387192	2960316	post	\N	L-1453	\N	\N	\N	\N	\N	\N
13387193	2960316	post	\N	L-1454	\N	\N	\N	\N	\N	\N
13387194	2960316	post	\N	L-1456	\N	\N	\N	\N	\N	\N
13387195	2960316	post	\N	L-1457	\N	\N	\N	\N	\N	\N
13387196	2960316	post	\N	L-1458	\N	\N	\N	\N	\N	\N
13387197	2960316	post	\N	L-1459	\N	\N	\N	\N	\N	\N
13387198	2960316	post	\N	L-1460	\N	\N	\N	\N	\N	\N
13387199	2960316	post	\N	L-1461	\N	\N	\N	\N	\N	\N
13387200	2960316	post	\N	L-1462	\N	\N	\N	\N	\N	\N
13387201	2960316	post	\N	L-1463	\N	\N	\N	\N	\N	\N
13387202	2960316	post	\N	L-1464	\N	\N	\N	\N	\N	\N
13387203	2960316	post	\N	L-1465	\N	\N	\N	\N	\N	\N
13387204	2960316	post	\N	L-1466	\N	\N	\N	\N	\N	\N
13387205	2960316	post	\N	L-1468	\N	\N	\N	\N	\N	\N
13387206	2960316	post	\N	L-1469	\N	\N	\N	\N	\N	\N
13387207	2960316	post	\N	L-1470	\N	\N	\N	\N	\N	\N
13387208	2960316	post	\N	L-1471	\N	\N	\N	\N	\N	\N
13387209	2960316	post	\N	L-1472	\N	\N	\N	\N	\N	\N
13387210	2960316	post	\N	L-1473	\N	\N	\N	\N	\N	\N
13387211	2960316	post	\N	L-1474	\N	\N	\N	\N	\N	\N
13387212	2960316	post	\N	L-1475	\N	\N	\N	\N	\N	\N
13387213	2960316	post	\N	L-1476	\N	\N	\N	\N	\N	\N
13387214	2960316	post	\N	L-1477	\N	\N	\N	\N	\N	\N
13387215	2960316	post	\N	L-1478	\N	\N	\N	\N	\N	\N
13387216	2960316	post	\N	L-1479	\N	\N	\N	\N	\N	\N
13387217	2960316	post	\N	L-1480	\N	\N	\N	\N	\N	\N
13387218	2960316	post	\N	L-1481	\N	\N	\N	\N	\N	\N
13387219	2960316	post	\N	L-1482	\N	\N	\N	\N	\N	\N
13387220	2960316	post	\N	L-1484	\N	\N	\N	\N	\N	\N
13387221	2960316	post	\N	L-1490	\N	\N	\N	\N	\N	\N
13387222	2960316	post	\N	L-1499	\N	\N	\N	\N	\N	\N
13387223	2960316	post	\N	L-1509	\N	\N	\N	\N	\N	\N
13387224	2960316	post	\N	L-1510	\N	\N	\N	\N	\N	\N
13387225	2960316	post	\N	L-1511	\N	\N	\N	\N	\N	\N
13387226	2960316	post	\N	L-1512	\N	\N	\N	\N	\N	\N
13387227	2960316	post	\N	L-1513	\N	\N	\N	\N	\N	\N
13387228	2960316	post	\N	L-1514	\N	\N	\N	\N	\N	\N
13387229	2960316	post	\N	L-1515	\N	\N	\N	\N	\N	\N
13387230	2960316	post	\N	L-1517	\N	\N	\N	\N	\N	\N
13387231	2960316	post	\N	L-1518	\N	\N	\N	\N	\N	\N
13387232	2960316	post	\N	L-1519	\N	\N	\N	\N	\N	\N
13387233	2960316	post	\N	L-1520	\N	\N	\N	\N	\N	\N
13387234	2960316	post	\N	L-1521	\N	\N	\N	\N	\N	\N
13387235	2960316	post	\N	L-1522	\N	\N	\N	\N	\N	\N
13387236	2960316	post	\N	L-1525	\N	\N	\N	\N	\N	\N
13387237	2960316	post	\N	L-1526	\N	\N	\N	\N	\N	\N
13387238	2960316	post	\N	L-1527	\N	\N	\N	\N	\N	\N
13387239	2960316	post	\N	L-1528	\N	\N	\N	\N	\N	\N
13387240	2960316	post	\N	L-1529	\N	\N	\N	\N	\N	\N
13387241	2960316	post	\N	L-1530	\N	\N	\N	\N	\N	\N
13387242	2960316	post	\N	L-1531	\N	\N	\N	\N	\N	\N
13387243	2960316	post	\N	L-1532	\N	\N	\N	\N	\N	\N
13387244	2960316	post	\N	L-1533	\N	\N	\N	\N	\N	\N
13387245	2960316	post	\N	L-1534	\N	\N	\N	\N	\N	\N
13387246	2960316	post	\N	L-1535	\N	\N	\N	\N	\N	\N
13387247	2960316	post	\N	L-1536	\N	\N	\N	\N	\N	\N
13387248	2960316	post	\N	L-1537	\N	\N	\N	\N	\N	\N
13387249	2960316	post	\N	L-1539	\N	\N	\N	\N	\N	\N
13387250	2960316	post	\N	L-1540	\N	\N	\N	\N	\N	\N
13387251	2960316	post	\N	L-1541	\N	\N	\N	\N	\N	\N
13387252	2960316	post	\N	L-1542	\N	\N	\N	\N	\N	\N
13387253	2960316	post	\N	L-1543	\N	\N	\N	\N	\N	\N
13387254	2960316	post	\N	L-1544	\N	\N	\N	\N	\N	\N
13387255	2960316	post	\N	L-1545	\N	\N	\N	\N	\N	\N
13387256	2960316	post	\N	L-1546	\N	\N	\N	\N	\N	\N
13387257	2960316	post	\N	L-1548	\N	\N	\N	\N	\N	\N
13387258	2960316	post	\N	L-1549	\N	\N	\N	\N	\N	\N
13387259	2960316	post	\N	L-1550	\N	\N	\N	\N	\N	\N
13387260	2960316	post	\N	L-1610	\N	\N	\N	\N	\N	\N
13387261	2960316	post	\N	L-1611	\N	\N	\N	\N	\N	\N
13387262	2960316	post	\N	L-1613	\N	\N	\N	\N	\N	\N
13387263	2960316	post	\N	L-1615	\N	\N	\N	\N	\N	\N
13387264	2960316	post	\N	L-1616	\N	\N	\N	\N	\N	\N
13387265	2960316	post	\N	L-1617	\N	\N	\N	\N	\N	\N
13387266	2960316	post	\N	L-1618	\N	\N	\N	\N	\N	\N
13387267	2960316	post	\N	L-1619	\N	\N	\N	\N	\N	\N
13387268	2960316	post	\N	L-1620	\N	\N	\N	\N	\N	\N
13387269	2960316	post	\N	L-1621	\N	\N	\N	\N	\N	\N
13387270	2960316	post	\N	L-1622	\N	\N	\N	\N	\N	\N
13387271	2960316	post	\N	L-1623	\N	\N	\N	\N	\N	\N
13387272	2960316	post	\N	L-1624	\N	\N	\N	\N	\N	\N
13387273	2960316	post	\N	L-1626	\N	\N	\N	\N	\N	\N
13387274	2960316	post	\N	L-1627	\N	\N	\N	\N	\N	\N
13387275	2960316	post	\N	L-1628	\N	\N	\N	\N	\N	\N
13387276	2960316	post	\N	L-1629	\N	\N	\N	\N	\N	\N
13387277	2960316	post	\N	L-1630	\N	\N	\N	\N	\N	\N
13387278	2960316	post	\N	L-1631	\N	\N	\N	\N	\N	\N
13387279	2960316	post	\N	L-1632	\N	\N	\N	\N	\N	\N
13387280	2960316	post	\N	L-1633	\N	\N	\N	\N	\N	\N
13387281	2960316	post	\N	L-1634	\N	\N	\N	\N	\N	\N
13387282	2960316	post	\N	L-1635	\N	\N	\N	\N	\N	\N
13387283	2960316	post	\N	L-1636	\N	\N	\N	\N	\N	\N
13387284	2960316	post	\N	L-1637	\N	\N	\N	\N	\N	\N
13387285	2960316	post	\N	L-1639	\N	\N	\N	\N	\N	\N
13387286	2960316	post	\N	L-1640	\N	\N	\N	\N	\N	\N
13387287	2960316	post	\N	L-1641	\N	\N	\N	\N	\N	\N
13387288	2960316	post	\N	L-1642	\N	\N	\N	\N	\N	\N
13387289	2960316	post	\N	L-1643	\N	\N	\N	\N	\N	\N
13387290	2960316	post	\N	L-1644	\N	\N	\N	\N	\N	\N
13387291	2960316	post	\N	L-1645	\N	\N	\N	\N	\N	\N
13387292	2960316	post	\N	L-1647	\N	\N	\N	\N	\N	\N
13387293	2960316	post	\N	L-1648	\N	\N	\N	\N	\N	\N
13387294	2960316	post	\N	L-1649	\N	\N	\N	\N	\N	\N
13387295	2960316	post	\N	L-1650	\N	\N	\N	\N	\N	\N
13387296	2960316	post	\N	L-1651	\N	\N	\N	\N	\N	\N
13387297	2960316	post	\N	L-1653	\N	\N	\N	\N	\N	\N
13387298	2960316	post	\N	L-1654	\N	\N	\N	\N	\N	\N
13387299	2960316	post	\N	L-1655	\N	\N	\N	\N	\N	\N
13387300	2960316	post	\N	L-1660	\N	\N	\N	\N	\N	\N
13387301	2960316	post	\N	L-1661	\N	\N	\N	\N	\N	\N
13387302	2960316	post	\N	L-1710	\N	\N	\N	\N	\N	\N
13387303	2960316	post	\N	L-1711	\N	\N	\N	\N	\N	\N
13387304	2960316	post	\N	L-1712	\N	\N	\N	\N	\N	\N
13387305	2960316	post	\N	L-1713	\N	\N	\N	\N	\N	\N
13387306	2960316	post	\N	L-1714	\N	\N	\N	\N	\N	\N
13387307	2960316	post	\N	L-1716	\N	\N	\N	\N	\N	\N
13387308	2960316	post	\N	L-1717	\N	\N	\N	\N	\N	\N
13387309	2960316	post	\N	L-1718	\N	\N	\N	\N	\N	\N
13387310	2960316	post	\N	L-1719	\N	\N	\N	\N	\N	\N
13387311	2960316	post	\N	L-1720	\N	\N	\N	\N	\N	\N
13387312	2960316	post	\N	L-1721	\N	\N	\N	\N	\N	\N
13387313	2960316	post	\N	L-1722	\N	\N	\N	\N	\N	\N
13387314	2960316	post	\N	L-1723	\N	\N	\N	\N	\N	\N
13387315	2960316	post	\N	L-1724	\N	\N	\N	\N	\N	\N
13387316	2960316	post	\N	L-1725	\N	\N	\N	\N	\N	\N
13387317	2960316	post	\N	L-1726	\N	\N	\N	\N	\N	\N
13387318	2960316	post	\N	L-1727	\N	\N	\N	\N	\N	\N
13387319	2960316	post	\N	L-1728	\N	\N	\N	\N	\N	\N
13387320	2960316	post	\N	L-1729	\N	\N	\N	\N	\N	\N
13387321	2960316	post	\N	L-1730	\N	\N	\N	\N	\N	\N
13387322	2960316	post	\N	L-1731	\N	\N	\N	\N	\N	\N
13387323	2960316	post	\N	L-1732	\N	\N	\N	\N	\N	\N
13387324	2960316	post	\N	L-1733	\N	\N	\N	\N	\N	\N
13387325	2960316	post	\N	L-1734	\N	\N	\N	\N	\N	\N
13387326	2960316	post	\N	L-1735	\N	\N	\N	\N	\N	\N
13387327	2960316	post	\N	L-1737	\N	\N	\N	\N	\N	\N
13387328	2960316	post	\N	L-1738	\N	\N	\N	\N	\N	\N
13387329	2960316	post	\N	L-1739	\N	\N	\N	\N	\N	\N
13387330	2960316	post	\N	L-1740	\N	\N	\N	\N	\N	\N
13387331	2960316	post	\N	L-1741	\N	\N	\N	\N	\N	\N
13387332	2960316	post	\N	L-1742	\N	\N	\N	\N	\N	\N
13387333	2960316	post	\N	L-1743	\N	\N	\N	\N	\N	\N
13387334	2960316	post	\N	L-1744	\N	\N	\N	\N	\N	\N
13387335	2960316	post	\N	L-1745	\N	\N	\N	\N	\N	\N
13387336	2960316	post	\N	L-1746	\N	\N	\N	\N	\N	\N
13387337	2960316	post	\N	L-1747	\N	\N	\N	\N	\N	\N
13387338	2960316	post	\N	L-1750	\N	\N	\N	\N	\N	\N
13387339	2960316	post	\N	L-1811	\N	\N	\N	\N	\N	\N
13387340	2960316	post	\N	L-1812	\N	\N	\N	\N	\N	\N
13387341	2960316	post	\N	L-1814	\N	\N	\N	\N	\N	\N
13387342	2960316	post	\N	L-1815	\N	\N	\N	\N	\N	\N
13387343	2960316	post	\N	L-1817	\N	\N	\N	\N	\N	\N
13387344	2960316	post	\N	L-1820	\N	\N	\N	\N	\N	\N
13387345	2960316	post	\N	L-1821	\N	\N	\N	\N	\N	\N
13387346	2960316	post	\N	L-1831	\N	\N	\N	\N	\N	\N
13387347	2960316	post	\N	L-1832	\N	\N	\N	\N	\N	\N
13387348	2960316	post	\N	L-1833	\N	\N	\N	\N	\N	\N
13387349	2960316	post	\N	L-1834	\N	\N	\N	\N	\N	\N
13387350	2960316	post	\N	L-1835	\N	\N	\N	\N	\N	\N
13387351	2960316	post	\N	L-1836	\N	\N	\N	\N	\N	\N
13387352	2960316	post	\N	L-1837	\N	\N	\N	\N	\N	\N
13387353	2960316	post	\N	L-1838	\N	\N	\N	\N	\N	\N
13387354	2960316	post	\N	L-1839	\N	\N	\N	\N	\N	\N
13387355	2960316	post	\N	L-1840	\N	\N	\N	\N	\N	\N
13387356	2960316	post	\N	L-1841	\N	\N	\N	\N	\N	\N
13387357	2960316	post	\N	L-1845	\N	\N	\N	\N	\N	\N
13387358	2960316	post	\N	L-1850	\N	\N	\N	\N	\N	\N
13387359	2960316	post	\N	L-1851	\N	\N	\N	\N	\N	\N
13387360	2960316	post	\N	L-1852	\N	\N	\N	\N	\N	\N
13387361	2960316	post	\N	L-1853	\N	\N	\N	\N	\N	\N
13387362	2960316	post	\N	L-1854	\N	\N	\N	\N	\N	\N
13387363	2960316	post	\N	L-1855	\N	\N	\N	\N	\N	\N
13387364	2960316	post	\N	L-1856	\N	\N	\N	\N	\N	\N
13387365	2960316	post	\N	L-1857	\N	\N	\N	\N	\N	\N
13387366	2960316	post	\N	L-1858	\N	\N	\N	\N	\N	\N
13387367	2960316	post	\N	L-1859	\N	\N	\N	\N	\N	\N
13387368	2960316	post	\N	L-1860	\N	\N	\N	\N	\N	\N
13387369	2960316	post	\N	L-1861	\N	\N	\N	\N	\N	\N
13387370	2960316	post	\N	L-1862	\N	\N	\N	\N	\N	\N
13387371	2960316	post	\N	L-1863	\N	\N	\N	\N	\N	\N
13387372	2960316	post	\N	L-1864	\N	\N	\N	\N	\N	\N
13387373	2960316	post	\N	L-1865	\N	\N	\N	\N	\N	\N
13387374	2960316	post	\N	L-1866	\N	\N	\N	\N	\N	\N
13387375	2960316	post	\N	L-1868	\N	\N	\N	\N	\N	\N
13387376	2960316	post	\N	L-1870	\N	\N	\N	\N	\N	\N
13387377	2960316	post	\N	L-1871	\N	\N	\N	\N	\N	\N
13387378	2960316	post	\N	L-1872	\N	\N	\N	\N	\N	\N
13387379	2960316	post	\N	L-1880	\N	\N	\N	\N	\N	\N
13387380	2960316	post	\N	L-1881	\N	\N	\N	\N	\N	\N
13387381	2960316	post	\N	L-1882	\N	\N	\N	\N	\N	\N
13387382	2960316	post	\N	L-1899	\N	\N	\N	\N	\N	\N
13387383	2960316	post	\N	L-1910	\N	\N	\N	\N	\N	\N
13387384	2960316	post	\N	L-1911	\N	\N	\N	\N	\N	\N
13387385	2960316	post	\N	L-1912	\N	\N	\N	\N	\N	\N
13387386	2960316	post	\N	L-1913	\N	\N	\N	\N	\N	\N
13387387	2960316	post	\N	L-1914	\N	\N	\N	\N	\N	\N
13387388	2960316	post	\N	L-1915	\N	\N	\N	\N	\N	\N
13387389	2960316	post	\N	L-1916	\N	\N	\N	\N	\N	\N
13387390	2960316	post	\N	L-1917	\N	\N	\N	\N	\N	\N
13387391	2960316	post	\N	L-1918	\N	\N	\N	\N	\N	\N
13387392	2960316	post	\N	L-1919	\N	\N	\N	\N	\N	\N
13387393	2960316	post	\N	L-1920	\N	\N	\N	\N	\N	\N
13387394	2960316	post	\N	L-1922	\N	\N	\N	\N	\N	\N
13387395	2960316	post	\N	L-1923	\N	\N	\N	\N	\N	\N
13387396	2960316	post	\N	L-1924	\N	\N	\N	\N	\N	\N
13387397	2960316	post	\N	L-1925	\N	\N	\N	\N	\N	\N
13387398	2960316	post	\N	L-1926	\N	\N	\N	\N	\N	\N
13387399	2960316	post	\N	L-1927	\N	\N	\N	\N	\N	\N
13387400	2960316	post	\N	L-1928	\N	\N	\N	\N	\N	\N
13387401	2960316	post	\N	L-1929	\N	\N	\N	\N	\N	\N
13387402	2960316	post	\N	L-1930	\N	\N	\N	\N	\N	\N
13387403	2960316	post	\N	L-1931	\N	\N	\N	\N	\N	\N
13387404	2960316	post	\N	L-1932	\N	\N	\N	\N	\N	\N
13387405	2960316	post	\N	L-1933	\N	\N	\N	\N	\N	\N
13387406	2960316	post	\N	L-1934	\N	\N	\N	\N	\N	\N
13387407	2960316	post	\N	L-1935	\N	\N	\N	\N	\N	\N
13387408	2960316	post	\N	L-1937	\N	\N	\N	\N	\N	\N
13387409	2960316	post	\N	L-1938	\N	\N	\N	\N	\N	\N
13387410	2960316	post	\N	L-1939	\N	\N	\N	\N	\N	\N
13387411	2960316	post	\N	L-1940	\N	\N	\N	\N	\N	\N
13387412	2960316	post	\N	L-1941	\N	\N	\N	\N	\N	\N
13387413	2960316	post	\N	L-1943	\N	\N	\N	\N	\N	\N
13387414	2960316	post	\N	L-1944	\N	\N	\N	\N	\N	\N
13387415	2960316	post	\N	L-1945	\N	\N	\N	\N	\N	\N
13387416	2960316	post	\N	L-1946	\N	\N	\N	\N	\N	\N
13387417	2960316	post	\N	L-1947	\N	\N	\N	\N	\N	\N
13387418	2960316	post	\N	L-1948	\N	\N	\N	\N	\N	\N
13387419	2960316	post	\N	L-1950	\N	\N	\N	\N	\N	\N
13387420	2960316	post	\N	L-1951	\N	\N	\N	\N	\N	\N
13387421	2960316	post	\N	L-1952	\N	\N	\N	\N	\N	\N
13387422	2960316	post	\N	L-1953	\N	\N	\N	\N	\N	\N
13387423	2960316	post	\N	L-1954	\N	\N	\N	\N	\N	\N
13387424	2960316	post	\N	L-2111	\N	\N	\N	\N	\N	\N
13387425	2960316	post	\N	L-2113	\N	\N	\N	\N	\N	\N
13387426	2960316	post	\N	L-2114	\N	\N	\N	\N	\N	\N
13387427	2960316	post	\N	L-2115	\N	\N	\N	\N	\N	\N
13387428	2960316	post	\N	L-2116	\N	\N	\N	\N	\N	\N
13387429	2960316	post	\N	L-2117	\N	\N	\N	\N	\N	\N
13387430	2960316	post	\N	L-2118	\N	\N	\N	\N	\N	\N
13387431	2960316	post	\N	L-2119	\N	\N	\N	\N	\N	\N
13387432	2960316	post	\N	L-2120	\N	\N	\N	\N	\N	\N
13387433	2960316	post	\N	L-2121	\N	\N	\N	\N	\N	\N
13387434	2960316	post	\N	L-2122	\N	\N	\N	\N	\N	\N
13387435	2960316	post	\N	L-2124	\N	\N	\N	\N	\N	\N
13387436	2960316	post	\N	L-2125	\N	\N	\N	\N	\N	\N
13387437	2960316	post	\N	L-2127	\N	\N	\N	\N	\N	\N
13387438	2960316	post	\N	L-2128	\N	\N	\N	\N	\N	\N
13387439	2960316	post	\N	L-2130	\N	\N	\N	\N	\N	\N
13387440	2960316	post	\N	L-2131	\N	\N	\N	\N	\N	\N
13387441	2960316	post	\N	L-2132	\N	\N	\N	\N	\N	\N
13387442	2960316	post	\N	L-2133	\N	\N	\N	\N	\N	\N
13387443	2960316	post	\N	L-2134	\N	\N	\N	\N	\N	\N
13387444	2960316	post	\N	L-2135	\N	\N	\N	\N	\N	\N
13387445	2960316	post	\N	L-2137	\N	\N	\N	\N	\N	\N
13387446	2960316	post	\N	L-2138	\N	\N	\N	\N	\N	\N
13387447	2960316	post	\N	L-2139	\N	\N	\N	\N	\N	\N
13387448	2960316	post	\N	L-2141	\N	\N	\N	\N	\N	\N
13387449	2960316	post	\N	L-2142	\N	\N	\N	\N	\N	\N
13387450	2960316	post	\N	L-2143	\N	\N	\N	\N	\N	\N
13387451	2960316	post	\N	L-2144	\N	\N	\N	\N	\N	\N
13387452	2960316	post	\N	L-2145	\N	\N	\N	\N	\N	\N
13387453	2960316	post	\N	L-2146	\N	\N	\N	\N	\N	\N
13387454	2960316	post	\N	L-2148	\N	\N	\N	\N	\N	\N
13387455	2960316	post	\N	L-2149	\N	\N	\N	\N	\N	\N
13387456	2960316	post	\N	L-2150	\N	\N	\N	\N	\N	\N
13387457	2960316	post	\N	L-2151	\N	\N	\N	\N	\N	\N
13387458	2960316	post	\N	L-2152	\N	\N	\N	\N	\N	\N
13387459	2960316	post	\N	L-2153	\N	\N	\N	\N	\N	\N
13387460	2960316	post	\N	L-2154	\N	\N	\N	\N	\N	\N
13387461	2960316	post	\N	L-2155	\N	\N	\N	\N	\N	\N
13387462	2960316	post	\N	L-2156	\N	\N	\N	\N	\N	\N
13387463	2960316	post	\N	L-2157	\N	\N	\N	\N	\N	\N
13387464	2960316	post	\N	L-2158	\N	\N	\N	\N	\N	\N
13387465	2960316	post	\N	L-2159	\N	\N	\N	\N	\N	\N
13387466	2960316	post	\N	L-2160	\N	\N	\N	\N	\N	\N
13387467	2960316	post	\N	L-2161	\N	\N	\N	\N	\N	\N
13387468	2960316	post	\N	L-2162	\N	\N	\N	\N	\N	\N
13387469	2960316	post	\N	L-2163	\N	\N	\N	\N	\N	\N
13387470	2960316	post	\N	L-2164	\N	\N	\N	\N	\N	\N
13387471	2960316	post	\N	L-2165	\N	\N	\N	\N	\N	\N
13387472	2960316	post	\N	L-2166	\N	\N	\N	\N	\N	\N
13387473	2960316	post	\N	L-2167	\N	\N	\N	\N	\N	\N
13387474	2960316	post	\N	L-2168	\N	\N	\N	\N	\N	\N
13387475	2960316	post	\N	L-2169	\N	\N	\N	\N	\N	\N
13387476	2960316	post	\N	L-2171	\N	\N	\N	\N	\N	\N
13387477	2960316	post	\N	L-2172	\N	\N	\N	\N	\N	\N
13387478	2960316	post	\N	L-2173	\N	\N	\N	\N	\N	\N
13387479	2960316	post	\N	L-2174	\N	\N	\N	\N	\N	\N
13387480	2960316	post	\N	L-2175	\N	\N	\N	\N	\N	\N
13387481	2960316	post	\N	L-2176	\N	\N	\N	\N	\N	\N
13387482	2960316	post	\N	L-2177	\N	\N	\N	\N	\N	\N
13387483	2960316	post	\N	L-2178	\N	\N	\N	\N	\N	\N
13387484	2960316	post	\N	L-2179	\N	\N	\N	\N	\N	\N
13387485	2960316	post	\N	L-2180	\N	\N	\N	\N	\N	\N
13387486	2960316	post	\N	L-2181	\N	\N	\N	\N	\N	\N
13387487	2960316	post	\N	L-2184	\N	\N	\N	\N	\N	\N
13387488	2960316	post	\N	L-2210	\N	\N	\N	\N	\N	\N
13387489	2960316	post	\N	L-2211	\N	\N	\N	\N	\N	\N
13387490	2960316	post	\N	L-2212	\N	\N	\N	\N	\N	\N
13387491	2960316	post	\N	L-2213	\N	\N	\N	\N	\N	\N
13387492	2960316	post	\N	L-2214	\N	\N	\N	\N	\N	\N
13387493	2960316	post	\N	L-2215	\N	\N	\N	\N	\N	\N
13387494	2960316	post	\N	L-2220	\N	\N	\N	\N	\N	\N
13387495	2960316	post	\N	L-2221	\N	\N	\N	\N	\N	\N
13387496	2960316	post	\N	L-2222	\N	\N	\N	\N	\N	\N
13387497	2960316	post	\N	L-2223	\N	\N	\N	\N	\N	\N
13387498	2960316	post	\N	L-2224	\N	\N	\N	\N	\N	\N
13387499	2960316	post	\N	L-2225	\N	\N	\N	\N	\N	\N
13387500	2960316	post	\N	L-2226	\N	\N	\N	\N	\N	\N
13387501	2960316	post	\N	L-2227	\N	\N	\N	\N	\N	\N
13387502	2960316	post	\N	L-2228	\N	\N	\N	\N	\N	\N
13387503	2960316	post	\N	L-2229	\N	\N	\N	\N	\N	\N
13387504	2960316	post	\N	L-2230	\N	\N	\N	\N	\N	\N
13387505	2960316	post	\N	L-2231	\N	\N	\N	\N	\N	\N
13387506	2960316	post	\N	L-2232	\N	\N	\N	\N	\N	\N
13387507	2960316	post	\N	L-2233	\N	\N	\N	\N	\N	\N
13387508	2960316	post	\N	L-2240	\N	\N	\N	\N	\N	\N
13387509	2960316	post	\N	L-2241	\N	\N	\N	\N	\N	\N
13387510	2960316	post	\N	L-2261	\N	\N	\N	\N	\N	\N
13387511	2960316	post	\N	L-2262	\N	\N	\N	\N	\N	\N
13387512	2960316	post	\N	L-2263	\N	\N	\N	\N	\N	\N
13387513	2960316	post	\N	L-2265	\N	\N	\N	\N	\N	\N
13387514	2960316	post	\N	L-2266	\N	\N	\N	\N	\N	\N
13387515	2960316	post	\N	L-2267	\N	\N	\N	\N	\N	\N
13387516	2960316	post	\N	L-2268	\N	\N	\N	\N	\N	\N
13387517	2960316	post	\N	L-2269	\N	\N	\N	\N	\N	\N
13387518	2960316	post	\N	L-2270	\N	\N	\N	\N	\N	\N
13387519	2960316	post	\N	L-2271	\N	\N	\N	\N	\N	\N
13387520	2960316	post	\N	L-2273	\N	\N	\N	\N	\N	\N
13387521	2960316	post	\N	L-2308	\N	\N	\N	\N	\N	\N
13387522	2960316	post	\N	L-2309	\N	\N	\N	\N	\N	\N
13387523	2960316	post	\N	L-2310	\N	\N	\N	\N	\N	\N
13387524	2960316	post	\N	L-2311	\N	\N	\N	\N	\N	\N
13387525	2960316	post	\N	L-2312	\N	\N	\N	\N	\N	\N
13387526	2960316	post	\N	L-2313	\N	\N	\N	\N	\N	\N
13387527	2960316	post	\N	L-2314	\N	\N	\N	\N	\N	\N
13387528	2960316	post	\N	L-2316	\N	\N	\N	\N	\N	\N
13387529	2960316	post	\N	L-2320	\N	\N	\N	\N	\N	\N
13387530	2960316	post	\N	L-2322	\N	\N	\N	\N	\N	\N
13387531	2960316	post	\N	L-2323	\N	\N	\N	\N	\N	\N
13387532	2960316	post	\N	L-2324	\N	\N	\N	\N	\N	\N
13387533	2960316	post	\N	L-2326	\N	\N	\N	\N	\N	\N
13387534	2960316	post	\N	L-2327	\N	\N	\N	\N	\N	\N
13387535	2960316	post	\N	L-2328	\N	\N	\N	\N	\N	\N
13387536	2960316	post	\N	L-2330	\N	\N	\N	\N	\N	\N
13387537	2960316	post	\N	L-2331	\N	\N	\N	\N	\N	\N
13387538	2960316	post	\N	L-2332	\N	\N	\N	\N	\N	\N
13387539	2960316	post	\N	L-2333	\N	\N	\N	\N	\N	\N
13387540	2960316	post	\N	L-2334	\N	\N	\N	\N	\N	\N
13387541	2960316	post	\N	L-2335	\N	\N	\N	\N	\N	\N
13387542	2960316	post	\N	L-2336	\N	\N	\N	\N	\N	\N
13387543	2960316	post	\N	L-2337	\N	\N	\N	\N	\N	\N
13387544	2960316	post	\N	L-2338	\N	\N	\N	\N	\N	\N
13387545	2960316	post	\N	L-2339	\N	\N	\N	\N	\N	\N
13387546	2960316	post	\N	L-2340	\N	\N	\N	\N	\N	\N
13387547	2960316	post	\N	L-2341	\N	\N	\N	\N	\N	\N
13387548	2960316	post	\N	L-2342	\N	\N	\N	\N	\N	\N
13387549	2960316	post	\N	L-2343	\N	\N	\N	\N	\N	\N
13387550	2960316	post	\N	L-2344	\N	\N	\N	\N	\N	\N
13387551	2960316	post	\N	L-2345	\N	\N	\N	\N	\N	\N
13387552	2960316	post	\N	L-2346	\N	\N	\N	\N	\N	\N
13387553	2960316	post	\N	L-2347	\N	\N	\N	\N	\N	\N
13387554	2960316	post	\N	L-2348	\N	\N	\N	\N	\N	\N
13387555	2960316	post	\N	L-2349	\N	\N	\N	\N	\N	\N
13387556	2960316	post	\N	L-2350	\N	\N	\N	\N	\N	\N
13387557	2960316	post	\N	L-2351	\N	\N	\N	\N	\N	\N
13387558	2960316	post	\N	L-2352	\N	\N	\N	\N	\N	\N
13387559	2960316	post	\N	L-2353	\N	\N	\N	\N	\N	\N
13387560	2960316	post	\N	L-2354	\N	\N	\N	\N	\N	\N
13387561	2960316	post	\N	L-2355	\N	\N	\N	\N	\N	\N
13387562	2960316	post	\N	L-2356	\N	\N	\N	\N	\N	\N
13387563	2960316	post	\N	L-2358	\N	\N	\N	\N	\N	\N
13387564	2960316	post	\N	L-2359	\N	\N	\N	\N	\N	\N
13387565	2960316	post	\N	L-2360	\N	\N	\N	\N	\N	\N
13387566	2960316	post	\N	L-2380	\N	\N	\N	\N	\N	\N
13387567	2960316	post	\N	L-2381	\N	\N	\N	\N	\N	\N
13387568	2960316	post	\N	L-2410	\N	\N	\N	\N	\N	\N
13387569	2960316	post	\N	L-2411	\N	\N	\N	\N	\N	\N
13387570	2960316	post	\N	L-2412	\N	\N	\N	\N	\N	\N
13387571	2960316	post	\N	L-2413	\N	\N	\N	\N	\N	\N
13387572	2960316	post	\N	L-2414	\N	\N	\N	\N	\N	\N
13387573	2960316	post	\N	L-2417	\N	\N	\N	\N	\N	\N
13387574	2960316	post	\N	L-2418	\N	\N	\N	\N	\N	\N
13387575	2960316	post	\N	L-2419	\N	\N	\N	\N	\N	\N
13387576	2960316	post	\N	L-2420	\N	\N	\N	\N	\N	\N
13387577	2960316	post	\N	L-2422	\N	\N	\N	\N	\N	\N
13387578	2960316	post	\N	L-2423	\N	\N	\N	\N	\N	\N
13387579	2960316	post	\N	L-2424	\N	\N	\N	\N	\N	\N
13387580	2960316	post	\N	L-2426	\N	\N	\N	\N	\N	\N
13387581	2960316	post	\N	L-2427	\N	\N	\N	\N	\N	\N
13387582	2960316	post	\N	L-2428	\N	\N	\N	\N	\N	\N
13387583	2960316	post	\N	L-2429	\N	\N	\N	\N	\N	\N
13387584	2960316	post	\N	L-2430	\N	\N	\N	\N	\N	\N
13387585	2960316	post	\N	L-2431	\N	\N	\N	\N	\N	\N
13387586	2960316	post	\N	L-2432	\N	\N	\N	\N	\N	\N
13387587	2960316	post	\N	L-2433	\N	\N	\N	\N	\N	\N
13387588	2960316	post	\N	L-2435	\N	\N	\N	\N	\N	\N
13387589	2960316	post	\N	L-2440	\N	\N	\N	\N	\N	\N
13387590	2960316	post	\N	L-2441	\N	\N	\N	\N	\N	\N
13387591	2960316	post	\N	L-2442	\N	\N	\N	\N	\N	\N
13387592	2960316	post	\N	L-2444	\N	\N	\N	\N	\N	\N
13387593	2960316	post	\N	L-2445	\N	\N	\N	\N	\N	\N
13387594	2960316	post	\N	L-2448	\N	\N	\N	\N	\N	\N
13387595	2960316	post	\N	L-2449	\N	\N	\N	\N	\N	\N
13387596	2960316	post	\N	L-2450	\N	\N	\N	\N	\N	\N
13387597	2960316	post	\N	L-2451	\N	\N	\N	\N	\N	\N
13387598	2960316	post	\N	L-2452	\N	\N	\N	\N	\N	\N
13387599	2960316	post	\N	L-2453	\N	\N	\N	\N	\N	\N
13387600	2960316	post	\N	L-2511	\N	\N	\N	\N	\N	\N
13387601	2960316	post	\N	L-2512	\N	\N	\N	\N	\N	\N
13387602	2960316	post	\N	L-2514	\N	\N	\N	\N	\N	\N
13387603	2960316	post	\N	L-2515	\N	\N	\N	\N	\N	\N
13387604	2960316	post	\N	L-2516	\N	\N	\N	\N	\N	\N
13387605	2960316	post	\N	L-2517	\N	\N	\N	\N	\N	\N
13387606	2960316	post	\N	L-2518	\N	\N	\N	\N	\N	\N
13387607	2960316	post	\N	L-2519	\N	\N	\N	\N	\N	\N
13387608	2960316	post	\N	L-2520	\N	\N	\N	\N	\N	\N
13387609	2960316	post	\N	L-2521	\N	\N	\N	\N	\N	\N
13387610	2960316	post	\N	L-2522	\N	\N	\N	\N	\N	\N
13387611	2960316	post	\N	L-2523	\N	\N	\N	\N	\N	\N
13387612	2960316	post	\N	L-2525	\N	\N	\N	\N	\N	\N
13387613	2960316	post	\N	L-2526	\N	\N	\N	\N	\N	\N
13387614	2960316	post	\N	L-2527	\N	\N	\N	\N	\N	\N
13387615	2960316	post	\N	L-2528	\N	\N	\N	\N	\N	\N
13387616	2960316	post	\N	L-2530	\N	\N	\N	\N	\N	\N
13387617	2960316	post	\N	L-2531	\N	\N	\N	\N	\N	\N
13387618	2960316	post	\N	L-2533	\N	\N	\N	\N	\N	\N
13387619	2960316	post	\N	L-2534	\N	\N	\N	\N	\N	\N
13387620	2960316	post	\N	L-2535	\N	\N	\N	\N	\N	\N
13387621	2960316	post	\N	L-2536	\N	\N	\N	\N	\N	\N
13387622	2960316	post	\N	L-2537	\N	\N	\N	\N	\N	\N
13387623	2960316	post	\N	L-2538	\N	\N	\N	\N	\N	\N
13387624	2960316	post	\N	L-2539	\N	\N	\N	\N	\N	\N
13387625	2960316	post	\N	L-2540	\N	\N	\N	\N	\N	\N
13387626	2960316	post	\N	L-2541	\N	\N	\N	\N	\N	\N
13387627	2960316	post	\N	L-2542	\N	\N	\N	\N	\N	\N
13387628	2960316	post	\N	L-2543	\N	\N	\N	\N	\N	\N
13387629	2960316	post	\N	L-2544	\N	\N	\N	\N	\N	\N
13387630	2960316	post	\N	L-2546	\N	\N	\N	\N	\N	\N
13387631	2960316	post	\N	L-2547	\N	\N	\N	\N	\N	\N
13387632	2960316	post	\N	L-2549	\N	\N	\N	\N	\N	\N
13387633	2960316	post	\N	L-2550	\N	\N	\N	\N	\N	\N
13387634	2960316	post	\N	L-2551	\N	\N	\N	\N	\N	\N
13387635	2960316	post	\N	L-2552	\N	\N	\N	\N	\N	\N
13387636	2960316	post	\N	L-2553	\N	\N	\N	\N	\N	\N
13387637	2960316	post	\N	L-2554	\N	\N	\N	\N	\N	\N
13387638	2960316	post	\N	L-2555	\N	\N	\N	\N	\N	\N
13387639	2960316	post	\N	L-2556	\N	\N	\N	\N	\N	\N
13387640	2960316	post	\N	L-2557	\N	\N	\N	\N	\N	\N
13387641	2960316	post	\N	L-2558	\N	\N	\N	\N	\N	\N
13387642	2960316	post	\N	L-2559	\N	\N	\N	\N	\N	\N
13387643	2960316	post	\N	L-2560	\N	\N	\N	\N	\N	\N
13387644	2960316	post	\N	L-2561	\N	\N	\N	\N	\N	\N
13387645	2960316	post	\N	L-2562	\N	\N	\N	\N	\N	\N
13387646	2960316	post	\N	L-2563	\N	\N	\N	\N	\N	\N
13387647	2960316	post	\N	L-2564	\N	\N	\N	\N	\N	\N
13387648	2960316	post	\N	L-2566	\N	\N	\N	\N	\N	\N
13387649	2960316	post	\N	L-2567	\N	\N	\N	\N	\N	\N
13387650	2960316	post	\N	L-2609	\N	\N	\N	\N	\N	\N
13387651	2960316	post	\N	L-2610	\N	\N	\N	\N	\N	\N
13387652	2960316	post	\N	L-2611	\N	\N	\N	\N	\N	\N
13387653	2960316	post	\N	L-2612	\N	\N	\N	\N	\N	\N
13387654	2960316	post	\N	L-2613	\N	\N	\N	\N	\N	\N
13387655	2960316	post	\N	L-2614	\N	\N	\N	\N	\N	\N
13387656	2960316	post	\N	L-2615	\N	\N	\N	\N	\N	\N
13387657	2960316	post	\N	L-2616	\N	\N	\N	\N	\N	\N
13387658	2960316	post	\N	L-2617	\N	\N	\N	\N	\N	\N
13387659	2960316	post	\N	L-2619	\N	\N	\N	\N	\N	\N
13387660	2960316	post	\N	L-2620	\N	\N	\N	\N	\N	\N
13387661	2960316	post	\N	L-2621	\N	\N	\N	\N	\N	\N
13387662	2960316	post	\N	L-2622	\N	\N	\N	\N	\N	\N
13387663	2960316	post	\N	L-2623	\N	\N	\N	\N	\N	\N
13387664	2960316	post	\N	L-2624	\N	\N	\N	\N	\N	\N
13387665	2960316	post	\N	L-2625	\N	\N	\N	\N	\N	\N
13387666	2960316	post	\N	L-2626	\N	\N	\N	\N	\N	\N
13387667	2960316	post	\N	L-2627	\N	\N	\N	\N	\N	\N
13387668	2960316	post	\N	L-2628	\N	\N	\N	\N	\N	\N
13387669	2960316	post	\N	L-2629	\N	\N	\N	\N	\N	\N
13387670	2960316	post	\N	L-2630	\N	\N	\N	\N	\N	\N
13387671	2960316	post	\N	L-2631	\N	\N	\N	\N	\N	\N
13387672	2960316	post	\N	L-2634	\N	\N	\N	\N	\N	\N
13387673	2960316	post	\N	L-2635	\N	\N	\N	\N	\N	\N
13387674	2960316	post	\N	L-2636	\N	\N	\N	\N	\N	\N
13387675	2960316	post	\N	L-2637	\N	\N	\N	\N	\N	\N
13387676	2960316	post	\N	L-2651	\N	\N	\N	\N	\N	\N
13387677	2960316	post	\N	L-2652	\N	\N	\N	\N	\N	\N
13387678	2960316	post	\N	L-2661	\N	\N	\N	\N	\N	\N
13387679	2960316	post	\N	L-2662	\N	\N	\N	\N	\N	\N
13387680	2960316	post	\N	L-2663	\N	\N	\N	\N	\N	\N
13387681	2960316	post	\N	L-2664	\N	\N	\N	\N	\N	\N
13387682	2960316	post	\N	L-2665	\N	\N	\N	\N	\N	\N
13387683	2960316	post	\N	L-2666	\N	\N	\N	\N	\N	\N
13387684	2960316	post	\N	L-2667	\N	\N	\N	\N	\N	\N
13387685	2960316	post	\N	L-2668	\N	\N	\N	\N	\N	\N
13387686	2960316	post	\N	L-2670	\N	\N	\N	\N	\N	\N
13387687	2960316	post	\N	L-2671	\N	\N	\N	\N	\N	\N
13387688	2960316	post	\N	L-2672	\N	\N	\N	\N	\N	\N
13387689	2960316	post	\N	L-2680	\N	\N	\N	\N	\N	\N
13387690	2960316	post	\N	L-2711	\N	\N	\N	\N	\N	\N
13387691	2960316	post	\N	L-2713	\N	\N	\N	\N	\N	\N
13387692	2960316	post	\N	L-2714	\N	\N	\N	\N	\N	\N
13387693	2960316	post	\N	L-2715	\N	\N	\N	\N	\N	\N
13387694	2960316	post	\N	L-2716	\N	\N	\N	\N	\N	\N
13387695	2960316	post	\N	L-2717	\N	\N	\N	\N	\N	\N
13387696	2960316	post	\N	L-2718	\N	\N	\N	\N	\N	\N
13387697	2960316	post	\N	L-2719	\N	\N	\N	\N	\N	\N
13387698	2960316	post	\N	L-2720	\N	\N	\N	\N	\N	\N
13387699	2960316	post	\N	L-2722	\N	\N	\N	\N	\N	\N
13387700	2960316	post	\N	L-2724	\N	\N	\N	\N	\N	\N
13387701	2960316	post	\N	L-2725	\N	\N	\N	\N	\N	\N
13387702	2960316	post	\N	L-2726	\N	\N	\N	\N	\N	\N
13387703	2960316	post	\N	L-2728	\N	\N	\N	\N	\N	\N
13387704	2960316	post	\N	L-2729	\N	\N	\N	\N	\N	\N
13387705	2960316	post	\N	L-2730	\N	\N	\N	\N	\N	\N
13387706	2960316	post	\N	L-2731	\N	\N	\N	\N	\N	\N
13387707	2960316	post	\N	L-2732	\N	\N	\N	\N	\N	\N
13387708	2960316	post	\N	L-2733	\N	\N	\N	\N	\N	\N
13387709	2960316	post	\N	L-2734	\N	\N	\N	\N	\N	\N
13387710	2960316	post	\N	L-2736	\N	\N	\N	\N	\N	\N
13387711	2960316	post	\N	L-2737	\N	\N	\N	\N	\N	\N
13387712	2960316	post	\N	L-2738	\N	\N	\N	\N	\N	\N
13387713	2960316	post	\N	L-2739	\N	\N	\N	\N	\N	\N
13387714	2960316	post	\N	L-2740	\N	\N	\N	\N	\N	\N
13387715	2960316	post	\N	L-2741	\N	\N	\N	\N	\N	\N
13387716	2960316	post	\N	L-2761	\N	\N	\N	\N	\N	\N
13387717	2960316	post	\N	L-2762	\N	\N	\N	\N	\N	\N
13387718	2960316	post	\N	L-2763	\N	\N	\N	\N	\N	\N
13387719	2960316	post	\N	L-2764	\N	\N	\N	\N	\N	\N
20157147	2960316	en	\N	Luxembourg City	\N	\N	\N	\N	\N	\N
1273347	2964574	en	\N	Dublin	t	\N	\N	\N	\N	\N
1565725	2964574	es	\N	Dublín	t	\N	\N	\N	\N	\N
1593419	2964574	de	\N	Dublin	\N	\N	\N	\N	\N	\N
1593421	2964574	ar	\N	دبلن	\N	\N	\N	\N	\N	\N
1593432	2964574	fr	\N	Dublin	\N	\N	\N	\N	\N	\N
1593454	2964574	ru	\N	Дублин	\N	\N	\N	\N	\N	\N
1593465	2964574	zh	\N	都柏林	\N	\N	\N	\N	\N	\N
2920130	2964574	link	\N	https://en.wikipedia.org/wiki/Dublin	\N	\N	\N	\N	\N	\N
3054623	2964574	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D1%83%D0%B1%D0%BB%D0%B8%D0%BD	\N	\N	\N	\N	\N	\N
3058713	2964574	en	\N	Dublin city	\N	\N	\N	\N	\N	\N
6634010	2964574	iata	\N	DUB	\N	\N	\N	\N	\N	\N
17312487	2964574	zh	TW	都柏林	\N	\N	\N	\N	\N	\N
1565723	2988507	fr	\N	Ville-Lumière	\N	\N	t	\N	\N	\N
1566819	2988507	es	\N	París	t	t	\N	\N	\N	\N
1592106	2988507	de	\N	Paris	t	\N	\N	\N	\N	\N
1592107	2988507	en	\N	Paris	t	\N	\N	\N	\N	\N
1592111	2988507	ar	\N	باريس	\N	\N	\N	\N	\N	\N
1592124	2988507	fr	\N	Paris	t	\N	\N	\N	\N	\N
1592155	2988507	ru	\N	Париж	\N	\N	\N	\N	\N	\N
1592168	2988507	zh	\N	巴黎	\N	\N	\N	\N	\N	\N
1649323	2988507	fr	\N	Paname	\N	\N	t	\N	\N	\N
1649324	2988507	fr	\N	Pantruche	\N	\N	t	t	\N	\N
2080511	2988507	iata	\N	PAR	\N	\N	\N	\N	\N	\N
2964086	2988507	link	\N	https://en.wikipedia.org/wiki/Paris	\N	\N	\N	\N	\N	\N
3047080	2988507	link	\N	http://www.paris.fr	\N	\N	\N	\N	\N	\N
10581297	2988507	post	\N	75001	t	\N	\N	\N	\N	\N
10782272	2988507	link	\N	http://id.loc.gov/authorities/names/n79058874	\N	\N	\N	\N	\N	\N
10830960	2988507	post	\N	75020	\N	\N	\N	\N	\N	\N
12828735	2988507	post	\N	75000	\N	\N	t	\N	\N	\N
13263649	2988507	link	\N	https://en.wikivoyage.org/wiki/Paris	\N	\N	\N	\N	\N	\N
13935775	2988507	post	\N	75002	\N	\N	\N	\N	\N	\N
13935776	2988507	post	\N	75003	\N	\N	\N	\N	\N	\N
13935781	2988507	post	\N	75004	\N	\N	\N	\N	\N	\N
13935782	2988507	post	\N	75005	\N	\N	\N	\N	\N	\N
13935783	2988507	post	\N	75006	\N	\N	\N	\N	\N	\N
13935784	2988507	post	\N	75007	\N	\N	\N	\N	\N	\N
13935785	2988507	post	\N	75008	\N	\N	\N	\N	\N	\N
13935786	2988507	post	\N	75009	\N	\N	\N	\N	\N	\N
13935790	2988507	post	\N	75010	\N	\N	\N	\N	\N	\N
13935791	2988507	post	\N	75011	\N	\N	\N	\N	\N	\N
13935794	2988507	post	\N	75012	\N	\N	\N	\N	\N	\N
13935795	2988507	post	\N	75013	\N	\N	\N	\N	\N	\N
13935796	2988507	post	\N	75014	\N	\N	\N	\N	\N	\N
13935798	2988507	post	\N	75015	\N	\N	\N	\N	\N	\N
13935799	2988507	post	\N	75016	\N	\N	\N	\N	\N	\N
13935801	2988507	post	\N	75017	\N	\N	\N	\N	\N	\N
13935803	2988507	post	\N	75018	\N	\N	\N	\N	\N	\N
13935804	2988507	post	\N	75019	\N	\N	\N	\N	\N	\N
17432950	2988507	wkdt	\N	Q90	\N	\N	\N	\N	\N	\N
17450838	2988507	link	\N	https://viewer.acdh.oeaw.ac.at/viewer/image/AC03301453/7/	\N	\N	\N	t	1818	\N
17450848	2988507	link	\N	https://viewer.acdh.oeaw.ac.at/viewer/image/AC03301453/43/	\N	\N	\N	t	1818	\N
1284462	2993458	fr	\N	Monaco	\N	\N	\N	\N	\N	\N
1565760	2993458	es	\N	Mónaco	\N	\N	\N	\N	\N	\N
1649352	2993458	de	\N	Monaco	\N	\N	\N	\N	\N	\N
1649382	2993458	en	\N	Monaco	\N	\N	\N	\N	\N	\N
2426278	2993458	ru	\N	Монако	\N	\N	\N	\N	\N	\N
2964533	2993458	link	\N	https://en.wikipedia.org/wiki/Monaco	\N	\N	\N	\N	\N	\N
7486639	2993458	iata	\N	MCM	\N	\N	\N	\N	\N	\N
8545631	2993458	link	\N	https://fr.wikipedia.org/wiki/Monaco	\N	\N	\N	\N	\N	\N
8545632	2993458	link	\N	https://es.wikipedia.org/wiki/Monaco	\N	\N	\N	\N	\N	\N
8545633	2993458	link	\N	https://de.wikipedia.org/wiki/Monaco	\N	\N	\N	\N	\N	\N
8545634	2993458	link	\N	https://no.wikipedia.org/wiki/Monaco	\N	\N	\N	\N	\N	\N
1596134	3041563	de	\N	Andorra la Vella	\N	\N	\N	\N	\N	\N
1596135	3041563	en	\N	Andorra la Vella	\N	\N	\N	\N	\N	\N
1596136	3041563	es	\N	Andorra la Vella	\N	\N	\N	\N	\N	\N
1596137	3041563	ar	\N	أندورا لا فيلا	\N	\N	\N	\N	\N	\N
1596144	3041563	fr	\N	Andorre-la-Vieille	\N	\N	\N	\N	\N	\N
1596159	3041563	ru	\N	Андорра-ла-Велья	t	\N	\N	\N	\N	\N
1596164	3041563	zh	TW	安道爾城	\N	\N	\N	\N	\N	\N
2968592	3041563	link	\N	https://en.wikipedia.org/wiki/Andorra_la_Vella	\N	\N	\N	\N	\N	\N
3055040	3041563	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%BD%D0%B4%D0%BE%D1%80%D1%80%D0%B0-%D0%BB%D0%B0-%D0%92%D0%B5%D0%BB%D1%8C%D1%8F	\N	\N	\N	\N	\N	\N
7483570	3041563	iata	\N	ALV	\N	\N	\N	\N	\N	\N
1298086	3041732	\N	\N	Mariyekhamn	\N	\N	\N	\N	\N	\N
1298087	3041732	\N	\N	Marrianhamina	\N	\N	\N	\N	\N	\N
1298088	3041732	\N	\N	Marianhamina	\N	\N	\N	\N	\N	\N
1298089	3041732	\N	\N	Mariehameena	\N	\N	\N	\N	\N	\N
1298090	3041732	\N	\N	Mariankhamina	\N	\N	\N	\N	\N	\N
1614995	3041732	de	\N	Mariehamn	\N	\N	\N	\N	\N	\N
1614996	3041732	en	\N	Mariehamn	\N	\N	\N	\N	\N	\N
1614997	3041732	es	\N	Mariehamn	\N	\N	\N	\N	\N	\N
1615002	3041732	fr	\N	Mariehamn	\N	\N	\N	\N	\N	\N
1986950	3041732	ru	\N	Мариехамн	\N	\N	\N	\N	\N	\N
2968594	3041732	link	\N	https://en.wikipedia.org/wiki/Mariehamn	\N	\N	\N	\N	\N	\N
3055042	3041732	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D1%80%D0%B8%D0%B5%D1%85%D0%B0%D0%BC%D0%BD	\N	\N	\N	\N	\N	\N
3055043	3041732	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D0%B0%D1%80%D0%B8%D0%B0%D0%BD%D1%85%D0%B0%D0%BC%D0%B8%D0%BD%D0%B0	\N	\N	\N	\N	\N	\N
7485151	3041732	iata	\N	MHQ	\N	\N	\N	\N	\N	\N
17755802	3041732	wkdt	\N	Q48329	\N	\N	\N	\N	\N	\N
1596298	3042030	de	\N	Vaduz	\N	\N	\N	\N	\N	\N
1596299	3042030	en	\N	Vaduz	\N	\N	\N	\N	\N	\N
1596300	3042030	es	\N	Vaduz	\N	\N	\N	\N	\N	\N
1596310	3042030	fr	\N	Vaduz	\N	\N	\N	\N	\N	\N
1596324	3042030	ru	\N	Вадуц	\N	\N	\N	\N	\N	\N
1596329	3042030	zh	\N	瓦都茲	\N	\N	\N	\N	\N	\N
2968601	3042030	link	\N	https://en.wikipedia.org/wiki/Vaduz	\N	\N	\N	\N	\N	\N
3055048	3042030	link	\N	https://ru.wikipedia.org/wiki/%D0%92%D0%B0%D0%B4%D1%83%D1%86	\N	\N	\N	\N	\N	\N
7485594	3042030	iata	\N	QVU	\N	\N	\N	\N	\N	\N
8103396	3042030	post	\N	9490	\N	\N	\N	\N	\N	\N
15286627	3042030	wkdt	\N	Q27439086	\N	\N	\N	\N	\N	\N
2426719	3042091	ru	\N	Сент-Хельер	\N	\N	\N	\N	\N	\N
2968613	3042091	link	\N	https://en.wikipedia.org/wiki/Saint_Helier	\N	\N	\N	\N	\N	\N
3055058	3042091	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%BD%D1%82-%D0%A5%D0%B5%D0%BB%D1%8C%D0%B5%D1%80	\N	\N	\N	\N	\N	\N
4332861	3042091	en	\N	Saint Helier	t	\N	\N	\N	\N	\N
7625085	3042091	en	\N	St Helier	\N	\N	\N	\N	\N	\N
7625086	3042091	en	\N	St. Helier	\N	\N	\N	\N	\N	\N
8065510	3042091	iata	\N	JER	\N	\N	\N	\N	\N	\N
9710026	3042091	de	\N	Saint Helier	t	\N	\N	\N	\N	\N
9710027	3042091	fr	\N	Saint-Hélier	t	\N	\N	\N	\N	\N
1298447	3042237	\N	\N	Port Douglas	\N	\N	\N	\N	\N	\N
1994402	3042237	en	\N	Douglas	t	\N	\N	\N	\N	\N
1994403	3042237	de	\N	Douglas	\N	\N	\N	\N	\N	\N
1994404	3042237	fr	\N	Douglas	\N	\N	\N	\N	\N	\N
2322183	3042237	en	\N	Douglas, Isle of Man	\N	\N	\N	\N	\N	\N
2426718	3042237	ru	\N	Дуглас	\N	\N	\N	\N	\N	\N
2968629	3042237	link	\N	https://en.wikipedia.org/wiki/Douglas%2C_Isle_of_Man	\N	\N	\N	\N	\N	\N
3055067	3042237	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D1%83%D0%B3%D0%BB%D0%B0%D1%81_%28%D0%BE%D1%81%D1%82%D1%80%D0%BE%D0%B2_%D0%9C%D1%8D%D0%BD%29	\N	\N	\N	\N	\N	\N
3055068	3042237	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D1%83%D0%B3%D0%BB%D0%B0%D1%81	\N	\N	\N	\N	\N	\N
4332933	3042237	\N	\N	Douglas	\N	\N	\N	\N	\N	\N
8231126	3042237	zh	\N	道格拉斯	\N	\N	\N	\N	\N	\N
11333808	3042237	ar	\N	دوغلاس	\N	\N	\N	\N	\N	\N
15423659	3042237	wkdt	\N	Q18569	\N	\N	\N	\N	\N	\N
2002463	3042287	es	\N	Saint Peter Port	\N	\N	\N	\N	\N	\N
2002464	3042287	fr	\N	Saint-Pierre-Port	\N	\N	\N	\N	\N	\N
2002466	3042287	de	\N	Saint Peter Port	\N	\N	\N	\N	\N	\N
2002467	3042287	en	\N	St Peter Port	\N	\N	\N	\N	\N	\N
2426717	3042287	ru	\N	Сент-Питер-Порт	\N	\N	\N	\N	\N	\N
2968636	3042287	link	\N	https://en.wikipedia.org/wiki/Saint_Peter_Port	\N	\N	\N	\N	\N	\N
3055073	3042287	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%BD%D1%82-%D0%9F%D0%B8%D1%82%D0%B5%D1%80-%D0%9F%D0%BE%D1%80%D1%82	\N	\N	\N	\N	\N	\N
8065509	3042287	iata	\N	GCI	\N	\N	\N	\N	\N	\N
9357700	3042287	ar	\N	سان بيتر بورت	\N	\N	\N	\N	\N	\N
9357727	3042287	zh	\N	圣彼得港	\N	\N	\N	\N	\N	\N
1592462	3054643	de	\N	Budapest	\N	\N	\N	\N	\N	\N
1592463	3054643	en	\N	Budapest	\N	\N	\N	\N	\N	\N
1592464	3054643	es	\N	Budapest	\N	\N	\N	\N	\N	\N
1592466	3054643	ar	\N	بودابست	\N	\N	\N	\N	\N	\N
1592478	3054643	fr	\N	Budapest	\N	\N	\N	\N	\N	\N
1592502	3054643	ru	\N	Будапешт	\N	\N	\N	\N	\N	\N
1592512	3054643	zh	\N	布达佩斯	\N	\N	\N	\N	\N	\N
5424015	3054643	link	\N	https://en.wikipedia.org/wiki/Budapest	\N	\N	\N	\N	\N	\N
6634033	3054643	iata	\N	BUD	\N	\N	\N	\N	\N	\N
10782220	3054643	link	\N	http://id.loc.gov/authorities/names/n79091691	\N	\N	\N	\N	\N	\N
13190877	3054643	link	\N	https://en.wikivoyage.org/wiki/Budapest	\N	\N	\N	\N	\N	\N
17311930	3054643	de	\N	Ofen-Pest	\N	\N	\N	t	\N	\N
20402639	3054643	wkdt	\N	Q1781	\N	\N	\N	\N	\N	\N
20760065	3054643	\N	\N	BP	\N	\N	t	\N	\N	\N
1304248	3060972	\N	\N	Presburg	\N	\N	\N	\N	\N	\N
1304250	3060972	\N	\N	Prešpurk	\N	\N	\N	\N	\N	\N
1304251	3060972	\N	\N	Pressburg	\N	\N	\N	\N	\N	\N
1304252	3060972	\N	\N	Preszburg	\N	\N	\N	\N	\N	\N
1594914	3060972	de	\N	Bratislava	t	\N	\N	\N	\N	\N
1594915	3060972	en	\N	Bratislava	\N	\N	\N	\N	\N	\N
1594916	3060972	es	\N	Bratislava	\N	\N	\N	\N	\N	\N
1594917	3060972	ar	\N	براتيسلافا	\N	\N	\N	\N	\N	\N
1594926	3060972	fr	\N	Bratislava	t	\N	\N	\N	\N	\N
1594943	3060972	ru	\N	Братислава	\N	\N	\N	\N	\N	\N
1594952	3060972	zh	CN	布拉迪斯拉发	\N	\N	\N	\N	\N	\N
2296187	3060972	de	\N	Pressburg	\N	\N	\N	t	\N	\N
2432897	3060972	de	\N	Preßburg	\N	\N	\N	\N	\N	\N
5424016	3060972	link	\N	https://en.wikipedia.org/wiki/Bratislava	\N	\N	\N	\N	\N	\N
7481719	3060972	iata	\N	BTS	\N	\N	\N	\N	\N	\N
8183820	3060972	zh	\N	布拉迪斯拉发	\N	\N	\N	\N	\N	\N
17417607	3060972	fr	\N	Presbourg	\N	\N	\N	\N	\N	\N
20403727	3060972	iata	\N	ZRG	\N	\N	\N	\N	\N	\N
1307105	3067696	es	\N	Praga	t	\N	\N	\N	\N	\N
1593087	3067696	en	\N	Prague	t	\N	\N	\N	\N	\N
1593088	3067696	ar	\N	براغ	\N	\N	\N	\N	\N	\N
1593099	3067696	fr	\N	Prague	t	\N	\N	\N	\N	\N
1593126	3067696	ru	\N	Прага	\N	\N	\N	\N	\N	\N
1593136	3067696	zh	\N	布拉格	\N	\N	\N	\N	\N	\N
1614417	3067696	de	\N	Prag	t	\N	\N	\N	\N	\N
5423932	3067696	link	\N	https://en.wikipedia.org/wiki/Prague	\N	\N	\N	\N	\N	\N
6634022	3067696	iata	\N	PRG	\N	\N	\N	\N	\N	\N
7977090	3067696	\N	\N	Praha	\N	t	\N	\N	\N	\N
1554272	3117735	es	\N	Madrid	t	t	\N	\N	\N	\N
1590840	3117735	de	\N	Madrid	\N	\N	\N	\N	\N	\N
1590841	3117735	en	\N	Madrid	\N	\N	\N	\N	\N	\N
1590843	3117735	ar	\N	مدريد	\N	\N	\N	\N	\N	\N
1590856	3117735	fr	\N	Madrid	\N	\N	\N	\N	\N	\N
1590882	3117735	ru	\N	Мадрид	\N	\N	\N	\N	\N	\N
1590892	3117735	zh	\N	马德里	\N	\N	\N	\N	\N	\N
1591634	3117735	\N	\N	Magerit	\N	\N	\N	\N	\N	\N
1632832	3117735	zh	\N	馬德里	\N	\N	\N	\N	\N	\N
2155965	3117735	post	\N	28706	\N	\N	\N	\N	\N	\N
2155966	3117735	post	\N	28754	\N	\N	\N	\N	\N	\N
2156165	3117735	post	\N	28011	\N	\N	\N	\N	\N	\N
2156166	3117735	post	\N	28017	\N	\N	\N	\N	\N	\N
2156167	3117735	post	\N	28021	\N	\N	\N	\N	\N	\N
2156168	3117735	post	\N	28023	\N	\N	\N	\N	\N	\N
2156169	3117735	post	\N	28024	\N	\N	\N	\N	\N	\N
2156170	3117735	post	\N	28025	\N	\N	\N	\N	\N	\N
2156171	3117735	post	\N	28026	\N	\N	\N	\N	\N	\N
2156172	3117735	post	\N	28030	\N	\N	\N	\N	\N	\N
2156173	3117735	post	\N	28031	\N	\N	\N	\N	\N	\N
2156174	3117735	post	\N	28032	\N	\N	\N	\N	\N	\N
2156175	3117735	post	\N	28038	\N	\N	\N	\N	\N	\N
2156176	3117735	post	\N	28039	\N	\N	\N	\N	\N	\N
2156177	3117735	post	\N	28041	\N	\N	\N	\N	\N	\N
2156178	3117735	post	\N	28047	\N	\N	\N	\N	\N	\N
2156179	3117735	post	\N	28048	\N	\N	\N	\N	\N	\N
2156180	3117735	post	\N	28049	\N	\N	\N	\N	\N	\N
2156181	3117735	post	\N	28051	\N	\N	\N	\N	\N	\N
2156182	3117735	post	\N	28052	\N	\N	\N	\N	\N	\N
2156183	3117735	post	\N	28070	\N	\N	\N	\N	\N	\N
2156184	3117735	post	\N	28071	\N	\N	\N	\N	\N	\N
2156185	3117735	post	\N	28080	\N	\N	\N	\N	\N	\N
2156186	3117735	post	\N	28082	\N	\N	\N	\N	\N	\N
2156187	3117735	post	\N	28083	\N	\N	\N	\N	\N	\N
2156188	3117735	post	\N	28085	\N	\N	\N	\N	\N	\N
2156209	3117735	post	\N	28086	\N	\N	\N	\N	\N	\N
2156210	3117735	post	\N	28016	\N	\N	\N	\N	\N	\N
2156211	3117735	post	\N	28008	\N	\N	\N	\N	\N	\N
2156213	3117735	post	\N	28002	\N	\N	\N	\N	\N	\N
2156214	3117735	post	\N	28019	\N	\N	\N	\N	\N	\N
2156215	3117735	post	\N	28013	\N	\N	\N	\N	\N	\N
2156219	3117735	post	\N	28012	\N	\N	\N	\N	\N	\N
2156220	3117735	post	\N	28036	\N	\N	\N	\N	\N	\N
2156221	3117735	post	\N	28045	\N	\N	\N	\N	\N	\N
2156222	3117735	post	\N	28022	\N	\N	\N	\N	\N	\N
2156223	3117735	post	\N	28005	\N	\N	\N	\N	\N	\N
2156224	3117735	post	\N	28007	\N	\N	\N	\N	\N	\N
2156225	3117735	post	\N	28035	\N	\N	\N	\N	\N	\N
2156240	3117735	post	\N	28033	\N	\N	\N	\N	\N	\N
2156241	3117735	post	\N	28018	\N	\N	\N	\N	\N	\N
2156242	3117735	post	\N	28014	\N	\N	\N	\N	\N	\N
2156243	3117735	post	\N	28053	\N	\N	\N	\N	\N	\N
2156245	3117735	post	\N	28020	\N	\N	\N	\N	\N	\N
2156246	3117735	post	\N	28001	\N	\N	\N	\N	\N	\N
2156248	3117735	post	\N	28037	\N	\N	\N	\N	\N	\N
2156249	3117735	post	\N	28010	\N	\N	\N	\N	\N	\N
2156256	3117735	post	\N	28004	\N	\N	\N	\N	\N	\N
2156257	3117735	post	\N	28015	\N	\N	\N	\N	\N	\N
2156258	3117735	post	\N	28042	\N	\N	\N	\N	\N	\N
2156259	3117735	post	\N	28028	\N	\N	\N	\N	\N	\N
2156260	3117735	post	\N	28046	\N	\N	\N	\N	\N	\N
2156261	3117735	post	\N	28029	\N	\N	\N	\N	\N	\N
2156262	3117735	post	\N	28040	\N	\N	\N	\N	\N	\N
2156263	3117735	post	\N	28003	\N	\N	\N	\N	\N	\N
2156265	3117735	post	\N	28044	\N	\N	\N	\N	\N	\N
2156266	3117735	post	\N	28034	\N	\N	\N	\N	\N	\N
2156267	3117735	post	\N	28027	\N	\N	\N	\N	\N	\N
2156268	3117735	post	\N	28009	\N	\N	\N	\N	\N	\N
2156271	3117735	post	\N	28043	\N	\N	\N	\N	\N	\N
2156272	3117735	post	\N	28087	\N	\N	\N	\N	\N	\N
2156273	3117735	post	\N	28006	\N	\N	\N	\N	\N	\N
2322223	3117735	es	\N	Los Madriles	\N	\N	t	\N	\N	\N
2322224	3117735	es	\N	La Villa y Corte de Madrid	\N	\N	\N	t	\N	\N
5463616	3117735	link	\N	https://en.wikipedia.org/wiki/Madrid	\N	\N	\N	\N	\N	\N
6633979	3117735	iata	\N	MAD	\N	\N	\N	\N	\N	\N
10782259	3117735	link	\N	http://id.loc.gov/authorities/names/n78089046	\N	\N	\N	\N	\N	\N
13444072	3117735	post	\N	28050	\N	\N	\N	\N	\N	\N
17312491	3117735	zh	TW	馬德里	\N	\N	\N	\N	\N	\N
19334996	3117735	wkdt	\N	Q2807	\N	\N	\N	\N	\N	\N
19855335	3117735	post	\N	28000	\N	\N	\N	\N	\N	\N
1334368	3143244	\N	\N	Kristiania	\N	\N	\N	t	1877	1925
1334369	3143244	\N	\N	Christiania	\N	\N	\N	t	1624	1925
1593682	3143244	de	\N	Oslo	\N	\N	\N	\N	\N	\N
1593683	3143244	en	\N	Oslo	\N	\N	\N	\N	\N	\N
1593684	3143244	es	\N	Oslo	\N	\N	\N	\N	\N	\N
1593685	3143244	ar	\N	أوسلو	\N	\N	\N	\N	\N	\N
1593696	3143244	fr	\N	Oslo	\N	\N	\N	\N	\N	\N
1593720	3143244	ru	\N	Осло	\N	\N	\N	\N	\N	\N
1593729	3143244	zh	CN	奥斯陆	\N	\N	\N	\N	\N	\N
3075956	3143244	link	\N	https://en.wikipedia.org/wiki/Oslo	\N	\N	\N	\N	\N	\N
6634015	3143244	iata	\N	OSL	\N	\N	\N	\N	\N	\N
8182215	3143244	zh	\N	奥斯陆	\N	\N	\N	\N	\N	\N
16659446	3143244	link	\N	https://www.oslo.kommune.no/	\N	\N	\N	\N	\N	\N
16659447	3143244	link	\N	https://www.visitoslo.com/	\N	\N	\N	\N	\N	\N
16659448	3143244	link	\N	https://no.wikipedia.org/wiki/Oslo	\N	\N	\N	\N	\N	\N
17312258	3143244	zh	TW	奧斯陸	\N	\N	\N	\N	\N	\N
1347541	3165524	\N	\N	Torino	\N	\N	\N	\N	\N	\N
1599674	3165524	de	\N	Turin	\N	\N	\N	\N	\N	\N
1599675	3165524	en	\N	Turin	t	\N	\N	\N	\N	\N
1599676	3165524	es	\N	Turín	\N	\N	\N	\N	\N	\N
1599678	3165524	ar	\N	تورينو	\N	\N	\N	\N	\N	\N
1599690	3165524	fr	\N	Turin	\N	\N	\N	\N	\N	\N
1599709	3165524	ru	\N	Турин	\N	\N	\N	\N	\N	\N
1599717	3165524	zh	CN	都灵	\N	\N	\N	\N	\N	\N
2977490	3165524	link	\N	https://en.wikipedia.org/wiki/Turin	\N	\N	\N	\N	\N	\N
3055906	3165524	link	\N	https://ru.wikipedia.org/wiki/%D0%A2%D1%83%D1%80%D0%B8%D0%BD	\N	\N	\N	\N	\N	\N
6634074	3165524	iata	\N	TRN	\N	\N	\N	\N	\N	\N
10724544	3165524	post	\N	10121	\N	\N	\N	\N	\N	\N
1348310	3168070	\N	\N	San Marino Città	\N	\N	\N	\N	\N	\N
1348311	3168070	\N	\N	Città di San Marino	\N	\N	\N	\N	\N	\N
1649364	3168070	de	\N	San Marino	\N	\N	\N	\N	\N	\N
1649394	3168070	en	\N	San Marino	\N	\N	\N	\N	\N	\N
1649426	3168070	fr	\N	Saint-Marin	\N	\N	\N	\N	\N	\N
1649753	3168070	es	\N	San Marino	\N	\N	\N	\N	\N	\N
1985830	3168070	es	\N	Ciudad de San Marino	\N	\N	\N	\N	\N	\N
1985833	3168070	ar	\N	سان مارينو المدينة	\N	\N	\N	\N	\N	\N
1985850	3168070	ru	\N	Сан-Марино	\N	\N	\N	\N	\N	\N
2978157	3168070	link	\N	https://en.wikipedia.org/wiki/City_of_San_Marino	\N	\N	\N	\N	\N	\N
3055930	3168070	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BD-%D0%9C%D0%B0%D1%80%D0%B8%D0%BD%D0%BE_%28%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%29	\N	\N	\N	\N	\N	\N
4663130	3168070	\N	\N	San Marino	\N	\N	\N	\N	\N	\N
8720442	3168070	de	\N	Stadt San Marino	\N	\N	\N	\N	\N	\N
8720443	3168070	en	\N	City of San Marino	\N	\N	\N	\N	\N	\N
8720444	3168070	fr	\N	Ville de Saint-Marin	t	\N	\N	\N	\N	\N
8720485	3168070	zh	\N	聖馬力諾	\N	\N	\N	\N	\N	\N
1348642	3169070	\N	\N	Rom	\N	\N	\N	\N	\N	\N
1590693	3169070	de	\N	Rom	t	\N	\N	\N	\N	\N
1590694	3169070	es	\N	Roma	\N	\N	\N	\N	\N	\N
1590695	3169070	en	\N	Rome	t	\N	\N	\N	\N	\N
1590698	3169070	ar	\N	روما	\N	\N	\N	\N	\N	\N
1590714	3169070	fr	\N	Rome	t	\N	\N	\N	\N	\N
1590750	3169070	ru	\N	Рим	\N	\N	\N	\N	\N	\N
1590763	3169070	zh	CN	罗马市	\N	\N	\N	\N	\N	\N
2080512	3169070	iata	\N	ROM	\N	\N	\N	\N	\N	\N
2978426	3169070	link	\N	https://en.wikipedia.org/wiki/Rome	\N	\N	\N	\N	\N	\N
3055936	3169070	link	\N	https://ru.wikipedia.org/wiki/%D0%A0%D0%B8%D0%BC	\N	\N	\N	\N	\N	\N
9527911	3169070	zh	\N	罗马市	\N	\N	\N	\N	\N	\N
11083555	3169070	post	\N	00187	\N	\N	\N	\N	\N	\N
13901147	3169070	en	\N	Roma	\N	\N	\N	\N	\N	\N
17312479	3169070	zh	TW	羅馬	\N	\N	\N	\N	\N	\N
19524604	3169070	wkdt	\N	Q220	\N	\N	\N	\N	\N	\N
1353938	3183875	\N	\N	Tyranna	\N	\N	\N	\N	\N	\N
1595031	3183875	de	\N	Tirana	\N	\N	\N	\N	\N	\N
1595032	3183875	en	\N	Tirana	t	t	\N	\N	\N	\N
1595033	3183875	es	\N	Tirana	\N	\N	\N	\N	\N	\N
1595035	3183875	ar	\N	تيرانا	\N	\N	\N	\N	\N	\N
1595044	3183875	fr	\N	Tirana	\N	\N	\N	\N	\N	\N
1595061	3183875	ru	\N	Тирана	\N	\N	\N	\N	\N	\N
1595067	3183875	zh	\N	地拉那	\N	\N	\N	\N	\N	\N
2982461	3183875	link	\N	https://en.wikipedia.org/wiki/Tirana	\N	\N	\N	\N	\N	\N
3056086	3183875	link	\N	https://clck.su/sOPVt	\N	\N	\N	\N	\N	\N
7482491	3183875	iata	\N	TIA	\N	\N	\N	\N	\N	\N
15587234	3183875	wkdt	\N	Q19689	\N	\N	\N	\N	\N	\N
1361337	3186886	\N	\N	Zagrabia	\N	\N	\N	\N	\N	\N
1361338	3186886	\N	\N	Andautonia	\N	\N	\N	\N	\N	\N
1361339	3186886	\N	\N	Zágráb	\N	\N	\N	\N	\N	\N
1361340	3186886	\N	\N	Zabreg	\N	\N	\N	\N	\N	\N
1361341	3186886	\N	\N	Zabrag	\N	\N	\N	\N	\N	\N
1361342	3186886	\N	\N	Zagabria	\N	\N	\N	\N	\N	\N
1594285	3186886	de	\N	Zagreb	t	\N	\N	\N	\N	\N
1594286	3186886	en	\N	Zagreb	\N	\N	\N	\N	\N	\N
1594287	3186886	es	\N	Zagreb	\N	\N	\N	\N	\N	\N
1594288	3186886	ar	\N	زغرب	\N	\N	\N	\N	\N	\N
1594299	3186886	fr	\N	Zagreb	\N	\N	\N	\N	\N	\N
1594319	3186886	ru	\N	Загреб	\N	\N	\N	\N	\N	\N
1594328	3186886	zh	CN	萨格勒布	\N	\N	\N	\N	\N	\N
2728662	3186886	de	\N	Agram	\N	\N	\N	t	\N	\N
5423938	3186886	link	\N	https://en.wikipedia.org/wiki/Zagreb	\N	\N	\N	\N	\N	\N
7484598	3186886	iata	\N	ZAG	\N	\N	\N	\N	\N	\N
8187918	3186886	zh	\N	萨格勒布	\N	\N	\N	\N	\N	\N
17682950	3186886	wkdt	\N	Q1435	\N	\N	\N	\N	\N	\N
1364576	3191281	\N	\N	Bosna-Sarai	\N	\N	\N	\N	\N	\N
1364577	3191281	\N	\N	Vrh Bosna	\N	\N	\N	\N	\N	\N
1594329	3191281	de	\N	Sarajevo	\N	\N	\N	\N	\N	\N
1594330	3191281	en	\N	Sarajevo	\N	\N	\N	\N	\N	\N
1594331	3191281	es	\N	Sarajevo	\N	\N	\N	\N	\N	\N
1594332	3191281	ar	\N	سراييفو	\N	\N	\N	\N	\N	\N
1594342	3191281	fr	\N	Sarajevo	\N	\N	\N	\N	\N	\N
1594359	3191281	ru	\N	Сараево	\N	\N	\N	\N	\N	\N
1594365	3191281	zh	\N	塞拉耶佛	\N	\N	\N	\N	\N	\N
2982756	3191281	link	\N	https://en.wikipedia.org/wiki/Sarajevo	\N	\N	\N	\N	\N	\N
3056134	3191281	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B0%D1%80%D0%B0%D0%B5%D0%B2%D0%BE	\N	\N	\N	\N	\N	\N
7482338	3191281	iata	\N	SJJ	\N	\N	\N	\N	\N	\N
1364801	3191648	de	\N	Sankt Veit am Pflaum	\N	\N	\N	t	\N	\N
1364803	3191648	de	\N	Sankt Veit am Flaum	\N	\N	\N	t	\N	\N
1897615	3191648	de	\N	Rijeka	t	\N	\N	\N	\N	\N
1897616	3191648	fr	\N	Rijeka	t	\N	\N	\N	\N	\N
1897619	3191648	en	\N	Rijeka	\N	\N	\N	\N	\N	\N
1897620	3191648	es	\N	Rijeka	t	\N	\N	\N	\N	\N
1897641	3191648	ru	\N	Риека	\N	\N	\N	\N	\N	\N
5704392	3191648	link	\N	https://en.wikipedia.org/wiki/Rijeka	\N	\N	\N	\N	\N	\N
7482472	3191648	iata	\N	RJK	\N	\N	\N	\N	\N	\N
17682951	3191648	wkdt	\N	Q1647	\N	\N	\N	\N	\N	\N
1365725	3193044	\N	\N	Titograd	\N	\N	\N	\N	\N	\N
1615801	3193044	de	\N	Podgorica	\N	\N	\N	\N	\N	\N
1615802	3193044	en	\N	Podgorica	\N	\N	\N	\N	\N	\N
1615803	3193044	es	\N	Podgorica	\N	\N	\N	\N	\N	\N
1615810	3193044	fr	\N	Podgorica	\N	\N	\N	\N	\N	\N
1615820	3193044	ru	\N	Подгорица	\N	\N	\N	\N	\N	\N
1615824	3193044	zh	CN	波德戈里察	\N	\N	\N	\N	\N	\N
1633406	3193044	ar	\N	بودغوريتسا	\N	\N	\N	\N	\N	\N
2982841	3193044	link	\N	https://en.wikipedia.org/wiki/Podgorica	\N	\N	\N	\N	\N	\N
3056143	3193044	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D0%B4%D0%B3%D0%BE%D1%80%D0%B8%D1%86%D0%B0	\N	\N	\N	\N	\N	\N
7482508	3193044	iata	\N	TGD	\N	\N	\N	\N	\N	\N
7877707	3193044	\N	\N	Podgorica	\N	\N	\N	\N	\N	\N
8192598	3193044	zh	\N	波德戈里察	\N	\N	\N	\N	\N	\N
14848904	3193044	wkdt	\N	Q23564	\N	\N	\N	\N	\N	\N
1368055	3196359	\N	\N	Lubliano	\N	\N	\N	\N	\N	\N
1368056	3196359	\N	\N	Lubiana	\N	\N	\N	\N	\N	\N
1368057	3196359	de	\N	Laibach	\N	\N	\N	t	\N	\N
1595277	3196359	de	\N	Ljubljana	t	\N	\N	\N	\N	\N
1595278	3196359	en	\N	Ljubljana	\N	\N	\N	\N	\N	\N
1595279	3196359	es	\N	Liubliana	\N	\N	\N	\N	\N	\N
1595280	3196359	ar	\N	ليوبليانا	\N	\N	\N	\N	\N	\N
1595290	3196359	fr	\N	Ljubljana	\N	\N	\N	\N	\N	\N
1595308	3196359	ru	\N	Любляна	\N	\N	\N	\N	\N	\N
1595315	3196359	zh	CN	卢布尔雅那	\N	\N	\N	\N	\N	\N
2983026	3196359	link	\N	https://en.wikipedia.org/wiki/Ljubljana	\N	\N	\N	\N	\N	\N
3056175	3196359	link	\N	https://ru.wikipedia.org/wiki/%D0%9B%D1%8E%D0%B1%D0%BB%D1%8F%D0%BD%D0%B0	\N	\N	\N	\N	\N	\N
7483726	3196359	iata	\N	LJU	\N	\N	\N	\N	\N	\N
8185479	3196359	zh	\N	卢布尔雅那	\N	\N	\N	\N	\N	\N
15601788	3196359	wkdt	\N	Q437	\N	\N	\N	\N	\N	\N
1386736	3352136	\N	\N	Windhuk	\N	\N	\N	\N	\N	\N
1595252	3352136	de	\N	Windhuk	\N	\N	\N	t	\N	\N
1595253	3352136	en	\N	Windhoek	\N	\N	\N	\N	\N	\N
1595254	3352136	es	\N	Windhoek	\N	\N	\N	\N	\N	\N
1595256	3352136	ar	\N	ويندهوك	\N	\N	\N	\N	\N	\N
1595259	3352136	fr	\N	Windhoek	\N	\N	\N	\N	\N	\N
1595272	3352136	ru	\N	Виндхук	\N	\N	\N	\N	\N	\N
1634046	3352136	zh	CN	温得和克	\N	\N	\N	\N	\N	\N
1896809	3352136	de	\N	Windhoek	t	\N	\N	\N	\N	\N
2920451	3352136	link	\N	https://en.wikipedia.org/wiki/Windhoek	\N	\N	\N	\N	\N	\N
3056331	3352136	link	\N	https://ru.wikipedia.org/wiki/%D0%92%D0%B8%D0%BD%D0%B4%D1%85%D1%83%D0%BA	\N	\N	\N	\N	\N	\N
8065599	3352136	iata	\N	WDH	\N	\N	\N	\N	\N	\N
8201270	3352136	zh	\N	温得和克	\N	\N	\N	\N	\N	\N
1649363	3370903	de	\N	Jamestown	\N	\N	\N	\N	\N	\N
1649393	3370903	en	\N	Jamestown	\N	\N	\N	\N	\N	\N
1649425	3370903	fr	\N	Jamestown	\N	\N	\N	\N	\N	\N
1649752	3370903	es	\N	Jamestown	\N	\N	\N	\N	\N	\N
2984137	3370903	link	\N	https://en.wikipedia.org/wiki/Jamestown%2C_Saint_Helena	\N	\N	\N	\N	\N	\N
9341941	3370903	ar	\N	جيمس تاون	\N	\N	\N	\N	\N	\N
9341964	3370903	ru	\N	Джеймстаун	\N	\N	\N	\N	\N	\N
9341965	3370903	zh	\N	詹姆斯敦	\N	\N	\N	\N	\N	\N
11710936	3370903	\N	\N	Jamestown	\N	\N	\N	\N	\N	\N
11710937	3370903	iata	\N	HLE	\N	\N	\N	\N	\N	\N
1391719	3374036	\N	\N	The Bridge Town	\N	\N	\N	\N	\N	\N
1595752	3374036	de	\N	Bridgetown	\N	\N	\N	\N	\N	\N
1595753	3374036	en	\N	Bridgetown	\N	\N	\N	\N	\N	\N
1595754	3374036	es	\N	Bridgetown	\N	\N	\N	\N	\N	\N
1595755	3374036	ar	\N	بريدج تاون	\N	\N	\N	\N	\N	\N
1595759	3374036	fr	\N	Bridgetown	\N	\N	\N	\N	\N	\N
1635313	3374036	zh	CN	布里奇敦	\N	\N	\N	\N	\N	\N
2984225	3374036	link	\N	https://en.wikipedia.org/wiki/Bridgetown	\N	\N	\N	\N	\N	\N
3042946	3374036	ru	\N	Бриджтаун	\N	\N	\N	\N	\N	\N
3056349	3374036	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D1%80%D0%B8%D0%B4%D0%B6%D1%82%D0%B0%D1%83%D0%BD	\N	\N	\N	\N	\N	\N
4307425	3374036	\N	\N	Bridgetown	\N	\N	\N	\N	\N	\N
7482743	3374036	iata	\N	BGI	\N	\N	\N	\N	\N	\N
1595734	3374333	de	\N	Praia	\N	\N	\N	\N	\N	\N
1595735	3374333	en	\N	Praia	\N	\N	\N	\N	\N	\N
1595736	3374333	es	\N	Praia	\N	\N	\N	\N	\N	\N
1595738	3374333	fr	\N	Praia	\N	\N	\N	\N	\N	\N
1595751	3374333	zh	TW	培亞	\N	\N	\N	\N	\N	\N
1635519	3374333	ru	\N	Прая	\N	\N	\N	\N	\N	\N
2984261	3374333	link	\N	https://en.wikipedia.org/wiki/Praia	\N	\N	\N	\N	\N	\N
3056353	3374333	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D1%80%D0%B0%D1%8F	\N	\N	\N	\N	\N	\N
7482777	3374333	iata	\N	RAI	\N	\N	\N	\N	\N	\N
8222163	3374333	ar	\N	برايا	\N	\N	\N	\N	\N	\N
8222181	3374333	zh	\N	培亞	\N	\N	\N	\N	\N	\N
20739722	3374333	\N	\N	Nossa Senhora da Graça	\N	\N	\N	\N	\N	\N
1393404	3378644	\N	\N	Demerara	\N	\N	\N	\N	\N	\N
1595316	3378644	de	\N	Georgetown	\N	\N	\N	\N	\N	\N
1595317	3378644	en	\N	Georgetown	\N	\N	\N	\N	\N	\N
1595318	3378644	es	\N	Georgetown	\N	\N	\N	\N	\N	\N
1595319	3378644	ar	\N	جورج توغن	\N	\N	\N	\N	\N	\N
1595324	3378644	fr	\N	Georgetown	\N	\N	\N	\N	\N	\N
1595333	3378644	ru	\N	Джорджтаун	\N	\N	\N	\N	\N	\N
1634976	3378644	ar	\N	جورج تاون	\N	\N	\N	\N	\N	\N
1634979	3378644	zh	CN	乔治敦	\N	\N	\N	\N	\N	\N
2984335	3378644	link	\N	https://en.wikipedia.org/wiki/Georgetown%2C_Guyana	\N	\N	\N	\N	\N	\N
3056358	3378644	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D0%B6%D0%BE%D1%80%D0%B4%D0%B6%D1%82%D0%B0%D1%83%D0%BD	\N	\N	\N	\N	\N	\N
7485444	3378644	iata	\N	GEO	\N	\N	\N	\N	\N	\N
8212398	3378644	zh	\N	乔治敦	\N	\N	\N	\N	\N	\N
1636840	3382160	de	\N	Cayenne	\N	\N	\N	\N	\N	\N
1636842	3382160	es	\N	Cayena	\N	\N	\N	\N	\N	\N
1636843	3382160	en	\N	Cayenne	\N	\N	\N	\N	\N	\N
1636847	3382160	fr	\N	Cayenne	\N	\N	\N	\N	\N	\N
1987697	3382160	ru	\N	Кайенна	\N	\N	\N	\N	\N	\N
2417651	3382160	post	\N	97300	\N	\N	\N	\N	\N	\N
3056361	3382160	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D0%B9%D0%B5%D0%BD%D0%BD%D0%B0	\N	\N	\N	\N	\N	\N
4411640	3382160	\N	\N	Cayenne	\N	\N	\N	\N	\N	\N
5423934	3382160	link	\N	https://en.wikipedia.org/wiki/Cayenne	\N	\N	\N	\N	\N	\N
7003688	3382160	post	\N	97305 CEDEX	\N	\N	\N	\N	\N	\N
7003689	3382160	post	\N	97306 CEDEX	\N	\N	\N	\N	\N	\N
7003690	3382160	post	\N	97307 CEDEX	\N	\N	\N	\N	\N	\N
7003691	3382160	post	\N	97308 CEDEX	\N	\N	\N	\N	\N	\N
7003692	3382160	post	\N	97309 CEDEX	\N	\N	\N	\N	\N	\N
7003693	3382160	post	\N	97321 CEDEX	\N	\N	\N	\N	\N	\N
7003694	3382160	post	\N	97322 CEDEX	\N	\N	\N	\N	\N	\N
7003695	3382160	post	\N	97323 CEDEX	\N	\N	\N	\N	\N	\N
7003696	3382160	post	\N	97324 CEDEX	\N	\N	\N	\N	\N	\N
7003697	3382160	post	\N	97325 CEDEX	\N	\N	\N	\N	\N	\N
7003698	3382160	post	\N	97326 CEDEX	\N	\N	\N	\N	\N	\N
7003699	3382160	post	\N	97327 CEDEX	\N	\N	\N	\N	\N	\N
7003700	3382160	post	\N	97328 CEDEX	\N	\N	\N	\N	\N	\N
7003701	3382160	post	\N	97329 CEDEX	\N	\N	\N	\N	\N	\N
7003702	3382160	post	\N	97331 CEDEX	\N	\N	\N	\N	\N	\N
7003703	3382160	post	\N	97332 CEDEX	\N	\N	\N	\N	\N	\N
7003705	3382160	post	\N	97333 CEDEX	\N	\N	\N	\N	\N	\N
7003706	3382160	post	\N	97334 CEDEX	\N	\N	\N	\N	\N	\N
7003707	3382160	post	\N	97335 CEDEX	\N	\N	\N	\N	\N	\N
7003708	3382160	post	\N	97336 CEDEX	\N	\N	\N	\N	\N	\N
7003709	3382160	post	\N	97337 CEDEX	\N	\N	\N	\N	\N	\N
7003710	3382160	post	\N	97338 CEDEX	\N	\N	\N	\N	\N	\N
7003711	3382160	post	\N	97339 CEDEX	\N	\N	\N	\N	\N	\N
7003714	3382160	post	\N	97341 CEDEX	\N	\N	\N	\N	\N	\N
7003715	3382160	post	\N	97342 CEDEX	\N	\N	\N	\N	\N	\N
7003720	3382160	post	\N	97343 CEDEX	\N	\N	\N	\N	\N	\N
7003723	3382160	post	\N	97344 CEDEX	\N	\N	\N	\N	\N	\N
7003727	3382160	post	\N	97345 CEDEX	\N	\N	\N	\N	\N	\N
7003728	3382160	post	\N	97346 CEDEX	\N	\N	\N	\N	\N	\N
7003730	3382160	post	\N	97347 CEDEX	\N	\N	\N	\N	\N	\N
7003753	3382160	post	\N	97391 CEDEX 2	\N	\N	\N	\N	\N	\N
7003754	3382160	post	\N	97392 CEDEX 2	\N	\N	\N	\N	\N	\N
7003755	3382160	post	\N	97399 CEDEX	\N	\N	\N	\N	\N	\N
7486319	3382160	iata	\N	CAY	\N	\N	\N	\N	\N	\N
8208928	3382160	ar	\N	كايين	\N	\N	\N	\N	\N	\N
8208932	3382160	zh	\N	開雲	\N	\N	\N	\N	\N	\N
1595394	3383330	de	\N	Paramaribo	\N	\N	\N	\N	\N	\N
1595395	3383330	en	\N	Paramaribo	\N	\N	\N	\N	\N	\N
1595396	3383330	es	\N	Paramaribo	\N	\N	\N	\N	\N	\N
1595397	3383330	ar	\N	باراماريبو	\N	\N	\N	\N	\N	\N
1595402	3383330	fr	\N	Paramaribo	\N	\N	\N	\N	\N	\N
1595414	3383330	ru	\N	Парамарибо	\N	\N	\N	\N	\N	\N
1634740	3383330	zh	CN	帕拉马里博	\N	\N	\N	\N	\N	\N
2920624	3383330	link	\N	https://en.wikipedia.org/wiki/Paramaribo	\N	\N	\N	\N	\N	\N
3056363	3383330	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D1%80%D0%B0%D0%BC%D0%B0%D1%80%D0%B8%D0%B1%D0%BE	\N	\N	\N	\N	\N	\N
7482438	3383330	iata	\N	PBM	\N	\N	\N	\N	\N	\N
8296278	3383330	zh	\N	帕拉马里博	\N	\N	\N	\N	\N	\N
1980672	3413829	es	\N	Reikiavik	\N	\N	\N	\N	\N	\N
1980673	3413829	de	\N	Reykjavík	\N	\N	\N	\N	\N	\N
1980675	3413829	en	\N	Reykjavík	\N	\N	\N	\N	\N	\N
1980676	3413829	fr	\N	Reykjavik	\N	\N	\N	\N	\N	\N
1980678	3413829	ar	\N	ريكيافيك	\N	\N	\N	\N	\N	\N
1980716	3413829	ru	\N	Рейкьявик	\N	\N	\N	\N	\N	\N
1980728	3413829	zh	\N	雷克亞維克	\N	\N	\N	\N	\N	\N
1980729	3413829	zh	\N	雷克雅維克	\N	\N	\N	\N	\N	\N
2427762	3413829	en	\N	Reykjavik	t	t	\N	\N	\N	\N
2920087	3413829	link	\N	https://en.wikipedia.org/wiki/Reykjav%C3%ADk	\N	\N	\N	\N	\N	\N
3056376	3413829	link	\N	https://ru.wikipedia.org/wiki/%D0%A0%D0%B5%D0%B9%D0%BA%D1%8C%D1%8F%D0%B2%D0%B8%D0%BA	\N	\N	\N	\N	\N	\N
7636428	3413829	iata	\N	REK	\N	\N	\N	\N	\N	\N
8515134	3413829	post	\N	101	t	\N	\N	\N	\N	\N
8515293	3413829	post	\N	103	\N	\N	\N	\N	\N	\N
8515294	3413829	post	\N	104	\N	\N	\N	\N	\N	\N
8515296	3413829	post	\N	105	\N	\N	\N	\N	\N	\N
8515303	3413829	post	\N	107	\N	\N	\N	\N	\N	\N
8515304	3413829	post	\N	108	\N	\N	\N	\N	\N	\N
8515305	3413829	post	\N	109	\N	\N	\N	\N	\N	\N
8515306	3413829	post	\N	110	\N	\N	\N	\N	\N	\N
8515307	3413829	post	\N	111	\N	\N	\N	\N	\N	\N
8515308	3413829	post	\N	112	\N	\N	\N	\N	\N	\N
8515309	3413829	post	\N	113	\N	\N	\N	\N	\N	\N
8515310	3413829	post	\N	116	\N	\N	\N	\N	\N	\N
8515311	3413829	post	\N	150	\N	\N	\N	\N	\N	\N
8515312	3413829	post	\N	155	\N	\N	\N	\N	\N	\N
1404377	3421319	\N	\N	Godthaab	\N	\N	\N	\N	\N	\N
1404378	3421319	\N	\N	Nuk	\N	\N	\N	\N	\N	\N
1649348	3421319	de	\N	Nuuk (Godthåb)	\N	\N	\N	\N	\N	\N
1649408	3421319	fr	\N	Nuuk (Godthåb)	\N	\N	\N	\N	\N	\N
1649733	3421319	es	\N	Nuuk	\N	\N	\N	\N	\N	\N
1896924	3421319	de	\N	Nuuk	\N	\N	\N	\N	\N	\N
1896925	3421319	en	\N	Nuuk	t	t	\N	\N	\N	\N
1896926	3421319	fr	\N	Nuuk	t	\N	\N	\N	\N	\N
1896948	3421319	ru	\N	Нуук	t	\N	\N	\N	\N	\N
1896954	3421319	zh	CN	努克	\N	\N	\N	\N	\N	\N
2984618	3421319	link	\N	https://en.wikipedia.org/wiki/Nuuk	\N	\N	\N	\N	\N	\N
3056378	3421319	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D1%83%D0%BA	\N	\N	\N	\N	\N	\N
7484168	3421319	iata	\N	GOH	\N	\N	\N	\N	\N	\N
8210824	3421319	ar	\N	نوك	t	\N	\N	\N	\N	\N
8210839	3421319	zh	\N	努克	\N	\N	\N	\N	\N	\N
17755741	3421319	wkdt	\N	Q226	\N	\N	\N	\N	\N	\N
1649359	3424934	de	\N	Saint-Pierre	\N	\N	\N	\N	\N	\N
1649389	3424934	en	\N	Saint-Pierre	\N	\N	\N	\N	\N	\N
1649421	3424934	fr	\N	Saint-Pierre	\N	\N	\N	\N	\N	\N
1649747	3424934	es	\N	Saint-Pierre	\N	\N	\N	\N	\N	\N
2729582	3424934	post	\N	97500	\N	\N	\N	\N	\N	\N
2984663	3424934	link	\N	https://en.wikipedia.org/wiki/Saint-Pierre%2C_Saint_Pierre_and_Miquelon	\N	\N	\N	\N	\N	\N
3058161	3424934	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%BD-%D0%9F%D1%8C%D0%B5%D1%80_%28%D0%A1%D0%B5%D0%BD-%D0%9F%D1%8C%D0%B5%D1%80_%D0%B8_%D0%9C%D0%B8%D0%BA%D0%B5%D0%BB%D0%BE%D0%BD%29	\N	\N	\N	\N	\N	\N
8543054	3424934	iata	\N	FSP	\N	\N	\N	\N	\N	\N
1639604	3426466	es	\N	Grytviken	\N	\N	\N	\N	\N	\N
1639605	3426466	de	\N	Grytviken	\N	\N	\N	\N	\N	\N
1639607	3426466	en	\N	Grytviken	\N	\N	\N	\N	\N	\N
1639609	3426466	fr	\N	Grytviken	\N	\N	\N	\N	\N	\N
1639615	3426466	ru	\N	Грютвикен	\N	\N	\N	\N	\N	\N
2984744	3426466	link	\N	https://en.wikipedia.org/wiki/Grytviken	\N	\N	\N	\N	\N	\N
3056383	3426466	link	\N	https://ru.wikipedia.org/wiki/%D0%93%D1%80%D1%8E%D1%82%D0%B2%D0%B8%D0%BA%D0%B5%D0%BD	\N	\N	\N	\N	\N	\N
8309260	3426466	zh	\N	古利德維肯	\N	\N	\N	\N	\N	\N
1407563	3426691	\N	\N	Port Stanley	\N	\N	\N	\N	\N	\N
1407564	3426691	\N	\N	Stanley Harbour	\N	\N	\N	\N	\N	\N
1596422	3426691	de	\N	Port Stanley	\N	\N	\N	\N	\N	\N
1596423	3426691	en	\N	Stanley	t	\N	\N	\N	\N	\N
1596424	3426691	es	\N	Puerto Argentino	t	\N	\N	\N	\N	\N
1596426	3426691	fr	\N	Port Stanley	\N	\N	\N	\N	\N	\N
2920799	3426691	link	\N	https://en.wikipedia.org/wiki/Stanley%2C_Falkland_Islands	\N	\N	\N	\N	\N	\N
4334850	3426691	\N	\N	Stanley	\N	\N	\N	\N	\N	\N
8291898	3426691	ar	\N	ستانلي	\N	\N	\N	\N	\N	\N
8291899	3426691	ru	\N	Порт-Стэнли	\N	\N	\N	\N	\N	\N
8291900	3426691	zh	\N	斯坦利	\N	\N	\N	\N	\N	\N
9061307	3426691	es	\N	Puerto Stanley	\N	\N	\N	\N	\N	\N
9709684	3426691	en	\N	Port Stanley	\N	\N	\N	\N	\N	\N
12186829	3426691	iata	\N	PSY	\N	\N	\N	\N	\N	\N
15792626	3426691	wkdt	\N	Q12245	\N	\N	\N	\N	\N	\N
1649343	3435910	de	\N	Buenos Aires	\N	\N	\N	\N	\N	\N
1649372	3435910	en	\N	Buenos Aires	\N	\N	\N	\N	\N	\N
1649403	3435910	fr	\N	Buenos Aires	\N	\N	\N	\N	\N	\N
1649727	3435910	es	\N	Ciudad Autónoma de Buenos Aires	\N	\N	\N	\N	\N	\N
2426897	3435910	ru	\N	Буэнос-Айрес	\N	\N	\N	\N	\N	\N
2919849	3435910	link	\N	https://en.wikipedia.org/wiki/Buenos_Aires	\N	\N	\N	\N	\N	\N
3056390	3435910	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D1%83%D1%8D%D0%BD%D0%BE%D1%81-%D0%90%D0%B9%D1%80%D0%B5%D1%81	\N	\N	\N	\N	\N	\N
3075623	3435910	es	\N	Buenos Aires	t	\N	\N	\N	\N	\N
5810162	3435910	zh	\N	布宜诺斯艾利斯	\N	\N	\N	\N	\N	\N
5883015	3435910	ar	\N	بوينس آيرس	\N	\N	\N	\N	\N	\N
5883038	3435910	zh	TW	布宜諾斯艾利斯	\N	\N	\N	\N	\N	\N
6910496	3435910	es	\N	Baires	\N	t	t	t	\N	\N
6910497	3435910	es	\N	Ciudad de La Santísima Trinidad y Puerto de Santa María del Buen Ayre	\N	\N	\N	t	\N	\N
6910498	3435910	es	\N	Santa María del Buen Ayre	\N	\N	\N	t	\N	\N
7092202	3435910	iata	\N	BUE	\N	\N	\N	\N	\N	\N
10782221	3435910	link	\N	http://id.loc.gov/authorities/names/n79079054	\N	\N	\N	\N	\N	\N
19466735	3435910	wkdt	\N	Q1486	\N	\N	\N	\N	\N	\N
1410470	3439389	\N	\N	Nuestra Señora Santa María de la Asunción	\N	\N	\N	\N	\N	\N
1592670	3439389	de	\N	Asunción	\N	\N	\N	\N	\N	\N
1592671	3439389	en	\N	Asunción	\N	\N	\N	\N	\N	\N
1592672	3439389	es	\N	Asunción	\N	\N	\N	\N	\N	\N
1592673	3439389	ar	\N	أسونسيون	\N	\N	\N	\N	\N	\N
1592679	3439389	fr	\N	Asunción	\N	\N	\N	\N	\N	\N
1592692	3439389	ru	\N	Асунсьон	\N	\N	\N	\N	\N	\N
1621063	3439389	zh	\N	亞松森	\N	\N	\N	\N	\N	\N
2920167	3439389	link	\N	https://en.wikipedia.org/wiki/Asunci%C3%B3n	\N	\N	\N	\N	\N	\N
3056394	3439389	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D1%81%D1%83%D0%BD%D1%81%D1%8C%D0%BE%D0%BD	\N	\N	\N	\N	\N	\N
3075488	3439389	\N	\N	La Muy Noble y Leal Ciudad de Nuestra Señora Santa María de la Asunción	\N	\N	\N	\N	\N	\N
8065732	3439389	iata	\N	ASU	\N	\N	\N	\N	\N	\N
1412846	3441575	\N	\N	Ciudad de Montevideo	\N	\N	\N	\N	\N	\N
1592931	3441575	de	\N	Montevideo	\N	\N	\N	\N	\N	\N
1592932	3441575	en	\N	Montevideo	\N	t	\N	\N	\N	\N
1592933	3441575	es	\N	Montevideo	\N	\N	\N	\N	\N	\N
1592934	3441575	ar	\N	مونتفيدو	\N	\N	\N	\N	\N	\N
1592941	3441575	fr	\N	Montevideo	\N	\N	\N	\N	\N	\N
1592957	3441575	ru	\N	Монтевидео	\N	\N	\N	\N	\N	\N
1592962	3441575	zh	\N	蒙特維多	\N	\N	\N	\N	\N	\N
1633622	3441575	zh	\N	蒙得维的亚	\N	\N	\N	\N	\N	\N
2920623	3441575	link	\N	https://en.wikipedia.org/wiki/Montevideo	\N	\N	\N	\N	\N	\N
7484261	3441575	iata	\N	MVD	\N	\N	\N	\N	\N	\N
17681617	3441575	es	\N	Muy Fiel y Reconquistadora Ciudad de San Felipe y Santiago de Montevideo	\N	\N	\N	t	\N	\N
1592021	3469058	de	\N	Brasília	\N	\N	\N	\N	\N	\N
1592022	3469058	en	\N	Brasília	\N	\N	\N	\N	\N	\N
1592023	3469058	es	\N	Brasilia	\N	\N	\N	\N	\N	\N
1592024	3469058	ar	\N	برازيليا	\N	\N	\N	\N	\N	\N
1592032	3469058	fr	\N	Brasilia	\N	\N	\N	\N	\N	\N
1592049	3469058	ru	\N	Бразилиа	\N	\N	\N	\N	\N	\N
1592054	3469058	zh	CN	巴西利亚	\N	\N	\N	\N	\N	\N
2920216	3469058	link	\N	https://en.wikipedia.org/wiki/Bras%C3%ADlia	\N	\N	\N	\N	\N	\N
3056420	3469058	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D1%80%D0%B0%D0%B7%D0%B8%D0%BB%D0%B8%D0%B0	\N	\N	\N	\N	\N	\N
5756565	3469058	ru	\N	Бразилия	t	\N	\N	\N	\N	\N
7948150	3469058	iata	\N	BSB	\N	\N	\N	\N	\N	\N
8697747	3469058	zh	\N	巴西利亚	\N	\N	\N	\N	\N	\N
19467406	3469058	wkdt	\N	Q2844	\N	\N	\N	\N	\N	\N
3043252	3489854	ru	\N	Кингстон	\N	\N	\N	\N	\N	\N
5424022	3489854	link	\N	https://en.wikipedia.org/wiki/Kingston,_Jamaica	\N	\N	\N	\N	\N	\N
7484080	3489854	iata	\N	KIN	\N	\N	\N	\N	\N	\N
8570922	3489854	\N	\N	Kingston	\N	\N	\N	\N	\N	\N
8570927	3489854	en	\N	Kingston	\N	\N	\N	\N	\N	\N
8571046	3489854	zh	\N	京斯敦	\N	\N	\N	\N	\N	\N
9495647	3489854	de	\N	Kingston	t	\N	\N	\N	\N	\N
9495648	3489854	fr	\N	Kingston	t	\N	\N	\N	\N	\N
10782252	3489854	link	\N	http://id.loc.gov/authorities/names/no2010010661	\N	\N	\N	\N	\N	\N
1428475	3492908	\N	\N	Ciudad Trujillo	\N	\N	\N	t	1936	1961
1428476	3492908	\N	\N	Santo Domingo de Guzmán	\N	\N	\N	\N	\N	\N
1428477	3492908	en	\N	Santo Domingo	t	\N	\N	\N	\N	\N
1428478	3492908	en	\N	Santo Domingo City	\N	\N	\N	\N	\N	\N
1428479	3492908	fr	\N	Saint Domingue	\N	\N	\N	\N	\N	\N
2426899	3492908	ru	\N	Санто-Доминго	\N	\N	\N	\N	\N	\N
2920066	3492908	link	\N	https://en.wikipedia.org/wiki/Santo_Domingo	\N	\N	\N	\N	\N	\N
7482658	3492908	iata	\N	SDQ	\N	\N	\N	\N	\N	\N
15431750	3492908	wkdt	\N	Q34820	\N	\N	\N	\N	\N	\N
19466730	3492908	de	\N	Santo Domingo	\N	\N	\N	\N	\N	\N
19466732	3492908	es	\N	Santo Domingo	\N	\N	\N	\N	\N	\N
19466733	3492908	zh	\N	聖多明哥	\N	\N	\N	\N	\N	\N
1616598	3513090	de	\N	Willemstad	\N	\N	\N	\N	\N	\N
1616599	3513090	en	\N	Willemstad	\N	\N	\N	\N	\N	\N
1616603	3513090	fr	\N	Willemstad	\N	\N	\N	\N	\N	\N
1901939	3513090	es	\N	Willemstad	\N	\N	\N	\N	\N	\N
1989423	3513090	zh	\N	威廉斯塔德	\N	\N	\N	\N	\N	\N
2985649	3513090	link	\N	https://en.wikipedia.org/wiki/Willemstad	\N	\N	\N	\N	\N	\N
3056433	3513090	link	\N	https://ru.wikipedia.org/wiki/%D0%92%D0%B8%D0%BB%D0%BB%D0%B5%D0%BC%D1%81%D1%82%D0%B0%D0%B4	\N	\N	\N	\N	\N	\N
8309220	3513090	ar	\N	ويلمستاد	\N	\N	\N	\N	\N	\N
8309229	3513090	ru	\N	Виллемстад	\N	\N	\N	\N	\N	\N
15775032	3513090	wkdt	\N	Q132679	\N	\N	\N	\N	\N	\N
1435439	3513392	en	\N	Filipsburg	\N	\N	\N	\N	\N	\N
1435440	3513392	\N	\N	Great Bay	\N	\N	\N	\N	\N	\N
2698004	3513392	ru	\N	Филипсбург	\N	\N	\N	\N	\N	\N
2985653	3513392	link	\N	https://en.wikipedia.org/wiki/Philipsburg%2C_Sint_Maarten	\N	\N	\N	\N	\N	\N
3058166	3513392	link	\N	https://ru.wikipedia.org/wiki/%D0%A4%D0%B8%D0%BB%D0%B8%D0%BF%D1%81%D0%B1%D1%83%D1%80%D0%B3_%28%D0%A1%D0%B8%D0%BD%D1%82-%D0%9C%D0%B0%D0%B0%D1%80%D1%82%D0%B5%D0%BD%29	\N	\N	\N	\N	\N	\N
5763776	3513392	en	\N	Philipsburg	t	\N	\N	\N	\N	\N
11407955	3513392	zh	\N	菲利普斯堡	\N	\N	\N	\N	\N	\N
15617040	3513392	wkdt	\N	Q30958	\N	\N	\N	\N	\N	\N
18328268	3513392	de	\N	Philipsburg	\N	\N	\N	\N	\N	\N
18328286	3513392	es	\N	Philipsburg	\N	\N	\N	\N	\N	\N
18328287	3513392	ar	\N	فيليبسبورج	\N	\N	\N	\N	\N	\N
18328298	3513392	fr	\N	Philipsburg	\N	\N	\N	\N	\N	\N
1435520	3513563	\N	\N	Playa	\N	\N	\N	\N	\N	\N
4224176	3513563	\N	\N	Kralendijk	\N	\N	\N	\N	\N	\N
5711818	3513563	link	\N	https://en.wikipedia.org/wiki/Kralendijk	\N	\N	\N	\N	\N	\N
9387695	3513563	ru	\N	Кралендейк	\N	\N	\N	\N	\N	\N
9387697	3513563	zh	\N	克拉伦代克	\N	\N	\N	\N	\N	\N
9709946	3513563	fr	\N	Kralendijk	t	\N	\N	\N	\N	\N
9709947	3513563	en	\N	Kralendijk	t	\N	\N	\N	\N	\N
9709948	3513563	de	\N	Kralendijk	t	\N	\N	\N	\N	\N
11383168	3513563	ar	\N	كراليندايك	\N	\N	\N	\N	\N	\N
1443040	3530597	es	\N	Ciudad de México	t	\N	\N	\N	\N	\N
1443041	3530597	es	\N	México Distrito Federal	\N	\N	\N	\N	\N	\N
1596716	3530597	de	\N	Mexiko-Stadt	\N	\N	\N	\N	\N	\N
1596717	3530597	en	\N	Mexico City	t	t	\N	\N	\N	\N
1596718	3530597	ar	\N	مدينة مكسيكو	\N	\N	\N	\N	\N	\N
1596728	3530597	fr	\N	Mexico	\N	\N	\N	\N	\N	\N
1596747	3530597	ru	\N	Мехико	\N	\N	\N	\N	\N	\N
1596756	3530597	zh	\N	墨西哥城	\N	\N	\N	\N	\N	\N
1603378	3530597	es	\N	Ciudad de Méjico	\N	\N	\N	\N	\N	\N
1981131	3530597	es	\N	México	\N	\N	\N	\N	\N	\N
2170735	3530597	es	\N	Mexico D.F.	\N	\N	\N	\N	\N	\N
2430964	3530597	\N	\N	Mexico DF	\N	\N	\N	\N	\N	\N
2920168	3530597	link	\N	https://en.wikipedia.org/wiki/Mexico_City	\N	\N	\N	\N	\N	\N
3056470	3530597	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B5%D1%85%D0%B8%D0%BA%D0%BE	\N	\N	\N	\N	\N	\N
3074616	3530597	es	\N	Valle de México	\N	\N	\N	\N	\N	\N
6634007	3530597	iata	\N	MEX	\N	\N	\N	\N	\N	\N
10132001	3530597	link	\N	http://id.loc.gov/authorities/names/n79093328	\N	\N	\N	\N	\N	\N
16724867	3530597	abbr	\N	Cdmx	\N	\N	\N	\N	\N	\N
19253612	3530597	wkdt	\N	Q1489	\N	\N	\N	\N	\N	\N
1592072	3553478	de	\N	Havanna	\N	\N	\N	\N	\N	\N
1592073	3553478	en	\N	Havana	\N	\N	\N	\N	\N	\N
1592074	3553478	es	\N	La Habana	\N	\N	\N	\N	\N	\N
1592075	3553478	ar	\N	هافانا	\N	\N	\N	\N	\N	\N
1592083	3553478	fr	\N	La Havane	\N	\N	\N	\N	\N	\N
1592099	3553478	ru	\N	Гавана	\N	\N	\N	\N	\N	\N
1592105	3553478	zh	\N	哈瓦那	\N	\N	\N	\N	\N	\N
2919885	3553478	link	\N	https://en.wikipedia.org/wiki/Havana	\N	\N	\N	\N	\N	\N
7484439	3553478	iata	\N	HAV	\N	\N	\N	\N	\N	\N
20347767	3553478	wkdt	\N	Q1563	\N	\N	\N	\N	\N	\N
1453112	3570675	en	\N	Fort Royal	\N	\N	\N	t	\N	\N
1453113	3570675	\N	\N	Le Fort-de-France	\N	\N	\N	\N	\N	\N
1595771	3570675	de	\N	Fort-de-France	\N	\N	\N	\N	\N	\N
1595772	3570675	en	\N	Fort-de-France	\N	\N	\N	\N	\N	\N
1595773	3570675	fr	\N	Fort-de-France	t	\N	\N	\N	\N	\N
1649742	3570675	es	\N	Fort-de-France	\N	\N	\N	\N	\N	\N
2417725	3570675	post	\N	97200	t	\N	\N	\N	\N	\N
2729396	3570675	post	\N	97234	\N	\N	\N	\N	\N	\N
2985988	3570675	link	\N	https://en.wikipedia.org/wiki/Fort-de-France	\N	\N	\N	\N	\N	\N
3043355	3570675	ru	\N	Форт-де-Франс	\N	\N	\N	\N	\N	\N
3056487	3570675	link	\N	https://ru.wikipedia.org/wiki/%D0%A4%D0%BE%D1%80-%D0%B4%D0%B5-%D0%A4%D1%80%D0%B0%D0%BD%D1%81	\N	\N	\N	\N	\N	\N
7003623	3570675	post	\N	97201 CEDEX	\N	\N	\N	\N	\N	\N
7003624	3570675	post	\N	97202 CEDEX	\N	\N	\N	\N	\N	\N
7003625	3570675	post	\N	97203 CEDEX	\N	\N	\N	\N	\N	\N
7003626	3570675	post	\N	97204 CEDEX	\N	\N	\N	\N	\N	\N
7003627	3570675	post	\N	97205 CEDEX	\N	\N	\N	\N	\N	\N
7003628	3570675	post	\N	97206 CEDEX	\N	\N	\N	\N	\N	\N
7003629	3570675	post	\N	97207 CEDEX	\N	\N	\N	\N	\N	\N
7003630	3570675	post	\N	97208 CEDEX	\N	\N	\N	\N	\N	\N
7003631	3570675	post	\N	97209 CEDEX	\N	\N	\N	\N	\N	\N
7003633	3570675	post	\N	97219 CEDEX	\N	\N	\N	\N	\N	\N
7003634	3570675	post	\N	97241 CEDEX	\N	\N	\N	\N	\N	\N
7003635	3570675	post	\N	97242 CEDEX	\N	\N	\N	\N	\N	\N
7003636	3570675	post	\N	97243 CEDEX	\N	\N	\N	\N	\N	\N
7003637	3570675	post	\N	97244 CEDEX	\N	\N	\N	\N	\N	\N
7003638	3570675	post	\N	97245 CEDEX	\N	\N	\N	\N	\N	\N
7003639	3570675	post	\N	97246 CEDEX	\N	\N	\N	\N	\N	\N
7003640	3570675	post	\N	97247 CEDEX	\N	\N	\N	\N	\N	\N
7003641	3570675	post	\N	97248 CEDEX	\N	\N	\N	\N	\N	\N
7003642	3570675	post	\N	97249 CEDEX	\N	\N	\N	\N	\N	\N
7003643	3570675	post	\N	97251 CEDEX	\N	\N	\N	\N	\N	\N
7003644	3570675	post	\N	97252 CEDEX	\N	\N	\N	\N	\N	\N
7003645	3570675	post	\N	97253 CEDEX	\N	\N	\N	\N	\N	\N
7003646	3570675	post	\N	97254 CEDEX	\N	\N	\N	\N	\N	\N
7003647	3570675	post	\N	97255 CEDEX	\N	\N	\N	\N	\N	\N
7003648	3570675	post	\N	97256 CEDEX	\N	\N	\N	\N	\N	\N
7003649	3570675	post	\N	97257 CEDEX	\N	\N	\N	\N	\N	\N
7003650	3570675	post	\N	97258 CEDEX	\N	\N	\N	\N	\N	\N
7003651	3570675	post	\N	97259 CEDEX	\N	\N	\N	\N	\N	\N
7003652	3570675	post	\N	97261 CEDEX	\N	\N	\N	\N	\N	\N
7003653	3570675	post	\N	97262 CEDEX	\N	\N	\N	\N	\N	\N
7003654	3570675	post	\N	97263 CEDEX	\N	\N	\N	\N	\N	\N
7003655	3570675	post	\N	97264 CEDEX	\N	\N	\N	\N	\N	\N
7003656	3570675	post	\N	97265 CEDEX	\N	\N	\N	\N	\N	\N
7003657	3570675	post	\N	97266 CEDEX	\N	\N	\N	\N	\N	\N
7003658	3570675	post	\N	97267 CEDEX	\N	\N	\N	\N	\N	\N
7003659	3570675	post	\N	97268 CEDEX	\N	\N	\N	\N	\N	\N
7003660	3570675	post	\N	97269 CEDEX	\N	\N	\N	\N	\N	\N
7003687	3570675	post	\N	97299 CEDEX	\N	\N	\N	\N	\N	\N
8065541	3570675	iata	\N	FDF	\N	\N	\N	\N	\N	\N
8203766	3570675	ar	\N	فور دو فرانس	\N	\N	\N	\N	\N	\N
8203780	3570675	ru	\N	Фор-де-Франс	\N	\N	\N	\N	\N	\N
8203781	3570675	zh	\N	法兰西堡	\N	\N	\N	\N	\N	\N
11800569	3570675	fr	\N	Fort Royale	\N	\N	\N	t	\N	\N
20024456	3570675	\N	\N	Fort de France	\N	\N	\N	\N	\N	\N
1453566	3571824	\N	\N	City of Nassau	\N	\N	\N	\N	\N	\N
1453567	3571824	\N	\N	Nassau City	\N	\N	\N	\N	\N	\N
1595355	3571824	de	\N	Nassau	\N	\N	\N	\N	\N	\N
1595356	3571824	en	\N	Nassau	\N	\N	\N	\N	\N	\N
1595357	3571824	es	\N	Nasáu	\N	\N	\N	\N	\N	\N
1595361	3571824	fr	\N	Nassau	\N	\N	\N	\N	\N	\N
1635317	3571824	ru	\N	Нассау	\N	\N	\N	\N	\N	\N
1635319	3571824	zh	CN	拿骚	\N	\N	\N	\N	\N	\N
2986002	3571824	link	\N	https://en.wikipedia.org/wiki/Nassau%2C_Bahamas	\N	\N	\N	\N	\N	\N
3056489	3571824	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D0%B0%D1%81%D1%81%D0%B0%D1%83_%28%D0%91%D0%B0%D0%B3%D0%B0%D0%BC%D1%8B%29	\N	\N	\N	\N	\N	\N
3056490	3571824	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D0%B0%D1%81%D1%81%D0%B0%D1%83	\N	\N	\N	\N	\N	\N
7483351	3571824	iata	\N	NAS	\N	\N	\N	\N	\N	\N
8291870	3571824	ar	\N	ناساو	\N	\N	\N	\N	\N	\N
8291882	3571824	zh	\N	拿骚	\N	\N	\N	\N	\N	\N
1649345	3573197	de	\N	Hamilton	\N	\N	\N	\N	\N	\N
1649375	3573197	en	\N	Hamilton	\N	\N	\N	\N	\N	\N
1649405	3573197	fr	\N	Hamilton	\N	\N	\N	\N	\N	\N
1649729	3573197	es	\N	Hamilton	\N	\N	\N	\N	\N	\N
2986034	3573197	link	\N	https://en.wikipedia.org/wiki/Hamilton%2C_Bermuda	\N	\N	\N	\N	\N	\N
3058170	3573197	link	\N	https://ru.wikipedia.org/wiki/%D0%93%D0%B0%D0%BC%D0%B8%D0%BB%D1%8C%D1%82%D0%BE%D0%BD_%28%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%2C_%D0%91%D0%B5%D1%80%D0%BC%D1%83%D0%B4%D1%8B%29	\N	\N	\N	\N	\N	\N
7482713	3573197	iata	\N	BDA	\N	\N	\N	t	\N	\N
8296345	3573197	ar	\N	هاميلتون	\N	\N	\N	\N	\N	\N
8296353	3573197	ru	\N	Гамильтон	\N	\N	\N	\N	\N	\N
8296354	3573197	zh	\N	哈密尔顿	\N	\N	\N	\N	\N	\N
1454108	3573374	\N	\N	Valley	\N	\N	\N	\N	\N	\N
1649402	3573374	fr	\N	The Valley	\N	\N	\N	\N	\N	\N
1994381	3573374	es	\N	El Valle	\N	\N	\N	\N	\N	\N
1994383	3573374	de	\N	The Valley	\N	\N	\N	\N	\N	\N
1994384	3573374	en	\N	The Valley	\N	\N	\N	\N	\N	\N
2986036	3573374	link	\N	https://en.wikipedia.org/wiki/The_Valley%2C_Anguilla	\N	\N	\N	\N	\N	\N
3043356	3573374	ru	\N	Валли	\N	\N	\N	\N	\N	\N
9368245	3573374	zh	\N	瓦利	\N	\N	\N	\N	\N	\N
1454308	3573890	\N	\N	City of Port-of-Spain	\N	\N	\N	\N	\N	\N
1454309	3573890	\N	\N	Port-au-Spain	\N	\N	\N	\N	\N	\N
1595937	3573890	de	\N	Port-of-Spain	\N	\N	\N	\N	\N	\N
1595938	3573890	en	\N	Port of Spain	\N	\N	\N	\N	\N	\N
1595939	3573890	es	\N	Puerto España	\N	\N	\N	\N	\N	\N
1595942	3573890	fr	\N	Port-d'Espagne	t	\N	\N	\N	\N	\N
1635643	3573890	zh	\N	西班牙港	\N	\N	\N	\N	\N	\N
1987751	3573890	ru	\N	Порт-оф-Спейн	\N	\N	\N	\N	\N	\N
2986055	3573890	link	\N	https://en.wikipedia.org/wiki/Port_of_Spain	\N	\N	\N	\N	\N	\N
8513237	3573890	iata	\N	POS	\N	\N	\N	\N	\N	\N
11327105	3573890	ar	\N	بورت أوف سبين	\N	\N	\N	\N	\N	\N
15615188	3573890	wkdt	\N	Q39178	\N	\N	\N	\N	\N	\N
1454981	3575551	\N	\N	Basse Terre Town	\N	\N	\N	\N	\N	\N
1596232	3575551	de	\N	Basseterre	\N	\N	\N	\N	\N	\N
1596233	3575551	en	\N	Basseterre	\N	\N	\N	\N	\N	\N
1596234	3575551	es	\N	Basseterre	\N	\N	\N	\N	\N	\N
1596238	3575551	fr	\N	Basseterre	\N	\N	\N	\N	\N	\N
1987072	3575551	ru	\N	Бастер	\N	\N	\N	\N	\N	\N
2986125	3575551	link	\N	https://en.wikipedia.org/wiki/Basseterre	\N	\N	\N	\N	\N	\N
3056520	3575551	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D1%81%D1%82%D0%B5%D1%80	\N	\N	\N	\N	\N	\N
8065488	3575551	iata	\N	SKB	\N	\N	\N	\N	\N	\N
8720678	3575551	ar	\N	باستير	\N	\N	\N	\N	\N	\N
8720694	3575551	zh	\N	巴斯特尔	\N	\N	\N	\N	\N	\N
1455016	3575635	\N	\N	Charlotte Town	\N	\N	\N	\N	\N	\N
1596165	3575635	de	\N	Roseau	\N	\N	\N	\N	\N	\N
1596166	3575635	es	\N	Roseau	\N	\N	\N	\N	\N	\N
1596169	3575635	fr	\N	Roseau	\N	\N	\N	\N	\N	\N
1630880	3575635	en	\N	Roseau	\N	\N	\N	\N	\N	\N
1901253	3575635	zh	TW	羅索	\N	\N	\N	\N	\N	\N
5423933	3575635	link	\N	https://en.wikipedia.org/wiki/Roseau	\N	\N	\N	\N	\N	\N
8292462	3575635	ar	\N	روسو	\N	\N	\N	\N	\N	\N
8292477	3575635	ru	\N	Розо	\N	\N	\N	\N	\N	\N
8292478	3575635	zh	\N	羅索	\N	\N	\N	\N	\N	\N
14975429	3575635	wkdt	\N	Q36281	\N	\N	\N	\N	\N	\N
17556594	3575635	iata	\N	DCB	\N	\N	\N	\N	\N	\N
1455138	3576022	\N	\N	Saint John	\N	\N	\N	\N	\N	\N
1596627	3576022	de	\N	Saint John's	\N	\N	\N	\N	\N	\N
1596628	3576022	en	\N	St. John's	\N	\N	\N	\N	\N	\N
1596629	3576022	es	\N	Saint John's	\N	\N	\N	\N	\N	\N
1596632	3576022	fr	\N	Saint John's	\N	\N	\N	\N	\N	\N
1596643	3576022	zh	\N	圣约翰	\N	\N	\N	\N	\N	\N
1902292	3576022	zh	CN	圣约翰市	\N	\N	\N	\N	\N	\N
2986154	3576022	link	\N	https://en.wikipedia.org/wiki/St._John%27s%2C_Antigua_and_Barbuda	\N	\N	\N	\N	\N	\N
3043358	3576022	ru	\N	Сент-Джонс	\N	\N	\N	\N	\N	\N
3056523	3576022	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%BD%D1%82-%D0%94%D0%B6%D0%BE%D0%BD%D1%81	\N	\N	\N	\N	\N	\N
4313064	3576022	\N	\N	Saint John’s	\N	\N	\N	\N	\N	\N
13385431	3576022	en	\N	St John's	t	\N	\N	\N	\N	\N
16766343	3576022	en	\N	Saint John's	\N	\N	\N	\N	\N	\N
1455477	3576812	\N	\N	Port Castries	\N	\N	\N	\N	\N	\N
1901563	3576812	es	\N	Castries	\N	\N	\N	\N	\N	\N
1901564	3576812	en	\N	Castries	\N	\N	\N	\N	\N	\N
1901565	3576812	de	\N	Castries	\N	\N	\N	\N	\N	\N
1901567	3576812	fr	\N	Castries	\N	\N	\N	\N	\N	\N
2986171	3576812	link	\N	https://en.wikipedia.org/wiki/Castries	\N	\N	\N	\N	\N	\N
3043368	3576812	ru	\N	Кастри	\N	\N	\N	\N	\N	\N
3056529	3576812	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B0%D1%81%D1%82%D1%80%D0%B8	\N	\N	\N	\N	\N	\N
8714929	3576812	ar	\N	كاستريس	\N	\N	\N	\N	\N	\N
8714949	3576812	zh	\N	卡斯特里	\N	\N	\N	\N	\N	\N
1455560	3576994	en	\N	Cockburn Town	\N	\N	\N	\N	\N	\N
1649755	3576994	es	\N	Cockburn Town	\N	\N	\N	\N	\N	\N
5424020	3576994	link	\N	https://en.wikipedia.org/wiki/Cockburn_Town	\N	\N	\N	\N	\N	\N
5463703	3576994	de	\N	Cockburn Town	\N	\N	\N	\N	\N	\N
9449122	3576994	ru	\N	Коберн-Таун	\N	\N	\N	\N	\N	\N
9449123	3576994	zh	\N	科伯恩城	\N	\N	\N	\N	\N	\N
15765462	3576994	wkdt	\N	Q34205	\N	\N	\N	\N	\N	\N
1649344	3577154	de	\N	Oranjestad	\N	\N	\N	\N	\N	\N
1649374	3577154	en	\N	Oranjestad	\N	\N	\N	\N	\N	\N
1649404	3577154	fr	\N	Oranjestad	\N	\N	\N	\N	\N	\N
1649728	3577154	es	\N	Oranjestad	\N	\N	\N	\N	\N	\N
1990460	3577154	ru	\N	Ораньестад	\N	\N	\N	\N	\N	\N
2986175	3577154	link	\N	https://en.wikipedia.org/wiki/Oranjestad%2C_Aruba	\N	\N	\N	\N	\N	\N
3056531	3577154	link	\N	https://ru.wikipedia.org/wiki/%D0%9E%D1%80%D0%B0%D0%BD%D1%8C%D0%B5%D1%81%D1%82%D0%B0%D0%B4	\N	\N	\N	\N	\N	\N
8733702	3577154	ar	\N	أورنجستاد	\N	\N	\N	\N	\N	\N
8733718	3577154	zh	\N	奥拉涅斯塔德	\N	\N	\N	\N	\N	\N
17760062	3577154	wkdt	\N	Q131243	\N	\N	\N	\N	\N	\N
1596261	3577430	de	\N	Road Town	\N	\N	\N	\N	\N	\N
1596262	3577430	en	\N	Road Town	\N	\N	\N	\N	\N	\N
1649433	3577430	fr	\N	Road Town	\N	\N	\N	\N	\N	\N
1649760	3577430	es	\N	Road Town	\N	\N	\N	\N	\N	\N
2986178	3577430	link	\N	https://en.wikipedia.org/wiki/Road_Town	\N	\N	\N	\N	\N	\N
3056535	3577430	link	\N	https://ru.wikipedia.org/wiki/%D0%A0%D0%BE%D0%B4-%D0%A2%D0%B0%D1%83%D0%BD	\N	\N	\N	\N	\N	\N
4316635	3577430	\N	\N	Road Town	\N	\N	\N	\N	\N	\N
9340054	3577430	ar	\N	رود تاون	\N	\N	\N	\N	\N	\N
9340066	3577430	ru	\N	Род-Таун	\N	\N	\N	\N	\N	\N
9340067	3577430	zh	\N	罗德城	\N	\N	\N	\N	\N	\N
15363525	3577430	wkdt	\N	Q179431	\N	\N	\N	\N	\N	\N
1596663	3577887	de	\N	Kingstown	\N	\N	\N	\N	\N	\N
1596664	3577887	en	\N	Kingstown	\N	\N	\N	\N	\N	\N
1596674	3577887	ru	\N	Кингстаун	\N	\N	\N	\N	\N	\N
1631008	3577887	ar	\N	كينغستاون	\N	\N	\N	\N	\N	\N
1649432	3577887	fr	\N	Kingstown	\N	\N	\N	\N	\N	\N
1649759	3577887	es	\N	Kingstown	\N	\N	\N	\N	\N	\N
2986194	3577887	link	\N	https://en.wikipedia.org/wiki/Kingstown	\N	\N	\N	\N	\N	\N
3056546	3577887	link	\N	https://ru.wikipedia.org/wiki/%D0%9A%D0%B8%D0%BD%D0%B3%D1%81%D1%82%D0%B0%D1%83%D0%BD	\N	\N	\N	\N	\N	\N
8065539	3577887	iata	\N	SVD	\N	\N	\N	\N	\N	\N
9350251	3577887	zh	\N	金斯敦	\N	\N	\N	\N	\N	\N
1649355	3578069	de	\N	Plymouth	\N	\N	\N	\N	\N	\N
1649385	3578069	en	\N	Plymouth	\N	\N	\N	\N	\N	\N
1649417	3578069	fr	\N	Plymouth	\N	\N	\N	\N	\N	\N
1649743	3578069	es	\N	Plymouth	\N	\N	\N	\N	\N	\N
2986204	3578069	link	\N	https://en.wikipedia.org/wiki/Plymouth%2C_Montserrat	\N	\N	\N	\N	\N	\N
3056555	3578069	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BB%D0%B8%D0%BC%D1%83%D1%82_%28%D0%9C%D0%BE%D0%BD%D1%82%D1%81%D0%B5%D1%80%D1%80%D0%B0%D1%82%29	\N	\N	\N	\N	\N	\N
9386697	3578069	ar	\N	بليموث	\N	\N	\N	\N	\N	\N
9386712	3578069	ru	\N	Плимут	\N	\N	\N	\N	\N	\N
9386713	3578069	zh	\N	普利茅斯	\N	\N	\N	\N	\N	\N
15738724	3578069	wkdt	\N	Q30990	\N	\N	\N	\N	\N	\N
2698005	3578851	ru	\N	Мариго	t	\N	\N	\N	\N	\N
2986209	3578851	link	\N	https://en.wikipedia.org/wiki/Marigot%2C_Saint_Martin	\N	\N	\N	\N	\N	\N
7624982	3578851	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D1%80%D0%B8%D0%B3%D0%BE	\N	\N	\N	\N	\N	\N
7624983	3578851	en	\N	Marigot	\N	\N	\N	\N	\N	\N
9366284	3578851	zh	\N	马里戈	\N	\N	\N	\N	\N	\N
9709420	3578851	de	\N	Marigot	t	\N	\N	\N	\N	\N
9709421	3578851	fr	\N	Marigot	t	\N	\N	\N	\N	\N
11661187	3578851	iata	\N	MSB	\N	\N	\N	t	\N	\N
11661194	3578851	iata	\N	XCJ	\N	\N	\N	\N	\N	\N
15345576	3578851	wkdt	\N	Q200605	\N	\N	\N	\N	\N	\N
1456231	3579132	\N	\N	Gustaf	\N	\N	\N	\N	\N	\N
1456232	3579132	\N	\N	Guthavia	\N	\N	\N	\N	\N	\N
2920811	3579132	link	\N	https://en.wikipedia.org/wiki/Gustavia%2C_Saint_Barth%C3%A9lemy	\N	\N	\N	\N	\N	\N
3056563	3579132	link	\N	https://ru.wikipedia.org/wiki/%D0%93%D1%83%D1%81%D1%82%D0%B0%D0%B2%D0%B8%D1%8F	\N	\N	\N	\N	\N	\N
9340349	3579132	ru	\N	Густавия	\N	\N	\N	\N	\N	\N
9340350	3579132	zh	\N	居斯塔维亚	\N	\N	\N	\N	\N	\N
13858972	3579132	en	\N	Gustavia	\N	\N	\N	\N	\N	\N
13858973	3579132	fr	\N	Gustavia	\N	\N	\N	\N	\N	\N
15485692	3579132	wkdt	\N	Q34112	\N	\N	\N	\N	\N	\N
1649734	3579732	es	\N	Basse-Terre	\N	\N	\N	\N	\N	\N
2417134	3579732	post	\N	97100	\N	\N	\N	\N	\N	\N
2986215	3579732	link	\N	https://en.wikipedia.org/wiki/Basse-Terre	\N	\N	\N	\N	\N	\N
3043371	3579732	ru	\N	Бас-Тер	\N	\N	\N	\N	\N	\N
3056566	3579732	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B0%D1%81-%D0%A2%D0%B5%D1%80	\N	\N	\N	\N	\N	\N
7003579	3579732	post	\N	97023 CEDEX	\N	\N	\N	\N	\N	\N
7003580	3579732	post	\N	97029 CEDEX	\N	\N	\N	\N	\N	\N
7003581	3579732	post	\N	97101 CEDEX	\N	\N	\N	\N	\N	\N
7003582	3579732	post	\N	97102 CEDEX	\N	\N	\N	\N	\N	\N
7003583	3579732	post	\N	97103 CEDEX	\N	\N	\N	\N	\N	\N
7003584	3579732	post	\N	97104 CEDEX	\N	\N	\N	\N	\N	\N
7003585	3579732	post	\N	97105 CEDEX	\N	\N	\N	\N	\N	\N
7003586	3579732	post	\N	97106 CEDEX	\N	\N	\N	\N	\N	\N
7003587	3579732	post	\N	97107 CEDEX	\N	\N	\N	\N	\N	\N
7003588	3579732	post	\N	97108 CEDEX	\N	\N	\N	\N	\N	\N
7003589	3579732	post	\N	97109 CEDEX	\N	\N	\N	\N	\N	\N
8065489	3579732	iata	\N	BBR	\N	\N	\N	\N	\N	\N
8220683	3579732	zh	\N	巴斯特尔	\N	\N	\N	\N	\N	\N
11325979	3579732	ar	\N	باس-تير	\N	\N	\N	\N	\N	\N
1456571	3579925	\N	\N	Lewis	\N	\N	\N	\N	\N	\N
1456572	3579925	\N	\N	Grenada City	\N	\N	\N	\N	\N	\N
1456573	3579925	\N	\N	Port Louis	\N	\N	\N	\N	\N	\N
1456574	3579925	\N	\N	Fort Royal	\N	\N	\N	\N	\N	\N
1456575	3579925	\N	\N	Saint George	\N	\N	\N	\N	\N	\N
1456576	3579925	\N	\N	Port Royal	\N	\N	\N	\N	\N	\N
1456577	3579925	\N	\N	Georgetown	\N	\N	\N	\N	\N	\N
1596678	3579925	de	\N	St. George's	\N	\N	\N	\N	\N	\N
1596679	3579925	en	\N	St. George's	\N	\N	\N	\N	\N	\N
1596680	3579925	es	\N	Saint George's	\N	\N	\N	\N	\N	\N
1596684	3579925	fr	\N	Saint-Georges	\N	\N	\N	\N	\N	\N
1989427	3579925	ru	\N	Сент-Джоржес	\N	\N	\N	\N	\N	\N
2986218	3579925	link	\N	https://en.wikipedia.org/wiki/St._George%27s%2C_Grenada	\N	\N	\N	\N	\N	\N
3056567	3579925	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B5%D0%BD%D1%82-%D0%94%D0%B6%D0%BE%D1%80%D0%B4%D0%B6%D0%B5%D1%81	\N	\N	\N	\N	\N	\N
16766344	3579925	en	\N	Saint George's	\N	\N	\N	\N	\N	\N
1596062	3580661	de	\N	George Town	\N	\N	\N	\N	\N	\N
1596063	3580661	en	\N	George Town	\N	\N	\N	\N	\N	\N
1649412	3580661	fr	\N	George Town	\N	\N	\N	\N	\N	\N
1649739	3580661	es	\N	George Town	\N	\N	\N	\N	\N	\N
1994090	3580661	zh	TW	喬治敦	\N	\N	\N	\N	\N	\N
2986233	3580661	link	\N	https://en.wikipedia.org/wiki/George_Town%2C_Cayman_Islands	\N	\N	\N	\N	\N	\N
8545181	3580661	iata	\N	GCM	\N	\N	\N	\N	\N	\N
8715106	3580661	ar	\N	جورج تاون	\N	\N	\N	\N	\N	\N
8715123	3580661	ru	\N	Джорджтаун	\N	\N	\N	\N	\N	\N
8715124	3580661	zh	\N	喬治敦	\N	\N	\N	\N	\N	\N
1457277	3582672	\N	\N	Mopan	\N	\N	\N	\N	\N	\N
1457278	3582672	\N	\N	Hattieville	\N	\N	\N	\N	\N	\N
1596180	3582672	de	\N	Belmopan	\N	\N	\N	\N	\N	\N
1596181	3582672	en	\N	Belmopan	\N	\N	\N	\N	\N	\N
1596182	3582672	es	\N	Belmopán	\N	\N	\N	\N	\N	\N
1596189	3582672	fr	\N	Belmopan	\N	\N	\N	\N	\N	\N
1596202	3582672	zh	TW	貝爾墨邦	\N	\N	\N	\N	\N	\N
1897232	3582672	ru	\N	Бельмопан	\N	\N	\N	\N	\N	\N
2986277	3582672	link	\N	https://en.wikipedia.org/wiki/Belmopan	\N	\N	\N	\N	\N	\N
3056576	3582672	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%B5%D0%BB%D1%8C%D0%BC%D0%BE%D0%BF%D0%B0%D0%BD	\N	\N	\N	\N	\N	\N
4344858	3582672	\N	\N	Belmopan	\N	\N	\N	\N	\N	\N
7485370	3582672	iata	\N	BCV	\N	\N	\N	\N	\N	\N
8325034	3582672	ar	\N	بلموبان	\N	\N	\N	\N	\N	\N
8325042	3582672	zh	\N	貝爾墨邦	\N	\N	\N	\N	\N	\N
15276230	3582672	wkdt	\N	Q3043	\N	\N	\N	\N	\N	\N
1594774	3583361	de	\N	San Salvador	\N	\N	\N	\N	\N	\N
1594775	3583361	en	\N	San Salvador	\N	\N	\N	\N	\N	\N
1594779	3583361	fr	\N	Salvador	\N	\N	\N	\N	\N	\N
1594791	3583361	zh	TW	聖薩爾瓦多	\N	\N	\N	\N	\N	\N
1629300	3583361	es	\N	San Salvador	\N	\N	\N	\N	\N	\N
1629302	3583361	fr	\N	San Salvador	t	\N	\N	\N	\N	\N
1983944	3583361	ru	\N	Сан-Сальвадор	\N	\N	\N	\N	\N	\N
2986295	3583361	link	\N	https://en.wikipedia.org/wiki/San_Salvador	\N	\N	\N	\N	\N	\N
3056579	3583361	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BD-%D0%A1%D0%B0%D0%BB%D1%8C%D0%B2%D0%B0%D0%B4%D0%BE%D1%80	\N	\N	\N	\N	\N	\N
7485345	3583361	iata	\N	SAL	\N	\N	\N	\N	\N	\N
8193262	3583361	ar	\N	سان سلفادور	\N	\N	\N	\N	\N	\N
8193281	3583361	zh	\N	聖薩爾瓦多	\N	\N	\N	\N	\N	\N
10782286	3583361	link	\N	http://id.loc.gov/authorities/names/n79066410	\N	\N	\N	\N	\N	\N
1462923	3598132	\N	\N	Guatemala la Nueva	\N	\N	\N	\N	\N	\N
1462924	3598132	es	\N	Santiago de Guatimala	\N	\N	\N	\N	\N	\N
1462925	3598132	\N	\N	Guatemala City	\N	\N	\N	\N	\N	\N
1462926	3598132	es	\N	Nueva Guatemala de la Asunción	\N	\N	\N	\N	\N	\N
1462928	3598132	es	\N	Nueva Guatemala	\N	\N	\N	\N	\N	\N
1462929	3598132	en	\N	New Guatemala	\N	\N	\N	\N	\N	\N
1593516	3598132	de	\N	Guatemala-Stadt	t	\N	\N	\N	\N	\N
1593517	3598132	en	\N	Guatemala City	t	\N	\N	\N	\N	\N
1593518	3598132	es	\N	Ciudad Guatemala	\N	\N	\N	\N	\N	\N
1593524	3598132	fr	\N	Guatemala	t	\N	\N	\N	\N	\N
1593537	3598132	zh	TW	瓜地馬拉市	\N	\N	\N	\N	\N	\N
1635191	3598132	es	\N	Ciudad de Guatemala	t	\N	\N	\N	\N	\N
1898816	3598132	ar	\N	مدينة غواتيمالا	\N	\N	\N	\N	\N	\N
1985119	3598132	ru	\N	Гватемала	\N	\N	\N	\N	\N	\N
2417420	3598132	es	\N	Guate	\N	t	\N	\N	\N	\N
2986452	3598132	link	\N	https://en.wikipedia.org/wiki/Guatemala_City	\N	\N	\N	\N	\N	\N
3056587	3598132	link	\N	https://ru.wikipedia.org/wiki/%D0%93%D0%B2%D0%B0%D1%82%D0%B5%D0%BC%D0%B0%D0%BB%D0%B0_%28%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%29	\N	\N	\N	\N	\N	\N
7484072	3598132	iata	\N	GUA	\N	\N	\N	\N	\N	\N
10782238	3598132	link	\N	http://id.loc.gov/authorities/names/n81019995	\N	\N	\N	\N	\N	\N
1463683	3600949	\N	\N	Tegucigucigalpa	\N	\N	\N	\N	\N	\N
1593603	3600949	de	\N	Tegucigalpa	\N	\N	\N	\N	\N	\N
1593604	3600949	en	\N	Tegucigalpa	\N	\N	\N	\N	\N	\N
1593605	3600949	es	\N	Tegucigalpa	\N	\N	\N	\N	\N	\N
1593611	3600949	fr	\N	Tegucigalpa	\N	\N	\N	\N	\N	\N
1593624	3600949	zh	\N	德古斯加巴	\N	\N	\N	\N	\N	\N
1634278	3600949	ru	\N	Тегусигальпа	\N	\N	\N	\N	\N	\N
2986485	3600949	link	\N	https://en.wikipedia.org/wiki/Tegucigalpa	\N	\N	\N	\N	\N	\N
3056589	3600949	link	\N	https://ru.wikipedia.org/wiki/%D0%A2%D0%B5%D0%B3%D1%83%D1%81%D0%B8%D0%B3%D0%B0%D0%BB%D1%8C%D0%BF%D0%B0	\N	\N	\N	\N	\N	\N
7483057	3600949	iata	\N	TGU	\N	\N	\N	\N	\N	\N
7585275	3600949	ar	\N	تيغوسيغالبا	\N	\N	\N	\N	\N	\N
1983545	3617763	es	\N	Managua	\N	\N	\N	\N	\N	\N
1983546	3617763	en	\N	Managua	\N	\N	\N	\N	\N	\N
1983548	3617763	de	\N	Managua	\N	\N	\N	\N	\N	\N
1983549	3617763	fr	\N	Managua	\N	\N	\N	\N	\N	\N
1983551	3617763	ar	\N	ماناغوا	\N	\N	\N	\N	\N	\N
1983572	3617763	ru	\N	Манагуа	\N	\N	\N	\N	\N	\N
1983577	3617763	zh	TW	馬拿瓜	\N	\N	\N	\N	\N	\N
2986621	3617763	link	\N	https://en.wikipedia.org/wiki/Managua	\N	\N	\N	\N	\N	\N
3056597	3617763	link	\N	https://ru.wikipedia.org/wiki/%D0%9C%D0%B0%D0%BD%D0%B0%D0%B3%D1%83%D0%B0	\N	\N	\N	\N	\N	\N
7481572	3617763	iata	\N	MGA	\N	\N	\N	\N	\N	\N
8198214	3617763	zh	\N	馬納瓜	\N	\N	\N	\N	\N	\N
20400739	3617763	wkdt	\N	Q131546626	\N	\N	\N	\N	\N	\N
1595120	3621849	de	\N	San José	\N	\N	\N	\N	\N	\N
1595121	3621849	en	\N	San José	\N	\N	\N	\N	\N	\N
1595122	3621849	es	\N	San José	\N	\N	\N	\N	\N	\N
1595126	3621849	fr	\N	San José	\N	\N	\N	\N	\N	\N
1635178	3621849	zh	TW	聖荷西	\N	\N	\N	\N	\N	\N
1899772	3621849	ru	\N	Сан-Хосе	\N	\N	\N	\N	\N	\N
2986680	3621849	link	\N	https://en.wikipedia.org/wiki/San_Jos%C3%A9%2C_Costa_Rica	\N	\N	\N	\N	\N	\N
3056600	3621849	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BD-%D0%A5%D0%BE%D1%81%D0%B5	\N	\N	\N	\N	\N	\N
4355861	3621849	\N	\N	San José	\N	\N	\N	\N	\N	\N
8065738	3621849	iata	\N	SJO	\N	\N	\N	\N	\N	\N
8204747	3621849	ar	\N	سان خوسيه	\N	\N	\N	\N	\N	\N
8204773	3621849	zh	\N	聖荷西	\N	\N	\N	\N	\N	\N
15605684	3621849	wkdt	\N	Q3070	\N	\N	\N	\N	\N	\N
16434869	3621849	de	\N	San Jose	\N	\N	\N	\N	\N	\N
1592363	3646738	de	\N	Caracas	\N	\N	\N	\N	\N	\N
1592364	3646738	en	\N	Caracas	\N	\N	\N	\N	\N	\N
1592365	3646738	es	\N	Caracas	t	\N	\N	\N	\N	\N
1592367	3646738	ar	\N	كاراكاس	\N	\N	\N	\N	\N	\N
1592373	3646738	fr	\N	Caracas	\N	\N	\N	\N	\N	\N
1592389	3646738	ru	\N	Каракас	\N	\N	\N	\N	\N	\N
1592393	3646738	zh	\N	卡拉卡斯	\N	\N	\N	\N	\N	\N
2920112	3646738	link	\N	https://en.wikipedia.org/wiki/Caracas	\N	\N	\N	\N	\N	\N
4405335	3646738	\N	\N	Caracas	\N	\N	\N	\N	\N	\N
7482999	3646738	iata	\N	CCS	\N	\N	\N	\N	\N	\N
10782224	3646738	link	\N	http://id.loc.gov/authorities/names/n79097478	\N	\N	\N	\N	\N	\N
17312448	3646738	zh	TW	卡拉卡斯	\N	\N	\N	\N	\N	\N
20347820	3646738	es	\N	Santiago de León de Caracas	\N	\N	\N	\N	\N	\N
20347821	3646738	abbr	\N	CCS	\N	\N	\N	\N	\N	\N
20347823	3646738	wkdt	\N	Q1533	\N	\N	\N	\N	\N	\N
1981619	3652462	es	\N	Quito	\N	\N	\N	\N	\N	\N
1981620	3652462	fr	\N	San Francisco de Quito	\N	\N	\N	\N	\N	\N
1981621	3652462	de	\N	Quito	\N	\N	\N	\N	\N	\N
1981623	3652462	en	\N	Quito	\N	\N	\N	\N	\N	\N
1981626	3652462	ar	\N	كيتو	\N	\N	\N	\N	\N	\N
1981657	3652462	ru	\N	Кито	\N	\N	\N	\N	\N	\N
1981665	3652462	zh	\N	基多	\N	\N	\N	\N	\N	\N
2428650	3652462	fr	\N	Quito	t	t	\N	\N	\N	\N
2920625	3652462	link	\N	https://en.wikipedia.org/wiki/Quito	\N	\N	\N	\N	\N	\N
7482083	3652462	iata	\N	UIO	\N	\N	\N	\N	\N	\N
20368522	3652462	wkdt	\N	Q2900	\N	\N	\N	\N	\N	\N
1981761	3688689	es	\N	Bogotá	\N	\N	\N	\N	\N	\N
1981762	3688689	de	\N	Bogotá	\N	\N	\N	\N	\N	\N
1981763	3688689	fr	\N	Bogota	\N	\N	\N	\N	\N	\N
1981765	3688689	en	\N	Bogotá	\N	\N	\N	\N	\N	\N
1981767	3688689	ar	\N	بوغوتا	\N	\N	\N	\N	\N	\N
1981797	3688689	ru	\N	Санта-Фе-де-Богота	\N	\N	\N	\N	\N	\N
1981807	3688689	zh	\N	波哥大	\N	\N	\N	\N	\N	\N
2426214	3688689	ru	\N	Богота	t	\N	\N	\N	\N	\N
2430048	3688689	es	\N	Santafé de Bogotá	\N	\N	\N	t	\N	\N
2430049	3688689	es	\N	Santafe de Bogotá	\N	\N	\N	t	\N	\N
2920144	3688689	link	\N	https://en.wikipedia.org/wiki/Bogot%C3%A1	\N	\N	\N	\N	\N	\N
3056637	3688689	link	\N	https://ru.wikipedia.org/wiki/%D0%91%D0%BE%D0%B3%D0%BE%D1%82%D0%B0	\N	\N	\N	\N	\N	\N
8435401	3688689	iata	\N	BOG	\N	\N	\N	\N	\N	\N
16434976	3688689	de	\N	Bogota	\N	\N	\N	\N	\N	\N
17312476	3688689	zh	TW	波哥大	\N	\N	\N	\N	\N	\N
19253622	3688689	wkdt	\N	Q2841	\N	\N	\N	\N	\N	\N
1498916	3703443	\N	\N	Ciudad de Panamá	\N	\N	\N	\N	\N	\N
1498917	3703443	\N	\N	Panama City	\N	\N	\N	\N	\N	\N
1594953	3703443	de	\N	Panama-Stadt	\N	\N	\N	\N	\N	\N
1594954	3703443	en	\N	Panama City	t	\N	\N	\N	\N	\N
1594955	3703443	es	\N	Ciudad de Panamá	\N	\N	\N	\N	\N	\N
1594961	3703443	fr	\N	Panamá	\N	\N	\N	\N	\N	\N
1594974	3703443	zh	TW	巴拿馬城	\N	\N	\N	\N	\N	\N
1898681	3703443	ru	\N	Панама	\N	\N	\N	\N	\N	\N
2920626	3703443	link	\N	https://en.wikipedia.org/wiki/Panama_City	\N	\N	\N	\N	\N	\N
3056646	3703443	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D0%BD%D0%B0%D0%BC%D0%B0_%28%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%29	\N	\N	\N	\N	\N	\N
8066024	3703443	iata	\N	PTY	\N	\N	\N	\N	\N	\N
11261032	3703443	es	\N	Panamá	t	\N	\N	\N	\N	\N
1503309	3718426	\N	\N	Ville de Port-au-Prince	\N	\N	\N	\N	\N	\N
1593036	3718426	de	\N	Port-au-Prince	\N	\N	\N	\N	\N	\N
1593037	3718426	en	\N	Port-au-Prince	\N	\N	\N	\N	\N	\N
1593038	3718426	es	\N	Puerto Príncipe	\N	\N	\N	\N	\N	\N
1593044	3718426	fr	\N	Port-au-Prince	\N	\N	\N	\N	\N	\N
1593060	3718426	ru	\N	Порт-о-Пренс	\N	\N	\N	\N	\N	\N
1593062	3718426	zh	\N	太子港	\N	\N	\N	\N	\N	\N
2987796	3718426	link	\N	https://en.wikipedia.org/wiki/Port-au-Prince	\N	\N	\N	\N	\N	\N
3056650	3718426	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%BE%D1%80%D1%82-%D0%BE-%D0%9F%D1%80%D0%B5%D0%BD%D1%81	\N	\N	\N	\N	\N	\N
4687312	3718426	\N	\N	Port-au-Prince	\N	\N	\N	\N	\N	\N
8203582	3718426	ar	\N	بورت أو برانس	\N	\N	\N	\N	\N	\N
11016204	3718426	iata	\N	PAP	\N	\N	\N	\N	\N	\N
15433285	3718426	wkdt	\N	Q34261	\N	\N	\N	\N	\N	\N
1513903	3871336	\N	\N	CiudadSantiago	\N	\N	\N	\N	\N	\N
1591568	3871336	de	\N	Santiago de Chile	\N	\N	\N	\N	\N	\N
1591569	3871336	en	\N	Santiago	t	\N	\N	\N	\N	\N
1591570	3871336	es	\N	Santiago de Chile	\N	\N	\N	\N	\N	\N
1591571	3871336	ar	\N	سانتياغو	\N	\N	\N	\N	\N	\N
1591579	3871336	fr	\N	Santiago du Chili	\N	\N	\N	\N	\N	\N
1591595	3871336	ru	\N	Сантьяго	t	\N	\N	\N	\N	\N
1591598	3871336	zh	\N	圣地亚哥	\N	\N	\N	\N	\N	\N
2920333	3871336	link	\N	https://en.wikipedia.org/wiki/Santiago	\N	\N	\N	\N	\N	\N
3056684	3871336	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BD%D1%82%D1%8C%D1%8F%D0%B3%D0%BE	\N	\N	\N	\N	\N	\N
3074450	3871336	abbr	\N	Stgo.	\N	\N	\N	\N	\N	\N
7482057	3871336	iata	\N	SCL	\N	\N	\N	\N	\N	\N
10782288	3871336	link	\N	http://id.loc.gov/authorities/names/n79077402	\N	\N	\N	\N	\N	\N
17312449	3871336	zh	TW	聖地亞哥	\N	\N	\N	\N	\N	\N
17657724	3871336	de	\N	Santiago	t	\N	\N	\N	\N	\N
17657725	3871336	en	\N	Santiago de Chile	\N	\N	\N	\N	\N	\N
17657727	3871336	fr	\N	Santiago	t	\N	\N	\N	\N	\N
19253701	3871336	wkdt	\N	Q2887	\N	\N	\N	\N	\N	\N
1522306	3903987	\N	\N	Ciudad Sucre	\N	\N	\N	\N	\N	\N
1522307	3903987	\N	\N	Sucre	\N	\N	\N	\N	\N	\N
1565910	3903987	es	\N	Sucre	\N	\N	\N	\N	\N	\N
1595374	3903987	de	\N	Sucre	\N	\N	\N	\N	\N	\N
1595375	3903987	en	\N	Sucre	\N	\N	\N	\N	\N	\N
1595379	3903987	fr	\N	Sucre	\N	\N	\N	\N	\N	\N
1595391	3903987	ru	\N	Сукре	\N	\N	\N	\N	\N	\N
1635170	3903987	zh	\N	苏克雷	\N	\N	\N	\N	\N	\N
2920455	3903987	link	\N	https://en.wikipedia.org/wiki/Sucre	\N	\N	\N	\N	\N	\N
3056702	3903987	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D1%83%D0%BA%D1%80%D0%B5	\N	\N	\N	\N	\N	\N
7484504	3903987	iata	\N	SRE	\N	\N	\N	\N	\N	\N
8209160	3903987	ar	\N	سوكري	\N	\N	\N	\N	\N	\N
1981060	3936456	es	\N	Lima	\N	\N	\N	\N	\N	\N
1981061	3936456	de	\N	Lima	\N	\N	\N	\N	\N	\N
1981062	3936456	fr	\N	Lima	\N	\N	\N	\N	\N	\N
1981064	3936456	en	\N	Lima	\N	\N	\N	\N	\N	\N
1981066	3936456	ar	\N	ليما	\N	\N	\N	\N	\N	\N
1981102	3936456	ru	\N	Лима	\N	\N	\N	\N	\N	\N
1981111	3936456	zh	\N	利馬	\N	\N	\N	\N	\N	\N
2920068	3936456	link	\N	https://en.wikipedia.org/wiki/Lima	\N	\N	\N	\N	\N	\N
3056714	3936456	link	\N	https://ru.wikipedia.org/wiki/%D0%9B%D0%B8%D0%BC%D0%B0	\N	\N	\N	\N	\N	\N
7483756	3936456	iata	\N	LIM	\N	\N	\N	\N	\N	\N
14983968	3936456	wkdt	\N	Q2868	\N	\N	\N	\N	\N	\N
1649360	4030723	de	\N	Adamstown	\N	\N	\N	\N	\N	\N
1649390	4030723	en	\N	Adamstown	\N	\N	\N	\N	\N	\N
1649422	4030723	fr	\N	Adamstown	\N	\N	\N	\N	\N	\N
1649748	4030723	es	\N	Adamstown	\N	\N	\N	\N	\N	\N
1989595	4030723	ru	\N	Адамстаун	\N	\N	\N	\N	\N	\N
2729975	4030723	en	\N	Adams Town	\N	\N	t	\N	\N	\N
2988979	4030723	link	\N	https://en.wikipedia.org/wiki/Adamstown%2C_Pitcairn_Islands	\N	\N	\N	\N	\N	\N
3056775	4030723	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%B4%D0%B0%D0%BC%D1%81%D1%82%D0%B0%D1%83%D0%BD	\N	\N	\N	\N	\N	\N
9464206	4030723	ar	\N	آدمزتاون	\N	\N	\N	\N	\N	\N
9464222	4030723	zh	\N	亚当斯敦	\N	\N	\N	\N	\N	\N
1548297	4032402	\N	\N	Niukalofa	\N	\N	\N	\N	\N	\N
1548298	4032402	\N	\N	Nuku‘aloia	\N	\N	\N	\N	\N	\N
1548299	4032402	\N	\N	Nukalofa	\N	\N	\N	\N	\N	\N
1986211	4032402	en	\N	Nuku'alofa	\N	\N	\N	\N	\N	\N
1986213	4032402	fr	\N	Nuku'alofa	\N	\N	\N	\N	\N	\N
1986214	4032402	es	\N	Nuku'alofa	\N	\N	\N	\N	\N	\N
1986215	4032402	de	\N	Nuku’alofa	\N	\N	\N	\N	\N	\N
1986231	4032402	ru	\N	Нукуалофа	\N	\N	\N	\N	\N	\N
1986236	4032402	zh	\N	努库阿洛法	\N	\N	\N	\N	\N	\N
1986237	4032402	zh	\N	努庫阿洛發	\N	\N	\N	\N	\N	\N
2989020	4032402	link	\N	https://en.wikipedia.org/wiki/Nuku%CA%BBalofa	\N	\N	\N	\N	\N	\N
3056818	4032402	link	\N	https://ru.wikipedia.org/wiki/%D0%9D%D1%83%D0%BA%D1%83%D0%B0%D0%BB%D0%BE%D1%84%D0%B0	\N	\N	\N	\N	\N	\N
5818943	4032402	\N	\N	Nuku‘alofa	\N	\N	\N	\N	\N	\N
11214090	4032402	iata	\N	TBU	\N	\N	\N	\N	\N	\N
1549198	4033936	\N	\N	Vaiete	\N	\N	\N	\N	\N	\N
1549199	4033936	\N	\N	Papiti	\N	\N	\N	\N	\N	\N
1549200	4033936	\N	\N	Papiete	\N	\N	\N	\N	\N	\N
1549201	4033936	\N	\N	Papeiti	\N	\N	\N	\N	\N	\N
1638221	4033936	es	\N	Papeete	\N	\N	\N	\N	\N	\N
1638223	4033936	en	\N	Papeete	\N	\N	\N	\N	\N	\N
1638224	4033936	de	\N	Papeete	\N	\N	\N	\N	\N	\N
1638227	4033936	fr	\N	Papeete	\N	\N	\N	\N	\N	\N
1901250	4033936	ru	\N	Папеэте	\N	\N	\N	\N	\N	\N
2989054	4033936	link	\N	https://en.wikipedia.org/wiki/Papeete	\N	\N	\N	\N	\N	\N
3056838	4033936	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D0%BF%D0%B5%D1%8D%D1%82%D0%B5	\N	\N	\N	\N	\N	\N
4315089	4033936	\N	\N	Papeete	\N	\N	\N	\N	\N	\N
7482972	4033936	iata	\N	PPT	\N	\N	\N	\N	\N	\N
8309568	4033936	ar	\N	بابيتي	\N	\N	\N	\N	\N	\N
8309581	4033936	zh	\N	帕皮提	\N	\N	\N	\N	\N	\N
3075905	4034821	link	\N	https://en.wikipedia.org/wiki/Mata-Utu	\N	\N	\N	\N	\N	\N
7589233	4034821	ru	\N	Мата-Уту	\N	\N	\N	\N	\N	\N
7589234	4034821	zh	CN	马塔乌图	\N	\N	\N	\N	\N	\N
8183319	4034821	zh	\N	马塔乌图	\N	\N	\N	\N	\N	\N
9709920	4034821	de	\N	Mata-Utu	t	\N	\N	\N	\N	\N
9709921	4034821	en	\N	Mata-Utu	t	\N	\N	\N	\N	\N
9709922	4034821	fr	\N	Mata-Utu	t	\N	\N	\N	\N	\N
15684411	4034821	wkdt	\N	Q31002	\N	\N	\N	\N	\N	\N
1649369	4035413	de	\N	Apia	\N	\N	\N	\N	\N	\N
1649399	4035413	en	\N	Apia	\N	\N	\N	\N	\N	\N
1649434	4035413	fr	\N	Apia	\N	\N	\N	\N	\N	\N
1649761	4035413	es	\N	Apia	\N	\N	\N	\N	\N	\N
3043777	4035413	ru	\N	Апиа	\N	\N	\N	\N	\N	\N
5424018	4035413	link	\N	https://en.wikipedia.org/wiki/Apia	\N	\N	\N	\N	\N	\N
7484298	4035413	iata	\N	APW	\N	\N	\N	\N	\N	\N
8228465	4035413	ar	\N	أبيا	\N	\N	\N	\N	\N	\N
8228477	4035413	zh	\N	阿皮亚	\N	\N	\N	\N	\N	\N
1596203	4035715	de	\N	Avarua	\N	\N	\N	\N	\N	\N
1596204	4035715	en	\N	Avarua	\N	\N	\N	\N	\N	\N
1596208	4035715	fr	\N	Avarua	\N	\N	\N	\N	\N	\N
1637717	4035715	es	\N	Avarua	\N	\N	\N	\N	\N	\N
1991016	4035715	ru	\N	Аваруа	\N	\N	\N	\N	\N	\N
2989123	4035715	link	\N	https://en.wikipedia.org/wiki/Avarua	\N	\N	\N	\N	\N	\N
3056868	4035715	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%B2%D0%B0%D1%80%D1%83%D0%B0	\N	\N	\N	\N	\N	\N
4330202	4035715	\N	\N	Avarua	\N	\N	\N	\N	\N	\N
8065490	4035715	iata	\N	RAR	\N	\N	\N	\N	\N	\N
9374120	4035715	zh	\N	阿瓦鲁阿	\N	\N	\N	\N	\N	\N
11405140	4035715	ar	\N	آواروآ	\N	\N	\N	\N	\N	\N
14893746	4035715	wkdt	\N	Q170482	\N	\N	\N	\N	\N	\N
1992551	4036284	fr	\N	Alofi	\N	\N	\N	\N	\N	\N
1992552	4036284	es	\N	Alofi	\N	\N	\N	\N	\N	\N
1992553	4036284	de	\N	Alofi	\N	\N	\N	\N	\N	\N
1992554	4036284	en	\N	Alofi	\N	\N	\N	\N	\N	\N
1992563	4036284	ru	\N	Алофи	\N	\N	\N	\N	\N	\N
2989143	4036284	link	\N	https://en.wikipedia.org/wiki/Alofi	\N	\N	\N	\N	\N	\N
3056872	4036284	link	\N	https://ru.wikipedia.org/wiki/%D0%90%D0%BB%D0%BE%D1%84%D0%B8%D1%81	\N	\N	\N	\N	\N	\N
9360677	4036284	zh	\N	阿洛菲	\N	\N	\N	\N	\N	\N
15784377	4036284	wkdt	\N	Q30966	\N	\N	\N	\N	\N	\N
1640083	4044012	es	\N	Agaña	\N	\N	\N	\N	\N	\N
1640085	4044012	en	\N	Hagåtña	\N	\N	\N	\N	\N	\N
1640086	4044012	de	\N	Hagåtña	\N	\N	\N	\N	\N	\N
1640096	4044012	zh	CN	阿加尼亚	\N	\N	\N	\N	\N	\N
1901824	4044012	fr	\N	Hagåtña	\N	\N	\N	\N	\N	\N
1988497	4044012	ru	\N	Хагатна	\N	\N	\N	\N	\N	\N
2989183	4044012	link	\N	https://en.wikipedia.org/wiki/Hag%C3%A5t%C3%B1a%2C_Guam	\N	\N	\N	\N	\N	\N
3056886	4044012	link	\N	https://ru.wikipedia.org/wiki/%D0%A5%D0%B0%D0%B3%D0%B0%D1%82%D0%BD%D0%B0	\N	\N	\N	\N	\N	\N
6634119	4044012	\N	\N	Akashi - JP renamed WW2	\N	\N	\N	t	\N	\N
6634632	4044012	\N	\N	Agana -1998	\N	\N	\N	t	\N	\N
6634715	4044012	post	\N	96910	\N	\N	\N	\N	\N	\N
6634716	4044012	post	\N	96932 PO BOX	\N	\N	\N	\N	\N	\N
8717045	4044012	ar	\N	هاغاتنيا	\N	\N	\N	\N	\N	\N
8717061	4044012	zh	\N	阿加尼亚	\N	\N	\N	\N	\N	\N
12325077	4044012	\N	\N	Ville d'Agana	\N	\N	\N	\N	\N	\N
12325078	4044012	\N	\N	Agadna	\N	\N	\N	\N	\N	\N
12325079	4044012	\N	\N	Jagatna	\N	\N	\N	\N	\N	\N
12367342	4044012	\N	\N	City of Ignacio de Agana	\N	\N	\N	\N	\N	\N
12409754	4044012	\N	\N	Agania	\N	\N	\N	\N	\N	\N
12409755	4044012	\N	\N	Hagadna	\N	\N	\N	\N	\N	\N
12559096	4044012	\N	\N	Aganja	\N	\N	\N	\N	\N	\N
12559116	4044012	\N	\N	City of Saint Ignacio de Agana	\N	\N	\N	\N	\N	\N
12559117	4044012	\N	\N	Akashi	\N	\N	\N	\N	\N	\N
12559118	4044012	\N	\N	Ciudad de San Ignacio de Agana	\N	\N	\N	\N	\N	\N
12708527	4044012	\N	\N	Aguana	\N	\N	\N	\N	\N	\N
12708528	4044012	\N	\N	San Ignacio de Agana *	\N	\N	\N	\N	\N	\N
1649368	4140963	de	\N	Washington	\N	\N	\N	\N	\N	\N
1649398	4140963	en	\N	Washington	\N	t	\N	\N	\N	\N
1649431	4140963	fr	\N	Washington	\N	\N	\N	\N	\N	\N
1649758	4140963	es	\N	Washington	\N	\N	\N	\N	\N	\N
2080523	4140963	iata	\N	WAS	\N	\N	\N	\N	\N	\N
2170733	4140963	es	\N	Washington D.C.	\N	\N	\N	\N	\N	\N
2426894	4140963	ru	\N	Вашингтон	\N	\N	\N	\N	\N	\N
2428408	4140963	en	\N	Washington D.C.	t	\N	\N	\N	\N	\N
2697781	4140963	en	\N	Washington DC	\N	\N	\N	\N	\N	\N
2737705	4140963	post	\N	20001	\N	\N	\N	\N	\N	\N
2737706	4140963	post	\N	20002	\N	\N	\N	\N	\N	\N
2737707	4140963	post	\N	20003	\N	\N	\N	\N	\N	\N
2737708	4140963	post	\N	20004	\N	\N	\N	\N	\N	\N
2737709	4140963	post	\N	20005	\N	\N	\N	\N	\N	\N
2737710	4140963	post	\N	20006	\N	\N	\N	\N	\N	\N
2737711	4140963	post	\N	20007	\N	\N	\N	\N	\N	\N
2737712	4140963	post	\N	20008	\N	\N	\N	\N	\N	\N
2737713	4140963	post	\N	20009	\N	\N	\N	\N	\N	\N
2737714	4140963	post	\N	20010	\N	\N	\N	\N	\N	\N
2737715	4140963	post	\N	20011	\N	\N	\N	\N	\N	\N
2737716	4140963	post	\N	20012	\N	\N	\N	\N	\N	\N
2737717	4140963	post	\N	20013	\N	\N	\N	\N	\N	\N
2737718	4140963	post	\N	20015	\N	\N	\N	\N	\N	\N
2737719	4140963	post	\N	20016	\N	\N	\N	\N	\N	\N
2737720	4140963	post	\N	20017	\N	\N	\N	\N	\N	\N
2737721	4140963	post	\N	20018	\N	\N	\N	\N	\N	\N
2737722	4140963	post	\N	20019	\N	\N	\N	\N	\N	\N
2737723	4140963	post	\N	20020	\N	\N	\N	\N	\N	\N
2737724	4140963	post	\N	20024	\N	\N	\N	\N	\N	\N
2737725	4140963	post	\N	20026	\N	\N	\N	\N	\N	\N
2737726	4140963	post	\N	20029	\N	\N	\N	\N	\N	\N
2737727	4140963	post	\N	20030	\N	\N	\N	\N	\N	\N
2737728	4140963	post	\N	20032	\N	\N	\N	\N	\N	\N
2737729	4140963	post	\N	20033	\N	\N	\N	\N	\N	\N
2737730	4140963	post	\N	20035	\N	\N	\N	\N	\N	\N
2737731	4140963	post	\N	20036	\N	\N	\N	\N	\N	\N
2737732	4140963	post	\N	20037	\N	\N	\N	\N	\N	\N
2737733	4140963	post	\N	20038	\N	\N	\N	\N	\N	\N
2737734	4140963	post	\N	20039	\N	\N	\N	\N	\N	\N
2737735	4140963	post	\N	20040	\N	\N	\N	\N	\N	\N
2737736	4140963	post	\N	20041	\N	\N	\N	\N	\N	\N
2737737	4140963	post	\N	20042	\N	\N	\N	\N	\N	\N
2737738	4140963	post	\N	20043	\N	\N	\N	\N	\N	\N
2737739	4140963	post	\N	20044	\N	\N	\N	\N	\N	\N
2737740	4140963	post	\N	20045	\N	\N	\N	\N	\N	\N
2737742	4140963	post	\N	20047	\N	\N	\N	\N	\N	\N
2737743	4140963	post	\N	20049	\N	\N	\N	\N	\N	\N
2737744	4140963	post	\N	20050	\N	\N	\N	\N	\N	\N
2737746	4140963	post	\N	20052	\N	\N	\N	\N	\N	\N
2737747	4140963	post	\N	20053	\N	\N	\N	\N	\N	\N
2737748	4140963	post	\N	20055	\N	\N	\N	\N	\N	\N
2737749	4140963	post	\N	20056	\N	\N	\N	\N	\N	\N
2737750	4140963	post	\N	20057	\N	\N	\N	\N	\N	\N
2737751	4140963	post	\N	20058	\N	\N	\N	\N	\N	\N
2737752	4140963	post	\N	20059	\N	\N	\N	\N	\N	\N
2737753	4140963	post	\N	20060	\N	\N	\N	\N	\N	\N
2737754	4140963	post	\N	20061	\N	\N	\N	\N	\N	\N
2737755	4140963	post	\N	20062	\N	\N	\N	\N	\N	\N
2737756	4140963	post	\N	20063	\N	\N	\N	\N	\N	\N
2737757	4140963	post	\N	20064	\N	\N	\N	\N	\N	\N
2737758	4140963	post	\N	20065	\N	\N	\N	\N	\N	\N
2737759	4140963	post	\N	20066	\N	\N	\N	\N	\N	\N
2737760	4140963	post	\N	20067	\N	\N	\N	\N	\N	\N
2737761	4140963	post	\N	20068	\N	\N	\N	\N	\N	\N
2737762	4140963	post	\N	20069	\N	\N	\N	\N	\N	\N
2737763	4140963	post	\N	20070	\N	\N	\N	\N	\N	\N
2737764	4140963	post	\N	20071	\N	\N	\N	\N	\N	\N
2737765	4140963	post	\N	20073	\N	\N	\N	\N	\N	\N
2737766	4140963	post	\N	20074	\N	\N	\N	\N	\N	\N
2737767	4140963	post	\N	20075	\N	\N	\N	\N	\N	\N
2737768	4140963	post	\N	20076	\N	\N	\N	\N	\N	\N
2737769	4140963	post	\N	20077	\N	\N	\N	\N	\N	\N
2737770	4140963	post	\N	20078	\N	\N	\N	\N	\N	\N
2737771	4140963	post	\N	20080	\N	\N	\N	\N	\N	\N
2737772	4140963	post	\N	20081	\N	\N	\N	\N	\N	\N
2737773	4140963	post	\N	20082	\N	\N	\N	\N	\N	\N
2737775	4140963	post	\N	20090	\N	\N	\N	\N	\N	\N
2737776	4140963	post	\N	20091	\N	\N	\N	\N	\N	\N
2737853	4140963	post	\N	20201	\N	\N	\N	\N	\N	\N
2737854	4140963	post	\N	20202	\N	\N	\N	\N	\N	\N
2737855	4140963	post	\N	20203	\N	\N	\N	\N	\N	\N
2737856	4140963	post	\N	20204	\N	\N	\N	\N	\N	\N
2737857	4140963	post	\N	20206	\N	\N	\N	\N	\N	\N
2737858	4140963	post	\N	20207	\N	\N	\N	\N	\N	\N
2737859	4140963	post	\N	20208	\N	\N	\N	\N	\N	\N
2737860	4140963	post	\N	20210	\N	\N	\N	\N	\N	\N
2737861	4140963	post	\N	20211	\N	\N	\N	\N	\N	\N
2737862	4140963	post	\N	20212	\N	\N	\N	\N	\N	\N
2737863	4140963	post	\N	20213	\N	\N	\N	\N	\N	\N
2737864	4140963	post	\N	20214	\N	\N	\N	\N	\N	\N
2737865	4140963	post	\N	20215	\N	\N	\N	\N	\N	\N
2737866	4140963	post	\N	20216	\N	\N	\N	\N	\N	\N
2737867	4140963	post	\N	20217	\N	\N	\N	\N	\N	\N
2737868	4140963	post	\N	20218	\N	\N	\N	\N	\N	\N
2737869	4140963	post	\N	20219	\N	\N	\N	\N	\N	\N
2737870	4140963	post	\N	20220	\N	\N	\N	\N	\N	\N
2737871	4140963	post	\N	20221	\N	\N	\N	\N	\N	\N
2737872	4140963	post	\N	20222	\N	\N	\N	\N	\N	\N
2737873	4140963	post	\N	20223	\N	\N	\N	\N	\N	\N
2737874	4140963	post	\N	20224	\N	\N	\N	\N	\N	\N
2737875	4140963	post	\N	20226	\N	\N	\N	\N	\N	\N
2737876	4140963	post	\N	20227	\N	\N	\N	\N	\N	\N
2737877	4140963	post	\N	20228	\N	\N	\N	\N	\N	\N
2737878	4140963	post	\N	20229	\N	\N	\N	\N	\N	\N
2737879	4140963	post	\N	20230	\N	\N	\N	\N	\N	\N
2737881	4140963	post	\N	20232	\N	\N	\N	\N	\N	\N
2737882	4140963	post	\N	20233	\N	\N	\N	\N	\N	\N
2737883	4140963	post	\N	20235	\N	\N	\N	\N	\N	\N
2737884	4140963	post	\N	20238	\N	\N	\N	\N	\N	\N
2737885	4140963	post	\N	20239	\N	\N	\N	\N	\N	\N
2737886	4140963	post	\N	20240	\N	\N	\N	\N	\N	\N
2737887	4140963	post	\N	20241	\N	\N	\N	\N	\N	\N
2737888	4140963	post	\N	20242	\N	\N	\N	\N	\N	\N
2737889	4140963	post	\N	20244	\N	\N	\N	\N	\N	\N
2737890	4140963	post	\N	20245	\N	\N	\N	\N	\N	\N
2737891	4140963	post	\N	20250	\N	\N	\N	\N	\N	\N
2737892	4140963	post	\N	20251	\N	\N	\N	\N	\N	\N
2737893	4140963	post	\N	20254	\N	\N	\N	\N	\N	\N
2737894	4140963	post	\N	20260	\N	\N	\N	\N	\N	\N
2737895	4140963	post	\N	20261	\N	\N	\N	\N	\N	\N
2737896	4140963	post	\N	20262	\N	\N	\N	\N	\N	\N
2737897	4140963	post	\N	20265	\N	\N	\N	\N	\N	\N
2737898	4140963	post	\N	20266	\N	\N	\N	\N	\N	\N
2737899	4140963	post	\N	20268	\N	\N	\N	\N	\N	\N
2737900	4140963	post	\N	20270	\N	\N	\N	\N	\N	\N
2737901	4140963	post	\N	20277	\N	\N	\N	\N	\N	\N
2737902	4140963	post	\N	20289	\N	\N	\N	\N	\N	\N
2737903	4140963	post	\N	20299	\N	\N	\N	\N	\N	\N
2737904	4140963	post	\N	20301	\N	\N	\N	\N	\N	\N
2737905	4140963	post	\N	20303	\N	\N	\N	\N	\N	\N
2737906	4140963	post	\N	20306	\N	\N	\N	\N	\N	\N
2737908	4140963	post	\N	20310	\N	\N	\N	\N	\N	\N
2737909	4140963	post	\N	20314	\N	\N	\N	\N	\N	\N
2737911	4140963	post	\N	20317	\N	\N	\N	\N	\N	\N
2737912	4140963	post	\N	20318	\N	\N	\N	\N	\N	\N
2737913	4140963	post	\N	20319	\N	\N	\N	\N	\N	\N
2737914	4140963	post	\N	20330	\N	\N	\N	\N	\N	\N
2737919	4140963	post	\N	20340	\N	\N	\N	\N	\N	\N
2737920	4140963	post	\N	20350	\N	\N	\N	\N	\N	\N
2737921	4140963	post	\N	20370	\N	\N	\N	\N	\N	\N
2737922	4140963	post	\N	20372	\N	\N	\N	\N	\N	\N
2737925	4140963	post	\N	20375	\N	\N	\N	\N	\N	\N
2737926	4140963	post	\N	20380	\N	\N	\N	\N	\N	\N
2737928	4140963	post	\N	20389	\N	\N	\N	\N	\N	\N
2737929	4140963	post	\N	20390	\N	\N	\N	\N	\N	\N
2737931	4140963	post	\N	20392	\N	\N	\N	\N	\N	\N
2737932	4140963	post	\N	20393	\N	\N	\N	\N	\N	\N
2737933	4140963	post	\N	20394	\N	\N	\N	\N	\N	\N
2737934	4140963	post	\N	20395	\N	\N	\N	\N	\N	\N
2737936	4140963	post	\N	20401	\N	\N	\N	\N	\N	\N
2737937	4140963	post	\N	20402	\N	\N	\N	\N	\N	\N
2737938	4140963	post	\N	20403	\N	\N	\N	\N	\N	\N
2737939	4140963	post	\N	20404	\N	\N	\N	\N	\N	\N
2737940	4140963	post	\N	20405	\N	\N	\N	\N	\N	\N
2737941	4140963	post	\N	20406	\N	\N	\N	\N	\N	\N
2737942	4140963	post	\N	20407	\N	\N	\N	\N	\N	\N
2737943	4140963	post	\N	20408	\N	\N	\N	\N	\N	\N
2737944	4140963	post	\N	20409	\N	\N	\N	\N	\N	\N
2737945	4140963	post	\N	20410	\N	\N	\N	\N	\N	\N
2737946	4140963	post	\N	20411	\N	\N	\N	\N	\N	\N
2737947	4140963	post	\N	20412	\N	\N	\N	\N	\N	\N
2737948	4140963	post	\N	20413	\N	\N	\N	\N	\N	\N
2737949	4140963	post	\N	20414	\N	\N	\N	\N	\N	\N
2737950	4140963	post	\N	20415	\N	\N	\N	\N	\N	\N
2737951	4140963	post	\N	20416	\N	\N	\N	\N	\N	\N
2737952	4140963	post	\N	20418	\N	\N	\N	\N	\N	\N
2737953	4140963	post	\N	20419	\N	\N	\N	\N	\N	\N
2737954	4140963	post	\N	20420	\N	\N	\N	\N	\N	\N
2737955	4140963	post	\N	20421	\N	\N	\N	\N	\N	\N
2737956	4140963	post	\N	20422	\N	\N	\N	\N	\N	\N
2737957	4140963	post	\N	20423	\N	\N	\N	\N	\N	\N
2737958	4140963	post	\N	20424	\N	\N	\N	\N	\N	\N
2737959	4140963	post	\N	20425	\N	\N	\N	\N	\N	\N
2737960	4140963	post	\N	20426	\N	\N	\N	\N	\N	\N
2737961	4140963	post	\N	20427	\N	\N	\N	\N	\N	\N
2737962	4140963	post	\N	20428	\N	\N	\N	\N	\N	\N
2737963	4140963	post	\N	20429	\N	\N	\N	\N	\N	\N
2737964	4140963	post	\N	20431	\N	\N	\N	\N	\N	\N
2737965	4140963	post	\N	20433	\N	\N	\N	\N	\N	\N
2737966	4140963	post	\N	20434	\N	\N	\N	\N	\N	\N
2737967	4140963	post	\N	20435	\N	\N	\N	\N	\N	\N
2737968	4140963	post	\N	20436	\N	\N	\N	\N	\N	\N
2737969	4140963	post	\N	20437	\N	\N	\N	\N	\N	\N
2737970	4140963	post	\N	20439	\N	\N	\N	\N	\N	\N
2737971	4140963	post	\N	20440	\N	\N	\N	\N	\N	\N
2737972	4140963	post	\N	20441	\N	\N	\N	\N	\N	\N
2737973	4140963	post	\N	20442	\N	\N	\N	\N	\N	\N
2737974	4140963	post	\N	20444	\N	\N	\N	\N	\N	\N
2737975	4140963	post	\N	20447	\N	\N	\N	\N	\N	\N
2737976	4140963	post	\N	20451	\N	\N	\N	\N	\N	\N
2737977	4140963	post	\N	20453	\N	\N	\N	\N	\N	\N
2737978	4140963	post	\N	20456	\N	\N	\N	\N	\N	\N
2737979	4140963	post	\N	20460	\N	\N	\N	\N	\N	\N
2737980	4140963	post	\N	20463	\N	\N	\N	\N	\N	\N
2737981	4140963	post	\N	20468	\N	\N	\N	\N	\N	\N
2737982	4140963	post	\N	20469	\N	\N	\N	\N	\N	\N
2737983	4140963	post	\N	20470	\N	\N	\N	\N	\N	\N
2737984	4140963	post	\N	20472	\N	\N	\N	\N	\N	\N
2737985	4140963	post	\N	20500	\N	\N	\N	\N	\N	\N
2737986	4140963	post	\N	20501	\N	\N	\N	\N	\N	\N
2737987	4140963	post	\N	20502	\N	\N	\N	\N	\N	\N
2737988	4140963	post	\N	20503	\N	\N	\N	\N	\N	\N
2737989	4140963	post	\N	20504	\N	\N	\N	\N	\N	\N
2737990	4140963	post	\N	20505	\N	\N	\N	\N	\N	\N
2737991	4140963	post	\N	20506	\N	\N	\N	\N	\N	\N
2737992	4140963	post	\N	20507	\N	\N	\N	\N	\N	\N
2737993	4140963	post	\N	20508	\N	\N	\N	\N	\N	\N
2737994	4140963	post	\N	20510	\N	\N	\N	\N	\N	\N
2737995	4140963	post	\N	20515	\N	\N	\N	\N	\N	\N
2737996	4140963	post	\N	20520	\N	\N	\N	\N	\N	\N
2737997	4140963	post	\N	20521	\N	\N	\N	\N	\N	\N
2737998	4140963	post	\N	20522	\N	\N	\N	\N	\N	\N
2737999	4140963	post	\N	20523	\N	\N	\N	\N	\N	\N
2738000	4140963	post	\N	20524	\N	\N	\N	\N	\N	\N
2738001	4140963	post	\N	20525	\N	\N	\N	\N	\N	\N
2738002	4140963	post	\N	20526	\N	\N	\N	\N	\N	\N
2738003	4140963	post	\N	20527	\N	\N	\N	\N	\N	\N
2738004	4140963	post	\N	20530	\N	\N	\N	\N	\N	\N
2738005	4140963	post	\N	20531	\N	\N	\N	\N	\N	\N
2738007	4140963	post	\N	20533	\N	\N	\N	\N	\N	\N
2738008	4140963	post	\N	20534	\N	\N	\N	\N	\N	\N
2738009	4140963	post	\N	20535	\N	\N	\N	\N	\N	\N
2738010	4140963	post	\N	20536	\N	\N	\N	\N	\N	\N
2738011	4140963	post	\N	20537	\N	\N	\N	\N	\N	\N
2738012	4140963	post	\N	20538	\N	\N	\N	\N	\N	\N
2738013	4140963	post	\N	20539	\N	\N	\N	\N	\N	\N
2738014	4140963	post	\N	20540	\N	\N	\N	\N	\N	\N
2738015	4140963	post	\N	20541	\N	\N	\N	\N	\N	\N
2738016	4140963	post	\N	20542	\N	\N	\N	\N	\N	\N
2738017	4140963	post	\N	20543	\N	\N	\N	\N	\N	\N
2738018	4140963	post	\N	20544	\N	\N	\N	\N	\N	\N
2738019	4140963	post	\N	20546	\N	\N	\N	\N	\N	\N
2738020	4140963	post	\N	20547	\N	\N	\N	\N	\N	\N
2738021	4140963	post	\N	20548	\N	\N	\N	\N	\N	\N
2738022	4140963	post	\N	20549	\N	\N	\N	\N	\N	\N
2738024	4140963	post	\N	20551	\N	\N	\N	\N	\N	\N
2738025	4140963	post	\N	20552	\N	\N	\N	\N	\N	\N
2738026	4140963	post	\N	20553	\N	\N	\N	\N	\N	\N
2738027	4140963	post	\N	20554	\N	\N	\N	\N	\N	\N
2738028	4140963	post	\N	20555	\N	\N	\N	\N	\N	\N
2738029	4140963	post	\N	20557	\N	\N	\N	\N	\N	\N
2738031	4140963	post	\N	20559	\N	\N	\N	\N	\N	\N
2738032	4140963	post	\N	20560	\N	\N	\N	\N	\N	\N
2738033	4140963	post	\N	20565	\N	\N	\N	\N	\N	\N
2738034	4140963	post	\N	20566	\N	\N	\N	\N	\N	\N
2738035	4140963	post	\N	20570	\N	\N	\N	\N	\N	\N
2738036	4140963	post	\N	20571	\N	\N	\N	\N	\N	\N
2738037	4140963	post	\N	20572	\N	\N	\N	\N	\N	\N
2738038	4140963	post	\N	20573	\N	\N	\N	\N	\N	\N
2738039	4140963	post	\N	20575	\N	\N	\N	\N	\N	\N
2738040	4140963	post	\N	20576	\N	\N	\N	\N	\N	\N
2738041	4140963	post	\N	20577	\N	\N	\N	\N	\N	\N
2738042	4140963	post	\N	20578	\N	\N	\N	\N	\N	\N
2738043	4140963	post	\N	20579	\N	\N	\N	\N	\N	\N
2738044	4140963	post	\N	20580	\N	\N	\N	\N	\N	\N
2738045	4140963	post	\N	20581	\N	\N	\N	\N	\N	\N
2738046	4140963	post	\N	20585	\N	\N	\N	\N	\N	\N
2738047	4140963	post	\N	20586	\N	\N	\N	\N	\N	\N
2738048	4140963	post	\N	20590	\N	\N	\N	\N	\N	\N
2738049	4140963	post	\N	20591	\N	\N	\N	\N	\N	\N
2738050	4140963	post	\N	20593	\N	\N	\N	\N	\N	\N
2738051	4140963	post	\N	20594	\N	\N	\N	\N	\N	\N
2738052	4140963	post	\N	20597	\N	\N	\N	\N	\N	\N
2738053	4140963	post	\N	20599	\N	\N	\N	\N	\N	\N
2919960	4140963	link	\N	https://en.wikipedia.org/wiki/Washington%2C_D.C.	\N	\N	\N	\N	\N	\N
3058205	4140963	link	\N	https://ru.wikipedia.org/wiki/%D0%92%D0%B0%D1%88%D0%B8%D0%BD%D0%B3%D1%82%D0%BE%D0%BD_%28%D0%BE%D0%BA%D1%80%D1%83%D0%B3_%D0%9A%D0%BE%D0%BB%D1%83%D0%BC%D0%B1%D0%B8%D1%8F%29	\N	\N	\N	\N	\N	\N
9475610	4140963	en	\N	Washington D. C.	\N	\N	t	\N	\N	\N
12187883	4140963	link	\N	https://no.wikipedia.org/wiki/Washington,_D.C.	\N	\N	\N	\N	\N	\N
12187884	4140963	link	\N	https://tr.wikipedia.org/wiki/Washington,_DC	\N	\N	\N	\N	\N	\N
12187885	4140963	link	\N	https://sv.wikipedia.org/wiki/Washington,_D.C.	\N	\N	\N	\N	\N	\N
12187886	4140963	link	\N	https://fr.wikipedia.org/wiki/Washington_(district_de_Columbia)	\N	\N	\N	\N	\N	\N
12187887	4140963	link	\N	https://de.wikipedia.org/wiki/Washington,_D.C.	\N	\N	\N	\N	\N	\N
12187888	4140963	link	\N	https://es.wikipedia.org/wiki/Washington_D._C.	\N	\N	\N	\N	\N	\N
12188987	4140963	zh	\N	华盛顿特区	\N	\N	\N	\N	\N	\N
12394097	4140963	\N	\N	Ranatakariáhshne	\N	\N	\N	\N	\N	\N
12438503	4140963	\N	\N	Washington City	\N	\N	\N	\N	\N	\N
12495408	4140963	\N	\N	Federal Town	\N	\N	\N	\N	\N	\N
12583637	4140963	\N	\N	Federal City	\N	\N	\N	\N	\N	\N
12659310	4140963	\N	\N	Federal Capital	\N	\N	\N	\N	\N	\N
12734448	4140963	en	\N	Territory of Columbia	\N	\N	\N	t	\N	\N
13397312	4140963	en	\N	District of Columbia	\N	\N	\N	\N	\N	\N
19768162	4140963	abbr	\N	D.C.	\N	t	\N	\N	\N	\N
1603084	4568127	de	\N	San Juan	\N	\N	\N	\N	\N	\N
1603085	4568127	en	\N	San Juan	\N	\N	\N	\N	\N	\N
1603086	4568127	es	\N	San Juan	\N	\N	\N	\N	\N	\N
1603088	4568127	fr	\N	San Juan	\N	\N	\N	\N	\N	\N
2426904	4568127	ru	\N	Сан-Хуан	\N	\N	\N	\N	\N	\N
3001461	4568127	link	\N	https://en.wikipedia.org/wiki/San_Juan%2C_Puerto_Rico	\N	\N	\N	\N	\N	\N
7483830	4568127	iata	\N	SJU	\N	\N	\N	\N	\N	\N
7586965	4568127	ar	\N	سان خوان	\N	\N	\N	\N	\N	\N
7586975	4568127	zh	CN	圣胡安	\N	\N	\N	\N	\N	\N
8189667	4568127	zh	\N	圣胡安	\N	\N	\N	\N	\N	\N
12331168	4568127	\N	\N	Saint Iuan	\N	\N	\N	\N	\N	\N
12331196	4568127	\N	\N	Caparra	\N	\N	\N	\N	\N	\N
12331197	4568127	\N	\N	Prico	\N	\N	\N	\N	\N	\N
12515806	4568127	\N	\N	Ciudad de Puerto Rico	\N	\N	\N	\N	\N	\N
12564636	4568127	\N	\N	San Juan Bautistade de Puerto Rico	\N	\N	\N	\N	\N	\N
12602838	4568127	\N	\N	San Juan Batista de Puerto Rico	\N	\N	\N	\N	\N	\N
12602840	4568127	\N	\N	Portorico	\N	\N	\N	\N	\N	\N
12602841	4568127	\N	\N	San Ioanni	\N	\N	\N	\N	\N	\N
12602842	4568127	\N	\N	Sainte Jean de Porto-rico	\N	\N	\N	\N	\N	\N
12602843	4568127	\N	\N	The City of Saint John	\N	\N	\N	\N	\N	\N
12625910	4568127	\N	\N	San Ian de Porto Rico	\N	\N	\N	\N	\N	\N
12673814	4568127	\N	\N	Ville de Porto-Rico	\N	\N	\N	\N	\N	\N
12714523	4568127	\N	\N	Saint John de Porto Rico	\N	\N	\N	\N	\N	\N
12714524	4568127	\N	\N	Ville de Sainte Jean de Porto Rico	\N	\N	\N	\N	\N	\N
12755552	4568127	\N	\N	Puerto Rico	\N	\N	\N	\N	\N	\N
12755553	4568127	\N	\N	San Jean de Portorico	\N	\N	\N	\N	\N	\N
1638605	4795467	en	\N	Charlotte Amalie	\N	\N	\N	\N	\N	\N
1638606	4795467	es	\N	Carlota Amalia	\N	\N	\N	\N	\N	\N
1638608	4795467	de	\N	Charlotte Amalie	\N	\N	\N	\N	\N	\N
1638611	4795467	fr	\N	Charlotte Amalie	\N	\N	\N	\N	\N	\N
2698003	4795467	ru	\N	Шарлота Амалия	\N	\N	\N	\N	\N	\N
3005307	4795467	link	\N	https://en.wikipedia.org/wiki/Charlotte_Amalie%2C_United_States_Virgin_Islands	\N	\N	\N	\N	\N	\N
3056970	4795467	link	\N	https://ru.wikipedia.org/wiki/%D0%A8%D0%B0%D1%80%D0%BB%D0%BE%D1%82%D1%82%D0%B0-%D0%90%D0%BC%D0%B0%D0%BB%D0%B8%D1%8F	\N	\N	\N	\N	\N	\N
8324792	4795467	ar	\N	شارلوت أمالي	\N	\N	\N	\N	\N	\N
8324806	4795467	ru	\N	Шарлотта-Амалия	\N	\N	\N	\N	\N	\N
8324807	4795467	zh	\N	夏洛特阿马利亚	\N	\N	\N	\N	\N	\N
12331266	4795467	\N	\N	Savan	\N	\N	\N	\N	\N	\N
12331267	4795467	\N	\N	Amalienburg	\N	\N	\N	\N	\N	\N
12373467	4795467	\N	\N	Saint Thomas City	\N	\N	\N	\N	\N	\N
12373468	4795467	\N	\N	Taphus	\N	\N	\N	\N	\N	\N
12416003	4795467	\N	\N	Tap Hus	\N	\N	\N	\N	\N	\N
12416004	4795467	\N	\N	Sanct Thomas	\N	\N	\N	\N	\N	\N
12416005	4795467	\N	\N	Di Dorp	\N	\N	\N	\N	\N	\N
12515845	4795467	\N	\N	Scharlotte Amelia	\N	\N	\N	\N	\N	\N
12564747	4795467	\N	\N	Wirtshaus	\N	\N	\N	\N	\N	\N
12564748	4795467	\N	\N	Zapfhaus	\N	\N	\N	\N	\N	\N
12564752	4795467	\N	\N	Taphuus	\N	\N	\N	\N	\N	\N
12625870	4795467	\N	\N	Charlotte Amalia	\N	\N	\N	\N	\N	\N
12647133	4795467	\N	\N	Tappus	\N	\N	\N	\N	\N	\N
12647134	4795467	\N	\N	Het Dorp	\N	\N	\N	\N	\N	\N
12673888	4795467	\N	\N	Dorp	\N	\N	\N	\N	\N	\N
12673889	4795467	\N	\N	Tap House	\N	\N	\N	\N	\N	\N
12714603	4795467	\N	\N	Taphys	\N	\N	\N	\N	\N	\N
12755612	4795467	\N	\N	Taphuis	\N	\N	\N	\N	\N	\N
12755653	4795467	\N	\N	Amalienborg	\N	\N	\N	\N	\N	\N
12755752	4795467	\N	\N	Saint Thomas	\N	\N	\N	\N	\N	\N
2731044	4954763	post	\N	02667	\N	\N	\N	\N	\N	\N
6876537	4954763	link	\N	https://en.wikipedia.org/wiki/Wellfleet%2C_Massachusetts	\N	\N	\N	\N	\N	\N
12299302	4954763	\N	\N	Saint Suzanne de Cap Blanc	\N	\N	\N	\N	\N	\N
12354519	4954763	\N	\N	Billingsgate	\N	\N	\N	\N	\N	\N
12396570	4954763	\N	\N	Pamet	\N	\N	\N	\N	\N	\N
12497934	4954763	\N	\N	Port aux Huitres	\N	\N	\N	\N	\N	\N
12530616	4954763	\N	\N	Poole	\N	\N	\N	\N	\N	\N
12615214	4954763	\N	\N	Skeekeet	\N	\N	\N	\N	\N	\N
12632567	4954763	\N	\N	Belinsgate	\N	\N	\N	\N	\N	\N
12632568	4954763	\N	\N	Pononakanet	\N	\N	\N	\N	\N	\N
12696415	4954763	\N	\N	North Wellfleet	\N	\N	\N	\N	\N	\N
12696416	4954763	\N	\N	Willfleet	\N	\N	\N	\N	\N	\N
12976961	4954763	en	\N	Wellfleet	t	\N	\N	\N	\N	\N
20847406	4954763	ru	\N	Уэллфлит	\N	\N	\N	\N	\N	\N
1599831	4990729	de	\N	Detroit	\N	\N	\N	\N	\N	\N
1599832	4990729	en	\N	Detroit	t	\N	\N	\N	\N	\N
1599833	4990729	es	\N	Detroit	\N	\N	\N	\N	\N	\N
1599835	4990729	ar	\N	ديترويت	\N	\N	\N	\N	\N	\N
1599841	4990729	fr	\N	Détroit	\N	\N	\N	\N	\N	\N
1599853	4990729	ru	\N	Детройт	\N	\N	\N	\N	\N	\N
1599856	4990729	zh	\N	底特律	\N	\N	\N	\N	\N	\N
2080524	4990729	iata	\N	DTT	\N	\N	\N	\N	\N	\N
2750079	4990729	post	\N	48201	\N	\N	\N	\N	\N	\N
2750080	4990729	post	\N	48202	\N	\N	\N	\N	\N	\N
2750082	4990729	post	\N	48204	\N	\N	\N	\N	\N	\N
2750083	4990729	post	\N	48205	\N	\N	\N	\N	\N	\N
2750084	4990729	post	\N	48206	\N	\N	\N	\N	\N	\N
2750085	4990729	post	\N	48207	\N	\N	\N	\N	\N	\N
2750086	4990729	post	\N	48208	\N	\N	\N	\N	\N	\N
2750087	4990729	post	\N	48209	\N	\N	\N	\N	\N	\N
2750088	4990729	post	\N	48210	\N	\N	\N	\N	\N	\N
2750089	4990729	post	\N	48211	\N	\N	\N	\N	\N	\N
2750091	4990729	post	\N	48213	\N	\N	\N	\N	\N	\N
2750092	4990729	post	\N	48214	\N	\N	\N	\N	\N	\N
2750093	4990729	post	\N	48215	\N	\N	\N	\N	\N	\N
2750094	4990729	post	\N	48216	\N	\N	\N	\N	\N	\N
2750095	4990729	post	\N	48217	\N	\N	\N	\N	\N	\N
2750097	4990729	post	\N	48219	\N	\N	\N	\N	\N	\N
2750099	4990729	post	\N	48221	\N	\N	\N	\N	\N	\N
2750100	4990729	post	\N	48222	\N	\N	\N	\N	\N	\N
2750101	4990729	post	\N	48223	\N	\N	\N	\N	\N	\N
2750102	4990729	post	\N	48224	\N	\N	\N	\N	\N	\N
2750104	4990729	post	\N	48226	\N	\N	\N	\N	\N	\N
2750105	4990729	post	\N	48227	\N	\N	\N	\N	\N	\N
2750106	4990729	post	\N	48228	\N	\N	\N	\N	\N	\N
2750109	4990729	post	\N	48231	\N	\N	\N	\N	\N	\N
2750110	4990729	post	\N	48232	\N	\N	\N	\N	\N	\N
2750111	4990729	post	\N	48233	\N	\N	\N	\N	\N	\N
2750112	4990729	post	\N	48234	\N	\N	\N	\N	\N	\N
2750113	4990729	post	\N	48235	\N	\N	\N	\N	\N	\N
2750116	4990729	post	\N	48238	\N	\N	\N	\N	\N	\N
2750119	4990729	post	\N	48242	\N	\N	\N	\N	\N	\N
2750120	4990729	post	\N	48243	\N	\N	\N	\N	\N	\N
2750121	4990729	post	\N	48244	\N	\N	\N	\N	\N	\N
2750123	4990729	post	\N	48255	\N	\N	\N	\N	\N	\N
2750125	4990729	post	\N	48260	\N	\N	\N	\N	\N	\N
2750126	4990729	post	\N	48264	\N	\N	\N	\N	\N	\N
2750127	4990729	post	\N	48265	\N	\N	\N	\N	\N	\N
2750128	4990729	post	\N	48266	\N	\N	\N	\N	\N	\N
2750129	4990729	post	\N	48267	\N	\N	\N	\N	\N	\N
2750130	4990729	post	\N	48268	\N	\N	\N	\N	\N	\N
2750131	4990729	post	\N	48269	\N	\N	\N	\N	\N	\N
2750132	4990729	post	\N	48272	\N	\N	\N	\N	\N	\N
2750134	4990729	post	\N	48275	\N	\N	\N	\N	\N	\N
2750135	4990729	post	\N	48277	\N	\N	\N	\N	\N	\N
2750136	4990729	post	\N	48278	\N	\N	\N	\N	\N	\N
2750137	4990729	post	\N	48279	\N	\N	\N	\N	\N	\N
2750138	4990729	post	\N	48288	\N	\N	\N	\N	\N	\N
3010721	4990729	link	\N	https://en.wikipedia.org/wiki/Detroit	\N	\N	\N	\N	\N	\N
3056986	4990729	link	\N	https://ru.wikipedia.org/wiki/%D0%94%D0%B5%D1%82%D1%80%D0%BE%D0%B9%D1%82	\N	\N	\N	\N	\N	\N
10133522	4990729	link	\N	http://id.loc.gov/authorities/names/n79045539	\N	\N	\N	\N	\N	\N
12373675	4990729	\N	\N	Motor City	\N	\N	\N	\N	\N	\N
12373676	4990729	\N	\N	Wawyachtenok	\N	\N	\N	\N	\N	\N
12416173	4990729	\N	\N	Tiughsaghrondy	\N	\N	\N	\N	\N	\N
12564926	4990729	\N	\N	The D	\N	\N	\N	\N	\N	\N
12564927	4990729	\N	\N	Tsi kiohsahrón:ta	\N	\N	\N	\N	\N	\N
12564928	4990729	\N	\N	Mo-Town	\N	\N	\N	\N	\N	\N
12714768	4990729	\N	\N	D-town	\N	\N	\N	\N	\N	\N
12714769	4990729	\N	\N	Motown	\N	\N	\N	\N	\N	\N
15299285	4990729	wkdt	\N	Q12439	\N	\N	\N	\N	\N	\N
1554354	5128581	es	\N	Nueva York	t	\N	\N	\N	\N	\N
1554355	5128581	en	\N	Big Apple	\N	\N	t	\N	\N	\N
1614284	5128581	en	\N	New York City	\N	\N	\N	\N	\N	\N
1614289	5128581	de	\N	New York City	\N	\N	\N	\N	\N	\N
1614292	5128581	ar	\N	نيويورك	\N	\N	\N	\N	\N	\N
1614305	5128581	fr	\N	New York	\N	\N	\N	\N	\N	\N
1614339	5128581	ru	\N	Нью-Йорк	t	\N	\N	\N	\N	\N
1614352	5128581	zh	\N	紐約市	\N	\N	\N	\N	\N	\N
1614353	5128581	zh	\N	紐約	\N	\N	\N	\N	\N	\N
2080509	5128581	abbr	\N	NYC	\N	\N	\N	\N	\N	\N
2733349	5128581	post	\N	10001	\N	\N	\N	\N	\N	\N
2733350	5128581	post	\N	10002	\N	\N	\N	\N	\N	\N
2733351	5128581	post	\N	10003	\N	\N	\N	\N	\N	\N
2733352	5128581	post	\N	10004	\N	\N	\N	\N	\N	\N
2733353	5128581	post	\N	10005	\N	\N	\N	\N	\N	\N
2733354	5128581	post	\N	10006	\N	\N	\N	\N	\N	\N
2733355	5128581	post	\N	10007	\N	\N	\N	\N	\N	\N
2733356	5128581	post	\N	10008	\N	\N	\N	\N	\N	\N
2733357	5128581	post	\N	10009	\N	\N	\N	\N	\N	\N
2733358	5128581	post	\N	10010	\N	\N	\N	\N	\N	\N
2733359	5128581	post	\N	10011	\N	\N	\N	\N	\N	\N
2733360	5128581	post	\N	10012	\N	\N	\N	\N	\N	\N
2733361	5128581	post	\N	10013	\N	\N	\N	\N	\N	\N
2733362	5128581	post	\N	10014	\N	\N	\N	\N	\N	\N
2733364	5128581	post	\N	10016	\N	\N	\N	\N	\N	\N
2733365	5128581	post	\N	10017	\N	\N	\N	\N	\N	\N
2733366	5128581	post	\N	10018	\N	\N	\N	\N	\N	\N
2733367	5128581	post	\N	10019	\N	\N	\N	\N	\N	\N
2733368	5128581	post	\N	10020	\N	\N	\N	\N	\N	\N
2733369	5128581	post	\N	10021	\N	\N	\N	\N	\N	\N
2733370	5128581	post	\N	10022	\N	\N	\N	\N	\N	\N
2733371	5128581	post	\N	10023	\N	\N	\N	\N	\N	\N
2733372	5128581	post	\N	10024	\N	\N	\N	\N	\N	\N
2733373	5128581	post	\N	10025	\N	\N	\N	\N	\N	\N
2733374	5128581	post	\N	10026	\N	\N	\N	\N	\N	\N
2733375	5128581	post	\N	10027	\N	\N	\N	\N	\N	\N
2733376	5128581	post	\N	10028	\N	\N	\N	\N	\N	\N
2733377	5128581	post	\N	10029	\N	\N	\N	\N	\N	\N
2733378	5128581	post	\N	10030	\N	\N	\N	\N	\N	\N
2733379	5128581	post	\N	10031	\N	\N	\N	\N	\N	\N
2733380	5128581	post	\N	10032	\N	\N	\N	\N	\N	\N
2733381	5128581	post	\N	10033	\N	\N	\N	\N	\N	\N
2733382	5128581	post	\N	10034	\N	\N	\N	\N	\N	\N
2733383	5128581	post	\N	10035	\N	\N	\N	\N	\N	\N
2733384	5128581	post	\N	10036	\N	\N	\N	\N	\N	\N
2733385	5128581	post	\N	10037	\N	\N	\N	\N	\N	\N
2733386	5128581	post	\N	10038	\N	\N	\N	\N	\N	\N
2733387	5128581	post	\N	10039	\N	\N	\N	\N	\N	\N
2733388	5128581	post	\N	10040	\N	\N	\N	\N	\N	\N
2733389	5128581	post	\N	10041	\N	\N	\N	\N	\N	\N
2733390	5128581	post	\N	10043	\N	\N	\N	\N	\N	\N
2733391	5128581	post	\N	10044	\N	\N	\N	\N	\N	\N
2733392	5128581	post	\N	10045	\N	\N	\N	\N	\N	\N
2733396	5128581	post	\N	10055	\N	\N	\N	\N	\N	\N
2733397	5128581	post	\N	10060	\N	\N	\N	\N	\N	\N
2733398	5128581	post	\N	10065	\N	\N	\N	\N	\N	\N
2733399	5128581	post	\N	10069	\N	\N	\N	\N	\N	\N
2733402	5128581	post	\N	10080	\N	\N	\N	\N	\N	\N
2733403	5128581	post	\N	10081	\N	\N	\N	\N	\N	\N
2733405	5128581	post	\N	10087	\N	\N	\N	\N	\N	\N
2733406	5128581	post	\N	10090	\N	\N	\N	\N	\N	\N
2733412	5128581	post	\N	10101	\N	\N	\N	\N	\N	\N
2733413	5128581	post	\N	10102	\N	\N	\N	\N	\N	\N
2733414	5128581	post	\N	10103	\N	\N	\N	\N	\N	\N
2733415	5128581	post	\N	10104	\N	\N	\N	\N	\N	\N
2733416	5128581	post	\N	10105	\N	\N	\N	\N	\N	\N
2733417	5128581	post	\N	10106	\N	\N	\N	\N	\N	\N
2733418	5128581	post	\N	10107	\N	\N	\N	\N	\N	\N
2733419	5128581	post	\N	10108	\N	\N	\N	\N	\N	\N
2733420	5128581	post	\N	10109	\N	\N	\N	\N	\N	\N
2733421	5128581	post	\N	10110	\N	\N	\N	\N	\N	\N
2733422	5128581	post	\N	10111	\N	\N	\N	\N	\N	\N
2733423	5128581	post	\N	10112	\N	\N	\N	\N	\N	\N
2733424	5128581	post	\N	10113	\N	\N	\N	\N	\N	\N
2733425	5128581	post	\N	10114	\N	\N	\N	\N	\N	\N
2733426	5128581	post	\N	10115	\N	\N	\N	\N	\N	\N
2733427	5128581	post	\N	10116	\N	\N	\N	\N	\N	\N
2733428	5128581	post	\N	10117	\N	\N	\N	\N	\N	\N
2733429	5128581	post	\N	10118	\N	\N	\N	\N	\N	\N
2733430	5128581	post	\N	10119	\N	\N	\N	\N	\N	\N
2733431	5128581	post	\N	10120	\N	\N	\N	\N	\N	\N
2733432	5128581	post	\N	10121	\N	\N	\N	\N	\N	\N
2733433	5128581	post	\N	10122	\N	\N	\N	\N	\N	\N
2733434	5128581	post	\N	10123	\N	\N	\N	\N	\N	\N
2733435	5128581	post	\N	10124	\N	\N	\N	\N	\N	\N
2733436	5128581	post	\N	10125	\N	\N	\N	\N	\N	\N
2733437	5128581	post	\N	10126	\N	\N	\N	\N	\N	\N
2733438	5128581	post	\N	10128	\N	\N	\N	\N	\N	\N
2733439	5128581	post	\N	10129	\N	\N	\N	\N	\N	\N
2733440	5128581	post	\N	10130	\N	\N	\N	\N	\N	\N
2733441	5128581	post	\N	10131	\N	\N	\N	\N	\N	\N
2733442	5128581	post	\N	10132	\N	\N	\N	\N	\N	\N
2733443	5128581	post	\N	10133	\N	\N	\N	\N	\N	\N
2733444	5128581	post	\N	10138	\N	\N	\N	\N	\N	\N
2733446	5128581	post	\N	10150	\N	\N	\N	\N	\N	\N
2733447	5128581	post	\N	10151	\N	\N	\N	\N	\N	\N
2733448	5128581	post	\N	10152	\N	\N	\N	\N	\N	\N
2733449	5128581	post	\N	10153	\N	\N	\N	\N	\N	\N
2733450	5128581	post	\N	10154	\N	\N	\N	\N	\N	\N
2733451	5128581	post	\N	10155	\N	\N	\N	\N	\N	\N
2733452	5128581	post	\N	10156	\N	\N	\N	\N	\N	\N
2733453	5128581	post	\N	10157	\N	\N	\N	\N	\N	\N
2733454	5128581	post	\N	10158	\N	\N	\N	\N	\N	\N
2733455	5128581	post	\N	10159	\N	\N	\N	\N	\N	\N
2733456	5128581	post	\N	10160	\N	\N	\N	\N	\N	\N
2733457	5128581	post	\N	10161	\N	\N	\N	\N	\N	\N
2733458	5128581	post	\N	10162	\N	\N	\N	\N	\N	\N
2733459	5128581	post	\N	10163	\N	\N	\N	\N	\N	\N
2733460	5128581	post	\N	10164	\N	\N	\N	\N	\N	\N
2733461	5128581	post	\N	10165	\N	\N	\N	\N	\N	\N
2733462	5128581	post	\N	10166	\N	\N	\N	\N	\N	\N
2733463	5128581	post	\N	10167	\N	\N	\N	\N	\N	\N
2733464	5128581	post	\N	10168	\N	\N	\N	\N	\N	\N
2733465	5128581	post	\N	10169	\N	\N	\N	\N	\N	\N
2733466	5128581	post	\N	10170	\N	\N	\N	\N	\N	\N
2733467	5128581	post	\N	10171	\N	\N	\N	\N	\N	\N
2733468	5128581	post	\N	10172	\N	\N	\N	\N	\N	\N
2733469	5128581	post	\N	10173	\N	\N	\N	\N	\N	\N
2733470	5128581	post	\N	10174	\N	\N	\N	\N	\N	\N
2733471	5128581	post	\N	10175	\N	\N	\N	\N	\N	\N
2733472	5128581	post	\N	10176	\N	\N	\N	\N	\N	\N
2733473	5128581	post	\N	10177	\N	\N	\N	\N	\N	\N
2733474	5128581	post	\N	10178	\N	\N	\N	\N	\N	\N
2733475	5128581	post	\N	10179	\N	\N	\N	\N	\N	\N
2733477	5128581	post	\N	10185	\N	\N	\N	\N	\N	\N
2733480	5128581	post	\N	10199	\N	\N	\N	\N	\N	\N
2733481	5128581	post	\N	10203	\N	\N	\N	\N	\N	\N
2733482	5128581	post	\N	10211	\N	\N	\N	\N	\N	\N
2733483	5128581	post	\N	10212	\N	\N	\N	\N	\N	\N
2733484	5128581	post	\N	10213	\N	\N	\N	\N	\N	\N
2733485	5128581	post	\N	10242	\N	\N	\N	\N	\N	\N
2733486	5128581	post	\N	10249	\N	\N	\N	\N	\N	\N
2733487	5128581	post	\N	10256	\N	\N	\N	\N	\N	\N
2733489	5128581	post	\N	10258	\N	\N	\N	\N	\N	\N
2733490	5128581	post	\N	10259	\N	\N	\N	\N	\N	\N
2733491	5128581	post	\N	10260	\N	\N	\N	\N	\N	\N
2733492	5128581	post	\N	10261	\N	\N	\N	\N	\N	\N
2733493	5128581	post	\N	10265	\N	\N	\N	\N	\N	\N
2733494	5128581	post	\N	10268	\N	\N	\N	\N	\N	\N
2733495	5128581	post	\N	10269	\N	\N	\N	\N	\N	\N
2733496	5128581	post	\N	10270	\N	\N	\N	\N	\N	\N
2733497	5128581	post	\N	10271	\N	\N	\N	\N	\N	\N
2733498	5128581	post	\N	10272	\N	\N	\N	\N	\N	\N
2733499	5128581	post	\N	10273	\N	\N	\N	\N	\N	\N
2733500	5128581	post	\N	10274	\N	\N	\N	\N	\N	\N
2733501	5128581	post	\N	10275	\N	\N	\N	\N	\N	\N
2733502	5128581	post	\N	10276	\N	\N	\N	\N	\N	\N
2733503	5128581	post	\N	10277	\N	\N	\N	\N	\N	\N
2733504	5128581	post	\N	10278	\N	\N	\N	\N	\N	\N
2733505	5128581	post	\N	10279	\N	\N	\N	\N	\N	\N
2733506	5128581	post	\N	10280	\N	\N	\N	\N	\N	\N
2733507	5128581	post	\N	10281	\N	\N	\N	\N	\N	\N
2733508	5128581	post	\N	10282	\N	\N	\N	\N	\N	\N
2733509	5128581	post	\N	10285	\N	\N	\N	\N	\N	\N
2733510	5128581	post	\N	10286	\N	\N	\N	\N	\N	\N
3015298	5128581	link	\N	https://en.wikipedia.org/wiki/New_York_City	\N	\N	\N	\N	\N	\N
3057013	5128581	link	\N	https://uk.wikipedia.org/wiki/%D0%9D%D1%8C%D1%8E-%D0%99%D0%BE%D1%80%D0%BA	\N	\N	\N	\N	\N	\N
6633980	5128581	iata	\N	NYC	\N	\N	\N	\N	\N	\N
7825107	5128581	\N	\N	Aebura	\N	\N	\N	t	\N	\N
9138713	5128581	en	\N	New York	t	t	\N	\N	\N	\N
10133539	5128581	link	\N	http://id.loc.gov/authorities/names/n79007751	\N	\N	\N	\N	\N	\N
10381853	5128581	abbr	\N	NY	\N	\N	\N	\N	\N	\N
12318140	5128581	\N	\N	Neu Jorck	\N	\N	\N	\N	\N	\N
12360408	5128581	\N	\N	Nouvelle Yorck	\N	\N	\N	\N	\N	\N
12402558	5128581	\N	\N	New Yorke	\N	\N	\N	\N	\N	\N
12402559	5128581	\N	\N	New Yorc	\N	\N	\N	\N	\N	\N
12402560	5128581	\N	\N	New Orange	\N	\N	\N	\N	\N	\N
12495151	5128581	\N	\N	Kanón:no	\N	\N	\N	\N	\N	\N
12505287	5128581	\N	\N	New Amsterdam	\N	\N	\N	\N	\N	\N
12590977	5128581	\N	\N	Njujork	\N	\N	\N	\N	\N	\N
12590978	5128581	\N	\N	New Yorku	\N	\N	\N	\N	\N	\N
12591040	5128581	\N	\N	Kanono	\N	\N	\N	\N	\N	\N
12634580	5128581	\N	\N	Nova Amsterda	\N	\N	\N	\N	\N	\N
12663560	5128581	en	\N	The Big Apple	\N	\N	t	\N	\N	\N
12701963	5128581	\N	\N	Neu Amsterdam	\N	\N	\N	\N	\N	\N
12743042	5128581	\N	\N	Ga-no-no	\N	\N	\N	\N	\N	\N
12743043	5128581	\N	\N	City of New York	\N	\N	\N	\N	\N	\N
16809597	5128581	wkdt	\N	Q60	\N	\N	\N	\N	\N	\N
16867603	5128581	zh	TW	紐約市	\N	\N	\N	\N	\N	\N
1609462	5391959	en	\N	San Francisco	t	\N	\N	\N	\N	\N
1609463	5391959	de	\N	San Francisco	\N	\N	\N	\N	\N	\N
1609464	5391959	es	\N	San Francisco	\N	\N	\N	\N	\N	\N
1609470	5391959	en	\N	Frisco	\N	\N	t	\N	\N	\N
1612049	5391959	ar	\N	سان فرانسيسكو	\N	\N	\N	\N	\N	\N
1612060	5391959	fr	\N	San Francisco	\N	\N	\N	\N	\N	\N
1612081	5391959	ru	\N	Сан-Франциско	\N	\N	\N	\N	\N	\N
1612092	5391959	zh	CN	旧金山	\N	\N	\N	\N	\N	\N
2431487	5391959	\N	\N	San Fransisco	\N	\N	\N	\N	\N	\N
2768139	5391959	post	\N	94102	\N	\N	\N	\N	\N	\N
2768140	5391959	post	\N	94103	\N	\N	\N	\N	\N	\N
2768141	5391959	post	\N	94104	\N	\N	\N	\N	\N	\N
2768142	5391959	post	\N	94105	\N	\N	\N	\N	\N	\N
2768144	5391959	post	\N	94107	\N	\N	\N	\N	\N	\N
2768145	5391959	post	\N	94108	\N	\N	\N	\N	\N	\N
2768146	5391959	post	\N	94109	\N	\N	\N	\N	\N	\N
2768147	5391959	post	\N	94110	\N	\N	\N	\N	\N	\N
2768148	5391959	post	\N	94111	\N	\N	\N	\N	\N	\N
2768149	5391959	post	\N	94112	\N	\N	\N	\N	\N	\N
2768150	5391959	post	\N	94114	\N	\N	\N	\N	\N	\N
2768151	5391959	post	\N	94115	\N	\N	\N	\N	\N	\N
2768152	5391959	post	\N	94116	\N	\N	\N	\N	\N	\N
2768153	5391959	post	\N	94117	\N	\N	\N	\N	\N	\N
2768154	5391959	post	\N	94118	\N	\N	\N	\N	\N	\N
2768155	5391959	post	\N	94119	\N	\N	\N	\N	\N	\N
2768156	5391959	post	\N	94120	\N	\N	\N	\N	\N	\N
2768157	5391959	post	\N	94121	\N	\N	\N	\N	\N	\N
2768158	5391959	post	\N	94122	\N	\N	\N	\N	\N	\N
2768159	5391959	post	\N	94123	\N	\N	\N	\N	\N	\N
2768160	5391959	post	\N	94124	\N	\N	\N	\N	\N	\N
2768161	5391959	post	\N	94125	\N	\N	\N	\N	\N	\N
2768162	5391959	post	\N	94126	\N	\N	\N	\N	\N	\N
2768163	5391959	post	\N	94127	\N	\N	\N	\N	\N	\N
2768164	5391959	post	\N	94129	\N	\N	\N	\N	\N	\N
2768165	5391959	post	\N	94130	\N	\N	\N	\N	\N	\N
2768166	5391959	post	\N	94131	\N	\N	\N	\N	\N	\N
2768167	5391959	post	\N	94132	\N	\N	\N	\N	\N	\N
2768168	5391959	post	\N	94133	\N	\N	\N	\N	\N	\N
2768169	5391959	post	\N	94134	\N	\N	\N	\N	\N	\N
2768172	5391959	post	\N	94137	\N	\N	\N	\N	\N	\N
2768174	5391959	post	\N	94139	\N	\N	\N	\N	\N	\N
2768175	5391959	post	\N	94140	\N	\N	\N	\N	\N	\N
2768176	5391959	post	\N	94141	\N	\N	\N	\N	\N	\N
2768177	5391959	post	\N	94142	\N	\N	\N	\N	\N	\N
2768178	5391959	post	\N	94143	\N	\N	\N	\N	\N	\N
2768179	5391959	post	\N	94144	\N	\N	\N	\N	\N	\N
2768180	5391959	post	\N	94145	\N	\N	\N	\N	\N	\N
2768181	5391959	post	\N	94146	\N	\N	\N	\N	\N	\N
2768182	5391959	post	\N	94147	\N	\N	\N	\N	\N	\N
2768184	5391959	post	\N	94151	\N	\N	\N	\N	\N	\N
2768191	5391959	post	\N	94159	\N	\N	\N	\N	\N	\N
2768192	5391959	post	\N	94160	\N	\N	\N	\N	\N	\N
2768193	5391959	post	\N	94161	\N	\N	\N	\N	\N	\N
2768195	5391959	post	\N	94163	\N	\N	\N	\N	\N	\N
2768196	5391959	post	\N	94164	\N	\N	\N	\N	\N	\N
2768204	5391959	post	\N	94172	\N	\N	\N	\N	\N	\N
2768206	5391959	post	\N	94177	\N	\N	\N	\N	\N	\N
2768207	5391959	post	\N	94188	\N	\N	\N	\N	\N	\N
3057073	5391959	link	\N	https://ru.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BD-%D0%A4%D1%80%D0%B0%D0%BD%D1%86%D0%B8%D1%81%D0%BA%D0%BE	\N	\N	\N	\N	\N	\N
6633988	5391959	iata	\N	SFO	\N	\N	\N	\N	\N	\N
8186826	5391959	zh	\N	旧金山	\N	\N	\N	\N	\N	\N
8622107	5391959	link	\N	http://id.loc.gov/authorities/names/n79018452	\N	\N	\N	\N	\N	\N
10380278	5391959	abbr	\N	SF	\N	\N	\N	\N	\N	\N
12389811	5391959	\N	\N	Yerba Buena	\N	\N	\N	\N	\N	\N
12526987	5391959	\N	\N	New Albion	\N	\N	\N	\N	\N	\N
16241425	5391959	link	\N	https://en.wikipedia.org/wiki/San_Francisco	\N	\N	\N	\N	\N	\N
17312469	5391959	zh	TW	舊金山	\N	\N	\N	\N	\N	\N
17312470	5391959	zh	HK	三藩市	\N	\N	\N	\N	\N	\N
1905826	5881576	en	\N	Pago Pago	\N	\N	\N	\N	\N	\N
1905827	5881576	fr	\N	Pago Pago	\N	\N	\N	\N	\N	\N
1905828	5881576	de	\N	Pago Pago	\N	\N	\N	\N	\N	\N
1905829	5881576	es	\N	Pago Pago	\N	\N	\N	\N	\N	\N
3028927	5881576	link	\N	https://en.wikipedia.org/wiki/Pago_Pago	\N	\N	\N	\N	\N	\N
3046920	5881576	ru	\N	Пагопаго	\N	\N	\N	\N	\N	\N
3057182	5881576	link	\N	https://ru.wikipedia.org/wiki/%D0%9F%D0%B0%D0%B3%D0%BE-%D0%9F%D0%B0%D0%B3%D0%BE	\N	\N	\N	\N	\N	\N
7482600	5881576	iata	\N	PPG	\N	\N	\N	\N	\N	\N
8297619	5881576	ru	\N	Паго-Паго	\N	\N	\N	\N	\N	\N
8297620	5881576	zh	\N	帕果帕果	\N	\N	\N	\N	\N	\N
11337084	5881576	ar	\N	باغو باغو	\N	\N	\N	\N	\N	\N
13597996	5881576	post	\N	96799	\N	\N	\N	\N	\N	\N
15675891	5881576	wkdt	\N	Q51678	\N	\N	\N	\N	\N	\N
1656025	5989045	de	\N	Kamloops	\N	\N	\N	\N	\N	\N
1656026	5989045	en	\N	Kamloops	\N	\N	\N	\N	\N	\N
1656029	5989045	fr	\N	Kamloops	\N	\N	\N	\N	\N	\N
1998684	5989045	es	\N	Kamloops	\N	\N	\N	\N	\N	\N
2920231	5989045	link	\N	https://en.wikipedia.org/wiki/Kamloops	\N	\N	\N	\N	\N	\N
3046930	5989045	ru	\N	Камлупс	\N	\N	\N	\N	\N	\N
7481968	5989045	iata	\N	YKA	\N	\N	\N	\N	\N	\N
8220584	5989045	ar	\N	كاملوبس	\N	\N	\N	\N	\N	\N
8220587	5989045	zh	\N	坎卢普斯	\N	\N	\N	\N	\N	\N
1980815	6077243	fr	\N	Montréal	\N	\N	\N	\N	\N	\N
1980816	6077243	de	\N	Montreal	\N	\N	\N	\N	\N	\N
1980817	6077243	es	\N	Montreal	\N	\N	\N	\N	\N	\N
1980819	6077243	en	\N	Montreal	t	\N	\N	\N	\N	\N
1980858	6077243	ru	\N	Монреаль	\N	\N	\N	\N	\N	\N
1980869	6077243	zh	CN	蒙特利尔	\N	\N	\N	\N	\N	\N
2080522	6077243	iata	\N	YMQ	\N	\N	\N	\N	\N	\N
3075139	6077243	en	\N	Montreal City	\N	\N	\N	\N	\N	\N
16241313	6077243	link	\N	https://en.wikipedia.org/wiki/Montreal	\N	\N	\N	\N	\N	\N
20368524	6077243	ar	\N	مونتريال	\N	\N	\N	\N	\N	\N
20368528	6077243	wkdt	\N	Q340	\N	\N	\N	\N	\N	\N
1980599	6094817	de	\N	Ottawa	\N	\N	\N	\N	\N	\N
1980600	6094817	en	\N	Ottawa	\N	\N	\N	\N	\N	\N
1980601	6094817	fr	\N	Ottawa	\N	\N	\N	\N	\N	\N
1980602	6094817	es	\N	Ottawa	\N	\N	\N	\N	\N	\N
1980606	6094817	ar	\N	أوتاوا	\N	\N	\N	\N	\N	\N
1980642	6094817	ru	\N	Оттава	\N	\N	\N	\N	\N	\N
1980653	6094817	zh	TW	渥太華	\N	\N	\N	\N	\N	\N
2919924	6094817	link	\N	https://en.wikipedia.org/wiki/Ottawa	\N	\N	\N	\N	\N	\N
3057222	6094817	link	\N	https://ru.wikipedia.org/wiki/%D0%9E%D1%82%D1%82%D0%B0%D0%B2%D0%B0	\N	\N	\N	\N	\N	\N
7482369	6094817	iata	\N	YOW	\N	\N	\N	\N	\N	\N
8186366	6094817	zh	\N	渥太華	\N	\N	\N	\N	\N	\N
16253401	6094817	wkdt	\N	Q1930	\N	\N	\N	\N	\N	\N
2253845	6611854	\N	\N	Ne Pyi Daw	\N	\N	\N	\N	\N	\N
3075904	6611854	link	\N	https://en.wikipedia.org/wiki/Naypyidaw	\N	\N	\N	\N	\N	\N
7484740	6611854	iata	\N	NYT	\N	\N	\N	\N	\N	\N
8545624	6611854	en	\N	Naypyitaw	\N	\N	\N	\N	\N	\N
8545625	6611854	en	\N	Naypyidaw	\N	\N	\N	\N	\N	\N
11107867	6611854	\N	\N	Kyetpyay	\N	\N	\N	t	\N	\N
11107868	6611854	\N	\N	Pyinmana	\N	\N	\N	t	\N	\N
11107869	6611854	\N	\N	Kyatpyay	\N	\N	\N	t	\N	\N
13385388	6611854	en	\N	Nay Pyi Taw	t	\N	\N	\N	\N	\N
19253372	6611854	de	\N	Naypyidaw	\N	\N	\N	\N	\N	\N
19253373	6611854	ru	\N	Нейпьидо	\N	\N	\N	\N	\N	\N
19253375	6611854	fr	\N	Naypyidaw	\N	\N	\N	\N	\N	\N
19253376	6611854	wkdt	\N	Q37400	\N	\N	\N	\N	\N	\N
2426140	6691831	en	\N	Vatican	\N	\N	\N	\N	\N	\N
2426141	6691831	ru	\N	Ватикан	\N	\N	\N	\N	\N	\N
2697936	6691831	es	\N	Vaticano	\N	\N	\N	\N	\N	\N
2697937	6691831	es	\N	Ciudad del Vaticano	\N	\N	\N	\N	\N	\N
5424017	6691831	link	\N	https://en.wikipedia.org/wiki/Vatican_City	\N	\N	\N	\N	\N	\N
9530751	6691831	en	\N	Vatican City	t	\N	\N	\N	\N	\N
9530752	6691831	en	\N	Vatican City State	\N	\N	\N	\N	\N	\N
9530753	6691831	de	\N	Vatikanstadt	t	\N	\N	\N	\N	\N
9530754	6691831	de	\N	Staat Vatikanstadt	\N	\N	\N	\N	\N	\N
9530755	6691831	de	\N	Staat der Vatikanstadt	\N	\N	\N	\N	\N	\N
9530756	6691831	fr	\N	Vatican	t	\N	\N	\N	\N	\N
9530757	6691831	fr	\N	État de la Cité du Vatican	\N	\N	\N	\N	\N	\N
20157333	6691831	\N	\N	Acqua Santa	\N	\N	\N	\N	\N	\N
5424025	7304591	link	\N	https://en.wikipedia.org/wiki/West_Island,_Cocos_(Keeling)_Islands	\N	\N	\N	\N	\N	\N
20478255	7304591	es	\N	Isla oeste	\N	\N	\N	\N	\N	\N
7186552	7626461	link	\N	https://en.wikipedia.org/wiki/Yaren_District	\N	\N	\N	\N	\N	\N
8421885	7626461	\N	\N	Makwa	\N	\N	\N	t	\N	\N
8421886	7626461	\N	\N	Moqua	\N	\N	\N	t	\N	\N
11373332	7626461	en	\N	Yaren District	\N	\N	\N	\N	\N	\N
11373334	7626461	ar	\N	ضاحية يارين	\N	\N	\N	\N	\N	\N
11373359	7626461	ru	\N	Ярен	\N	\N	\N	\N	\N	\N
11373360	7626461	zh	\N	亞倫區	\N	\N	\N	\N	\N	\N
11949039	7626461	iata	\N	INU	\N	\N	\N	\N	\N	\N
2989173	7828758	link	\N	https://en.wikipedia.org/wiki/Saipan	\N	\N	\N	\N	\N	\N
7485905	7828758	iata	\N	SPN	\N	\N	\N	\N	\N	\N
9709123	7828758	de	\N	Saipan	t	\N	\N	\N	\N	\N
9709124	7828758	fr	\N	Saipan	t	\N	\N	\N	\N	\N
9709125	7828758	en	\N	Saipan	t	\N	\N	\N	\N	\N
13503080	7828758	ru	\N	Сайпан	\N	\N	\N	\N	\N	\N
15649423	7828758	wkdt	\N	Q49755159	\N	\N	\N	\N	\N	\N
13503056	8063361	ru	\N	Нгерулмуд	\N	\N	\N	\N	\N	\N
13503057	8063361	en	\N	Ngerulmud	\N	\N	\N	\N	\N	\N
13858590	8063361	link	\N	https://en.wikipedia.org/wiki/Ngerulmud	\N	\N	\N	\N	\N	\N
15380879	8063361	wkdt	\N	Q515229	\N	\N	\N	\N	\N	\N
16801550	12226438	es	\N	Ciudad de la Paz	t	\N	\N	\N	\N	\N
20402807	12226438	\N	\N	Oyala	\N	\N	\N	t	\N	2017
20402808	12226438	ar	\N	سيوداد دي لا باز	\N	\N	\N	\N	\N	\N
20402813	12226438	de	\N	Ciudad de la Paz	\N	\N	\N	\N	\N	\N
20402815	12226438	en	\N	Ciudad de la Paz	\N	\N	\N	\N	\N	\N
20402818	12226438	fr	\N	Ciudad de la Paz	\N	\N	\N	\N	\N	\N
20402828	12226438	ru	\N	Сьюдад-де-ла-Пас	\N	\N	\N	\N	\N	\N
20402833	12226438	zh	\N	拉巴斯城	\N	\N	\N	\N	\N	\N
20402834	12226438	wkdt	\N	Q1140136	\N	\N	\N	\N	\N	\N
20402835	12226438	link	\N	https://en.wikipedia.org/wiki/Ciudad_de_la_Paz	\N	\N	\N	\N	\N	\N
\.

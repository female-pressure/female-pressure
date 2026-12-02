SET session_replication_role = replica;

COPY geo.continents (cont_code, continent, geo_id) FROM stdin;
AF	Africa	6255146
AN	Antarctica	6255152
AS	Asia	6255147
EU	Europe	6255148
NA	North America	6255149
OC	Oceania	6255151
SA	South America	6255150
\.

COPY geo.feature_classes FROM stdin;
A	country, state, region, ...
H	stream, lake, ...
L	parks, area, continent, ...
P	city, village, ...
R	road, railroad
S	spot, building, farm
T	mountain, hill, island, ...
U	undersea
V	forest, heath, ...
\.

COPY geo.feature_codes FROM stdin;
A	ADM1	first-order administrative division	a primary administrative division of a country, such as a state in the United States
A	ADM1H	historical first-order administrative division	a former first-order administrative division
A	ADM2	second-order administrative division	a subdivision of a first-order administrative division
A	ADM2H	historical second-order administrative division	a former second-order administrative division
A	ADM3	third-order administrative division	a subdivision of a second-order administrative division
A	ADM3H	historical third-order administrative division	a former third-order administrative division
A	ADM4	fourth-order administrative division	a subdivision of a third-order administrative division
A	ADM4H	historical fourth-order administrative division	a former fourth-order administrative division
A	ADM5	fifth-order administrative division	a subdivision of a fourth-order administrative division
A	ADM5H	historical fifth-order administrative division	a former fifth-order administrative division
A	ADMD	administrative division	an administrative division of a country, undifferentiated as to administrative level
A	ADMDH	historical administrative division 	a former administrative division of a political entity, undifferentiated as to administrative level
A	ADMS	school district	school district
A	LTER	leased area	a tract of land leased to another country, usually for military installations
A	PCL	political entity	\N
A	PCLD	dependent political entity	\N
A	PCLF	freely associated state	\N
A	PCLH	historical political entity	a former political entity
A	PCLI	independent political entity	\N
A	PCLIX	section of independent political entity	\N
A	PCLS	semi-independent political entity	\N
A	PRSH	parish	an ecclesiastical district
A	TERR	territory	\N
A	ZN	zone	\N
A	ZNB	buffer zone	a zone recognized as a buffer between two nations in which military presence is minimal or absent
H	AIRS	seaplane landing area	a place on a waterbody where floatplanes land and take off
H	ANCH	anchorage	an area where vessels may anchor
H	BAY	bay	a coastal indentation between two capes or headlands, larger than a cove but smaller than a gulf
H	BAYS	bays	coastal indentations between two capes or headlands, larger than a cove but smaller than a gulf
H	BGHT	bight(s)	an open body of water forming a slight recession in a coastline
H	BNK	bank(s)	an elevation, typically located on a shelf, over which the depth of water is relatively shallow but sufficient for most surface navigation
H	BNKR	stream bank	a sloping margin of a stream channel which normally confines the stream to its channel on land
H	BNKX	section of bank	\N
H	BOG	bog(s)	a wetland characterized by peat forming sphagnum moss, sedge, and other acid-water plants
H	CAPG	icecap	a dome-shaped mass of glacial ice covering an area of mountain summits or other high lands; smaller than an ice sheet
H	CHN	channel	the deepest part of a stream, bay, lagoon, or strait, through which the main current flows
H	CHNL	lake channel(s)	that part of a lake having water deep enough for navigation between islands, shoals, etc.
H	CHNM	marine channel	that part of a body of water deep enough for navigation through an area otherwise not suitable
H	CHNN	navigation channel	a buoyed channel of sufficient depth for the safe navigation of vessels
H	CNFL	confluence	a place where two or more streams or intermittent streams flow together
H	CNL	canal	an artificial watercourse
H	CNLA	aqueduct	a conduit used to carry water
H	CNLB	canal bend	a conspicuously curved or bent section of a canal
H	CNLD	drainage canal	an artificial waterway carrying water away from a wetland or from drainage ditches
H	CNLI	irrigation canal	a canal which serves as a main conduit for irrigation water
H	CNLN	navigation canal(s)	a watercourse constructed for navigation of vessels
H	CNLQ	abandoned canal	\N
H	CNLSB	underground irrigation canal(s)	a gently inclined underground tunnel bringing water for irrigation from aquifers
H	CNLX	section of canal	\N
H	COVE	cove(s)	a small coastal indentation, smaller than a bay
H	CRKT	tidal creek(s)	a meandering channel in a coastal wetland subject to bi-directional tidal currents
H	CRNT	current	a horizontal flow of water in a given direction with uniform velocity
H	CUTF	cutoff	a channel formed as a result of a stream cutting through a meander neck
H	DCK	dock(s)	a waterway between two piers, or cut into the land for the berthing of ships
H	DCKB	docking basin	a part of a harbor where ships dock
H	DOMG	icecap dome	a comparatively elevated area on an icecap
H	DPRG	icecap depression	a comparatively depressed area on an icecap
H	DTCH	ditch	a small artificial watercourse dug for draining or irrigating the land
H	DTCHD	drainage ditch	a ditch which serves to drain the land
H	DTCHI	irrigation ditch	a ditch which serves to distribute irrigation water
H	DTCHM	ditch mouth(s)	an area where a drainage ditch enters a lagoon, lake or bay
H	ESTY	estuary	a funnel-shaped stream mouth or embayment where fresh water mixes with sea water under tidal influences
H	FISH	fishing area	a fishing ground, bank or area where fishermen go to catch fish
H	FJD	fjord	a long, narrow, steep-walled, deep-water arm of the sea at high latitudes, usually along mountainous coasts
H	FJDS	fjords	long, narrow, steep-walled, deep-water arms of the sea at high latitudes, usually along mountainous coasts
H	FLLS	waterfall(s)	a perpendicular or very steep descent of the water of a stream
H	FLLSX	section of waterfall(s)	\N
H	FLTM	mud flat(s)	a relatively level area of mud either between high and low tide lines, or subject to flooding
H	FLTT	tidal flat(s)	a large flat area of mud or sand attached to the shore and alternately covered and uncovered by the tide
H	GLCR	glacier(s)	a mass of ice, usually at high latitudes or high elevations, with sufficient thickness to flow away from the source area in lobes, tongues, or masses
H	GULF	gulf	a large recess in the coastline, larger than a bay
H	GYSR	geyser	a type of hot spring with intermittent eruptions of jets of hot water and steam
H	HBR	harbor(s)	a haven or space of deep water so sheltered by the adjacent land as to afford a safe anchorage for ships
H	HBRX	section of harbor	\N
H	INLT	inlet	a narrow waterway extending into the land, or connecting a bay or lagoon with a larger body of water
H	INLTQ	former inlet	an inlet which has been filled in, or blocked by deposits
H	LBED	lake bed(s)	a dried up or drained area of a former lake
H	LGN	lagoon	a shallow coastal waterbody, completely or partly separated from a larger body of water by a barrier island, coral reef or other depositional feature
H	LGNS	lagoons	shallow coastal waterbodies, completely or partly separated from a larger body of water by a barrier island, coral reef or other depositional feature
H	LGNX	section of lagoon	\N
H	LK	lake	a large inland body of standing water
H	LKC	crater lake	a lake in a crater or caldera
H	LKI	intermittent lake	\N
H	LKN	salt lake	an inland body of salt water with no outlet
H	LKNI	intermittent salt lake	\N
H	LKO	oxbow lake	a crescent-shaped lake commonly found adjacent to meandering streams
H	LKOI	intermittent oxbow lake	\N
H	LKS	lakes	large inland bodies of standing water
H	LKSB	underground lake	a standing body of water in a cave
H	LKSC	crater lakes	lakes in a crater or caldera
H	LKSI	intermittent lakes	\N
H	LKSN	salt lakes	inland bodies of salt water with no outlet
H	LKSNI	intermittent salt lakes	\N
H	LKX	section of lake	\N
H	MFGN	salt evaporation ponds	diked salt ponds used in the production of solar evaporated salt
H	MGV	mangrove swamp	a tropical tidal mud flat characterized by mangrove vegetation
H	MOOR	moor(s)	an area of open ground overlaid with wet peaty soils
H	MRSH	marsh(es)	a wetland dominated by grass-like vegetation
H	MRSHN	salt marsh	a flat area, subject to periodic salt water inundation, dominated by grassy salt-tolerant plants
H	NRWS	narrows	a navigable narrow part of a bay, strait, river, etc.
H	OCN	ocean	one of the major divisions of the vast expanse of salt water covering part of the earth
H	OVF	overfalls	an area of breaking waves caused by the meeting of currents or by waves moving against the current
H	PND	pond	a small standing waterbody
H	PNDI	intermittent pond	\N
H	PNDN	salt pond	a small standing body of salt water often in a marsh or swamp, usually along a seacoast
H	PNDNI	intermittent salt pond(s)	\N
H	PNDS	ponds	small standing waterbodies
H	PNDSF	fishponds	ponds or enclosures in which fish are kept or raised
H	PNDSI	intermittent ponds	\N
H	PNDSN	salt ponds	small standing bodies of salt water often in a marsh or swamp, usually along a seacoast
H	POOL	pool(s)	a small and comparatively still, deep part of a larger body of water such as a stream or harbor; or a small body of standing water
H	POOLI	intermittent pool	\N
H	RCH	reach	a straight section of a navigable stream or channel between two bends
H	RDGG	icecap ridge	a linear elevation on an icecap
H	RDST	roadstead	an open anchorage affording less protection than a harbor
H	RF	reef(s)	a surface-navigation hazard composed of consolidated material
H	RFC	coral reef(s)	a surface-navigation hazard composed of coral
H	RFX	section of reef	\N
H	RPDS	rapids	a turbulent section of a stream associated with a steep, irregular stream bed
H	RSV	reservoir(s)	an artificial pond or lake
H	RSVI	intermittent reservoir	\N
H	RSVT	water tank	a contained pool or tank of water at, below, or above ground level
H	RVN	ravine(s)	a small, narrow, deep, steep-sided stream channel, smaller than a gorge
H	SBKH	sabkha(s)	a salt flat or salt encrusted plain subject to periodic inundation from flooding or high tides
H	SD	sound	a long arm of the sea forming a channel between the mainland and an island or islands; or connecting two larger bodies of water
H	SEA	sea	a large body of salt water more or less confined by continuous land or chains of islands forming a subdivision of an ocean
H	SHOL	shoal(s)	a surface-navigation hazard composed of unconsolidated material
H	SILL	sill	the low part of an underwater gap or saddle separating basins, including a similar feature at the mouth of a fjord
H	SPNG	spring(s)	a place where ground water flows naturally out of the ground
H	SPNS	sulphur spring(s)	a place where sulphur ground water flows naturally out of the ground
H	SPNT	hot spring(s)	a place where hot ground water flows naturally out of the ground
H	STM	stream	a body of running water moving to a lower level in a channel on land
H	STMA	anabranch	a diverging branch flowing out of a main stream and rejoining it downstream
H	STMB	stream bend	a conspicuously curved or bent segment of a stream
H	STMC	canalized stream	a stream that has been substantially ditched, diked, or straightened
H	STMD	distributary(-ies)	a branch which flows away from the main stream, as in a delta or irrigation canal
H	STMH	headwaters	the source and upper part of a stream, including the upper drainage basin
H	STMI	intermittent stream	\N
H	STMIX	section of intermittent stream	\N
H	STMM	stream mouth(s)	a place where a stream discharges into a lagoon, lake, or the sea
H	STMQ	abandoned watercourse	a former stream or distributary no longer carrying flowing water, but still evident due to lakes, wetland, topographic or vegetation patterns
H	STMS	streams	bodies of running water moving to a lower level in a channel on land
H	STMSB	lost river	a surface stream that disappears into an underground channel, or dries up in an arid area
H	STMX	section of stream	\N
H	STRT	strait	a relatively narrow waterway, usually narrower and less extensive than a sound, connecting two larger bodies of water
H	SWMP	swamp	a wetland dominated by tree vegetation
H	SYSI	irrigation system	a network of ditches and one or more of the following elements: water supply, reservoir, canal, pump, well, drain, etc.
H	TNLC	canal tunnel	a tunnel through which a canal passes
H	WAD	wadi	a valley or ravine, bounded by relatively steep banks, which in the rainy season becomes a watercourse; found primarily in North Africa and the Middle East
H	WADB	wadi bend	a conspicuously curved or bent segment of a wadi
H	WADJ	wadi junction	a place where two or more wadies join
H	WADM	wadi mouth	the lower terminus of a wadi where it widens into an adjoining floodplain, depression, or waterbody
H	WADS	wadies	valleys or ravines, bounded by relatively steep banks, which in the rainy season become watercourses; found primarily in North Africa and the Middle East
H	WADX	section of wadi	\N
H	WHRL	whirlpool	a turbulent, rotating movement of water in a stream
H	WLL	well	a cylindrical hole, pit, or tunnel drilled or dug down to a depth from which water, oil, or gas can be pumped or brought to the surface
H	WLLQ	abandoned well	\N
H	WLLS	wells	cylindrical holes, pits, or tunnels drilled or dug down to a depth from which water, oil, or gas can be pumped or brought to the surface
H	WTLD	wetland	an area subject to inundation, usually characterized by bog, marsh, or swamp vegetation
H	WTLDI	intermittent wetland	\N
H	WTRC	watercourse	a natural, well-defined channel produced by flowing water, or an artificial channel designed to carry flowing water
H	WTRH	waterhole(s)	a natural hole, hollow, or small depression that contains water, used by man and animals, especially in arid areas
L	AGRC	agricultural colony	a tract of land set aside for agricultural settlement
L	AMUS	amusement park	Amusement Park are theme parks, adventure parks offering entertainment, similar to funfairs but with a fix location
L	AREA	area	a tract of land without homogeneous character or boundaries
L	BSND	drainage basin	an area drained by a stream
L	BSNP	petroleum basin	an area underlain by an oil-rich structural basin
L	BTL	battlefield	a site of a land battle of historical importance
L	CLG	clearing	an area in a forest with trees removed
L	CMN	common	a park or pasture for community use
L	CNS	concession area	a lease of land by a government for economic development, e.g., mining, forestry
L	COLF	coalfield	a region in which coal deposits of possible economic value occur
L	CONT	continent	continent: Europe, Africa, Asia, North America, South America, Oceania, Antarctica
L	CST	coast	a zone of variable width straddling the shoreline
L	CTRB	business center	a place where a number of businesses are located
L	DEVH	housing development	a tract of land on which many houses of similar design are built according to a development plan
L	FLD	field(s)	an open as opposed to wooded area
L	FLDI	irrigated field(s)	a tract of level or terraced land which is irrigated
L	GASF	gasfield	an area containing a subterranean store of natural gas of economic value
L	GRAZ	grazing area	an area of grasses and shrubs used for grazing
L	GVL	gravel area	an area covered with gravel
L	INDS	industrial area	an area characterized by industrial activity
L	LAND	arctic land	a tract of land in the Arctic
L	LCTY	locality	a minor area or place of unspecified or mixed character and indefinite boundaries
L	MILB	military base	a place used by an army or other armed service for storing arms and supplies, and for accommodating and training troops, a base from which operations can be initiated
L	MNA	mining area	an area of mine sites where minerals and ores are extracted
L	MVA	maneuver area	a tract of land where military field exercises are carried out
L	NVB	naval base	an area used to store supplies, provide barracks for troops and naval personnel, a port for naval vessels, and from which operations are initiated
L	OAS	oasis(-es)	an area in a desert made productive by the availability of water
L	OILF	oilfield	an area containing a subterranean store of petroleum of economic value
L	PEAT	peat cutting area	an area where peat is harvested
L	PRK	park	an area, often of forested land, maintained as a place of beauty, or for recreation
L	PRT	port	a place provided with terminal and transfer facilities for loading and discharging waterborne cargo or passengers, usually located in a harbor
L	QCKS	quicksand	an area where loose sand with water moving through it may become unstable when heavy objects are placed at the surface, causing them to sink
L	RES	reserve	a tract of public land reserved for future use or restricted as to use
L	RESA	agricultural reserve	a tract of land reserved for agricultural reclamation and/or development
L	RESF	forest reserve	a forested area set aside for preservation or controlled use
L	RESH	hunting reserve	a tract of land used primarily for hunting
L	RESN	nature reserve	an area reserved for the maintenance of a natural habitat
L	RESP	palm tree reserve	an area of palm trees where use is controlled
L	RESV	reservation	a tract of land set aside for aboriginal, tribal, or native populations
L	RESW	wildlife reserve	a tract of public land reserved for the preservation of wildlife
L	RGN	region	an area distinguished by one or more observable physical or cultural characteristics
L	RGNE	economic region	a region of a country established for economic development or for statistical purposes
L	RGNH	historical region	a former historic area distinguished by one or more observable physical or cultural characteristics
L	RGNL	lake region	a tract of land distinguished by numerous lakes
L	RNGA	artillery range	a tract of land used for artillery firing practice
L	SALT	salt area	a shallow basin or flat where salt accumulates after periodic inundation
L	SNOW	snowfield	an area of permanent snow and ice forming the accumulation area of a glacier
L	TRB	tribal area	a tract of land used by nomadic or other tribes
P	PPL	populated place	a city, town, village, or other agglomeration of buildings where people live and work
P	PPLA	seat of a first-order administrative division	seat of a first-order administrative division (PPLC takes precedence over PPLA)
P	PPLA2	seat of a second-order administrative division	\N
P	PPLA3	seat of a third-order administrative division	\N
P	PPLA4	seat of a fourth-order administrative division	\N
P	PPLA5	seat of a fifth-order administrative division	\N
P	PPLC	capital of a political entity	capital of a political entity designated as an independent state
P	PPLCD	capital of a dependency or special area	capital or administrative center of a dependent political territory or area of special sovereignty
P	PPLCH	historical capital of a political entity	a former capital of a political entity
P	PPLF	farm village	a populated place where the population is largely engaged in agricultural activities
P	PPLG	seat of government of a political entity	\N
P	PPLH	historical populated place	a populated place that no longer exists
P	PPLL	populated locality	an area similar to a locality but with a small group of dwellings or other buildings
P	PPLQ	abandoned populated place	\N
P	PPLR	religious populated place	a populated place whose population is largely engaged in religious occupations
P	PPLS	populated places	cities, towns, villages, or other agglomerations of buildings where people live and work
P	PPLW	destroyed populated place	a village, town or city destroyed by a natural disaster, or by war
P	PPLX	section of populated place	\N
P	STLMT	israeli settlement	\N
R	CSWY	causeway	a raised roadway across wet ground or shallow water
R	OILP	oil pipeline	a pipeline used for transporting oil
R	PRMN	promenade	a place for public walking, usually along a beach front
R	PTGE	portage	a place where boats, goods, etc., are carried overland between navigable waters
R	RD	road	an open way with improved surface for transportation of animals, people and vehicles
R	RDA	ancient road	the remains of a road used by ancient cultures
R	RDB	road bend	a conspicuously curved or bent section of a road
R	RDCUT	road cut	an excavation cut through a hill or ridge for a road
R	RDJCT	road junction	a place where two or more roads join
R	RJCT	railroad junction	a place where two or more railroad tracks join
R	RR	railroad	a permanent twin steel-rail track on which freight and passenger cars move long distances
R	RRQ	abandoned railroad	\N
R	RTE	caravan route	the route taken by caravans
R	RYD	railroad yard	a system of tracks used for the making up of trains, and switching and storing freight cars
R	ST	street	a paved urban thoroughfare
R	STKR	stock route	a route taken by livestock herds
R	TNL	tunnel	a subterranean passageway for transportation
R	TNLN	natural tunnel	a cave that is open at both ends
R	TNLRD	road tunnel	a tunnel through which a road passes
R	TNLRR	railroad tunnel	a tunnel through which a railroad passes
R	TNLS	tunnels	subterranean passageways for transportation
R	TRL	trail	a path, track, or route used by pedestrians, animals, or off-road vehicles
S	ADMF	administrative facility	a government building
S	AGRF	agricultural facility	a building and/or tract of land used for improving agriculture
S	AIRB	airbase	an area used to store supplies, provide barracks for air force personnel, hangars and runways for aircraft, and from which operations are initiated
S	AIRF	airfield	a place on land where aircraft land and take off; no facilities provided for the commercial handling of passengers and cargo
S	AIRH	heliport	a place where helicopters land and take off
S	AIRP	airport	a place where aircraft regularly land and take off, with runways, navigational aids, and major facilities for the commercial handling of passengers and cargo
S	AIRQ	abandoned airfield	\N
S	AIRT	terminal	airport facilities for the handling of freight and passengers
S	AMTH	amphitheater	an oval or circular structure with rising tiers of seats about a stage or open space
S	ANS	archaeological/prehistoric site	a place where archeological remains, old structures, or cultural artifacts are located
S	AQC	aquaculture facility	facility or area for the cultivation of aquatic animals and plants, especially fish, shellfish, and seaweed, in natural or controlled marine or freshwater environments; underwater agriculture
S	ARCH	arch	a natural or man-made structure in the form of an arch
S	ARCHV	archive	a place or institution where documents are preserved
S	ART	piece of art	a piece of art, like a sculpture, painting. In contrast to monument (MNMT) it is not commemorative.
S	ASTR	astronomical station	a point on the earth whose position has been determined by observations of celestial bodies
S	ASYL	asylum	a facility where the insane are cared for and protected
S	ATHF	athletic field	a tract of land used for playing team sports, and athletic track and field events
S	ATM	automatic teller machine	An unattended electronic machine in a public place, connected to a data system and related equipment and activated by a bank customer to obtain cash withdrawals and other banking services. 
S	BANK	bank	A business establishment in which money is kept for saving or commercial purposes or is invested, supplied for loans, or exchanged. 
S	BCN	beacon	a fixed artificial navigation mark
S	BDG	bridge	a structure erected across an obstacle such as a stream, road, etc., in order to carry roads, railroads, and pedestrians across
S	BDGQ	ruined bridge	a destroyed or decayed bridge which is no longer functional
S	BLDA	apartment building	a building containing several individual apartments
S	BLDG	building(s)	a structure built for permanent use, as a house, factory, etc.
S	BLDO	office building	commercial building where business and/or services are conducted
S	BP	boundary marker	a fixture marking a point along a boundary
S	BRKS	barracks	a building for lodging military personnel
S	BRKW	breakwater	a structure erected to break the force of waves at the entrance to a harbor or port
S	BSTN	baling station	a facility for baling agricultural products
S	BTYD	boatyard	a waterside facility for servicing, repairing, and building small vessels
S	BUR	burial cave(s)	a cave used for human burials
S	BUSTN	bus station	a facility comprising ticket office, platforms, etc. for loading and unloading passengers 
S	BUSTP	bus stop	a place lacking station facilities
S	CARN	cairn	a heap of stones erected as a landmark or for other purposes
S	CAVE	cave(s)	an underground passageway or chamber, or cavity on the side of a cliff
S	CH	church	a building for public Christian worship
S	CMP	camp(s)	a site occupied by tents, huts, or other shelters for temporary use
S	CMPL	logging camp	a camp used by loggers
S	CMPLA	labor camp	a camp used by migrant or temporary laborers
S	CMPMN	mining camp	a camp used by miners
S	CMPO	oil camp	a camp used by oilfield workers
S	CMPQ	abandoned camp	\N
S	CMPRF	refugee camp	a camp used by refugees
S	CMTY	cemetery	a burial place or ground
S	COMC	communication center	a facility, including buildings, antennae, towers and electronic equipment for receiving and transmitting information
S	CRRL	corral(s)	a pen or enclosure for confining or capturing animals
S	CSNO	casino	a building used for entertainment, especially gambling
S	CSTL	castle	a large fortified building or set of buildings
S	CSTM	customs house	a building in a port where customs and duties are paid, and where vessels are entered and cleared
S	CTHSE	courthouse	a building in which courts of law are held
S	CTRA	atomic center	a facility where atomic research is carried out
S	CTRCM	community center	a facility for community recreation and other activities
S	CTRF	facility center	a place where more than one facility is situated
S	CTRM	medical center	a complex of health care buildings including two or more of the following: hospital, medical school, clinic, pharmacy, doctor's offices, etc.
S	CTRR	religious center	a facility where more than one religious activity is carried out, e.g., retreat, school, monastery, worship
S	CTRS	space center	a facility for launching, tracking, or controlling satellites and space vehicles
S	CTYD	courtyard	an area surrounded by a building or complex and open to the sky
S	CVNT	convent	a building where a community of nuns lives in seclusion
S	DAM	dam	a barrier constructed across a stream to impound water
S	DAMQ	ruined dam	a destroyed or decayed dam which is no longer functional
S	DAMSB	sub-surface dam	a dam put down to bedrock in a sand river
S	DARY	dairy	a facility for the processing, sale and distribution of milk or milk products
S	DCKD	dry dock	a dock providing support for a vessel, and means for removing the water so that the bottom of the vessel can be exposed
S	DCKY	dockyard	a facility for servicing, building, or repairing ships
S	DIKE	dike	an earth or stone embankment usually constructed for flood or stream control
S	DIP	diplomatic facility	office, residence, or facility of a foreign government, which may include an embassy, consulate, chancery, office of charge d'affaires, or other diplomatic, economic, military, or cultural mission
S	DPOF	fuel depot	an area where fuel is stored
S	EST	estate(s)	a large commercialized agricultural landholding with associated buildings and other facilities
S	ESTO	oil palm plantation	an estate specializing in the cultivation of oil palm trees
S	ESTR	rubber plantation	an estate which specializes in growing and tapping rubber trees
S	ESTSG	sugar plantation	an estate that specializes in growing sugar cane
S	ESTT	tea plantation	an estate which specializes in growing tea bushes
S	ESTX	section of estate	\N
S	FCL	facility	a building or buildings housing a center, institute, foundation, hospital, prison, mission, courthouse, etc.
S	FIRE	fire station	building housing firefighters and/or fire fighting equipment
S	FNDY	foundry	a building or works where metal casting is carried out
S	FRM	farm	a tract of land with associated buildings devoted to agriculture
S	FRMQ	abandoned farm	\N
S	FRMS	farms	tracts of land with associated buildings devoted to agriculture
S	FRMT	farmstead	the buildings and adjacent service areas of a farm
S	FT	fort	a defensive structure or earthworks
S	FY	ferry	a boat or other floating conveyance and terminal facilities regularly used to transport people and vehicles across a waterbody
S	FYT	ferry terminal	a place where ferries pick-up and discharge passengers, vehicles and or cargo
S	GATE	gate	a controlled access entrance or exit
S	GDN	garden(s)	an enclosure for displaying selected plant or animal life
S	GHAT	ghat	a set of steps leading to a river, which are of religious significance, and at their base is usually a platform for bathing
S	GHSE	guest house	a house used to provide lodging for paying guests
S	GOSP	gas-oil separator plant	a facility for separating gas from oil
S	GOVL	local government office	a facility housing local governmental offices, usually a city, town, or village hall
S	GRVE	grave	a burial site
S	HERM	hermitage	a secluded residence, usually for religious sects
S	HLT	halting place	a place where caravans stop for rest
S	HMSD	homestead	a residence, owner's or manager's, on a sheep or cattle station, woolshed, outcamp, or Aboriginal outstation, specific to Australia and New Zealand 
S	HSE	house(s)	a building used as a human habitation
S	HSEC	country house	a large house, mansion, or chateau, on a large estate
S	HSP	hospital	a building in which sick or injured, especially those confined to bed, are medically treated
S	HSPC	clinic	a medical facility associated with a hospital for outpatients
S	HSPD	dispensary	a building where medical or dental aid is dispensed
S	HSPL	leprosarium	an asylum or hospital for lepers
S	HSTS	historical site	a place of historical importance
S	HTL	hotel	a building providing lodging and/or meals for the public
S	HUT	hut	a small primitive house
S	HUTS	huts	small primitive houses
S	INSM	military installation	a facility for use of and control by armed forces
S	ITTR	research institute	a facility where research is carried out
S	JTY	jetty	a structure built out into the water at a river mouth or harbor entrance to regulate currents and silting
S	LDNG	landing	a place where boats receive or discharge passengers and freight, but lacking most port facilities
S	LEPC	leper colony	a settled area inhabited by lepers in relative isolation
S	LIBR	library	A place in which information resources such as books are kept for reading, reference, or lending.
S	LNDF	landfill	a place for trash and garbage disposal in which the waste is buried between layers of earth to build up low-lying land
S	LOCK	lock(s)	a basin in a waterway with gates at each end by means of which vessels are passed from one water level to another
S	LTHSE	lighthouse	a distinctive structure exhibiting a major navigation light
S	MALL	mall	A large, often enclosed shopping complex containing various stores, businesses, and restaurants usually accessible by common passageways.
S	MAR	marina	a harbor facility for small boats, yachts, etc.
S	MFG	factory	one or more buildings where goods are manufactured, processed or fabricated
S	MFGB	brewery	one or more buildings where beer is brewed
S	MFGC	cannery	a building where food items are canned
S	MFGCU	copper works	a facility for processing copper ore
S	MFGLM	limekiln	a furnace in which limestone is reduced to lime
S	MFGM	munitions plant	a factory where ammunition is made
S	MFGPH	phosphate works	a facility for producing fertilizer
S	MFGQ	abandoned factory	\N
S	MFGSG	sugar refinery	a facility for converting raw sugar into refined sugar
S	MKT	market	a place where goods are bought and sold at regular intervals
S	ML	mill(s)	a building housing machines for transforming, shaping, finishing, grinding, or extracting products
S	MLM	ore treatment plant	a facility for improving the metal content of ore by concentration
S	MLO	olive oil mill	a mill where oil is extracted from olives
S	MLSG	sugar mill	a facility where sugar cane is processed into raw sugar
S	MLSGQ	former sugar mill	a sugar mill no longer used as a sugar mill
S	MLSW	sawmill	a mill where logs or lumber are sawn to specified shapes and sizes
S	MLWND	windmill	a mill or water pump powered by wind
S	MLWTR	water mill	a mill powered by running water
S	MN	mine(s)	a site where mineral ores are extracted from the ground by excavating surface pits and subterranean passages
S	MNAU	gold mine(s)	a mine where gold ore, or alluvial gold is extracted
S	MNC	coal mine(s)	a mine where coal is extracted
S	MNCR	chrome mine(s)	a mine where chrome ore is extracted
S	MNCU	copper mine(s)	a mine where copper ore is extracted
S	MNFE	iron mine(s)	a mine where iron ore is extracted
S	MNMT	monument	a commemorative structure or statue
S	MNN	salt mine(s)	a mine from which salt is extracted
S	MNQ	abandoned mine	\N
S	MNQR	quarry(-ies)	a surface mine where building stone or gravel and sand, etc. are extracted
S	MOLE	mole	a massive structure of masonry or large stones serving as a pier or breakwater
S	MSQE	mosque	a building for public Islamic worship
S	MSSN	mission	a place characterized by dwellings, school, church, hospital and other facilities operated by a religious group for the purpose of providing charitable services and to propagate religion
S	MSSNQ	abandoned mission	\N
S	MSTY	monastery	a building and grounds where a community of monks lives in seclusion
S	MTRO	metro station	metro station (Underground, Tube, or Metro) 
S	MUS	museum	a building where objects of permanent interest in one or more of the arts and sciences are preserved and exhibited
S	NOV	novitiate	a religious house or school where novices are trained
S	NSY	nursery(-ies)	a place where plants are propagated for transplanting or grafting
S	OBPT	observation point	a wildlife or scenic observation point
S	OBS	observatory	a facility equipped for observation of atmospheric or space phenomena
S	OBSR	radio observatory	a facility equipped with an array of antennae for receiving radio waves from space
S	OILJ	oil pipeline junction	a section of an oil pipeline where two or more pipes join together
S	OILQ	abandoned oil well	\N
S	OILR	oil refinery	a facility for converting crude oil into refined petroleum products
S	OILT	tank farm	a tract of land occupied by large, cylindrical, metal tanks in which oil or liquid petrochemicals are stored
S	OILW	oil well	a well from which oil may be pumped
S	OPRA	opera house	A theater designed chiefly for the performance of operas.
S	PAL	palace	a large stately house, often a royal or presidential residence
S	PGDA	pagoda	a tower-like storied structure, usually a Buddhist shrine
S	PIER	pier	a structure built out into navigable water on piles providing berthing for ships and recreation
S	PKLT	parking lot	an area used for parking vehicles
S	PMPO	oil pumping station	a facility for pumping oil through a pipeline
S	PMPW	water pumping station	a facility for pumping water from a major well or through a pipeline
S	PO	post office	a public building in which mail is received, sorted and distributed
S	PP	police post	a building in which police are stationed
S	PPQ	abandoned police post	\N
S	PRKGT	park gate	a controlled access to a park
S	PRKHQ	park headquarters	a park administrative facility
S	PRN	prison	a facility for confining prisoners
S	PRNJ	reformatory	a facility for confining, training, and reforming young law offenders
S	PRNQ	abandoned prison	\N
S	PS	power station	a facility for generating electric power
S	PSH	hydroelectric power station	a building where electricity is generated from water power
S	PSN	nuclear power station	nuclear power station
S	PSTB	border post	a post or station at an international boundary for the regulation of movement of people and goods
S	PSTC	customs post	a building at an international boundary where customs and duties are paid on goods
S	PSTP	patrol post	a post from which patrols are sent out
S	PYR	pyramid	an ancient massive structure of square ground plan with four triangular faces meeting at a point and used for enclosing tombs
S	PYRS	pyramids	ancient massive structures of square ground plan with four triangular faces meeting at a point and used for enclosing tombs
S	QUAY	quay	a structure of solid construction along a shore or bank which provides berthing for ships and which generally provides cargo handling facilities
S	RDCR	traffic circle	a road junction formed around a central circle about which traffic moves in one direction only
S	RDIN	intersection	a junction of two or more highways by a system of separate levels that permit traffic to pass from one to another without the crossing of traffic streams
S	RECG	golf course	a recreation field where golf is played
S	RECR	racetrack	a track where races are held
S	REST	restaurant	A place where meals are served to the public
S	RET	store	a building where goods and/or services are offered for sale
S	RHSE	resthouse	a structure maintained for the rest and shelter of travelers
S	RKRY	rookery	a breeding place of a colony of birds or seals
S	RLG	religious site	an ancient site of significant religious importance
S	RLGR	retreat	a place of temporary seclusion, especially for religious groups
S	RNCH	ranch(es)	a large farm specializing in extensive grazing of livestock
S	RSD	railroad siding	a short track parallel to and joining the main track
S	RSGNL	railroad signal	a signal at the entrance of a particular section of track governing the movement of trains
S	RSRT	resort	a specialized facility for vacation, health, or participation sports activities
S	RSTN	railroad station	a facility comprising ticket office, platforms, etc. for loading and unloading train passengers and freight
S	RSTNQ	abandoned railroad station	\N
S	RSTP	railroad stop	a place lacking station facilities where trains stop to pick up and unload passengers and freight
S	RSTPQ	abandoned railroad stop	\N
S	RUIN	ruin(s)	a destroyed or decayed structure which is no longer functional
S	SCH	school	building(s) where instruction in one or more branches of knowledge takes place
S	SCHA	agricultural school	a school with a curriculum focused on agriculture
S	SCHC	college	the grounds and buildings of an institution of higher learning
S	SCHL	language school	Language Schools & Institutions
S	SCHM	military school	a school at which military science forms the core of the curriculum
S	SCHN	maritime school	a school at which maritime sciences form the core of the curriculum
S	SCHT	technical school	post-secondary school with a specifically technical or vocational curriculum
S	SECP	State Exam Prep Centre	state exam preparation centres
S	SHPF	sheepfold	a fence or wall enclosure for sheep and other small herd animals
S	SHRN	shrine	a structure or place memorializing a person or religious concept
S	SHSE	storehouse	a building for storing goods, especially provisions
S	SLCE	sluice	a conduit or passage for carrying off surplus water from a waterbody, usually regulated by means of a sluice gate
S	SNTR	sanatorium	a facility where victims of physical or mental disorders are treated
S	SPA	spa	a resort area usually developed around a medicinal spring
S	SPLY	spillway	a passage or outlet through which surplus water flows over, around or through a dam
S	SQR	square	a broad, open, public area near the center of a town or city
S	STBL	stable	a building for the shelter and feeding of farm animals, especially horses
S	STDM	stadium	a structure with an enclosure for athletic games with tiers of seats for spectators
S	STNB	scientific research base	a scientific facility used as a base from which research is carried out or monitored
S	STNC	coast guard station	a facility from which the coast is guarded by armed vessels
S	STNE	experiment station	a facility for carrying out experiments
S	STNF	forest station	a collection of buildings and facilities for carrying out forest management
S	STNI	inspection station	a station at which vehicles, goods, and people are inspected
S	STNM	meteorological station	a station at which weather elements are recorded
S	STNR	radio station	a facility for producing and transmitting information by radio waves
S	STNS	satellite station	a facility for tracking and communicating with orbiting satellites
S	STNW	whaling station	a facility for butchering whales and processing train oil
S	STPS	steps	stones or slabs placed for ease in ascending or descending a steep slope
S	SWT	sewage treatment plant	facility for the processing of sewage and/or wastewater
S	SYG	synagogue	a place for Jewish worship and religious instruction
S	THTR	theater	a building or outdoor area used for live theatrical presentations, concerts, opera or dance productions, cinema, and/or other stage productions
S	TMB	tomb(s)	a structure for interring bodies
S	TMPL	temple(s)	an edifice dedicated to religious worship
S	TNKD	cattle dipping tank	a small artificial pond used for immersing cattle in chemically treated water for disease control
S	TOLL	toll gate/barrier	highway toll collection station
S	TOWR	tower	a high conspicuous structure, typically much higher than its diameter
S	TRAM	tram	rail vehicle along urban streets (also known as streetcar or trolley)
S	TRANT	transit terminal	facilities for the handling of vehicular freight and passengers
S	TRIG	triangulation station	a point on the earth whose position has been determined by triangulation
S	TRMO	oil pipeline terminal	a tank farm or loading facility at the end of an oil pipeline
S	TWO	temp work office	Temporary Work Offices
S	UNIP	university prep school	University Preparation Schools & Institutions
S	UNIV	university	An institution for higher learning with teaching and research facilities constituting a graduate school and professional schools that award master's degrees and doctorates and an undergraduate division that awards bachelor's degrees.
S	USGE	united states government establishment	a facility operated by the United States Government in Panama
S	VETF	veterinary facility	a building or camp at which veterinary services are available
S	WALL	wall	a thick masonry structure, usually enclosing a field or building, or forming the side of a structure
S	WALLA	ancient wall	the remains of a linear defensive stone structure
S	WEIR	weir(s)	a small dam in a stream, designed to raise the water level or to divert stream flow through a desired channel
S	WHRF	wharf(-ves)	a structure of open rather than solid construction along a shore or a bank which provides berthing for ships and cargo-handling facilities
S	WRCK	wreck	the site of the remains of a wrecked vessel
S	WTRW	waterworks	a facility for supplying potable water through a water source and a system of pumps and filtration beds
S	ZNF	free trade zone	an area, usually a section of a port, where goods may be received and shipped free of customs duty and of most customs regulations
S	ZOO	zoo	a zoological garden or park where wild animals are kept for exhibition
T	ASPH	asphalt lake	a small basin containing naturally occurring asphalt
T	ATOL	atoll(s)	a ring-shaped coral reef which has closely spaced islands on it encircling a lagoon
T	BAR	bar	a shallow ridge or mound of coarse unconsolidated material in a stream channel, at the mouth of a stream, estuary, or lagoon and in the wave-break zone along coasts
T	BCH	beach	a shore zone of coarse unconsolidated sediment that extends from the low-water line to the highest reach of storm waves
T	BCHS	beaches	a shore zone of coarse unconsolidated sediment that extends from the low-water line to the highest reach of storm waves
T	BDLD	badlands	an area characterized by a maze of very closely spaced, deep, narrow, steep-sided ravines, and sharp crests and pinnacles
T	BLDR	boulder field	a high altitude or high latitude bare, flat area covered with large angular rocks
T	BLHL	blowhole(s)	a hole in coastal rock through which sea water is forced by a rising tide or waves and spurted through an outlet into the air
T	BLOW	blowout(s)	a small depression in sandy terrain, caused by wind erosion
T	BNCH	bench	a long, narrow bedrock platform bounded by steeper slopes above and below, usually overlooking a waterbody
T	BUTE	butte(s)	a small, isolated, usually flat-topped hill with steep sides
T	CAPE	cape	a land area, more prominent than a point, projecting into the sea and marking a notable change in coastal direction
T	CFT	cleft(s)	a deep narrow slot, notch, or groove in a coastal cliff
T	CLDA	caldera	a depression measuring kilometers across formed by the collapse of a volcanic mountain
T	CLF	cliff(s)	a high, steep to perpendicular slope overlooking a waterbody or lower area
T	CNYN	canyon	a deep, narrow valley with steep sides cutting into a plateau or mountainous area
T	CONE	cone(s)	a conical landform composed of mud or volcanic material
T	CRDR	corridor	a strip or area of land having significance as an access way
T	CRQ	cirque	a bowl-like hollow partially surrounded by cliffs or steep slopes at the head of a glaciated valley
T	CRQS	cirques	bowl-like hollows partially surrounded by cliffs or steep slopes at the head of a glaciated valley
T	CRTR	crater(s)	a generally circular saucer or bowl-shaped depression caused by volcanic or meteorite explosive action
T	CUET	cuesta(s)	an asymmetric ridge formed on tilted strata
T	DLTA	delta	a flat plain formed by alluvial deposits at the mouth of a stream
T	DPR	depression(s)	a low area surrounded by higher land and usually characterized by interior drainage
T	DSRT	desert	a large area with little or no vegetation due to extreme environmental conditions
T	DUNE	dune(s)	a wave form, ridge or star shape feature composed of sand
T	DVD	divide	a line separating adjacent drainage basins
T	ERG	sandy desert	an extensive tract of shifting sand and sand dunes
T	FAN	fan(s)	a fan-shaped wedge of coarse alluvium with apex merging with a mountain stream bed and the fan spreading out at a low angle slope onto an adjacent plain
T	FORD	ford	a shallow part of a stream which can be crossed on foot or by land vehicle
T	FSR	fissure	a crack associated with volcanism
T	GAP	gap	a low place in a ridge, not used for transportation
T	GRGE	gorge(s)	a short, narrow, steep-sided section of a stream valley
T	HDLD	headland	a high projection of land extending into a large body of water beyond the line of the coast
T	HLL	hill	a rounded elevation of limited extent rising above the surrounding land with local relief of less than 300m
T	HLLS	hills	rounded elevations of limited extent rising above the surrounding land with local relief of less than 300m
T	HMCK	hammock(s)	a patch of ground, distinct from and slightly above the surrounding plain or wetland. Often occurs in groups
T	HMDA	rock desert	a relatively sand-free, high bedrock plateau in a hot desert, with or without a gravel veneer
T	INTF	interfluve	a relatively undissected upland between adjacent stream valleys
T	ISL	island	a tract of land, smaller than a continent, surrounded by water at high water
T	ISLET	islet	small island, bigger than rock, smaller than island.
T	ISLF	artificial island	an island created by landfill or diking and filling in a wetland, bay, or lagoon
T	ISLM	mangrove island	a mangrove swamp surrounded by a waterbody
T	ISLS	islands	tracts of land, smaller than a continent, surrounded by water at high water
T	ISLT	land-tied island	a coastal island connected to the mainland by barrier beaches, levees or dikes
T	ISLX	section of island	\N
T	ISTH	isthmus	a narrow strip of land connecting two larger land masses and bordered by water
T	KRST	karst area	a distinctive landscape developed on soluble rock such as limestone characterized by sinkholes, caves, disappearing streams, and underground drainage
T	LAVA	lava area	an area of solidified lava
T	LEV	levee	a natural low embankment bordering a distributary or meandering stream; often built up artificially to control floods
T	MESA	mesa(s)	a flat-topped, isolated elevation with steep slopes on all sides, less extensive than a plateau
T	MND	mound(s)	a low, isolated, rounded hill
T	MRN	moraine	a mound, ridge, or other accumulation of glacial till
T	MT	mountain	an elevation standing high above the surrounding area with small summit area, steep slopes and local relief of 300m or more
T	MTS	mountains	a mountain range or a group of mountains or high ridges
T	NKM	meander neck	a narrow strip of land between the two limbs of a meander loop at its narrowest point
T	NTK	nunatak	a rock or mountain peak protruding through glacial ice
T	NTKS	nunataks	rocks or mountain peaks protruding through glacial ice
T	PAN	pan	a near-level shallow, natural depression or basin, usually containing an intermittent lake, pond, or pool
T	PANS	pans	a near-level shallow, natural depression or basin, usually containing an intermittent lake, pond, or pool
T	PASS	pass	a break in a mountain range or other high obstruction, used for transportation from one side to the other [See also gap]
T	PEN	peninsula	an elongate area of land projecting into a body of water and nearly surrounded by water
T	PENX	section of peninsula	\N
T	PK	peak	a pointed elevation atop a mountain, ridge, or other hypsographic feature
T	PKS	peaks	pointed elevations atop a mountain, ridge, or other hypsographic features
T	PLAT	plateau	an elevated plain with steep slopes on one or more sides, and often with incised streams
T	PLATX	section of plateau	\N
T	PLDR	polder	an area reclaimed from the sea by diking and draining
T	PLN	plain(s)	an extensive area of comparatively level to gently undulating land, lacking surface irregularities, and usually adjacent to a higher area
T	PLNX	section of plain	\N
T	PROM	promontory(-ies)	a bluff or prominent hill overlooking or projecting into a lowland
T	PT	point	a tapering piece of land projecting into a body of water, less prominent than a cape
T	PTS	points	tapering pieces of land projecting into a body of water, less prominent than a cape
T	RDGB	beach ridge	a ridge of sand just inland and parallel to the beach, usually in series
T	RDGE	ridge(s)	a long narrow elevation with steep sides, and a more or less continuous crest
T	REG	stony desert	a desert plain characterized by a surface veneer of gravel and stones
T	RK	rock	a conspicuous, isolated rocky mass
T	RKFL	rockfall	an irregular mass of fallen rock at the base of a cliff or steep slope
T	RKS	rocks	conspicuous, isolated rocky masses
T	SAND	sand area	a tract of land covered with sand
T	SBED	dry stream bed	a channel formerly containing the water of a stream
T	SCRP	escarpment	a long line of cliffs or steep slopes separating level surfaces above and below
T	SDL	saddle	a broad, open pass crossing a ridge or between hills or mountains
T	SHOR	shore	a narrow zone bordering a waterbody which covers and uncovers at high and low water, respectively
T	SINK	sinkhole	a small crater-shape depression in a karst area
T	SLID	slide	a mound of earth material, at the base of a slope and the associated scoured area
T	SLP	slope(s)	a surface with a relatively uniform slope angle
T	SPIT	spit	a narrow, straight or curved continuation of a beach into a waterbody
T	SPUR	spur(s)	a subordinate ridge projecting outward from a hill, mountain or other elevation
T	TAL	talus slope	a steep concave slope formed by an accumulation of loose rock fragments at the base of a cliff or steep slope
T	TRGD	interdune trough(s)	a long wind-swept trough between parallel longitudinal dunes
T	TRR	terrace	a long, narrow alluvial platform bounded by steeper slopes above and below, usually overlooking a waterbody
T	UPLD	upland	an extensive interior region of high land with low to moderate surface relief
T	VAL	valley	an elongated depression usually traversed by a stream
T	VALG	hanging valley	a valley the floor of which is notably higher than the valley or shore to which it leads; most common in areas that have been glaciated
T	VALS	valleys	elongated depressions usually traversed by a stream
T	VALX	section of valley	\N
T	VLC	volcano	a conical elevation composed of volcanic materials with a crater at the top
U	APNU	apron	a gentle slope, with a generally smooth surface, particularly found around groups of islands and seamounts
U	ARCU	arch	a low bulge around the southeastern end of the island of Hawaii
U	ARRU	arrugado	an area of subdued corrugations off Baja California
U	BDLU	borderland	a region adjacent to a continent, normally occupied by or bordering a shelf, that is highly irregular with depths well in excess of those typical of a shelf
U	BKSU	banks	elevations, typically located on a shelf, over which the depth of water is relatively shallow but sufficient for safe surface navigation
U	BNKU	bank	an elevation, typically located on a shelf, over which the depth of water is relatively shallow but sufficient for safe surface navigation
U	BSNU	basin	a depression more or less equidimensional in plan and of variable extent
U	CDAU	cordillera	an entire mountain system including the subordinate ranges, interior plateaus, and basins
U	CNSU	canyons	relatively narrow, deep depressions with steep sides, the bottom of which generally has a continuous slope
U	CNYU	canyon	a relatively narrow, deep depression with steep sides, the bottom of which generally has a continuous slope
U	CRSU	continental rise	a gentle slope rising from oceanic depths towards the foot of a continental slope
U	DEPU	deep	a localized deep area within the confines of a larger feature, such as a trough, basin or trench
U	EDGU	shelf edge	a line along which there is a marked increase of slope at the outer margin of a continental shelf or island shelf
U	ESCU	escarpment (or scarp)	an elongated and comparatively steep slope separating flat or gently sloping areas
U	FANU	fan	a relatively smooth feature normally sloping away from the lower termination of a canyon or canyon system
U	FLTU	flat	a small level or nearly level area
U	FRZU	fracture zone	an extensive linear zone of irregular topography of the sea floor, characterized by steep-sided or asymmetrical ridges, troughs, or escarpments
U	FURU	furrow	a closed, linear, narrow, shallow depression
U	GAPU	gap	a narrow break in a ridge or rise
U	GLYU	gully	a small valley-like feature
U	HLLU	hill	an elevation rising generally less than 500 meters
U	HLSU	hills	elevations rising generally less than 500 meters
U	HOLU	hole	a small depression of the sea floor
U	KNLU	knoll	an elevation rising generally more than 500 meters and less than 1,000 meters and of limited extent across the summit
U	KNSU	knolls	elevations rising generally more than 500 meters and less than 1,000 meters and of limited extent across the summits
U	LDGU	ledge	a rocky projection or outcrop, commonly linear and near shore
U	LEVU	levee	an embankment bordering a canyon, valley, or seachannel
U	MESU	mesa	an isolated, extensive, flat-topped elevation on the shelf, with relatively steep sides
U	MNDU	mound	a low, isolated, rounded hill
U	MOTU	moat	an annular depression that may not be continuous, located at the base of many seamounts, islands, and other isolated elevations
U	MTU	mountain	a well-delineated subdivision of a large and complex positive feature
U	PKSU	peaks	prominent elevations, part of a larger feature, either pointed or of very limited extent across the summit
U	PKU	peak	a prominent elevation, part of a larger feature, either pointed or of very limited extent across the summit
U	PLNU	plain	a flat, gently sloping or nearly level region
U	PLTU	plateau	a comparatively flat-topped feature of considerable extent, dropping off abruptly on one or more sides
U	PNLU	pinnacle	a high tower or spire-shaped pillar of rock or coral, alone or cresting a summit
U	PRVU	province	a region identifiable by a group of similar physiographic features whose characteristics are markedly in contrast with surrounding areas
U	RDGU	ridge	a long narrow elevation with steep sides
U	RDSU	ridges	long narrow elevations with steep sides
U	RFSU	reefs	surface-navigation hazards composed of consolidated material
U	RFU	reef	a surface-navigation hazard composed of consolidated material
U	RISU	rise	a broad elevation that rises gently, and generally smoothly, from the sea floor
U	SCNU	seachannel	a continuously sloping, elongated depression commonly found in fans or plains and customarily bordered by levees on one or two sides
U	SCSU	seachannels	continuously sloping, elongated depressions commonly found in fans or plains and customarily bordered by levees on one or two sides
U	SDLU	saddle	a low part, resembling in shape a saddle, in a ridge or between contiguous seamounts
U	SHFU	shelf	a zone adjacent to a continent (or around an island) that extends from the low water line to a depth at which there is usually a marked increase of slope towards oceanic depths
U	SHLU	shoal	a surface-navigation hazard composed of unconsolidated material
U	SHSU	shoals	hazards to surface navigation composed of unconsolidated material
U	SHVU	shelf valley	a valley on the shelf, generally the shoreward extension of a canyon
U	SILU	sill	the low part of a gap or saddle separating basins
U	SLPU	slope	the slope seaward from the shelf edge to the beginning of a continental rise or the point where there is a general reduction in slope
U	SMSU	seamounts	elevations rising generally more than 1,000 meters and of limited extent across the summit
U	SMU	seamount	an elevation rising generally more than 1,000 meters and of limited extent across the summit
U	SPRU	spur	a subordinate elevation, ridge, or rise projecting outward from a larger feature
U	TERU	terrace	a relatively flat horizontal or gently inclined surface, sometimes long and narrow, which is bounded by a steeper ascending slope on one side and by a steep descending slope on the opposite side
U	TMSU	tablemounts (or guyots)	seamounts having a comparatively smooth, flat top
U	TMTU	tablemount (or guyot)	a seamount having a comparatively smooth, flat top
U	TNGU	tongue	an elongate (tongue-like) extension of a flat sea floor into an adjacent higher feature
U	TRGU	trough	a long depression of the sea floor characteristically flat bottomed and steep sided, and normally shallower than a trench
U	TRNU	trench	a long, narrow, characteristically very deep and asymmetrical depression of the sea floor, with relatively steep sides
U	VALU	valley	a relatively shallow, wide depression, the bottom of which usually has a continuous gradient
U	VLSU	valleys	a relatively shallow, wide depression, the bottom of which usually has a continuous gradient
V	BUSH	bush(es)	a small clump of conspicuous bushes in an otherwise bare area
V	CULT	cultivated area	an area under cultivation
V	FRST	forest(s)	an area dominated by tree vegetation
V	FRSTF	fossilized forest	a forest fossilized by geologic processes and now exposed at the earth's surface
V	GROVE	grove	a small wooded area or collection of trees growing closely together, occurring naturally or deliberately planted
V	GRSLD	grassland	an area dominated by grass vegetation
V	GRVC	coconut grove	a planting of coconut trees
V	GRVO	olive grove	a planting of olive trees
V	GRVP	palm grove	a planting of palm trees
V	GRVPN	pine grove	a planting of pine trees
V	HTH	heath	an upland moor or sandy area dominated by low shrubby vegetation including heather
V	MDW	meadow	a small, poorly drained area dominated by grassy vegetation
V	OCH	orchard(s)	a planting of fruit or nut trees
V	SCRB	scrubland	an area of low trees, bushes, and shrubs stunted by some environmental limitation
V	TREE	tree(s)	a conspicuous tree used as a landmark
V	TUND	tundra	a marshy, treeless, high latitude plain, dominated by mosses, lichens, and low shrub vegetation under permafrost conditions
V	VIN	vineyard	a planting of grapevines
V	VINS	vineyards	plantings of grapevines
\.

COPY geo.countries (iso2, iso3, isonum, fips, country, capital, area_km2, population, cont_code, tld, curr_code, curr_name, phone, post_code_format, post_code_regex, languages, geo_id, neighbours, equivalentfipscode, dependent_on) FROM stdin;
AD	AND	020	AN	Andorra	Andorra la Vella	468	82904	EU	.ad	EUR	Euro	376	AD###	^(?:AD)*(d{3})$	{ca}	3041565	{ES,FR}	\N	\N
AE	ARE	784	AE	United Arab Emirates	Abu Dhabi	82880	11513149	AS	.ae	AED	Dirham	971	##### #####	^d{5}-d{5}$	{ar-AE,fa,en,hi,ur}	290557	{SA,OM}	\N	\N
AF	AFG	004	AF	Afghanistan	Kabul	647500	43844111	AS	.af	AFN	Afghani	93	\N	\N	{fa-AF,ps,uz-AF,tk}	1149361	{TM,CN,IR,TJ,PK,UZ}	\N	\N
AG	ATG	028	AC	Antigua and Barbuda	St. John's	443	94209	NA	.ag	XCD	Dollar	+1-268	\N	\N	{en-AG}	3576396	{}	\N	\N
AI	AIA	660	AV	Anguilla	The Valley	102	13254	NA	.ai	XCD	Dollar	+1-264	AI-####	^(?:AI-)*(d{4})$	{en-AI}	3573511	{}	\N	{GB}
AL	ALB	008	AL	Albania	Tirana	28748	2349580	EU	.al	ALL	Lek	355	####	^(d{4})$	{sq,el}	783754	{MK,GR,ME,RS,XK}	\N	\N
AM	ARM	051	AM	Armenia	Yerevan	29800	3086700	AS	.am	AMD	Dram	374	####	^(d{4})$	{hy}	174982	{GE,IR,AZ,TR}	\N	\N
AO	AGO	024	AO	Angola	Luanda	1.2467e+06	39040039	AF	.ao	AOA	Kwanza	244	\N	\N	{pt-AO}	3351879	{CD,NA,ZM,CG}	\N	\N
AQ	ATA	010	AY	Antarctica	\N	1.4e+07	0	AN	.aq	\N	\N	\N	\N	\N	{}	6697173	{}	\N	{AR,AU,CL,FR,GB,NO,NZ}
AR	ARG	032	AR	Argentina	Buenos Aires	2.76689e+06	45851378	SA	.ar	ARS	Peso	54	@####@@@	^[A-Z]?d{4}[A-Z]{0,3}$	{es-AR,en,it,de,fr,gn}	3865483	{CL,BO,UY,PY,BR}	\N	\N
AS	ASM	016	AQ	American Samoa	Pago Pago	199	46029	OC	.as	USD	Dollar	+1-684	#####-####	96799	{en-AS,sm,to}	5880801	{}	\N	{US}
AT	AUT	040	AU	Austria	Vienna	83858	9208163	EU	.at	EUR	Euro	43	####	^(d{4})$	{de-AT,hr,hu,sl}	2782113	{CH,DE,HU,SK,CZ,IT,SI,LI}	\N	\N
AU	AUS	036	AS	Australia	Canberra	7.68685e+06	27614411	OC	.au	AUD	Dollar	61	####	^(d{4})$	{en-AU}	2077456	{}	\N	\N
AW	ABW	533	AA	Aruba	Oranjestad	180	108785	NA	.aw	AWG	Guilder	297	\N	\N	{nl-AW,pap,es,en}	3577279	{}	\N	{NL}
AX	ALA	248	\N	Aland Islands	Mariehamn	1580	26711	EU	.ax	EUR	Euro	+358-18	#####	^(?:FI)*(d{5})$	{sv-AX}	661882	{}	FI	{FI}
AZ	AZE	031	AJ	Azerbaijan	Baku	86600	10246996	AS	.az	AZN	Manat	994	AZ ####	^(?:AZ )*(d{4})$	{az,ru,hy}	587116	{GE,IR,AM,TR,RU}	\N	\N
BA	BIH	070	BK	Bosnia and Herzegovina	Sarajevo	51129	3140095	EU	.ba	BAM	Marka	387	#####	^(d{5})$	{bs,hr-BA,sr-BA}	3277605	{HR,ME,RS}	\N	\N
BB	BRB	052	BB	Barbados	Bridgetown	431	282623	NA	.bb	BBD	Dollar	+1-246	BB#####	^(?:BB)*(d{5})$	{en-BB}	3374084	{}	\N	\N
BD	BGD	050	BG	Bangladesh	Dhaka	144000	175686899	AS	.bd	BDT	Taka	880	####	^(d{4})$	{bn-BD,en}	1210997	{MM,IN}	\N	\N
BE	BEL	056	BE	Belgium	Brussels	30510	11941781	EU	.be	EUR	Euro	32	####	^(d{4})$	{nl-BE,fr-BE,de-BE}	2802361	{DE,NL,LU,FR}	\N	\N
BF	BFA	854	UV	Burkina Faso	Ouagadougou	274200	24074580	AF	.bf	XOF	Franc	226	\N	\N	{fr-BF,mos}	2361809	{NE,BJ,GH,CI,TG,ML}	\N	\N
BG	BGR	100	BU	Bulgaria	Sofia	110910	6433302	EU	.bg	BGN	Lev	359	####	^(d{4})$	{bg,tr-BG,rom}	732800	{MK,GR,RO,TR,RS}	\N	\N
BH	BHR	048	BA	Bahrain	Manama	800	1600366	AS	.bh	BHD	Dinar	973	####|###	^(d{3}d?)$	{ar-BH,en,fa,ur}	290291	{}	\N	\N
BI	BDI	108	BY	Burundi	Gitega	27830	14390003	AF	.bi	BIF	Franc	257	\N	\N	{fr-BI,rn}	433561	{TZ,CD,RW}	\N	\N
BJ	BEN	204	BN	Benin	Porto-Novo	112620	14814460	AF	.bj	XOF	Franc	229	\N	\N	{fr-BJ}	2395170	{NE,TG,BF,NG}	\N	\N
BL	BLM	652	TB	Saint Barthelemy	Gustavia	21	8450	NA	.gp	EUR	Euro	590	#####	^(d{5})$	{fr}	3578476	{}	\N	{FR}
BM	BMU	060	BD	Bermuda	Hamilton	53	64555	NA	.bm	BMD	Dollar	+1-441	@@ ##	^([A-Z]{2}d{2})$	{en-BM,pt}	3573345	{}	\N	{GB}
BN	BRN	096	BX	Brunei	Bandar Seri Begawan	5770	466330	AS	.bn	BND	Dollar	673	@@####	^([A-Z]{2}d{4})$	{ms-BN,en-BN}	1820814	{MY}	\N	\N
BO	BOL	068	BL	Bolivia	Sucre	1.09858e+06	12581843	SA	.bo	BOB	Boliviano	591	\N	\N	{es-BO,qu,ay}	3923057	{PE,CL,PY,BR,AR}	\N	\N
BQ	BES	535	\N	Bonaire, Saint Eustatius and Saba 	\N	328	18012	NA	.bq	USD	Dollar	599	\N	\N	{nl,pap,en}	7626844	{}	\N	{NL}
BR	BRA	076	BR	Brazil	Brasilia	8.511965e+06	212812405	SA	.br	BRL	Real	55	#####-###	^d{5}-d{3}$	{pt-BR,es,en,fr}	3469034	{SR,PE,BO,UY,GY,PY,GF,VE,CO,AR}	\N	\N
BS	BHS	044	BF	Bahamas	Nassau	13940	403033	NA	.bs	BSD	Dollar	+1-242	\N	\N	{en-BS}	3572887	{}	\N	\N
BT	BTN	064	BT	Bhutan	Thimphu	38390	796682	AS	.bt	BTN	Ngultrum	975	#####	^(d{5})$	{dz}	1252634	{CN,IN}	\N	\N
BV	BVT	074	BV	Bouvet Island	\N	49	0	AN	.bv	NOK	Krone	\N	\N	\N	{}	3371123	{}	\N	{NO}
BW	BWA	072	BC	Botswana	Gaborone	600370	2562122	AF	.bw	BWP	Pula	267	\N	\N	{en-BW,tn-BW}	933860	{ZW,ZA,NA}	\N	\N
BY	BLR	112	BO	Belarus	Minsk	207600	9085991	EU	.by	BYN	Belarusian ruble	375	######	^(d{6})$	{be,ru}	630336	{PL,LT,UA,RU,LV}	\N	\N
BZ	BLZ	084	BH	Belize	Belmopan	22966	422924	NA	.bz	BZD	Dollar	501	\N	\N	{en-BZ,es}	3582678	{GT,MX}	\N	\N
CA	CAN	124	CA	Canada	Ottawa	9.98467e+06	41651653	NA	.ca	CAD	Dollar	1	@#@ #@#	^([ABCEGHJKLMNPRSTVXY]d[ABCEGHJKLMNPRSTVWXYZ]) ?(d[ABCEGHJKLMNPRSTVWXYZ]d)$ 	{en-CA,fr-CA,iu}	6251999	{US}	\N	\N
CC	CCK	166	CK	Cocos Islands	West Island	14	628	AS	.cc	AUD	Dollar	61	####	^(d{4})$	{ms-CC,en}	1547376	{}	\N	{AU}
CD	COD	180	CG	Democratic Republic of the Congo	Kinshasa	2.34541e+06	112832473	AF	.cd	CDF	Franc	243	#######	^(d{7})$	{fr-CD,ln,ktu,kg,sw,lua}	203312	{TZ,CF,SS,RW,ZM,BI,UG,CG,AO}	\N	\N
CF	CAF	140	CT	Central African Republic	Bangui	622984	5513282	AF	.cf	XAF	Franc	236	\N	\N	{fr-CF,sg,ln,kg}	239880	{TD,SD,CD,SS,CM,CG}	\N	\N
CG	COG	178	CF	Republic of the Congo	Brazzaville	342000	6484437	AF	.cg	XAF	Franc	242	\N	\N	{fr-CG,kg,ln-CG}	2260494	{CF,GA,CD,CM,AO}	\N	\N
CH	CHE	756	SZ	Switzerland	Bern	41290	9092436	EU	.ch	CHF	Franc	41	####	^(d{4})$	{de-CH,fr-CH,it-CH,rm}	2658434	{DE,IT,LI,FR,AT}	\N	\N
CI	CIV	384	IV	Ivory Coast	Yamoussoukro	322460	32711547	AF	.ci	XOF	Franc	225	\N	\N	{fr-CI}	2287781	{LR,GH,GN,BF,ML}	\N	\N
CK	COK	184	CW	Cook Islands	Avarua	240	21388	OC	.ck	NZD	Dollar	682	\N	\N	{en-CK,mi}	1899402	{}	\N	{NZ}
CL	CHL	152	CI	Chile	Santiago	756950	19859921	SA	.cl	CLP	Peso	56	#######	^(d{7})$	{es-CL}	3895114	{PE,BO,AR}	\N	\N
CM	CMR	120	CM	Cameroon	Yaounde	475440	29879337	AF	.cm	XAF	Franc	237	\N	\N	{en-CM,fr-CM}	2233387	{TD,CF,GA,GQ,CG,NG}	\N	\N
CN	CHN	156	CH	China	Beijing	9.59696e+06	1406585000	AS	.cn	CNY	Yuan Renminbi	86	######	^(d{6})$	{zh-CN,yue,wuu,dta,ug,za}	1814991	{LA,BT,TJ,KZ,MN,AF,NP,MM,KG,PK,KP,RU,VN,IN}	\N	\N
CO	COL	170	CO	Colombia	Bogota	1.13891e+06	53425635	SA	.co	COP	Peso	57	######	^(d{6})$	{es-CO}	3686110	{EC,PE,PA,BR,VE}	\N	\N
CR	CRI	188	CS	Costa Rica	San Jose	51100	5152950	NA	.cr	CRC	Colon	506	#####	^(d{5})$	{es-CR,en}	3624060	{PA,NI}	\N	\N
CU	CUB	192	CU	Cuba	Havana	110860	10937203	NA	.cu	CUP	Peso	53	CP #####	^(?:CP)*(d{5})$	{es-CU,pap}	3562981	{US}	\N	\N
CV	CPV	132	CV	Cabo Verde	Praia	4033	527326	AF	.cv	CVE	Escudo	238	####	^(d{4})$	{pt-CV}	3374766	{}	\N	\N
CW	CUW	531	UC	Curacao	 Willemstad	444	156263	NA	.cw	XCG	Guilder	599	\N	\N	{nl,pap}	7626836	{}	\N	{NL}
CX	CXR	162	KT	Christmas Island	Flying Fish Cove	135	1500	OC	.cx	AUD	Dollar	61	####	^(d{4})$	{en,zh,ms-CX}	2078138	{}	\N	{AU}
CY	CYP	196	CY	Cyprus	Nicosia	9250	1370754	EU	.cy	EUR	Euro	357	####	^(?:CY-?)*(d{4})$	{el-CY,tr-CY,en}	146669	{}	\N	\N
CZ	CZE	203	EZ	Czechia	Prague	78866	10886878	EU	.cz	CZK	Koruna	420	### ##	^d{3}s?d{2}$	{cs,sk}	3077311	{PL,DE,SK,AT}	\N	\N
DE	DEU	276	GM	Germany	Berlin	357021	83491249	EU	.de	EUR	Euro	49	#####	^(d{5})$	{de}	2921044	{CH,PL,NL,DK,BE,CZ,LU,FR,AT}	\N	\N
DJ	DJI	262	DJ	Djibouti	Djibouti	23000	1184076	AF	.dj	DJF	Franc	253	#####	^(d{5})$	{fr-DJ,ar,so-DJ,aa}	223816	{ER,ET,SO}	\N	\N
DK	DNK	208	DA	Denmark	Copenhagen	43094	6009169	EU	.dk	DKK	Krone	45	####	^(d{4})$	{da-DK,en,fo,de-DK}	2623032	{DE}	\N	\N
DM	DMA	212	DO	Dominica	Roseau	754	65871	NA	.dm	XCD	Dollar	+1-767	\N	\N	{en-DM}	3575830	{}	\N	\N
DO	DOM	214	DR	Dominican Republic	Santo Domingo	48730	11520487	NA	.do	DOP	Peso	+1-809 and 1-829	#####	^(d{5})$	{es-DO}	3508796	{HT}	\N	\N
DZ	DZA	012	AG	Algeria	Algiers	2.38174e+06	47435312	AF	.dz	DZD	Dinar	213	#####	^(d{5})$	{ar-DZ}	2589581	{NE,EH,LY,MR,TN,MA,ML}	\N	\N
EC	ECU	218	EC	Ecuador	Quito	256370	18289896	SA	.ec	USD	Dollar	593	######	^(d{6})$	{es-EC}	3658394	{PE,CO}	\N	\N
EE	EST	233	EN	Estonia	Tallinn	45226	1366475	EU	.ee	EUR	Euro	372	#####	^(d{5})$	{et,ru}	453733	{RU,LV}	\N	\N
EG	EGY	818	EG	Egypt	Cairo	1.00145e+06	118365995	AF	.eg	EGP	Pound	20	#####	^(d{5})$	{ar-EG,en,fr}	357994	{LY,SD,IL,PS}	\N	\N
EH	ESH	732	WI	Western Sahara	El-Aaiun	266000	273008	AF	.eh	MAD	Dirham	212	#####	^(d{5})$	{ar,mey}	2461445	{DZ,MR,MA}	\N	\N
ER	ERI	232	ER	Eritrea	Asmara	121320	3607003	AF	.er	ERN	Nakfa	291	\N	\N	{aa-ER,ar,tig,kun,ti-ER}	338010	{ET,SD,DJ}	\N	\N
ES	ESP	724	SP	Spain	Madrid	504782	49355143	EU	.es	EUR	Euro	34	#####	^(d{5})$	{es-ES,ca,gl,eu,oc}	2510769	{AD,PT,GI,FR,MA}	\N	\N
ET	ETH	231	ET	Ethiopia	Addis Ababa	1.127127e+06	135472051	AF	.et	ETB	Birr	251	####	^(d{4})$	{am,en-ET,om-ET,ti-ET,so-ET,sid}	337996	{ER,KE,SD,SS,SO,DJ}	\N	\N
FI	FIN	246	FI	Finland	Helsinki	337030	5646436	EU	.fi	EUR	Euro	358	#####	^(?:FI)*(d{5})$	{fi-FI,sv-FI,smn}	660013	{NO,RU,SE}	\N	\N
FJ	FJI	242	FJ	Fiji	Suva	18270	933154	OC	.fj	FJD	Dollar	679	\N	\N	{en-FJ,fj}	2205218	{}	\N	\N
FK	FLK	238	FK	Falkland Islands	Stanley	12173	2638	SA	.fk	FKP	Pound	500	FIQQ 1ZZ	FIQQ 1ZZ	{en-FK}	3474414	{}	\N	{GB}
FM	FSM	583	FM	Micronesia	Palikir	702	113683	OC	.fm	USD	Dollar	691	#####	^(d{5})$	{en-FM,chk,pon,yap,kos,uli,woe,nkr,kpg}	2081918	{}	\N	{US}
FO	FRO	234	FO	Faroe Islands	Torshavn	1399	54900	EU	.fo	DKK	Krone	298	###	^(?:FO)*(d{3})$	{fo,da-FO}	2622320	{}	\N	{DK}
FR	FRA	250	FR	France	Paris	547030	68720337	EU	.fr	EUR	Euro	33	#####	^(d{5})$	{fr-FR,frp,br,co,ca,eu,oc}	3017382	{CH,DE,BE,LU,IT,AD,MC,ES}	\N	\N
GA	GAB	266	GB	Gabon	Libreville	267667	2593130	AF	.ga	XAF	Franc	241	##	^(d{2})$	{fr-GA}	2400553	{CM,GQ,CG}	\N	\N
GB	GBR	826	UK	United Kingdom	London	244820	69487000	EU	.uk	GBP	Pound	44	@# #@@|@## #@@|@@# #@@|@@## #@@|@#@ #@@|@@#@ #@@|GIR0AA	^([Gg][Ii][Rr]s?0[Aa]{2})|((([A-Za-z][0-9]{1,2})|(([A-Za-z][A-Ha-hJ-Yj-y][0-9]{1,2})|(([A-Za-z][0-9][A-Za-z])|([A-Za-z][A-Ha-hJ-Yj-y][0-9]?[A-Za-z]))))s?[0-9][A-Za-z]{2})$	{en-GB,cy-GB,gd}	2635167	{IE}	\N	\N
GD	GRD	308	GJ	Grenada	St. George's	344	117303	NA	.gd	XCD	Dollar	+1-473	\N	\N	{en-GD}	3580239	{}	\N	\N
GE	GEO	268	GG	Georgia	Tbilisi	69700	3935766	AS	.ge	GEL	Lari	995	####	^(d{4})$	{ka,ru,hy,az}	614540	{AM,AZ,TR,RU}	\N	\N
GF	GUF	254	FG	French Guiana	Cayenne	91000	195506	SA	.gf	EUR	Euro	594	#####	^((97|98)3d{2})$	{fr-GF}	3381670	{SR,BR}	\N	{FR}
GG	GGY	831	GK	Guernsey	St Peter Port	78	65228	EU	.gg	GBP	Pound	+44-1481	@# #@@|@## #@@|@@# #@@|@@## #@@|@#@ #@@|@@#@ #@@|GIR0AA	^((?:(?:[A-PR-UWYZ][A-HK-Y]d[ABEHMNPRV-Y0-9]|[A-PR-UWYZ]d[A-HJKPS-UW0-9])sd[ABD-HJLNP-UW-Z]{2})|GIRs?0AA)$	{en,nrf}	3042362	{}	\N	{GB}
GH	GHA	288	GH	Ghana	Accra	239460	35064272	AF	.gh	GHS	Cedi	233	@@-###-####|@@-###	^([A-Z]{2}-d{3}(?:-d{4})?)$	{en-GH,ak,ee,tw}	2300660	{CI,TG,BF}	\N	\N
GI	GIB	292	GI	Gibraltar	Gibraltar	6.5	40126	EU	.gi	GIP	Pound	350	GX11 1AA	GX11 1AA	{en-GI,es,it,pt}	2411586	{ES}	\N	{GB}
GL	GRL	304	GL	Greenland	Nuuk	2.166086e+06	56831	NA	.gl	DKK	Krone	299	####	^(d{4})$	{kl,da-GL,en}	3425505	{}	\N	{DK}
GM	GMB	270	GA	Gambia	Banjul	11300	2822093	AF	.gm	GMD	Dalasi	220	\N	\N	{en-GM,mnk,wof,wo,ff}	2413451	{SN}	\N	\N
GN	GIN	324	GV	Guinea	Conakry	245857	15099727	AF	.gn	GNF	Franc	224	###	^(d{3})$	{fr-GN}	2420477	{LR,SN,SL,CI,GW,ML}	\N	\N
GP	GLP	312	GP	Guadeloupe	Basse-Terre	1780	443000	NA	.gp	EUR	Euro	590	#####	^((97|98)d{3})$	{fr-GP}	3579143	{}	\N	{FR}
GQ	GNQ	226	EK	Equatorial Guinea	Ciudad de la Paz	28051	1938431	AF	.gq	XAF	Franc	240	\N	\N	{es-GQ,fr,pt}	2309096	{GA,CM}	\N	\N
GR	GRC	300	GR	Greece	Athens	131940	10413962	EU	.gr	EUR	Euro	30	### ##	^(d{5})$	{el-GR,en,fr}	390903	{AL,MK,TR,BG}	\N	\N
GS	SGS	239	SX	South Georgia and the South Sandwich Islands	Grytviken	3903	30	AN	.gs	GBP	Pound	\N	SIQQ 1ZZ	SIQQ 1ZZ	{en}	3474415	{}	\N	{GB}
GT	GTM	320	GT	Guatemala	Guatemala City	108890	18687881	NA	.gt	GTQ	Quetzal	502	#####	^(d{5})$	{es-GT}	3595528	{MX,HN,BZ,SV}	\N	\N
GU	GUM	316	GQ	Guam	Hagatna	549	168999	OC	.gu	USD	Dollar	+1-671	969##	^(969d{2})$	{en-GU,ch-GU}	4043988	{}	\N	{US}
GW	GNB	624	PU	Guinea-Bissau	Bissau	36120	2249515	AF	.gw	XOF	Franc	245	####	^(d{4})$	{pt-GW,pov}	2372248	{SN,GN}	\N	\N
GY	GUY	328	GY	Guyana	Georgetown	214970	835986	SA	.gy	GYD	Dollar	592	#######	^(d{7})$	{en-GY}	3378535	{SR,BR,VE}	\N	\N
HK	HKG	344	HK	Hong Kong	Hong Kong	1092	7498900	AS	.hk	HKD	Dollar	852	######	^(d{6})$	{zh-HK,yue,zh,en}	1819730	{}	\N	{CN}
HM	HMD	334	HM	Heard Island and McDonald Islands	\N	412	0	AN	.hm	AUD	Dollar	 	####	^(d{4})$	{}	1547314	{}	\N	{AU}
HN	HND	340	HO	Honduras	Tegucigalpa	112090	11005850	NA	.hn	HNL	Lempira	504	#####	^(d{6})$	{es-HN,cab,miq}	3608932	{GT,NI,SV}	\N	\N
HR	HRV	191	HR	Croatia	Zagreb	56542	3876200	EU	.hr	EUR	Euro	385	#####	^(?:HR)*(d{5})$	{hr-HR,sr}	3202326	{HU,SI,BA,ME,RS}	\N	\N
HT	HTI	332	HA	Haiti	Port-au-Prince	27750	11906095	NA	.ht	HTG	Gourde	509	HT####	^(?:HT)*(d{4})$	{ht,fr-HT}	3723988	{DO}	\N	\N
HU	HUN	348	HU	Hungary	Budapest	93030	9514251	EU	.hu	HUF	Forint	36	####	^(d{4})$	{hu-HU}	719819	{SK,SI,RO,UA,HR,AT,RS}	\N	\N
ID	IDN	360	ID	Indonesia	Jakarta	1.91944e+06	285721236	AS	.id	IDR	Rupiah	62	#####	^(d{5})$	{id,en,nl,jv}	1643084	{PG,TL,MY}	\N	\N
IE	IRL	372	EI	Ireland	Dublin	70280	5484367	EU	.ie	EUR	Euro	353	@@@ @@@@	^(D6W|[AC-FHKNPRTV-Y][0-9]{2})s?([AC-FHKNPRTV-Y0-9]{4})	{en-IE,ga-IE}	2963597	{GB}	\N	\N
IL	ISR	376	IS	Israel	Jerusalem	20770	10122800	AS	.il	ILS	Shekel	972	#######	^(d{7}|d{5})$	{he,ar-IL,en-IL}	294640	{SY,JO,LB,EG,PS}	\N	\N
IM	IMN	833	IM	Isle of Man	Douglas	572	84118	EU	.im	GBP	Pound	+44-1624	@# #@@|@## #@@|@@# #@@|@@## #@@|@#@ #@@|@@#@ #@@|GIR0AA	^((?:(?:[A-PR-UWYZ][A-HK-Y]d[ABEHMNPRV-Y0-9]|[A-PR-UWYZ]d[A-HJKPS-UW0-9])sd[ABD-HJLNP-UW-Z]{2})|GIRs?0AA)$	{en,gv}	3042225	{}	\N	{GB}
IN	IND	356	IN	India	New Delhi	3.28759e+06	1463865525	AS	.in	INR	Rupee	91	######	^(d{6})$	{en-IN,hi,bn,te,mr,ta,ur,gu,kn,ml,or,pa,as,bh,sat,ks,ne,sd,kok,doi,mni,sit,sa,fr,lus,inc}	1269750	{CN,NP,MM,BT,PK,BD}	\N	\N
IO	IOT	086	IO	British Indian Ocean Territory	Diego Garcia	60	4000	AS	.io	USD	Dollar	246	BBND 1ZZ	BBND 1ZZ	{en-IO}	1282588	{}	\N	{GB}
IQ	IRQ	368	IZ	Iraq	Baghdad	437072	47020774	AS	.iq	IQD	Dinar	964	#####	^(d{5})$	{ar-IQ,ku,hy}	99237	{SY,SA,IR,JO,TR,KW}	\N	\N
IR	IRN	364	IR	Iran	Tehran	1.648e+06	92417681	AS	.ir	IRR	Rial	98	##########	^(d{10})$	{fa-IR,ku}	130758	{TM,AF,IQ,AM,PK,AZ,TR}	\N	\N
IS	ISL	352	IC	Iceland	Reykjavik	103000	392404	EU	.is	ISK	Krona	354	###	^(d{3})$	{is,en,de,da,sv,no}	2629691	{}	\N	\N
IT	ITA	380	IT	Italy	Rome	301230	58915656	EU	.it	EUR	Euro	39	#####	^(d{5})$	{it-IT,de-IT,fr-IT,sc,ca,co,sl}	3175395	{CH,VA,SI,SM,FR,AT}	\N	\N
JE	JEY	832	JE	Jersey	Saint Helier	116	90812	EU	.je	GBP	Pound	+44-1534	@# #@@|@## #@@|@@# #@@|@@## #@@|@#@ #@@|@@#@ #@@|GIR0AA	^((?:(?:[A-PR-UWYZ][A-HK-Y]d[ABEHMNPRV-Y0-9]|[A-PR-UWYZ]d[A-HJKPS-UW0-9])sd[ABD-HJLNP-UW-Z]{2})|GIRs?0AA)$	{en,fr,nrf}	3042142	{}	\N	{GB}
JM	JAM	388	JM	Jamaica	Kingston	10991	2837077	NA	.jm	JMD	Dollar	+1-876	\N	\N	{en-JM}	3489940	{}	\N	\N
JO	JOR	400	JO	Jordan	Amman	92300	11520684	AS	.jo	JOD	Dinar	962	#####	^(d{5})$	{ar-JO,en}	248816	{SY,SA,IQ,IL,PS}	\N	\N
JP	JPN	392	JA	Japan	Tokyo	377835	123366734	AS	.jp	JPY	Yen	81	###-####	^d{3}-d{4}$	{ja}	1861060	{}	\N	\N
KE	KEN	404	KE	Kenya	Nairobi	582650	57532493	AF	.ke	KES	Shilling	254	#####	^(d{5})$	{en-KE,sw-KE}	192950	{ET,TZ,SS,SO,UG}	\N	\N
KG	KGZ	417	KG	Kyrgyzstan	Bishkek	198500	7343064	AS	.kg	KGS	Som	996	######	^(d{6})$	{ky,uz,ru}	1527747	{CN,TJ,UZ,KZ}	\N	\N
KH	KHM	116	CB	Cambodia	Phnom Penh	181040	17847982	AS	.kh	KHR	Riels	855	######	^(d{6})$	{km,fr,en}	1831722	{LA,TH,VN}	\N	\N
KI	KIR	296	KR	Kiribati	Tarawa	811	136488	OC	.ki	AUD	Dollar	686	@@####	^([A-Z]{2}d{4})$	{en-KI,gil}	4030945	{}	\N	\N
KM	COM	174	CN	Comoros	Moroni	2170	882847	AF	.km	KMF	Franc	269	\N	\N	{ar,fr-KM}	921929	{}	\N	\N
KN	KNA	659	SC	Saint Kitts and Nevis	Basseterre	261	46922	NA	.kn	XCD	Dollar	+1-869	KN####	^(?:KN)*(d{4})$	{en-KN}	3575174	{}	\N	\N
KP	PRK	408	KN	North Korea	Pyongyang	120540	26571036	AS	.kp	KPW	Won	850	###-###	^(d{6})$	{ko-KP}	1873107	{CN,KR,RU}	\N	\N
KR	KOR	410	KS	South Korea	Seoul	98480	51684564	AS	.kr	KRW	Won	82	#####	^(d{5})$	{ko-KR,en}	1835841	{KP}	\N	\N
KW	KWT	414	KU	Kuwait	Kuwait City	17820	4865298	AS	.kw	KWD	Dinar	965	#####	^(d{5})$	{ar-KW,en}	285570	{SA,IQ}	\N	\N
KY	CYM	136	CJ	Cayman Islands	George Town	262	75844	NA	.ky	KYD	Dollar	+1-345	KY#-####	^KYd-d{4}$	{en-KY}	3580718	{}	\N	{GB}
KZ	KAZ	398	KZ	Kazakhstan	Nur-Sultan	2.7173e+06	20843754	AS	.kz	KZT	Tenge	7	######	^(d{6})$	{kk,ru}	1522867	{TM,CN,KG,UZ,RU}	\N	\N
LA	LAO	418	LA	Laos	Vientiane	236800	7873046	AS	.la	LAK	Kip	856	#####	^(d{5})$	{lo,fr,en}	1655842	{CN,MM,KH,TH,VN}	\N	\N
LB	LBN	422	LE	Lebanon	Beirut	10400	5849421	AS	.lb	LBP	Pound	961	#### ####|####	^(d{4}(d{4})?)$	{ar-LB,fr-LB,en,hy}	272103	{SY,IL}	\N	\N
LC	LCA	662	ST	Saint Lucia	Castries	616	180149	NA	.lc	XCD	Dollar	+1-758	LC###-###	^LCd{3}-d{3}$	{en-LC}	3576468	{}	\N	\N
LI	LIE	438	LS	Liechtenstein	Vaduz	160	41024	EU	.li	CHF	Franc	423	94##	^((94d{2}))$	{de-LI}	3042058	{CH,AT}	\N	\N
LK	LKA	144	CE	Sri Lanka	Colombo	65610	21756000	AS	.lk	LKR	Rupee	94	#####	^(d{5})$	{si,ta,en}	1227603	{}	\N	\N
LR	LBR	430	LI	Liberia	Monrovia	111370	5731206	AF	.lr	LRD	Dollar	231	####	^(d{4})$	{en-LR}	2275384	{SL,CI,GN}	\N	\N
LS	LSO	426	LT	Lesotho	Maseru	30355	2363325	AF	.ls	LSL	Loti	266	###	^(d{3})$	{en-LS,st,zu,xh}	932692	{ZA}	\N	\N
LT	LTU	440	LH	Lithuania	Vilnius	65200	2888774	EU	.lt	EUR	Euro	370	LT-#####	^(?:LT)*(d{5})$	{lt,ru,pl}	597427	{PL,BY,RU,LV}	\N	\N
LU	LUX	442	LU	Luxembourg	Luxembourg	2586	686970	EU	.lu	EUR	Euro	352	L-####	^(?:L-)?d{4}$	{lb,de-LU,fr-LU}	2960313	{DE,BE,FR}	\N	\N
LV	LVA	428	LG	Latvia	Riga	64589	1847785	EU	.lv	EUR	Euro	371	LV-####	^(?:LV)*(d{4})$	{lv,ru,lt}	458258	{LT,EE,BY,RU}	\N	\N
LY	LBY	434	LY	Libya	Tripoli	1.75954e+06	7458555	AF	.ly	LYD	Dinar	218	\N	\N	{ar-LY,it,en}	2215636	{TD,NE,DZ,SD,TN,EG}	\N	\N
MA	MAR	504	MO	Morocco	Rabat	446550	38430770	AF	.ma	MAD	Dirham	212	#####	^(d{5})$	{ar-MA,ber,fr}	2542007	{DZ,EH,ES}	\N	\N
MC	MCO	492	MN	Monaco	Monaco	1.95	38341	EU	.mc	EUR	Euro	377	#####	^(d{5})$	{fr-MC,en,it}	2993457	{FR}	\N	\N
MD	MDA	498	MD	Moldova	Chisinau	33843	2360527	EU	.md	MDL	Leu	373	MD-####	^MD-d{4}$	{ro,ru,gag,tr}	617790	{RO,UA}	\N	\N
ME	MNE	499	MJ	Montenegro	Podgorica	14026	623129	EU	.me	EUR	Euro	382	#####	^(d{5})$	{sr,hu,bs,sq,hr,rom}	3194884	{AL,HR,BA,RS,XK}	\N	\N
MF	MAF	663	RN	Saint Martin	Marigot	53	24941	NA	.gp	EUR	Euro	590	#####	^(d{5})$	{fr}	3578421	{SX}	\N	{FR}
MG	MDG	450	MA	Madagascar	Antananarivo	587040	32740678	AF	.mg	MGA	Ariary	261	###	^(d{3})$	{fr-MG,mg}	1062947	{}	\N	\N
MH	MHL	584	RM	Marshall Islands	Majuro	181.3	36282	OC	.mh	USD	Dollar	692	#####-####	^969d{2}(-d{4})$	{mh,en-MH}	2080185	{}	\N	{US}
MK	MKD	807	MK	North Macedonia	Skopje	25333	1820909	EU	.mk	MKD	Denar	389	####	^(d{4})$	{mk,sq,tr,rmm,sr}	718075	{AL,GR,BG,RS,XK}	\N	\N
ML	MLI	466	ML	Mali	Bamako	1.24e+06	25198821	AF	.ml	XOF	Franc	223	\N	\N	{fr-ML,bm}	2453866	{SN,NE,DZ,CI,GN,MR,BF}	\N	\N
MM	MMR	104	BM	Myanmar	Nay Pyi Taw	678500	54850648	AS	.mm	MMK	Kyat	95	#####	^(d{5})$	{my}	1327865	{CN,LA,TH,BD,IN}	\N	\N
MN	MNG	496	MG	Mongolia	Ulaanbaatar	1.565e+06	3568978	AS	.mn	MNT	Tugrik	976	#####	^(d{5})$	{mn,ru}	2029969	{CN,RU}	\N	\N
MO	MAC	446	MC	Macao	Macao	33	685900	AS	.mo	MOP	Pataca	853	######	^(d{6})$	{zh,zh-MO,pt}	1821275	{}	\N	{CN}
MP	MNP	580	CQ	Northern Mariana Islands	Saipan	477	43541	OC	.mp	USD	Dollar	+1-670	#####	^9695d{1}$	{fil,tl,zh,ch-MP,en-MP}	4041468	{}	\N	{US}
MQ	MTQ	474	MB	Martinique	Fort-de-France	1100	432900	NA	.mq	EUR	Euro	596	#####	^(d{5})$	{fr-MQ}	3570311	{}	\N	{FR}
MR	MRT	478	MR	Mauritania	Nouakchott	1.0307e+06	5315065	AF	.mr	MRU	Ouguiya	222	\N	\N	{ar-MR,fuc,snk,fr,mey,wo}	2378080	{SN,DZ,EH,ML}	\N	\N
MS	MSR	500	MH	Montserrat	Plymouth	102	9341	NA	.ms	XCD	Dollar	+1-664	MSR####	^(?:MSR)*(d{4})$	{en-MS}	3578097	{}	\N	{GB}
MT	MLT	470	MT	Malta	Valletta	316	579704	EU	.mt	EUR	Euro	356	@@@ ####	^[A-Z]{3}s?d{4}$	{mt,en-MT}	2562770	{}	\N	\N
MU	MUS	480	MP	Mauritius	Port Louis	2040	1243741	AF	.mu	MUR	Rupee	230	#####	^(d{5})$	{en-MU,bho,fr}	934292	{}	\N	\N
MV	MDV	462	MV	Maldives	Male	300	529676	AS	.mv	MVR	Rufiyaa	960	#####	^(d{5})$	{dv,en}	1282028	{}	\N	\N
MW	MWI	454	MI	Malawi	Lilongwe	118480	22216120	AF	.mw	MWK	Kwacha	265	######	^(d{6})$	{ny,yao,tum,swk}	927384	{TZ,MZ,ZM}	\N	\N
MX	MEX	484	MX	Mexico	Mexico City	1.97255e+06	131946900	NA	.mx	MXN	Peso	52	#####	^(d{5})$	{es-MX}	3996063	{GT,US,BZ}	\N	\N
MY	MYS	458	MY	Malaysia	Kuala Lumpur	329750	35977838	AS	.my	MYR	Ringgit	60	#####	^(d{5})$	{ms-MY,en,zh,ta,te,ml,pa,th}	1733045	{BN,TH,ID}	\N	\N
MZ	MOZ	508	MZ	Mozambique	Maputo	801590	35631653	AF	.mz	MZN	Metical	258	####	^(d{4})$	{pt-MZ,vmw}	1036973	{ZW,TZ,SZ,ZA,ZM,MW}	\N	\N
NA	NAM	516	WA	Namibia	Windhoek	825418	3092816	AF	.na	NAD	Dollar	264	#####	^(d{5})$	{en-NA,af,de,hz,naq}	3355338	{ZA,BW,ZM,AO}	\N	\N
NC	NCL	540	NC	New Caledonia	Noumea	19060	295333	OC	.nc	XPF	Franc	687	#####	^(d{5})$	{fr-NC}	2139685	{}	\N	{FR}
NE	NER	562	NG	Niger	Niamey	1.267e+06	27917831	AF	.ne	XOF	Franc	227	####	^(d{4})$	{fr-NE,ha,kr,dje}	2440476	{TD,BJ,DZ,LY,BF,NG,ML}	\N	\N
NF	NFK	574	NF	Norfolk Island	Kingston	34.6	1828	OC	.nf	AUD	Dollar	672	####	^(d{4})$	{en-NF}	2155115	{}	\N	{AU}
NG	NGA	566	NI	Nigeria	Abuja	923768	237527782	AF	.ng	NGN	Naira	234	######	^(d{6})$	{en-NG,ha,yo,ig,ff}	2328926	{TD,NE,BJ,CM}	\N	\N
NI	NIC	558	NU	Nicaragua	Managua	129494	7007502	NA	.ni	NIO	Cordoba	505	#####	^(d{5})$	{es-NI,en}	3617476	{CR,HN}	\N	\N
NL	NLD	528	NL	The Netherlands	Amsterdam	41526	18087633	EU	.nl	EUR	Euro	31	#### @@	^(d{4}s?[a-zA-Z]{2})$	{nl-NL,fy-NL}	2750405	{DE,BE}	\N	\N
NO	NOR	578	NO	Norway	Oslo	324220	5610870	EU	.no	NOK	Krone	47	####	^(d{4})$	{no,nb,nn,se,fi}	3144096	{FI,RU,SE}	\N	\N
NP	NPL	524	NP	Nepal	Kathmandu	140800	29618118	AS	.np	NPR	Rupee	977	#####	^(d{5})$	{ne,en}	1282988	{CN,IN}	\N	\N
NR	NRU	520	NR	Nauru	Yaren	21	12025	OC	.nr	AUD	Dollar	674	NRU68	NRU68	{na,en-NR}	2110425	{}	\N	\N
NU	NIU	570	NE	Niue	Alofi	260	2166	OC	.nu	NZD	Dollar	683	####	^(d{4})$	{niu,en-NU}	4036232	{}	\N	{NZ}
NZ	NZL	554	NZ	New Zealand	Wellington	268680	5324700	OC	.nz	NZD	Dollar	64	####	^(d{4})$	{en-NZ,mi}	2186224	{}	\N	\N
OM	OMN	512	MU	Oman	Muscat	309500	5494691	AS	.om	OMR	Rial	968	###	^(d{3})$	{ar-OM,en,bal,ur}	286963	{SA,YE,AE}	\N	\N
PA	PAN	591	PM	Panama	Panama City	78200	4571189	NA	.pa	PAB	Balboa	507	#####	^(d{5})$	{es-PA,en}	3703430	{CR,CO}	\N	\N
PE	PER	604	PE	Peru	Lima	1.28522e+06	34576665	SA	.pe	PEN	Sol	51	#####	^(d{5})$	{es-PE,qu,ay}	3932488	{EC,CL,BO,BR,CO}	\N	\N
PF	PYF	258	FP	French Polynesia	Papeete	4167	282465	OC	.pf	XPF	Franc	689	#####	^((97|98)7d{2})$	{fr-PF,ty}	4030656	{}	\N	{FR}
PG	PNG	598	PP	Papua New Guinea	Port Moresby	462840	10762817	OC	.pg	PGK	Kina	675	###	^(d{3})$	{en-PG,ho,meu,tpi}	2088628	{ID}	\N	\N
PH	PHL	608	RP	Philippines	Manila	300000	116786962	AS	.ph	PHP	Peso	63	####	^(d{4})$	{tl,en-PH,fil,ceb,ilo,hil,war,pam,bik,bcl,pag,mrw,tsg,mdh,cbk,krj,sgd,msb,akl,ibg,yka,mta,abx}	1694008	{}	\N	\N
PK	PAK	586	PK	Pakistan	Islamabad	803940	255219554	AS	.pk	PKR	Rupee	92	#####	^(d{5})$	{ur-PK,en-PK,pa,sd,ps,brh}	1168579	{CN,AF,IR,IN}	\N	\N
PL	POL	616	PL	Poland	Warsaw	312685	36435861	EU	.pl	PLN	Zloty	48	##-###	^d{2}-d{3}$	{pl}	798544	{DE,LT,SK,CZ,BY,UA,RU}	\N	\N
PM	SPM	666	SB	Saint Pierre and Miquelon	Saint-Pierre	242	7012	NA	.pm	EUR	Euro	508	#####	^(97500)$	{fr-PM}	3424932	{}	\N	{FR}
PN	PCN	612	PC	Pitcairn	Adamstown	47	46	OC	.pn	NZD	Dollar	870	PCRN 1ZZ	PCRN 1ZZ	{en-PN}	4030699	{}	\N	{GB}
PR	PRI	630	RQ	Puerto Rico	San Juan	9104	3184835	NA	.pr	USD	Dollar	+1-787 and 1-939	#####-####	^00[679]d{2}(?:-d{4})?$	{en-PR,es-PR}	4566966	{}	\N	{US}
PS	PSE	275	WE	Palestinian Territory	East Jerusalem	5970	5413596	AS	.ps	ILS	Shekel	970	P#######|P###	^(Pd{7}|Pd{3})$	{ar-PS}	6254930	{JO,IL,EG}	\N	\N
PT	PRT	620	PO	Portugal	Lisbon	92391	10804871	EU	.pt	EUR	Euro	351	####-###	^d{4}-d{3}s?[a-zA-Z]{0,25}$	{pt-PT,mwl}	2264397	{ES}	\N	\N
PW	PLW	585	PS	Palau	Melekeok	458	17663	OC	.pw	USD	Dollar	680	96940	^(96940)$	{pau,sov,en-PW,tox,ja,fil,zh}	1559582	{}	\N	\N
PY	PRY	600	PA	Paraguay	Asuncion	406750	7013078	SA	.py	PYG	Guarani	595	######	^(d{6})$	{es-PY,gn}	3437598	{BO,BR,AR}	\N	\N
QA	QAT	634	QA	Qatar	Doha	11437	2972215	AS	.qa	QAR	Rial	974	\N	\N	{ar-QA,es}	289688	{SA}	\N	\N
RE	REU	638	RE	Reunion	Saint-Denis	2517	776948	AF	.re	EUR	Euro	262	#####	^((97|98)(4|7|8)d{2})$	{fr-RE}	935317	{}	\N	{FR}
RO	ROU	642	RO	Romania	Bucharest	237500	19020271	EU	.ro	RON	Leu	40	######	^(d{6})$	{ro,hu,rom}	798549	{MD,HU,UA,BG,RS}	\N	\N
RS	SRB	688	RI	Serbia	Belgrade	88361	6549143	EU	.rs	RSD	Dinar	381	#####	^(d{5})$	{sr,hu,bs,rom}	6290252	{AL,HU,MK,RO,HR,BA,BG,ME,XK}	\N	\N
RU	RUS	643	RS	Russia	Moscow	1.71e+07	143513328	EU	.ru	RUB	Ruble	7	######	^(d{6})$	{ru,tt,xal,cau,ady,kv,ce,tyv,cv,udm,tut,mns,bua,myv,mdf,chm,ba,inh,kbd,krc,av,sah,nog}	2017370	{GE,CN,BY,UA,KZ,LV,PL,EE,LT,FI,MN,NO,AZ,KP}	\N	\N
RW	RWA	646	RW	Rwanda	Kigali	26338	14569341	AF	.rw	RWF	Franc	250	\N	\N	{rw,en-RW,fr-RW,sw}	49518	{TZ,CD,BI,UG}	\N	\N
SA	SAU	682	SA	Saudi Arabia	Riyadh	1.960582e+06	36973555	AS	.sa	SAR	Rial	966	#####	^(d{5})$	{ar-SA}	102358	{QA,OM,IQ,YE,JO,AE,KW}	\N	\N
SB	SLB	090	BP	Solomon Islands	Honiara	28450	838645	OC	.sb	SBD	Dollar	677	\N	\N	{en-SB,tpi}	2103350	{}	\N	\N
SC	SYC	690	SE	Seychelles	Victoria	455	122730	AF	.sc	SCR	Rupee	248	\N	\N	{en-SC,fr-SC}	241170	{}	\N	\N
SD	SDN	729	SU	Sudan	Khartoum	1.861484e+06	51662147	AF	.sd	SDG	Pound	249	#####	^(d{5})$	{ar-SD,en,fia}	366755	{SS,TD,EG,ET,ER,LY,CF}	\N	\N
SE	SWE	752	SW	Sweden	Stockholm	449964	10596620	EU	.se	SEK	Krona	46	### ##	^(?:SE)?d{3}sd{2}$	{sv-SE,se,sma,fi-SE}	2661886	{NO,FI}	\N	\N
SG	SGP	702	SN	Singapore	Singapore	736	6111175	AS	.sg	SGD	Dollar	65	######	^(d{6})$	{cmn,en-SG,ms-SG,ta-SG,zh-SG}	1880251	{}	\N	\N
SH	SHN	654	SH	Saint Helena	Jamestown	410	7460	AF	.sh	SHP	Pound	290	STHL 1ZZ	^(STHL1ZZ)$	{en-SH}	3370751	{}	\N	{GB}
SI	SVN	705	SI	Slovenia	Ljubljana	20273	2130986	EU	.si	EUR	Euro	386	####	^(?:SI)*(d{4})$	{sl,sh}	3190538	{HU,IT,HR,AT}	\N	\N
SJ	SJM	744	SV	Svalbard and Jan Mayen	Longyearbyen	62049	2550	EU	.sj	NOK	Krone	47	####	^(d{4})$	{no,ru}	607072	{}	\N	{NO}
SK	SVK	703	LO	Slovakia	Bratislava	48845	5413813	EU	.sk	EUR	Euro	421	### ##	^d{3}s?d{2}$	{sk,hu}	3057568	{PL,HU,CZ,UA,AT}	\N	\N
SL	SLE	694	SL	Sierra Leone	Freetown	71740	8819794	AF	.sl	SLE	Leone	232	\N	\N	{en-SL,men,tem}	2403846	{LR,GN}	\N	\N
SM	SMR	674	SM	San Marino	San Marino	61.2	34109	EU	.sm	EUR	Euro	378	4789#	^(4789d)$	{it-SM}	3168068	{IT}	\N	\N
SN	SEN	686	SG	Senegal	Dakar	196190	18931966	AF	.sn	XOF	Franc	221	#####	^(d{5})$	{fr-SN,wo,fuc,mnk}	2245662	{GN,MR,GW,GM,ML}	\N	\N
SO	SOM	706	SO	Somalia	Mogadishu	637657	19654739	AF	.so	SOS	Shilling	252	@@  #####	^([A-Z]{2}d{5})$	{so-SO,ar-SO,it,en-SO}	51537	{ET,KE,DJ}	\N	\N
SR	SUR	740	NS	Suriname	Paramaribo	163270	639850	SA	.sr	SRD	Dollar	597	\N	\N	{nl-SR,en,srn,hns,jv}	3382998	{GY,BR,GF}	\N	\N
SS	SSD	728	OD	South Sudan	Juba	644329	12188788	AF	.ss	SSP	Pound	211	\N	\N	{en}	7909807	{CD,CF,ET,KE,SD,UG}	\N	\N
ST	STP	678	TP	Sao Tome and Principe	Sao Tome	1001	240254	AF	.st	STN	Dobra	239	\N	\N	{pt-ST}	2410758	{}	\N	\N
SV	SLV	222	ES	El Salvador	San Salvador	21040	6365503	NA	.sv	USD	Dollar	503	CP ####	^(?:CP)*(d{4})$	{es-SV}	3585968	{GT,HN}	\N	\N
SX	SXM	534	NN	Sint Maarten	Philipsburg	34	43923	NA	.sx	XCG	Guilder	599	\N	\N	{nl,en}	7609695	{MF}	\N	{NL}
SY	SYR	760	SY	Syria	Damascus	185180	25620427	AS	.sy	SYP	Pound	963	\N	\N	{ar-SY,ku,hy,arc,fr,en}	163843	{IQ,JO,IL,TR,LB}	\N	\N
SZ	SWZ	748	WZ	Eswatini	Mbabane	17363	1256174	AF	.sz	SZL	Lilangeni	268	@###	^([A-Z]d{3})$	{en-SZ,ss-SZ}	934841	{ZA,MZ}	\N	\N
TC	TCA	796	TK	Turks and Caicos Islands	Cockburn Town	948	46855	NA	.tc	USD	Dollar	+1-649	TKCA 1ZZ	^(TKCA 1ZZ)$	{en-TC}	3576916	{}	\N	{GB}
TD	TCD	148	CD	Chad	N'Djamena	1.284e+06	21003705	AF	.td	XAF	Franc	235	\N	\N	{fr-TD,ar-TD,sre}	2434508	{NE,LY,CF,SD,CM,NG}	\N	\N
TF	ATF	260	FS	French Southern Territories	Port-aux-Francais	7829	140	AN	.tf	EUR	Euro	\N	#####	^(d{5})$	{fr}	1546748	{}	\N	{FR}
TG	TGO	768	TO	Togo	Lome	56785	8591626	AF	.tg	XOF	Franc	228	\N	\N	{fr-TG,ee,hna,kbp,dag,ha}	2363686	{BJ,GH,BF}	\N	\N
TH	THA	764	TH	Thailand	Bangkok	514000	71619863	AS	.th	THB	Baht	66	#####	^(d{5})$	{th,en}	1605651	{LA,MM,KH,MY}	\N	\N
TJ	TJK	762	TI	Tajikistan	Dushanbe	143100	10786734	AS	.tj	TJS	Somoni	992	######	^(d{6})$	{tg,ru}	1220409	{CN,AF,KG,UZ}	\N	\N
TK	TKL	772	TL	Tokelau	\N	10	1466	OC	.tk	NZD	Dollar	690	\N	\N	{tkl,en-TK}	4031074	{}	\N	{NZ}
TL	TLS	626	TT	Timor Leste	Dili	15007	1418517	OC	.tl	USD	Dollar	670	TL#####	^(?:TL)*(d{5})$	{tet,pt-TL,id,en}	1966436	{ID}	\N	\N
TM	TKM	795	TX	Turkmenistan	Ashgabat	488100	7618847	AS	.tm	TMT	Manat	993	######	^(d{6})$	{tk,ru,uz}	1218197	{AF,IR,UZ,KZ}	\N	\N
TN	TUN	788	TS	Tunisia	Tunis	163610	12348573	AF	.tn	TND	Dinar	216	####	^(d{4})$	{ar-TN,fr}	2464461	{DZ,LY}	\N	\N
TO	TON	776	TN	Tonga	Nuku'alofa	748	103742	OC	.to	TOP	Pa'anga	676	\N	\N	{to,en-TO}	4032283	{}	\N	\N
TR	TUR	792	TU	Turkey	Ankara	780580	85878556	AS	.tr	TRY	Lira	90	#####	^(d{5})$	{tr-TR,ku,diq,az,av}	298795	{SY,GE,IQ,IR,GR,AM,AZ,BG}	\N	\N
TT	TTO	780	TD	Trinidad and Tobago	Port of Spain	5128	1367764	NA	.tt	TTD	Dollar	+1-868	######	^(d{6})$	{en-TT,hns,fr,es,zh}	3573591	{}	\N	\N
TV	TUV	798	TV	Tuvalu	Funafuti	26	9492	OC	.tv	AUD	Dollar	688	\N	\N	{tvl,en,sm,gil}	2110297	{}	\N	\N
TW	TWN	158	TW	Taiwan	Taipei	35980	23451837	AS	.tw	TWD	Dollar	886	#####	^(d{5})$	{zh-TW,zh,nan,hak}	1668284	{}	\N	\N
TZ	TZA	834	TZ	Tanzania	Dodoma	945087	70545865	AF	.tz	TZS	Shilling	255	#####	^(d{5})$	{sw-TZ,en,ar}	149590	{MZ,KE,CD,RW,ZM,BI,UG,MW}	\N	\N
UA	UKR	804	UP	Ukraine	Kyiv	603700	38980376	EU	.ua	UAH	Hryvnia	380	#####	^(d{5})$	{uk,ru-UA,rom,pl,hu}	690791	{PL,MD,HU,SK,BY,RO,RU}	\N	\N
UG	UGA	800	UG	Uganda	Kampala	236040	51384894	AF	.ug	UGX	Shilling	256	#####	^(d{5})$	{en-UG,lg,sw,ar}	226074	{TZ,KE,SS,CD,RW}	\N	\N
UM	UMI	581	\N	United States Minor Outlying Islands	\N	0	0	OC	.um	USD	Dollar	1	\N	\N	{en-UM}	5854968	{}	\N	{US}
US	USA	840	US	United States	Washington	9.629091e+06	341784857	NA	.us	USD	Dollar	1	#####-####	^d{5}(-d{4})?$	{en-US,es-US,haw,fr}	6252001	{CA,MX,CU}	\N	\N
UY	URY	858	UY	Uruguay	Montevideo	176220	3384688	SA	.uy	UYU	Peso	598	#####	^(d{5})$	{es-UY}	3439705	{BR,AR}	\N	\N
UZ	UZB	860	UZ	Uzbekistan	Tashkent	447400	37053428	AS	.uz	UZS	Som	998	######	^(d{6})$	{uz,ru,tg}	1512440	{TM,AF,KG,TJ,KZ}	\N	\N
VA	VAT	336	VT	Vatican	Vatican City	0.44	921	EU	.va	EUR	Euro	379	#####	^(d{5})$	{la,it,fr}	3164670	{IT}	\N	\N
VC	VCT	670	VC	Saint Vincent and the Grenadines	Kingstown	389	99924	NA	.vc	XCD	Dollar	+1-784	VC####	^(?:VC)*(d{4})$	{en-VC,fr}	3577815	{}	\N	\N
VE	VEN	862	VE	Venezuela	Caracas	912050	28516896	SA	.ve	VES	Bolivar Soberano	58	####	^(d{4})$	{es-VE}	3625428	{GY,BR,CO}	\N	\N
VG	VGB	092	VI	British Virgin Islands	Road Town	153	39732	NA	.vg	USD	Dollar	+1-284	VG####	^(?:VG)*(d{4})$	{en-VG}	3577718	{}	\N	{GB}
VI	VIR	850	VQ	U.S. Virgin Islands	Charlotte Amalie	352	103792	NA	.vi	USD	Dollar	+1-340	#####-####	^008d{2}(?:-d{4})?$	{en-VI}	4796775	{}	\N	{US}
VN	VNM	704	VM	Vietnam	Hanoi	329560	101598527	AS	.vn	VND	Dong	84	######	^(d{6})$	{vi,en,fr,zh,km}	1562822	{CN,LA,KH}	\N	\N
VU	VUT	548	NH	Vanuatu	Port Vila	12200	335169	OC	.vu	VUV	Vatu	678	\N	\N	{bi,en-VU,fr-VU}	2134431	{}	\N	\N
WF	WLF	876	WF	Wallis and Futuna	Mata Utu	274	16025	OC	.wf	XPF	Franc	681	#####	^(986d{2})$	{wls,fud,fr-WF}	4034749	{}	\N	{FR}
WS	WSM	882	WS	Samoa	Apia	2944	219306	OC	.ws	WST	Tala	685	AS 96799	AS 96799	{sm,en-WS}	4034894	{}	\N	\N
XK	XKX	0	KV	Kosovo	Pristina	10908	1576876	EU	\N	EUR	Euro	\N	#####	^(d{5})$	{sq,sr}	831053	{RS,AL,MK,ME}	\N	\N
YE	YEM	887	YM	Yemen	Sanaa	527970	41773878	AS	.ye	YER	Rial	967	\N	\N	{ar-YE}	69543	{SA,OM}	\N	\N
YT	MYT	175	MF	Mayotte	Mamoudzou	374	279471	AF	.yt	EUR	Euro	262	#####	^(d{5})$	{fr-YT}	1024031	{}	\N	{FR}
ZA	ZAF	710	SF	South Africa	Pretoria	1.219912e+06	64747319	AF	.za	ZAR	Rand	27	####	^(d{4})$	{zu,xh,af,nso,en-ZA,tn,st,ts,ss,ve,nr}	953987	{ZW,SZ,MZ,BW,NA,LS}	\N	\N
ZM	ZMB	894	ZA	Zambia	Lusaka	752614	21913874	AF	.zm	ZMW	Kwacha	260	#####	^(d{5})$	{en-ZM,bem,loz,lun,lue,ny,toi}	895949	{ZW,TZ,MZ,CD,NA,MW,AO}	\N	\N
ZW	ZWE	716	ZI	Zimbabwe	Harare	390580	16950795	AF	.zw	ZWG	Zimbabwe Gold	263	\N	\N	{en-ZW,sn,nr,nd}	878675	{ZA,MZ,BW,ZM}	\N	\N
\.

COPY geo.timezones FROM stdin;
CI	Africa/Abidjan	0	0	0
GH	Africa/Accra	0	0	0
ET	Africa/Addis_Ababa	3	3	3
DZ	Africa/Algiers	1	1	1
ER	Africa/Asmara	3	3	3
ML	Africa/Bamako	0	0	0
CF	Africa/Bangui	1	1	1
GM	Africa/Banjul	0	0	0
GW	Africa/Bissau	0	0	0
MW	Africa/Blantyre	2	2	2
CG	Africa/Brazzaville	1	1	1
BI	Africa/Bujumbura	2	2	2
EG	Africa/Cairo	2	3	2
MA	Africa/Casablanca	1	1	0
ES	Africa/Ceuta	1	2	1
GN	Africa/Conakry	0	0	0
SN	Africa/Dakar	0	0	0
TZ	Africa/Dar_es_Salaam	3	3	3
DJ	Africa/Djibouti	3	3	3
CM	Africa/Douala	1	1	1
EH	Africa/El_Aaiun	1	1	0
SL	Africa/Freetown	0	0	0
BW	Africa/Gaborone	2	2	2
ZW	Africa/Harare	2	2	2
ZA	Africa/Johannesburg	2	2	2
SS	Africa/Juba	2	2	2
UG	Africa/Kampala	3	3	3
SD	Africa/Khartoum	2	2	2
RW	Africa/Kigali	2	2	2
CD	Africa/Kinshasa	1	1	1
NG	Africa/Lagos	1	1	1
GA	Africa/Libreville	1	1	1
TG	Africa/Lome	0	0	0
AO	Africa/Luanda	1	1	1
CD	Africa/Lubumbashi	2	2	2
ZM	Africa/Lusaka	2	2	2
GQ	Africa/Malabo	1	1	1
MZ	Africa/Maputo	2	2	2
LS	Africa/Maseru	2	2	2
SZ	Africa/Mbabane	2	2	2
SO	Africa/Mogadishu	3	3	3
LR	Africa/Monrovia	0	0	0
KE	Africa/Nairobi	3	3	3
TD	Africa/Ndjamena	1	1	1
NE	Africa/Niamey	1	1	1
MR	Africa/Nouakchott	0	0	0
BF	Africa/Ouagadougou	0	0	0
BJ	Africa/Porto-Novo	1	1	1
ST	Africa/Sao_Tome	0	0	0
LY	Africa/Tripoli	2	2	2
TN	Africa/Tunis	1	1	1
NA	Africa/Windhoek	2	2	1
US	America/Adak	-10	-9	-10
US	America/Anchorage	-9	-8	-9
AI	America/Anguilla	-4	-4	-4
AG	America/Antigua	-4	-4	-4
BR	America/Araguaina	-3	-3	-3
AR	America/Argentina/Buenos_Aires	-3	-3	-3
AR	America/Argentina/Catamarca	-3	-3	-3
AR	America/Argentina/Cordoba	-3	-3	-3
AR	America/Argentina/Jujuy	-3	-3	-3
AR	America/Argentina/La_Rioja	-3	-3	-3
AR	America/Argentina/Mendoza	-3	-3	-3
AR	America/Argentina/Rio_Gallegos	-3	-3	-3
AR	America/Argentina/Salta	-3	-3	-3
AR	America/Argentina/San_Juan	-3	-3	-3
AR	America/Argentina/San_Luis	-3	-3	-3
AR	America/Argentina/Tucuman	-3	-3	-3
AR	America/Argentina/Ushuaia	-3	-3	-3
AW	America/Aruba	-4	-4	-4
PY	America/Asuncion	-3	-3	-3
CA	America/Atikokan	-5	-5	-5
BR	America/Bahia	-3	-3	-3
MX	America/Bahia_Banderas	-6	-6	-6
BB	America/Barbados	-4	-4	-4
BR	America/Belem	-3	-3	-3
BZ	America/Belize	-6	-6	-6
CA	America/Blanc-Sablon	-4	-4	-4
BR	America/Boa_Vista	-4	-4	-4
CO	America/Bogota	-5	-5	-5
US	America/Boise	-7	-6	-7
CA	America/Cambridge_Bay	-7	-6	-7
BR	America/Campo_Grande	-4	-4	-4
MX	America/Cancun	-5	-5	-5
VE	America/Caracas	-4	-4	-4
GF	America/Cayenne	-3	-3	-3
KY	America/Cayman	-5	-5	-5
US	America/Chicago	-6	-5	-6
MX	America/Chihuahua	-6	-6	-6
MX	America/Ciudad_Juarez	-7	-6	-7
CR	America/Costa_Rica	-6	-6	-6
CL	America/Coyhaique	-3	-3	-3
CA	America/Creston	-7	-7	-7
BR	America/Cuiaba	-4	-4	-4
CW	America/Curacao	-4	-4	-4
GL	America/Danmarkshavn	0	0	0
CA	America/Dawson	-7	-7	-7
CA	America/Dawson_Creek	-7	-7	-7
US	America/Denver	-7	-6	-7
US	America/Detroit	-5	-4	-5
DM	America/Dominica	-4	-4	-4
CA	America/Edmonton	-7	-6	-6
BR	America/Eirunepe	-5	-5	-5
SV	America/El_Salvador	-6	-6	-6
BR	America/Fortaleza	-3	-3	-3
CA	America/Fort_Nelson	-7	-7	-7
CA	America/Glace_Bay	-4	-3	-4
CA	America/Goose_Bay	-4	-3	-4
TC	America/Grand_Turk	-5	-4	-5
GD	America/Grenada	-4	-4	-4
GP	America/Guadeloupe	-4	-4	-4
GT	America/Guatemala	-6	-6	-6
EC	America/Guayaquil	-5	-5	-5
GY	America/Guyana	-4	-4	-4
CA	America/Halifax	-4	-3	-4
CU	America/Havana	-5	-4	-5
MX	America/Hermosillo	-7	-7	-7
US	America/Indiana/Indianapolis	-5	-4	-5
US	America/Indiana/Knox	-6	-5	-6
US	America/Indiana/Marengo	-5	-4	-5
US	America/Indiana/Petersburg	-5	-4	-5
US	America/Indiana/Tell_City	-6	-5	-6
US	America/Indiana/Vevay	-5	-4	-5
US	America/Indiana/Vincennes	-5	-4	-5
US	America/Indiana/Winamac	-5	-4	-5
CA	America/Inuvik	-7	-6	-6
CA	America/Iqaluit	-5	-4	-5
JM	America/Jamaica	-5	-5	-5
US	America/Juneau	-9	-8	-9
US	America/Kentucky/Louisville	-5	-4	-5
US	America/Kentucky/Monticello	-5	-4	-5
BQ	America/Kralendijk	-4	-4	-4
BO	America/La_Paz	-4	-4	-4
PE	America/Lima	-5	-5	-5
US	America/Los_Angeles	-8	-7	-8
SX	America/Lower_Princes	-4	-4	-4
BR	America/Maceio	-3	-3	-3
NI	America/Managua	-6	-6	-6
BR	America/Manaus	-4	-4	-4
MF	America/Marigot	-4	-4	-4
MQ	America/Martinique	-4	-4	-4
MX	America/Matamoros	-6	-5	-6
MX	America/Mazatlan	-7	-7	-7
US	America/Menominee	-6	-5	-6
MX	America/Merida	-6	-6	-6
US	America/Metlakatla	-9	-8	-9
MX	America/Mexico_City	-6	-6	-6
PM	America/Miquelon	-3	-2	-3
CA	America/Moncton	-4	-3	-4
MX	America/Monterrey	-6	-6	-6
UY	America/Montevideo	-3	-3	-3
MS	America/Montserrat	-4	-4	-4
BS	America/Nassau	-5	-4	-5
US	America/New_York	-5	-4	-5
US	America/Nome	-9	-8	-9
BR	America/Noronha	-2	-2	-2
US	America/North_Dakota/Beulah	-6	-5	-6
US	America/North_Dakota/Center	-6	-5	-6
US	America/North_Dakota/New_Salem	-6	-5	-6
GL	America/Nuuk	-2	-1	-2
MX	America/Ojinaga	-6	-5	-6
PA	America/Panama	-5	-5	-5
SR	America/Paramaribo	-3	-3	-3
US	America/Phoenix	-7	-7	-7
HT	America/Port-au-Prince	-5	-4	-5
TT	America/Port_of_Spain	-4	-4	-4
BR	America/Porto_Velho	-4	-4	-4
PR	America/Puerto_Rico	-4	-4	-4
CL	America/Punta_Arenas	-3	-3	-3
CA	America/Rankin_Inlet	-6	-5	-6
BR	America/Recife	-3	-3	-3
CA	America/Regina	-6	-6	-6
CA	America/Resolute	-6	-5	-6
BR	America/Rio_Branco	-5	-5	-5
BR	America/Santarem	-3	-3	-3
CL	America/Santiago	-3	-4	-4
DO	America/Santo_Domingo	-4	-4	-4
BR	America/Sao_Paulo	-3	-3	-3
GL	America/Scoresbysund	-2	-1	-2
US	America/Sitka	-9	-8	-9
BL	America/St_Barthelemy	-4	-4	-4
CA	America/St_Johns	-3.5	-2.5	-3.5
KN	America/St_Kitts	-4	-4	-4
LC	America/St_Lucia	-4	-4	-4
VI	America/St_Thomas	-4	-4	-4
VC	America/St_Vincent	-4	-4	-4
CA	America/Swift_Current	-6	-6	-6
HN	America/Tegucigalpa	-6	-6	-6
GL	America/Thule	-4	-3	-4
MX	America/Tijuana	-8	-7	-8
CA	America/Toronto	-5	-4	-5
VG	America/Tortola	-4	-4	-4
CA	America/Vancouver	-8	-7	-7
CA	America/Whitehorse	-7	-7	-7
CA	America/Winnipeg	-6	-5	-5
US	America/Yakutat	-9	-8	-9
AQ	Antarctica/Casey	8	8	8
AQ	Antarctica/Davis	7	7	7
AQ	Antarctica/DumontDUrville	10	10	10
AU	Antarctica/Macquarie	11	10	10
AQ	Antarctica/Mawson	5	5	5
AQ	Antarctica/McMurdo	13	12	12
AQ	Antarctica/Palmer	-3	-3	-3
AQ	Antarctica/Rothera	-3	-3	-3
AQ	Antarctica/Syowa	3	3	3
AQ	Antarctica/Troll	0	2	0
AQ	Antarctica/Vostok	5	5	5
SJ	Arctic/Longyearbyen	1	2	1
YE	Asia/Aden	3	3	3
KZ	Asia/Almaty	5	5	5
JO	Asia/Amman	3	3	3
RU	Asia/Anadyr	12	12	12
KZ	Asia/Aqtau	5	5	5
KZ	Asia/Aqtobe	5	5	5
TM	Asia/Ashgabat	5	5	5
KZ	Asia/Atyrau	5	5	5
IQ	Asia/Baghdad	3	3	3
BH	Asia/Bahrain	3	3	3
AZ	Asia/Baku	4	4	4
TH	Asia/Bangkok	7	7	7
RU	Asia/Barnaul	7	7	7
LB	Asia/Beirut	2	3	2
KG	Asia/Bishkek	6	6	6
BN	Asia/Brunei	8	8	8
RU	Asia/Chita	9	9	9
LK	Asia/Colombo	5.5	5.5	5.5
SY	Asia/Damascus	3	3	3
BD	Asia/Dhaka	6	6	6
TL	Asia/Dili	9	9	9
AE	Asia/Dubai	4	4	4
TJ	Asia/Dushanbe	5	5	5
CY	Asia/Famagusta	2	3	2
PS	Asia/Gaza	2	3	2
PS	Asia/Hebron	2	3	2
VN	Asia/Ho_Chi_Minh	7	7	7
HK	Asia/Hong_Kong	8	8	8
MN	Asia/Hovd	7	7	7
RU	Asia/Irkutsk	8	8	8
ID	Asia/Jakarta	7	7	7
ID	Asia/Jayapura	9	9	9
IL	Asia/Jerusalem	2	3	2
AF	Asia/Kabul	4.5	4.5	4.5
RU	Asia/Kamchatka	12	12	12
PK	Asia/Karachi	5	5	5
NP	Asia/Kathmandu	5.75	5.75	5.75
RU	Asia/Khandyga	9	9	9
IN	Asia/Kolkata	5.5	5.5	5.5
RU	Asia/Krasnoyarsk	7	7	7
MY	Asia/Kuala_Lumpur	8	8	8
MY	Asia/Kuching	8	8	8
KW	Asia/Kuwait	3	3	3
MO	Asia/Macau	8	8	8
RU	Asia/Magadan	11	11	11
ID	Asia/Makassar	8	8	8
PH	Asia/Manila	8	8	8
OM	Asia/Muscat	4	4	4
CY	Asia/Nicosia	2	3	2
RU	Asia/Novokuznetsk	7	7	7
RU	Asia/Novosibirsk	7	7	7
RU	Asia/Omsk	6	6	6
KZ	Asia/Oral	5	5	5
KH	Asia/Phnom_Penh	7	7	7
ID	Asia/Pontianak	7	7	7
KP	Asia/Pyongyang	9	9	9
QA	Asia/Qatar	3	3	3
KZ	Asia/Qostanay	5	5	5
KZ	Asia/Qyzylorda	5	5	5
SA	Asia/Riyadh	3	3	3
RU	Asia/Sakhalin	11	11	11
UZ	Asia/Samarkand	5	5	5
KR	Asia/Seoul	9	9	9
CN	Asia/Shanghai	8	8	8
SG	Asia/Singapore	8	8	8
RU	Asia/Srednekolymsk	11	11	11
TW	Asia/Taipei	8	8	8
UZ	Asia/Tashkent	5	5	5
GE	Asia/Tbilisi	4	4	4
IR	Asia/Tehran	3.5	3.5	3.5
BT	Asia/Thimphu	6	6	6
JP	Asia/Tokyo	9	9	9
RU	Asia/Tomsk	7	7	7
MN	Asia/Ulaanbaatar	8	8	8
CN	Asia/Urumqi	6	6	6
RU	Asia/Ust-Nera	10	10	10
LA	Asia/Vientiane	7	7	7
RU	Asia/Vladivostok	10	10	10
RU	Asia/Yakutsk	9	9	9
MM	Asia/Yangon	6.5	6.5	6.5
RU	Asia/Yekaterinburg	5	5	5
AM	Asia/Yerevan	4	4	4
PT	Atlantic/Azores	-1	0	-1
BM	Atlantic/Bermuda	-4	-3	-4
ES	Atlantic/Canary	0	1	0
CV	Atlantic/Cape_Verde	-1	-1	-1
FO	Atlantic/Faroe	0	1	0
PT	Atlantic/Madeira	0	1	0
IS	Atlantic/Reykjavik	0	0	0
GS	Atlantic/South_Georgia	-2	-2	-2
FK	Atlantic/Stanley	-3	-3	-3
SH	Atlantic/St_Helena	0	0	0
AU	Australia/Adelaide	10.5	9.5	9.5
AU	Australia/Brisbane	10	10	10
AU	Australia/Broken_Hill	10.5	9.5	9.5
AU	Australia/Darwin	9.5	9.5	9.5
AU	Australia/Eucla	8.75	8.75	8.75
AU	Australia/Hobart	11	10	10
AU	Australia/Lindeman	10	10	10
AU	Australia/Lord_Howe	11	10.5	10.5
AU	Australia/Melbourne	11	10	10
AU	Australia/Perth	8	8	8
AU	Australia/Sydney	11	10	10
NL	Europe/Amsterdam	1	2	1
AD	Europe/Andorra	1	2	1
RU	Europe/Astrakhan	4	4	4
GR	Europe/Athens	2	3	2
RS	Europe/Belgrade	1	2	1
DE	Europe/Berlin	1	2	1
SK	Europe/Bratislava	1	2	1
BE	Europe/Brussels	1	2	1
RO	Europe/Bucharest	2	3	2
HU	Europe/Budapest	1	2	1
DE	Europe/Busingen	1	2	1
MD	Europe/Chisinau	2	3	2
DK	Europe/Copenhagen	1	2	1
IE	Europe/Dublin	0	1	0
GI	Europe/Gibraltar	1	2	1
GG	Europe/Guernsey	0	1	0
FI	Europe/Helsinki	2	3	2
IM	Europe/Isle_of_Man	0	1	0
TR	Europe/Istanbul	3	3	3
JE	Europe/Jersey	0	1	0
RU	Europe/Kaliningrad	2	2	2
RU	Europe/Kirov	3	3	3
UA	Europe/Kyiv	2	3	2
PT	Europe/Lisbon	0	1	0
SI	Europe/Ljubljana	1	2	1
GB	Europe/London	0	1	0
LU	Europe/Luxembourg	1	2	1
ES	Europe/Madrid	1	2	1
MT	Europe/Malta	1	2	1
AX	Europe/Mariehamn	2	3	2
BY	Europe/Minsk	3	3	3
MC	Europe/Monaco	1	2	1
RU	Europe/Moscow	3	3	3
NO	Europe/Oslo	1	2	1
FR	Europe/Paris	1	2	1
ME	Europe/Podgorica	1	2	1
CZ	Europe/Prague	1	2	1
LV	Europe/Riga	2	3	2
IT	Europe/Rome	1	2	1
RU	Europe/Samara	4	4	4
SM	Europe/San_Marino	1	2	1
BA	Europe/Sarajevo	1	2	1
RU	Europe/Saratov	4	4	4
UA	Europe/Simferopol	3	3	3
MK	Europe/Skopje	1	2	1
BG	Europe/Sofia	2	3	2
SE	Europe/Stockholm	1	2	1
EE	Europe/Tallinn	2	3	2
AL	Europe/Tirane	1	2	1
RU	Europe/Ulyanovsk	4	4	4
LI	Europe/Vaduz	1	2	1
VA	Europe/Vatican	1	2	1
AT	Europe/Vienna	1	2	1
LT	Europe/Vilnius	2	3	2
RU	Europe/Volgograd	3	3	3
PL	Europe/Warsaw	1	2	1
HR	Europe/Zagreb	1	2	1
CH	Europe/Zurich	1	2	1
MG	Indian/Antananarivo	3	3	3
IO	Indian/Chagos	6	6	6
CX	Indian/Christmas	7	7	7
CC	Indian/Cocos	6.5	6.5	6.5
KM	Indian/Comoro	3	3	3
TF	Indian/Kerguelen	5	5	5
SC	Indian/Mahe	4	4	4
MV	Indian/Maldives	5	5	5
MU	Indian/Mauritius	4	4	4
YT	Indian/Mayotte	3	3	3
RE	Indian/Reunion	4	4	4
WS	Pacific/Apia	13	13	13
NZ	Pacific/Auckland	13	12	12
PG	Pacific/Bougainville	11	11	11
NZ	Pacific/Chatham	13.75	12.75	12.75
FM	Pacific/Chuuk	10	10	10
CL	Pacific/Easter	-5	-6	-6
VU	Pacific/Efate	11	11	11
TK	Pacific/Fakaofo	13	13	13
FJ	Pacific/Fiji	12	12	12
TV	Pacific/Funafuti	12	12	12
EC	Pacific/Galapagos	-6	-6	-6
PF	Pacific/Gambier	-9	-9	-9
SB	Pacific/Guadalcanal	11	11	11
GU	Pacific/Guam	10	10	10
US	Pacific/Honolulu	-10	-10	-10
KI	Pacific/Kanton	13	13	13
KI	Pacific/Kiritimati	14	14	14
FM	Pacific/Kosrae	11	11	11
MH	Pacific/Kwajalein	12	12	12
MH	Pacific/Majuro	12	12	12
PF	Pacific/Marquesas	-9.5	-9.5	-9.5
UM	Pacific/Midway	-11	-11	-11
NR	Pacific/Nauru	12	12	12
NU	Pacific/Niue	-11	-11	-11
NF	Pacific/Norfolk	12	11	11
NC	Pacific/Noumea	11	11	11
AS	Pacific/Pago_Pago	-11	-11	-11
PW	Pacific/Palau	9	9	9
PN	Pacific/Pitcairn	-8	-8	-8
FM	Pacific/Pohnpei	11	11	11
PG	Pacific/Port_Moresby	10	10	10
CK	Pacific/Rarotonga	-10	-10	-10
MP	Pacific/Saipan	10	10	10
PF	Pacific/Tahiti	-10	-10	-10
KI	Pacific/Tarawa	12	12	12
TO	Pacific/Tongatapu	13	13	13
UM	Pacific/Wake	12	12	12
WF	Pacific/Wallis	12	12	12
\.

COPY geo.languages (lang3, lang2, lang1, language) FROM stdin;
aar	aar	aa	Afar
aaa	\N	\N	Ghotuo
aab	\N	\N	Alumu-Tesu
aac	\N	\N	Ari
aad	\N	\N	Amal
aae	\N	\N	Arbëreshë Albanian
aaf	\N	\N	Aranadan
aag	\N	\N	Ambrak
aah	\N	\N	Abu' Arapesh
aai	\N	\N	Arifama-Miniafia
aak	\N	\N	Ankave
aal	\N	\N	Afade
aan	\N	\N	Anambé
aao	\N	\N	Algerian Saharan Arabic
aap	\N	\N	Pará Arára
aaq	\N	\N	Eastern Abnaki
aas	\N	\N	Aasáx
aat	\N	\N	Arvanitika Albanian
aau	\N	\N	Abau
aaw	\N	\N	Solong
aax	\N	\N	Mandobo Atas
aaz	\N	\N	Amarasi
abk	abk	ab	Abkhazian
aba	\N	\N	Abé
abb	\N	\N	Bankon
abbr	\N	\N	abbreviation
abc	\N	\N	Ambala Ayta
abd	\N	\N	Manide
abe	\N	\N	Western Abnaki
abf	\N	\N	Abai Sungai
abg	\N	\N	Abaga
abh	\N	\N	Tajiki Arabic
abi	\N	\N	Abidji
abj	\N	\N	Aka-Bea
abl	\N	\N	Lampung Nyo
abm	\N	\N	Abanyom
abn	\N	\N	Abua
abo	\N	\N	Abon
abp	\N	\N	Abellen Ayta
abq	\N	\N	Abaza
abr	\N	\N	Abron
abs	\N	\N	Ambonese Malay
abt	\N	\N	Ambulas
abu	\N	\N	Abure
abv	\N	\N	Baharna Arabic
abw	\N	\N	Pal
abx	\N	\N	Inabaknon
aby	\N	\N	Aneme Wake
abz	\N	\N	Abui
aca	\N	\N	Achagua
acb	\N	\N	Áncá
acd	\N	\N	Gikyode
ace	ace	\N	Achinese
acf	\N	\N	Saint Lucian Creole French
ach	ach	\N	Acoli
aci	\N	\N	Aka-Cari
ack	\N	\N	Aka-Kora
acl	\N	\N	Akar-Bale
acm	\N	\N	Mesopotamian Arabic
acn	\N	\N	Achang
acp	\N	\N	Eastern Acipa
acq	\N	\N	Ta'izzi-Adeni Arabic
acr	\N	\N	Achi
acs	\N	\N	Acroá
act	\N	\N	Achterhoeks
acu	\N	\N	Achuar-Shiwiar
acv	\N	\N	Achumawi
acw	\N	\N	Hijazi Arabic
acx	\N	\N	Omani Arabic
acy	\N	\N	Cypriot Arabic
acz	\N	\N	Acheron
ada	ada	\N	Adangme
adb	\N	\N	Adabe
add	\N	\N	Lidzonka
ade	\N	\N	Adele
adf	\N	\N	Dhofari Arabic
adg	\N	\N	Andegerebinha
adh	\N	\N	Adhola
adi	\N	\N	Adi
adj	\N	\N	Adioukrou
adl	\N	\N	Galo
adn	\N	\N	Adang
ado	\N	\N	Abu
adq	\N	\N	Adangbe
adr	\N	\N	Adonara
ads	\N	\N	Adamorobe Sign Language
adt	\N	\N	Adnyamathanha
adu	\N	\N	Aduge
adw	\N	\N	Amundava
adx	\N	\N	Amdo Tibetan
ady	ady	\N	Adyghe
adz	\N	\N	Adzera
ave	ave	ae	Avestan
aea	\N	\N	Areba
aeb	\N	\N	Tunisian Arabic
aec	\N	\N	Saidi Arabic
aed	\N	\N	Argentine Sign Language
aee	\N	\N	Northeast Pashai
aek	\N	\N	Haeke
ael	\N	\N	Ambele
aem	\N	\N	Arem
aen	\N	\N	Armenian Sign Language
aeq	\N	\N	Aer
aer	\N	\N	Eastern Arrernte
aes	\N	\N	Alsea
aeu	\N	\N	Akeu
aew	\N	\N	Ambakich
aey	\N	\N	Amele
aez	\N	\N	Aeka
afr	afr	af	Afrikaans
\N	afa	\N	Afro-Asiatic languages
afb	\N	\N	Gulf Arabic
afd	\N	\N	Andai
afe	\N	\N	Putukwam
afg	\N	\N	Afghan Sign Language
afh	afh	\N	Afrihili
afi	\N	\N	Akrukay
afk	\N	\N	Nanubae
afn	\N	\N	Defaka
afo	\N	\N	Eloyi
afp	\N	\N	Tapei
afs	\N	\N	Afro-Seminole Creole
aft	\N	\N	Afitti
afu	\N	\N	Awutu
afz	\N	\N	Obokuitai
aga	\N	\N	Aguano
agb	\N	\N	Legbo
agc	\N	\N	Agatu
agd	\N	\N	Agarabi
age	\N	\N	Angal
agf	\N	\N	Arguni
agg	\N	\N	Angor
agh	\N	\N	Ngelima
agi	\N	\N	Agariya
agj	\N	\N	Argobba
agk	\N	\N	Isarog Agta
agl	\N	\N	Fembe
agm	\N	\N	Angaataha
agn	\N	\N	Agutaynen
ago	\N	\N	Tainae
agq	\N	\N	Aghem
agr	\N	\N	Aguaruna
ags	\N	\N	Esimbi
agt	\N	\N	Central Cagayan Agta
agu	\N	\N	Aguacateco
agv	\N	\N	Remontado Dumagat
agw	\N	\N	Kahua
agx	\N	\N	Aghul
agy	\N	\N	Southern Alta
agz	\N	\N	Mt. Iriga Agta
aha	\N	\N	Ahanta
ahb	\N	\N	Axamb
ahg	\N	\N	Qimant
ahh	\N	\N	Aghu
ahi	\N	\N	Tiagbamrin Aizi
ahk	\N	\N	Akha
ahl	\N	\N	Igo
ahm	\N	\N	Mobumrin Aizi
ahn	\N	\N	Àhàn
aho	\N	\N	Ahom
ahp	\N	\N	Aproumu Aizi
ahr	\N	\N	Ahirani
ahs	\N	\N	Ashe
aht	\N	\N	Ahtena
aia	\N	\N	Arosi
aib	\N	\N	Ainu (China)
aic	\N	\N	Ainbai
aid	\N	\N	Alngith
aie	\N	\N	Amara
aif	\N	\N	Agi
aig	\N	\N	Antigua and Barbuda Creole English
aih	\N	\N	Ai-Cham
aii	\N	\N	Assyrian Neo-Aramaic
aij	\N	\N	Lishanid Noshan
aik	\N	\N	Ake
ail	\N	\N	Aimele
aim	\N	\N	Aimol
ain	ain	\N	Ainu (Japan)
aio	\N	\N	Aiton
aip	\N	\N	Burumakok
aiq	\N	\N	Aimaq
air	\N	\N	Airoran
ait	\N	\N	Arikem
aiw	\N	\N	Aari
aix	\N	\N	Aighon
aiy	\N	\N	Ali
aja	\N	\N	Aja (South Sudan)
ajg	\N	\N	Aja (Benin)
aji	\N	\N	Ajië
ajn	\N	\N	Andajin
ajp	\N	\N	South Levantine Arabic
ajt	\N	\N	Judeo-Tunisian Arabic
aju	\N	\N	Judeo-Moroccan Arabic
ajw	\N	\N	Ajawa
ajz	\N	\N	Amri Karbi
aka	aka	ak	Akan
akb	\N	\N	Batak Angkola
akc	\N	\N	Mpur
akd	\N	\N	Ukpet-Ehom
ake	\N	\N	Akawaio
akf	\N	\N	Akpa
akg	\N	\N	Anakalangu
akh	\N	\N	Angal Heneng
aki	\N	\N	Aiome
akj	\N	\N	Aka-Jeru
akk	akk	\N	Akkadian
akl	\N	\N	Aklanon
akm	\N	\N	Aka-Bo
ako	\N	\N	Akurio
akp	\N	\N	Siwu
akq	\N	\N	Ak
akr	\N	\N	Araki
aks	\N	\N	Akaselem
akt	\N	\N	Akolet
aku	\N	\N	Akum
akv	\N	\N	Akhvakh
akw	\N	\N	Akwa
akx	\N	\N	Aka-Kede
aky	\N	\N	Aka-Kol
akz	\N	\N	Alabama
ala	\N	\N	Alago
alc	\N	\N	Qawasqar
ald	\N	\N	Alladian
ale	ale	\N	Aleut
alf	\N	\N	Alege
\N	alg	\N	Algonquian languages
alh	\N	\N	Alawa
ali	\N	\N	Amaimon
alj	\N	\N	Alangan
alk	\N	\N	Alak
all	\N	\N	Allar
alm	\N	\N	Amblong
aln	\N	\N	Gheg Albanian
alo	\N	\N	Larike-Wakasihu
alp	\N	\N	Alune
alq	\N	\N	Algonquin
alr	\N	\N	Alutor
als	\N	\N	Tosk Albanian
alt	alt	\N	Southern Altai
alu	\N	\N	'Are'are
alw	\N	\N	Alaba-K’abeena
alx	\N	\N	Amol
aly	\N	\N	Alyawarr
alz	\N	\N	Alur
amh	amh	am	Amharic
ama	\N	\N	Amanayé
amb	\N	\N	Ambo
amc	\N	\N	Amahuaca
ame	\N	\N	Yanesha'
amf	\N	\N	Hamer-Banna
amg	\N	\N	Amurdak
ami	\N	\N	Amis
amj	\N	\N	Amdang
amk	\N	\N	Ambai
aml	\N	\N	War-Jaintia
amm	\N	\N	Ama (Papua New Guinea)
amn	\N	\N	Amanab
amo	\N	\N	Amo
amp	\N	\N	Alamblak
amq	\N	\N	Amahai
amr	\N	\N	Amarakaeri
ams	\N	\N	Southern Amami-Oshima
amt	\N	\N	Amto
amu	\N	\N	Guerrero Amuzgo
amv	\N	\N	Ambelau
amw	\N	\N	Western Neo-Aramaic
amx	\N	\N	Anmatyerre
amy	\N	\N	Ami
amz	\N	\N	Atampaya
arg	arg	an	Aragonese
ana	\N	\N	Andaqui
anb	\N	\N	Andoa
anc	\N	\N	Ngas
and	\N	\N	Ansus
ane	\N	\N	Xârâcùù
anf	\N	\N	Animere
ang	ang	\N	Old English (ca. 450-1100)
anh	\N	\N	Nend
ani	\N	\N	Andi
anj	\N	\N	Anor
ank	\N	\N	Goemai
anl	\N	\N	Anu-Hkongso Chin
anm	\N	\N	Anal
ann	\N	\N	Obolo
ano	\N	\N	Andoque
anp	anp	\N	Angika
anq	\N	\N	Jarawa (India)
anr	\N	\N	Andh
ans	\N	\N	Anserma
ant	\N	\N	Antakarinya
anu	\N	\N	Anuak
anv	\N	\N	Denya
anw	\N	\N	Anaang
anx	\N	\N	Andra-Hus
any	\N	\N	Anyin
anz	\N	\N	Anem
aoa	\N	\N	Angolar
aob	\N	\N	Abom
aoc	\N	\N	Pemon
aod	\N	\N	Andarum
aoe	\N	\N	Angal Enen
aof	\N	\N	Bragat
aog	\N	\N	Angoram
aoh	\N	\N	Arma
aoi	\N	\N	Anindilyakwa
aoj	\N	\N	Mufian
aok	\N	\N	Arhö
aol	\N	\N	Alor
aom	\N	\N	Ömie
aon	\N	\N	Bumbita Arapesh
aor	\N	\N	Aore
aos	\N	\N	Taikat
aot	\N	\N	Atong (India)
aou	\N	\N	A'ou
aox	\N	\N	Atorada
aoz	\N	\N	Uab Meto
\N	apa	\N	Apache languages
apb	\N	\N	Sa'a
apc	\N	\N	North Levantine Arabic
apd	\N	\N	Sudanese Arabic
ape	\N	\N	Bukiyip
apf	\N	\N	Pahanan Agta
apg	\N	\N	Ampanang
aph	\N	\N	Athpariya
api	\N	\N	Apiaká
apj	\N	\N	Jicarilla Apache
apk	\N	\N	Kiowa Apache
apl	\N	\N	Lipan Apache
apm	\N	\N	Mescalero-Chiricahua Apache
apn	\N	\N	Apinayé
apo	\N	\N	Ambul
app	\N	\N	Apma
apq	\N	\N	A-Pucikwar
apr	\N	\N	Arop-Lokep
aps	\N	\N	Arop-Sissano
apt	\N	\N	Apatani
apu	\N	\N	Apurinã
apv	\N	\N	Alapmunte
apw	\N	\N	Western Apache
apx	\N	\N	Aputai
apy	\N	\N	Apalaí
apz	\N	\N	Safeyoka
aqc	\N	\N	Archi
aqd	\N	\N	Ampari Dogon
aqg	\N	\N	Arigidi
aqm	\N	\N	Atohwaim
aqn	\N	\N	Northern Alta
aqp	\N	\N	Atakapa
aqr	\N	\N	Arhâ
aqt	\N	\N	Angaité
aqz	\N	\N	Akuntsu
ara	ara	ar	Arabic
arb	\N	\N	Standard Arabic
arc	arc	\N	Official Aramaic (700-300 BCE)
ard	\N	\N	Arabana
are	\N	\N	Western Arrarnta
arh	\N	\N	Arhuaco
ari	\N	\N	Arikara
arj	\N	\N	Arapaso
ark	\N	\N	Arikapú
arl	\N	\N	Arabela
arn	arn	\N	Mapudungun
aro	\N	\N	Araona
arp	arp	\N	Arapaho
arq	\N	\N	Algerian Arabic
arr	\N	\N	Karo (Brazil)
ars	\N	\N	Najdi Arabic
\N	art	\N	Artificial languages
aru	\N	\N	Aruá (Amazonas State)
arv	\N	\N	Arbore
arw	arw	\N	Arawak
arx	\N	\N	Aruá (Rodonia State)
ary	\N	\N	Moroccan Arabic
arz	\N	\N	Egyptian Arabic
asm	asm	as	Assamese
asa	\N	\N	Asu (Tanzania)
asb	\N	\N	Assiniboine
asc	\N	\N	Casuarina Coast Asmat
ase	\N	\N	American Sign Language
asf	\N	\N	Auslan
asg	\N	\N	Cishingini
ash	\N	\N	Abishira
asi	\N	\N	Buruwai
asj	\N	\N	Sari
ask	\N	\N	Ashkun
asl	\N	\N	Asilulu
asn	\N	\N	Xingú Asuriní
aso	\N	\N	Dano
asp	\N	\N	Algerian Sign Language
asq	\N	\N	Austrian Sign Language
asr	\N	\N	Asuri
ass	\N	\N	Ipulo
ast	ast	\N	Asturian
asu	\N	\N	Tocantins Asurini
asv	\N	\N	Asoa
asw	\N	\N	Australian Aborigines Sign Language
asx	\N	\N	Muratayak
asy	\N	\N	Yaosakor Asmat
asz	\N	\N	As
ata	\N	\N	Pele-Ata
atb	\N	\N	Zaiwa
atc	\N	\N	Atsahuaca
atd	\N	\N	Ata Manobo
ate	\N	\N	Atemble
atg	\N	\N	Ivbie North-Okpela-Arhe
\N	ath	\N	Athapascan languages
ati	\N	\N	Attié
atj	\N	\N	Atikamekw
atk	\N	\N	Ati
atl	\N	\N	Mt. Iraya Agta
atm	\N	\N	Ata
atn	\N	\N	Ashtiani
ato	\N	\N	Atong (Cameroon)
atp	\N	\N	Pudtol Atta
atq	\N	\N	Aralle-Tabulahan
atr	\N	\N	Waimiri-Atroari
ats	\N	\N	Gros Ventre
att	\N	\N	Pamplona Atta
atu	\N	\N	Reel
atv	\N	\N	Northern Altai
atw	\N	\N	Atsugewi
atx	\N	\N	Arutani
aty	\N	\N	Aneityum
atz	\N	\N	Arta
aua	\N	\N	Asumboa
aub	\N	\N	Alugu
auc	\N	\N	Waorani
aud	\N	\N	Anuta
aug	\N	\N	Aguna
auh	\N	\N	Aushi
aui	\N	\N	Anuki
auj	\N	\N	Awjilah
auk	\N	\N	Heyo
aul	\N	\N	Aulua
aum	\N	\N	Asu (Nigeria)
aun	\N	\N	Molmo One
auo	\N	\N	Auyokawa
aup	\N	\N	Makayam
auq	\N	\N	Anus
aur	\N	\N	Aruek
\N	aus	\N	Australian languages
aut	\N	\N	Austral
auu	\N	\N	Auye
auw	\N	\N	Awyi
aux	\N	\N	Aurá
auy	\N	\N	Awiyaana
auz	\N	\N	Uzbeki Arabic
ava	ava	av	Avaric
avb	\N	\N	Avau
avd	\N	\N	Alviri-Vidari
avi	\N	\N	Avikam
avk	\N	\N	Kotava
avl	\N	\N	Eastern Egyptian Bedawi Arabic
avm	\N	\N	Angkamuthi
avn	\N	\N	Avatime
avo	\N	\N	Agavotaguerra
avs	\N	\N	Aushiri
avt	\N	\N	Au
avu	\N	\N	Avokaya
avv	\N	\N	Avá-Canoeiro
awa	awa	\N	Awadhi
awb	\N	\N	Awa (Papua New Guinea)
awc	\N	\N	Cicipu
awe	\N	\N	Awetí
awg	\N	\N	Anguthimri
awh	\N	\N	Awbono
awi	\N	\N	Aekyom
awk	\N	\N	Awabakal
awm	\N	\N	Arawum
awn	\N	\N	Awngi
awo	\N	\N	Awak
awr	\N	\N	Awera
aws	\N	\N	South Awyu
awt	\N	\N	Araweté
awu	\N	\N	Central Awyu
awv	\N	\N	Jair Awyu
aww	\N	\N	Awun
awx	\N	\N	Awara
awy	\N	\N	Edera Awyu
axb	\N	\N	Abipon
axe	\N	\N	Ayerrerenge
axg	\N	\N	Mato Grosso Arára
axk	\N	\N	Yaka (Central African Republic)
axl	\N	\N	Lower Southern Aranda
axm	\N	\N	Middle Armenian
axx	\N	\N	Xârâgurè
aym	aym	ay	Aymara
aya	\N	\N	Awar
ayb	\N	\N	Ayizo Gbe
ayc	\N	\N	Southern Aymara
ayd	\N	\N	Ayabadhu
aye	\N	\N	Ayere
ayg	\N	\N	Ginyanga
ayh	\N	\N	Hadrami Arabic
ayi	\N	\N	Leyigha
ayk	\N	\N	Akuku
ayl	\N	\N	Libyan Arabic
ayn	\N	\N	Sanaani Arabic
ayo	\N	\N	Ayoreo
ayp	\N	\N	North Mesopotamian Arabic
ayq	\N	\N	Ayi (Papua New Guinea)
ayr	\N	\N	Central Aymara
ays	\N	\N	Sorsogon Ayta
ayt	\N	\N	Magbukun Ayta
ayu	\N	\N	Ayu
ayy	\N	\N	Tayabas Ayta
ayz	\N	\N	Mai Brat
aze	aze	az	Azerbaijani
aza	\N	\N	Azha
azb	\N	\N	South Azerbaijani
azd	\N	\N	Eastern Durango Nahuatl
azg	\N	\N	San Pedro Amuzgos Amuzgo
azj	\N	\N	North Azerbaijani
azm	\N	\N	Ipalapa Amuzgo
azn	\N	\N	Western Durango Nahuatl
azo	\N	\N	Awing
azt	\N	\N	Faire Atta
azz	\N	\N	Highland Puebla Nahuatl
bak	bak	ba	Bashkir
baa	\N	\N	Babatana
bab	\N	\N	Bainouk-Gunyuño
bac	\N	\N	Badui
\N	bad	\N	Banda languages
bae	\N	\N	Baré
baf	\N	\N	Nubaca
bag	\N	\N	Tuki
bah	\N	\N	Bahamas Creole English
\N	bai	\N	Bamileke languages
baj	\N	\N	Barakai
bal	bal	\N	Baluchi
ban	ban	\N	Balinese
bao	\N	\N	Waimaha
bap	\N	\N	Bantawa
bar	\N	\N	Bavarian
bas	bas	\N	Basa (Cameroon)
\N	bat	\N	Baltic languages
bau	\N	\N	Bada (Nigeria)
bav	\N	\N	Vengo
baw	\N	\N	Bambili-Bambui
bax	\N	\N	Bamun
bay	\N	\N	Batuley
bba	\N	\N	Baatonum
bbb	\N	\N	Barai
bbc	\N	\N	Batak Toba
bbd	\N	\N	Bau
bbe	\N	\N	Bangba
bbf	\N	\N	Baibai
bbg	\N	\N	Barama
bbh	\N	\N	Bugan
bbi	\N	\N	Barombi
bbj	\N	\N	Ghomálá'
bbk	\N	\N	Babanki
bbl	\N	\N	Bats
bbm	\N	\N	Babango
bbn	\N	\N	Uneapa
bbo	\N	\N	Northern Bobo Madaré
bbp	\N	\N	West Central Banda
bbq	\N	\N	Bamali
bbr	\N	\N	Girawa
bbs	\N	\N	Bakpinka
bbt	\N	\N	Mburku
bbu	\N	\N	Kulung (Nigeria)
bbv	\N	\N	Karnai
bbw	\N	\N	Baba
bbx	\N	\N	Bubia
bby	\N	\N	Befang
bbz	\N	\N	Babalia Creole Arabic
bca	\N	\N	Central Bai
bcb	\N	\N	Bainouk-Samik
bcc	\N	\N	Southern Balochi
bcd	\N	\N	North Babar
bce	\N	\N	Bamenyam
bcf	\N	\N	Bamu
bcg	\N	\N	Baga Pokur
bch	\N	\N	Bariai
bci	\N	\N	Baoulé
bcj	\N	\N	Bardi
bck	\N	\N	Bunuba
bcl	\N	\N	Central Bikol
bcm	\N	\N	Bannoni
bcn	\N	\N	Bali (Nigeria)
bco	\N	\N	Kaluli
bcp	\N	\N	Bali (Democratic Republic of Congo)
bcq	\N	\N	Bench
bcr	\N	\N	Babine
bcs	\N	\N	Kohumono
bct	\N	\N	Bendi
bcu	\N	\N	Awad Bing
bcv	\N	\N	Shoo-Minda-Nye
bcw	\N	\N	Bana
bcy	\N	\N	Bacama
bcz	\N	\N	Bainouk-Gunyaamolo
bda	\N	\N	Bayot
bdb	\N	\N	Basap
bdc	\N	\N	Emberá-Baudó
bdd	\N	\N	Bunama
bde	\N	\N	Bade
bdf	\N	\N	Biage
bdg	\N	\N	Bonggi
bdh	\N	\N	Baka (South Sudan)
bdi	\N	\N	Burun
bdj	\N	\N	Bai (South Sudan)
bdk	\N	\N	Budukh
bdl	\N	\N	Indonesian Bajau
bdm	\N	\N	Buduma
bdn	\N	\N	Baldemu
bdo	\N	\N	Morom
bdp	\N	\N	Bende
bdq	\N	\N	Bahnar
bdr	\N	\N	West Coast Bajau
bds	\N	\N	Burunge
bdt	\N	\N	Bokoto
bdu	\N	\N	Oroko
bdv	\N	\N	Bodo Parja
bdw	\N	\N	Baham
bdx	\N	\N	Budong-Budong
bdy	\N	\N	Bandjalang
bdz	\N	\N	Badeshi
bel	bel	be	Belarusian
bea	\N	\N	Beaver
beb	\N	\N	Bebele
bec	\N	\N	Iceve-Maci
bed	\N	\N	Bedoanas
bee	\N	\N	Byangsi
bef	\N	\N	Benabena
beg	\N	\N	Belait
beh	\N	\N	Biali
bei	\N	\N	Bekati'
bej	bej	\N	Beja
bek	\N	\N	Bebeli
bem	bem	\N	Bemba (Zambia)
beo	\N	\N	Beami
bep	\N	\N	Besoa
beq	\N	\N	Beembe
\N	ber	\N	Berber languages
bes	\N	\N	Besme
bet	\N	\N	Guiberoua Béte
beu	\N	\N	Blagar
bev	\N	\N	Daloa Bété
bew	\N	\N	Betawi
bex	\N	\N	Jur Modo
bey	\N	\N	Beli (Papua New Guinea)
bez	\N	\N	Bena (Tanzania)
bfa	\N	\N	Bari
bfb	\N	\N	Pauri Bareli
bfc	\N	\N	Panyi Bai
bfd	\N	\N	Bafut
bfe	\N	\N	Betaf
bff	\N	\N	Bofi
bfg	\N	\N	Busang Kayan
bfh	\N	\N	Blafe
bfi	\N	\N	British Sign Language
bfj	\N	\N	Bafanji
bfk	\N	\N	Ban Khor Sign Language
bfl	\N	\N	Banda-Ndélé
bfm	\N	\N	Mmen
bfn	\N	\N	Bunak
bfo	\N	\N	Malba Birifor
bfp	\N	\N	Beba
bfq	\N	\N	Badaga
bfr	\N	\N	Bazigar
bfs	\N	\N	Southern Bai
bft	\N	\N	Balti
bfu	\N	\N	Gahri
bfw	\N	\N	Bondo
bfx	\N	\N	Bantayanon
bfy	\N	\N	Bagheli
bfz	\N	\N	Mahasu Pahari
bul	bul	bg	Bulgarian
bga	\N	\N	Gwamhi-Wuri
bgb	\N	\N	Bobongko
bgc	\N	\N	Haryanvi
bgd	\N	\N	Rathwi Bareli
bge	\N	\N	Bauria
bgf	\N	\N	Bangandu
bgg	\N	\N	Bugun
bgi	\N	\N	Giangan
bgj	\N	\N	Bangolan
bgk	\N	\N	Bit
bgl	\N	\N	Bo (Laos)
bgn	\N	\N	Western Balochi
bgo	\N	\N	Baga Koga
bgp	\N	\N	Eastern Balochi
bgq	\N	\N	Bagri
bgr	\N	\N	Bawm Chin
bgs	\N	\N	Tagabawa
bgt	\N	\N	Bughotu
bgu	\N	\N	Mbongno
bgv	\N	\N	Warkay-Bipim
bgw	\N	\N	Bhatri
bgx	\N	\N	Balkan Gagauz Turkish
bgy	\N	\N	Benggoi
bgz	\N	\N	Banggai
\N	bih	bh	Bihari languages
bha	\N	\N	Bharia
bhb	\N	\N	Bhili
bhc	\N	\N	Biga
bhd	\N	\N	Bhadrawahi
bhe	\N	\N	Bhaya
bhf	\N	\N	Odiai
bhg	\N	\N	Binandere
bhh	\N	\N	Bukharic
bhi	\N	\N	Bhilali
bhj	\N	\N	Bahing
bhl	\N	\N	Bimin
bhm	\N	\N	Bathari
bhn	\N	\N	Bohtan Neo-Aramaic
bho	bho	\N	Bhojpuri
bhp	\N	\N	Bima
bhq	\N	\N	Tukang Besi South
bhr	\N	\N	Bara Malagasy
bhs	\N	\N	Buwal
bht	\N	\N	Bhattiyali
bhu	\N	\N	Bhunjia
bhv	\N	\N	Bahau
bhw	\N	\N	Biak
bhx	\N	\N	Bhalay
bhy	\N	\N	Bhele
bhz	\N	\N	Bada (Indonesia)
bis	bis	bi	Bislama
bia	\N	\N	Badimaya
bib	\N	\N	Bissa
bic	\N	\N	Bikaru
bid	\N	\N	Bidiyo
bie	\N	\N	Bepour
bif	\N	\N	Biafada
big	\N	\N	Biangai
bij	\N	\N	Vaghat-Ya-Bijim-Legeri
bik	bik	\N	Bikol
bil	\N	\N	Bile
bim	\N	\N	Bimoba
bin	bin	\N	Bini
bio	\N	\N	Nai
bip	\N	\N	Bila
biq	\N	\N	Bipi
bir	\N	\N	Bisorio
bit	\N	\N	Berinomo
biu	\N	\N	Biete
biv	\N	\N	Southern Birifor
biw	\N	\N	Kol (Cameroon)
bix	\N	\N	Bijori
biy	\N	\N	Birhor
biz	\N	\N	Baloi
bja	\N	\N	Budza
bjb	\N	\N	Banggarla
bjc	\N	\N	Bariji
bje	\N	\N	Biao-Jiao Mien
bjf	\N	\N	Barzani Jewish Neo-Aramaic
bjg	\N	\N	Bidyogo
bjh	\N	\N	Bahinemo
bji	\N	\N	Burji
bjj	\N	\N	Kanauji
bjk	\N	\N	Barok
bjl	\N	\N	Bulu (Papua New Guinea)
bjm	\N	\N	Bajelani
bjn	\N	\N	Banjar
bjo	\N	\N	Mid-Southern Banda
bjp	\N	\N	Fanamaket
bjr	\N	\N	Binumarien
bjs	\N	\N	Bajan
bjt	\N	\N	Balanta-Ganja
bju	\N	\N	Busuu
bjv	\N	\N	Bedjond
bjw	\N	\N	Bakwé
bjx	\N	\N	Banao Itneg
bjy	\N	\N	Bayali
bjz	\N	\N	Baruga
bka	\N	\N	Kyak
bkc	\N	\N	Baka (Cameroon)
bkd	\N	\N	Binukid
bkf	\N	\N	Beeke
bkg	\N	\N	Buraka
bkh	\N	\N	Bakoko
bki	\N	\N	Baki
bkj	\N	\N	Pande
bkk	\N	\N	Brokskat
bkl	\N	\N	Berik
bkm	\N	\N	Kom (Cameroon)
bkn	\N	\N	Bukitan
bko	\N	\N	Kwa'
bkp	\N	\N	Boko (Democratic Republic of Congo)
bkq	\N	\N	Bakairí
bkr	\N	\N	Bakumpai
bks	\N	\N	Northern Sorsoganon
bkt	\N	\N	Boloki
bku	\N	\N	Buhid
bkv	\N	\N	Bekwarra
bkw	\N	\N	Bekwel
bkx	\N	\N	Baikeno
bky	\N	\N	Bokyi
bkz	\N	\N	Bungku
bla	bla	\N	Siksika
blb	\N	\N	Bilua
blc	\N	\N	Bella Coola
bld	\N	\N	Bolango
ble	\N	\N	Balanta-Kentohe
blf	\N	\N	Buol
blg	\N	\N	Balau
blh	\N	\N	Kuwaa
bli	\N	\N	Bolia
blj	\N	\N	Bolongan
blk	\N	\N	Pa'o Karen
bll	\N	\N	Biloxi
blm	\N	\N	Beli (South Sudan)
bln	\N	\N	Southern Catanduanes Bikol
blo	\N	\N	Anii
blp	\N	\N	Blablanga
blq	\N	\N	Baluan-Pam
blr	\N	\N	Blang
bls	\N	\N	Balaesang
blt	\N	\N	Tai Dam
blv	\N	\N	Kibala
blw	\N	\N	Balangao
blx	\N	\N	Mag-Indi Ayta
bly	\N	\N	Notre
blz	\N	\N	Balantak
bam	bam	bm	Bambara
bma	\N	\N	Lame
bmb	\N	\N	Bembe
bmc	\N	\N	Biem
bmd	\N	\N	Baga Manduri
bme	\N	\N	Limassa
bmf	\N	\N	Bom-Kim
bmg	\N	\N	Bamwe
bmh	\N	\N	Kein
bmi	\N	\N	Bagirmi
bmj	\N	\N	Bote-Majhi
bmk	\N	\N	Ghayavi
bml	\N	\N	Bomboli
bmm	\N	\N	Northern Betsimisaraka Malagasy
bmn	\N	\N	Bina (Papua New Guinea)
bmo	\N	\N	Bambalang
bmp	\N	\N	Bulgebi
bmq	\N	\N	Bomu
bmr	\N	\N	Muinane
bms	\N	\N	Bilma Kanuri
bmt	\N	\N	Biao Mon
bmu	\N	\N	Somba-Siawari
bmv	\N	\N	Bum
bmw	\N	\N	Bomwali
bmx	\N	\N	Baimak
bmz	\N	\N	Baramu
ben	ben	bn	Bengali
bna	\N	\N	Bonerate
bnb	\N	\N	Bookan
bnc	\N	\N	Bontok
bnd	\N	\N	Banda (Indonesia)
bne	\N	\N	Bintauna
bnf	\N	\N	Masiwang
bng	\N	\N	Benga
bni	\N	\N	Bangi
bnj	\N	\N	Eastern Tawbuid
bnk	\N	\N	Bierebo
bnl	\N	\N	Boon
bnm	\N	\N	Batanga
bnn	\N	\N	Bunun
bno	\N	\N	Bantoanon
bnp	\N	\N	Bola
bnq	\N	\N	Bantik
bnr	\N	\N	Butmas-Tur
bns	\N	\N	Bundeli
\N	bnt	\N	Bantu (Other)
bnu	\N	\N	Bentong
bnv	\N	\N	Bonerif
bnw	\N	\N	Bisis
bnx	\N	\N	Bangubangu
bny	\N	\N	Bintulu
bnz	\N	\N	Beezen
bod	bod / tib* 	bo	Tibetan
boa	\N	\N	Bora
bob	\N	\N	Aweer
boe	\N	\N	Mundabli
bof	\N	\N	Bolon
bog	\N	\N	Bamako Sign Language
boh	\N	\N	Boma
boi	\N	\N	Barbareño
boj	\N	\N	Anjam
bok	\N	\N	Bonjo
bol	\N	\N	Bole
bom	\N	\N	Berom
bon	\N	\N	Bine
boo	\N	\N	Tiemacèwè Bozo
bop	\N	\N	Bonkiman
boq	\N	\N	Bogaya
bor	\N	\N	Borôro
bot	\N	\N	Bongo
bou	\N	\N	Bondei
bov	\N	\N	Tuwuli
bow	\N	\N	Rema
box	\N	\N	Buamu
boy	\N	\N	Bodo (Central African Republic)
boz	\N	\N	Tiéyaxo Bozo
bpa	\N	\N	Daakaka
bpb	\N	\N	Barbacoas
bpd	\N	\N	Banda-Banda
bpg	\N	\N	Bonggo
bph	\N	\N	Botlikh
bpi	\N	\N	Bagupi
bpj	\N	\N	Binji
bpk	\N	\N	Orowe
bpl	\N	\N	Broome Pearling Lugger Pidgin
bpm	\N	\N	Biyom
bpn	\N	\N	Dzao Min
bpo	\N	\N	Anasi
bpp	\N	\N	Kaure
bpq	\N	\N	Banda Malay
bpr	\N	\N	Koronadal Blaan
bps	\N	\N	Sarangani Blaan
bpt	\N	\N	Barrow Point
bpu	\N	\N	Bongu
bpv	\N	\N	Bian Marind
bpw	\N	\N	Bo (Papua New Guinea)
bpx	\N	\N	Palya Bareli
bpy	\N	\N	Bishnupriya
bpz	\N	\N	Bilba
bqa	\N	\N	Tchumbuli
bqb	\N	\N	Bagusa
bqc	\N	\N	Boko (Benin)
bqd	\N	\N	Bung
bqf	\N	\N	Baga Kaloum
bqg	\N	\N	Bago-Kusuntu
bqh	\N	\N	Baima
bqi	\N	\N	Bakhtiari
bqj	\N	\N	Bandial
bqk	\N	\N	Banda-Mbrès
bql	\N	\N	Bilakura
bqm	\N	\N	Wumboko
bqn	\N	\N	Bulgarian Sign Language
bqo	\N	\N	Balo
bqp	\N	\N	Busa
bqq	\N	\N	Biritai
bqr	\N	\N	Burusu
bqs	\N	\N	Bosngun
bqt	\N	\N	Bamukumbit
bqu	\N	\N	Boguru
bqv	\N	\N	Koro Wachi
bqw	\N	\N	Buru (Nigeria)
bqx	\N	\N	Baangi
bqy	\N	\N	Bengkala Sign Language
bqz	\N	\N	Bakaka
bre	bre	br	Breton
bra	bra	\N	Braj
brb	\N	\N	Lave
brc	\N	\N	Berbice Creole Dutch
brd	\N	\N	Baraamu
brf	\N	\N	Bera
brg	\N	\N	Baure
brh	\N	\N	Brahui
bri	\N	\N	Mokpwe
brj	\N	\N	Bieria
brk	\N	\N	Birked
brl	\N	\N	Birwa
brm	\N	\N	Barambu
brn	\N	\N	Boruca
bro	\N	\N	Brokkat
brp	\N	\N	Barapasi
brq	\N	\N	Breri
brr	\N	\N	Birao
brs	\N	\N	Baras
brt	\N	\N	Bitare
bru	\N	\N	Eastern Bru
brv	\N	\N	Western Bru
brw	\N	\N	Bellari
brx	\N	\N	Bodo (India)
bry	\N	\N	Burui
brz	\N	\N	Bilbil
bos	bos	bs	Bosnian
bsa	\N	\N	Abinomn
bsb	\N	\N	Brunei Bisaya
bsc	\N	\N	Bassari
bse	\N	\N	Wushi
bsf	\N	\N	Bauchi
bsg	\N	\N	Bashkardi
bsh	\N	\N	Kati
bsi	\N	\N	Bassossi
bsj	\N	\N	Bangwinji
bsk	\N	\N	Burushaski
bsl	\N	\N	Basa-Gumna
bsm	\N	\N	Busami
bsn	\N	\N	Barasana-Eduria
bso	\N	\N	Buso
bsp	\N	\N	Baga Sitemu
bsq	\N	\N	Bassa
bsr	\N	\N	Bassa-Kontagora
bss	\N	\N	Akoose
bst	\N	\N	Basketo
bsu	\N	\N	Bahonsuai
bsv	\N	\N	Baga Sobané
bsw	\N	\N	Baiso
bsx	\N	\N	Yangkam
bsy	\N	\N	Sabah Bisaya
bta	\N	\N	Bata
btc	\N	\N	Bati (Cameroon)
btd	\N	\N	Batak Dairi
bte	\N	\N	Gamo-Ningi
btf	\N	\N	Birgit
btg	\N	\N	Gagnoa Bété
bth	\N	\N	Biatah Bidayuh
bti	\N	\N	Burate
btj	\N	\N	Bacanese Malay
\N	btk	\N	Batak languages
btm	\N	\N	Batak Mandailing
btn	\N	\N	Ratagnon
bto	\N	\N	Rinconada Bikol
btp	\N	\N	Budibud
btq	\N	\N	Batek
btr	\N	\N	Baetora
bts	\N	\N	Batak Simalungun
btt	\N	\N	Bete-Bendi
btu	\N	\N	Batu
btv	\N	\N	Bateri
btw	\N	\N	Butuanon
btx	\N	\N	Batak Karo
bty	\N	\N	Bobot
btz	\N	\N	Batak Alas-Kluet
bua	bua	\N	Buriat
bub	\N	\N	Bua
buc	\N	\N	Bushi
bud	\N	\N	Ntcham
bue	\N	\N	Beothuk
buf	\N	\N	Bushoong
bug	bug	\N	Buginese
buh	\N	\N	Younuo Bunu
bui	\N	\N	Bongili
buj	\N	\N	Basa-Gurmana
buk	\N	\N	Bugawac
bum	\N	\N	Bulu (Cameroon)
bun	\N	\N	Sherbro
buo	\N	\N	Terei
bup	\N	\N	Busoa
buq	\N	\N	Brem
bus	\N	\N	Bokobaru
but	\N	\N	Bungain
buu	\N	\N	Budu
buv	\N	\N	Bun
buw	\N	\N	Bubi
bux	\N	\N	Boghom
buy	\N	\N	Bullom So
buz	\N	\N	Bukwen
bva	\N	\N	Barein
bvb	\N	\N	Bube
bvc	\N	\N	Baelelea
bvd	\N	\N	Baeggu
bve	\N	\N	Berau Malay
bvf	\N	\N	Boor
bvg	\N	\N	Bonkeng
bvh	\N	\N	Bure
bvi	\N	\N	Belanda Viri
bvj	\N	\N	Baan
bvk	\N	\N	Bukat
bvl	\N	\N	Bolivian Sign Language
bvm	\N	\N	Bamunka
bvn	\N	\N	Buna
bvo	\N	\N	Bolgo
bvp	\N	\N	Bumang
bvq	\N	\N	Birri
bvr	\N	\N	Burarra
bvt	\N	\N	Bati (Indonesia)
bvu	\N	\N	Bukit Malay
bvv	\N	\N	Baniva
bvw	\N	\N	Boga
bvx	\N	\N	Dibole
bvy	\N	\N	Baybayanon
bvz	\N	\N	Bauzi
bwa	\N	\N	Bwatoo
bwb	\N	\N	Namosi-Naitasiri-Serua
bwc	\N	\N	Bwile
bwd	\N	\N	Bwaidoka
bwe	\N	\N	Bwe Karen
bwf	\N	\N	Boselewa
bwg	\N	\N	Barwe
bwh	\N	\N	Bishuo
bwi	\N	\N	Baniwa
bwj	\N	\N	Láá Láá Bwamu
bwk	\N	\N	Bauwaki
bwl	\N	\N	Bwela
bwm	\N	\N	Biwat
bwn	\N	\N	Wunai Bunu
bwo	\N	\N	Boro (Ethiopia)
bwp	\N	\N	Mandobo Bawah
bwq	\N	\N	Southern Bobo Madaré
bwr	\N	\N	Bura-Pabir
bws	\N	\N	Bomboma
bwt	\N	\N	Bafaw-Balong
bwu	\N	\N	Buli (Ghana)
bww	\N	\N	Bwa
bwx	\N	\N	Bu-Nao Bunu
bwy	\N	\N	Cwi Bwamu
bwz	\N	\N	Bwisi
bxa	\N	\N	Tairaha
bxb	\N	\N	Belanda Bor
bxc	\N	\N	Molengue
bxd	\N	\N	Pela
bxe	\N	\N	Birale
bxf	\N	\N	Bilur
bxg	\N	\N	Bangala
bxh	\N	\N	Buhutu
bxi	\N	\N	Pirlatapa
bxj	\N	\N	Bayungu
bxk	\N	\N	Bukusu
bxl	\N	\N	Jalkunan
bxm	\N	\N	Mongolia Buriat
bxn	\N	\N	Burduna
bxo	\N	\N	Barikanchi
bxp	\N	\N	Bebil
bxq	\N	\N	Beele
bxr	\N	\N	Russia Buriat
bxs	\N	\N	Busam
bxu	\N	\N	China Buriat
bxv	\N	\N	Berakou
bxw	\N	\N	Bankagooma
bxz	\N	\N	Binahari
bya	\N	\N	Batak
byb	\N	\N	Bikya
byc	\N	\N	Ubaghara
byd	\N	\N	Benyadu'
bye	\N	\N	Pouye
byf	\N	\N	Bete
byg	\N	\N	Baygo
byh	\N	\N	Bhujel
byi	\N	\N	Buyu
byj	\N	\N	Bina (Nigeria)
byk	\N	\N	Biao
byl	\N	\N	Bayono
bym	\N	\N	Bidjara
byn	byn	\N	Bilin
byo	\N	\N	Biyo
byp	\N	\N	Bumaji
byq	\N	\N	Basay
byr	\N	\N	Baruya
bys	\N	\N	Burak
byt	\N	\N	Berti
byv	\N	\N	Medumba
byw	\N	\N	Belhariya
byx	\N	\N	Qaqet
byz	\N	\N	Banaro
bza	\N	\N	Bandi
bzb	\N	\N	Andio
bzc	\N	\N	Southern Betsimisaraka Malagasy
bzd	\N	\N	Bribri
bze	\N	\N	Jenaama Bozo
bzf	\N	\N	Boikin
bzg	\N	\N	Babuza
bzh	\N	\N	Mapos Buang
bzi	\N	\N	Bisu
bzj	\N	\N	Belize Kriol English
bzk	\N	\N	Nicaragua Creole English
bzl	\N	\N	Boano (Sulawesi)
bzm	\N	\N	Bolondo
bzn	\N	\N	Boano (Maluku)
bzo	\N	\N	Bozaba
bzp	\N	\N	Kemberano
bzq	\N	\N	Buli (Indonesia)
bzr	\N	\N	Biri
bzs	\N	\N	Brazilian Sign Language
bzt	\N	\N	Brithenig
bzu	\N	\N	Burmeso
bzv	\N	\N	Naami
bzw	\N	\N	Basa (Nigeria)
bzx	\N	\N	Kɛlɛngaxo Bozo
bzy	\N	\N	Obanliku
bzz	\N	\N	Evant
cat	cat	ca	Catalan
caa	\N	\N	Chortí
cab	\N	\N	Garifuna
cac	\N	\N	Chuj
cad	cad	\N	Caddo
cae	\N	\N	Lehar
caf	\N	\N	Southern Carrier
cag	\N	\N	Nivaclé
cah	\N	\N	Cahuarano
\N	cai	\N	Central American Indian languages
caj	\N	\N	Chané
cak	\N	\N	Kaqchikel
cal	\N	\N	Carolinian
cam	\N	\N	Cemuhî
can	\N	\N	Chambri
cao	\N	\N	Chácobo
cap	\N	\N	Chipaya
caq	\N	\N	Car Nicobarese
car	car	\N	Galibi Carib
cas	\N	\N	Tsimané
\N	cau	\N	Caucasian languages
cav	\N	\N	Cavineña
caw	\N	\N	Callawalla
cax	\N	\N	Chiquitano
cay	\N	\N	Cayuga
caz	\N	\N	Canichana
cbb	\N	\N	Cabiyarí
cbc	\N	\N	Carapana
cbd	\N	\N	Carijona
cbg	\N	\N	Chimila
cbi	\N	\N	Chachi
cbj	\N	\N	Ede Cabe
cbk	\N	\N	Chavacano
cbl	\N	\N	Bualkhaw Chin
cbn	\N	\N	Nyahkur
cbo	\N	\N	Izora
cbq	\N	\N	Tsucuba
cbr	\N	\N	Cashibo-Cacataibo
cbs	\N	\N	Cashinahua
cbt	\N	\N	Chayahuita
cbu	\N	\N	Candoshi-Shapra
cbv	\N	\N	Cacua
cbw	\N	\N	Kinabalian
cby	\N	\N	Carabayo
cca	\N	\N	Cauca
ccc	\N	\N	Chamicuro
ccd	\N	\N	Cafundo Creole
cce	\N	\N	Chopi
ccg	\N	\N	Samba Daka
cch	\N	\N	Atsam
ccj	\N	\N	Kasanga
ccl	\N	\N	Cutchi-Swahili
ccm	\N	\N	Malaccan Creole Malay
cco	\N	\N	Comaltepec Chinantec
ccp	\N	\N	Chakma
ccr	\N	\N	Cacaopera
cda	\N	\N	Choni
cde	\N	\N	Chenchu
cdf	\N	\N	Chiru
cdg	\N	\N	Chamari
cdh	\N	\N	Chambeali
cdi	\N	\N	Chodri
cdj	\N	\N	Churahi
cdm	\N	\N	Chepang
cdn	\N	\N	Chaudangsi
cdo	\N	\N	Min Dong Chinese
cdr	\N	\N	Cinda-Regi-Tiyal
cds	\N	\N	Chadian Sign Language
cdy	\N	\N	Chadong
cdz	\N	\N	Koda
che	che	ce	Chechen
cea	\N	\N	Lower Chehalis
ceb	ceb	\N	Cebuano
ceg	\N	\N	Chamacoco
cek	\N	\N	Eastern Khumi Chin
\N	cel	\N	Celtic languages
cen	\N	\N	Cen
cet	\N	\N	Centúúm
cey	\N	\N	Ekai Chin
cfa	\N	\N	Dijim-Bwilim
cfd	\N	\N	Cara
cfg	\N	\N	Como Karim
cfm	\N	\N	Falam Chin
cga	\N	\N	Changriwa
cgc	\N	\N	Kagayanen
cgg	\N	\N	Chiga
cgk	\N	\N	Chocangacakha
cha	cha	ch	Chamorro
chb	chb	\N	Chibcha
chc	\N	\N	Catawba
chd	\N	\N	Highland Oaxaca Chontal
chf	\N	\N	Tabasco Chontal
chg	chg	\N	Chagatai
chh	\N	\N	Chinook
chj	\N	\N	Ojitlán Chinantec
chk	chk	\N	Chuukese
chl	\N	\N	Cahuilla
chm	chm	\N	Mari (Russia)
chn	chn	\N	Chinook jargon
cho	cho	\N	Choctaw
chp	chp	\N	Chipewyan
chq	\N	\N	Quiotepec Chinantec
chr	chr	\N	Cherokee
cht	\N	\N	Cholón
chw	\N	\N	Chuwabu
chx	\N	\N	Chantyal
chy	chy	\N	Cheyenne
chz	\N	\N	Ozumacín Chinantec
cia	\N	\N	Cia-Cia
cib	\N	\N	Ci Gbe
cic	\N	\N	Chickasaw
cid	\N	\N	Chimariko
cie	\N	\N	Cineni
cih	\N	\N	Chinali
cik	\N	\N	Chitkuli Kinnauri
cim	\N	\N	Cimbrian
cin	\N	\N	Cinta Larga
cip	\N	\N	Chiapanec
cir	\N	\N	Tiri
ciw	\N	\N	Chippewa
ciy	\N	\N	Chaima
cja	\N	\N	Western Cham
cje	\N	\N	Chru
cjh	\N	\N	Upper Chehalis
cji	\N	\N	Chamalal
cjk	\N	\N	Chokwe
cjm	\N	\N	Eastern Cham
cjn	\N	\N	Chenapian
cjo	\N	\N	Ashéninka Pajonal
cjp	\N	\N	Cabécar
cjs	\N	\N	Shor
cjv	\N	\N	Chuave
cjy	\N	\N	Jinyu Chinese
ckb	\N	\N	Central Kurdish
ckh	\N	\N	Chak
ckl	\N	\N	Cibak
ckn	\N	\N	Kaang Chin
cko	\N	\N	Anufo
ckq	\N	\N	Kajakse
ckr	\N	\N	Kairak
cks	\N	\N	Tayo
ckt	\N	\N	Chukot
cku	\N	\N	Koasati
ckv	\N	\N	Kavalan
ckx	\N	\N	Caka
cky	\N	\N	Cakfem-Mushere
ckz	\N	\N	Cakchiquel-Quiché Mixed Language
cla	\N	\N	Ron
clc	\N	\N	Chilcotin
cld	\N	\N	Chaldean Neo-Aramaic
cle	\N	\N	Lealao Chinantec
clh	\N	\N	Chilisso
cli	\N	\N	Chakali
clj	\N	\N	Laitu Chin
clk	\N	\N	Idu-Mishmi
cll	\N	\N	Chala
clm	\N	\N	Clallam
clo	\N	\N	Lowland Oaxaca Chontal
clt	\N	\N	Lautu Chin
clu	\N	\N	Caluyanun
clw	\N	\N	Chulym
cly	\N	\N	Eastern Highland Chatino
cma	\N	\N	Maa
\N	cmc	\N	Chamic languages
cme	\N	\N	Cerma
cmg	\N	\N	Classical Mongolian
cmi	\N	\N	Emberá-Chamí
cml	\N	\N	Campalagian
cmm	\N	\N	Michigamea
cmn	\N	\N	Mandarin Chinese
cmo	\N	\N	Central Mnong
cmr	\N	\N	Mro-Khimi Chin
cms	\N	\N	Messapic
cmt	\N	\N	Camtho
cna	\N	\N	Changthang
cnb	\N	\N	Chinbon Chin
cnc	\N	\N	Côông
cng	\N	\N	Northern Qiang
cnh	\N	\N	Hakha Chin
cni	\N	\N	Asháninka
cnk	\N	\N	Khumi Chin
cnl	\N	\N	Lalana Chinantec
cno	\N	\N	Con
cnr	cnr	\N	Montenegrin
cns	\N	\N	Central Asmat
cnt	\N	\N	Tepetotutla Chinantec
cnu	\N	\N	Chenoua
cnw	\N	\N	Ngawn Chin
cnx	\N	\N	Middle Cornish
cos	cos	co	Corsican
coa	\N	\N	Cocos Islands Malay
cob	\N	\N	Chicomuceltec
coc	\N	\N	Cocopa
cod	\N	\N	Cocama-Cocamilla
coe	\N	\N	Koreguaje
cof	\N	\N	Colorado
cog	\N	\N	Chong
coh	\N	\N	Chonyi-Dzihana-Kauma
coj	\N	\N	Cochimi
cok	\N	\N	Santa Teresa Cora
col	\N	\N	Columbia-Wenatchi
com	\N	\N	Comanche
con	\N	\N	Cofán
coo	\N	\N	Comox
cop	cop	\N	Coptic
coq	\N	\N	Coquille
cot	\N	\N	Caquinte
cou	\N	\N	Wamey
cov	\N	\N	Cao Miao
cow	\N	\N	Cowlitz
cox	\N	\N	Nanti
coz	\N	\N	Chochotec
cpa	\N	\N	Palantla Chinantec
cpb	\N	\N	Ucayali-Yurúa Ashéninka
cpc	\N	\N	Ajyíninka Apurucayali
\N	cpe	\N	Creoles and pidgins, English based
\N	cpf	\N	Creoles and pidgins, French-based 
cpg	\N	\N	Cappadocian Greek
cpi	\N	\N	Chinese Pidgin English
cpn	\N	\N	Cherepon
cpo	\N	\N	Kpeego
\N	cpp	\N	Creoles and pidgins, Portuguese-based 
cps	\N	\N	Capiznon
cpu	\N	\N	Pichis Ashéninka
cpx	\N	\N	Pu-Xian Chinese
cpy	\N	\N	South Ucayali Ashéninka
cqd	\N	\N	Chuanqiandian Cluster Miao
cre	cre	cr	Cree
cra	\N	\N	Chara
crb	\N	\N	Island Carib
crc	\N	\N	Lonwolwol
crd	\N	\N	Coeur d'Alene
crf	\N	\N	Caramanta
crg	\N	\N	Michif
crh	crh	\N	Crimean Tatar
cri	\N	\N	Sãotomense
crj	\N	\N	Southern East Cree
crk	\N	\N	Plains Cree
crl	\N	\N	Northern East Cree
crm	\N	\N	Moose Cree
crn	\N	\N	El Nayar Cora
cro	\N	\N	Crow
\N	crp	\N	Creoles and pidgins 
crq	\N	\N	Iyo'wujwa Chorote
crr	\N	\N	Carolina Algonquian
crs	\N	\N	Seselwa Creole French
crt	\N	\N	Iyojwa'ja Chorote
crv	\N	\N	Chaura
crw	\N	\N	Chrau
crx	\N	\N	Carrier
cry	\N	\N	Cori
crz	\N	\N	Cruzeño
ces	ces / cze* 	cs	Czech
csa	\N	\N	Chiltepec Chinantec
csb	csb	\N	Kashubian
csc	\N	\N	Catalan Sign Language
csd	\N	\N	Chiangmai Sign Language
cse	\N	\N	Czech Sign Language
csf	\N	\N	Cuba Sign Language
csg	\N	\N	Chilean Sign Language
csh	\N	\N	Asho Chin
csi	\N	\N	Coast Miwok
csj	\N	\N	Songlai Chin
csk	\N	\N	Jola-Kasa
csl	\N	\N	Chinese Sign Language
csm	\N	\N	Central Sierra Miwok
csn	\N	\N	Colombian Sign Language
cso	\N	\N	Sochiapam Chinantec
csq	\N	\N	Croatia Sign Language
csr	\N	\N	Costa Rican Sign Language
css	\N	\N	Southern Ohlone
cst	\N	\N	Northern Ohlone
csv	\N	\N	Sumtu Chin
csw	\N	\N	Swampy Cree
csy	\N	\N	Siyin Chin
csz	\N	\N	Coos
cta	\N	\N	Tataltepec Chatino
ctc	\N	\N	Chetco
ctd	\N	\N	Tedim Chin
cte	\N	\N	Tepinapa Chinantec
ctg	\N	\N	Chittagonian
cth	\N	\N	Thaiphum Chin
ctl	\N	\N	Tlacoatzintepec Chinantec
ctm	\N	\N	Chitimacha
ctn	\N	\N	Chhintange
cto	\N	\N	Emberá-Catío
ctp	\N	\N	Western Highland Chatino
cts	\N	\N	Northern Catanduanes Bikol
ctt	\N	\N	Wayanad Chetti
ctu	\N	\N	Chol
ctz	\N	\N	Zacatepec Chatino
chu	chu	cu	Church Slavic
cua	\N	\N	Cua
cub	\N	\N	Cubeo
cuc	\N	\N	Usila Chinantec
cug	\N	\N	Chungmboko
cuh	\N	\N	Chuka
cui	\N	\N	Cuiba
cuj	\N	\N	Mashco Piro
cuk	\N	\N	San Blas Kuna
cul	\N	\N	Culina
cuo	\N	\N	Cumanagoto
cup	\N	\N	Cupeño
cuq	\N	\N	Cun
cur	\N	\N	Chhulung
\N	cus	\N	Cushitic languages
cut	\N	\N	Teutila Cuicatec
cuu	\N	\N	Tai Ya
cuv	\N	\N	Cuvok
cuw	\N	\N	Chukwa
cux	\N	\N	Tepeuxila Cuicatec
cuy	\N	\N	Cuitlatec
chv	chv	cv	Chuvash
cvg	\N	\N	Chug
cvn	\N	\N	Valle Nacional Chinantec
cwa	\N	\N	Kabwa
cwb	\N	\N	Maindo
cwd	\N	\N	Woods Cree
cwe	\N	\N	Kwere
cwg	\N	\N	Chewong
cwt	\N	\N	Kuwaataay
cym	cym / wel* 	cy	Welsh
cya	\N	\N	Nopala Chatino
cyb	\N	\N	Cayubaba
cyo	\N	\N	Cuyonon
czh	\N	\N	Huizhou Chinese
czk	\N	\N	Knaanic
czn	\N	\N	Zenzontepec Chatino
czo	\N	\N	Min Zhong Chinese
czt	\N	\N	Zotung Chin
dan	dan	da	Danish
daa	\N	\N	Dangaléat
dac	\N	\N	Dambi
dad	\N	\N	Marik
dae	\N	\N	Duupa
dag	\N	\N	Dagbani
dah	\N	\N	Gwahatike
dai	\N	\N	Day
daj	\N	\N	Dar Fur Daju
dak	dak	\N	Dakota
dal	\N	\N	Dahalo
dam	\N	\N	Damakawa
dao	\N	\N	Daai Chin
daq	\N	\N	Dandami Maria
dar	dar	\N	Dargwa
das	\N	\N	Daho-Doo
dau	\N	\N	Dar Sila Daju
dav	\N	\N	Taita
daw	\N	\N	Davawenyo
dax	\N	\N	Dayi
\N	day	\N	Land Dayak languages
daz	\N	\N	Dao
dba	\N	\N	Bangime
dbb	\N	\N	Deno
dbd	\N	\N	Dadiya
dbe	\N	\N	Dabe
dbf	\N	\N	Edopi
dbg	\N	\N	Dogul Dom Dogon
dbi	\N	\N	Doka
dbj	\N	\N	Ida'an
dbl	\N	\N	Dyirbal
dbm	\N	\N	Duguri
dbn	\N	\N	Duriankere
dbo	\N	\N	Dulbu
dbp	\N	\N	Duwai
dbq	\N	\N	Daba
dbr	\N	\N	Dabarre
dbt	\N	\N	Ben Tey Dogon
dbu	\N	\N	Bondum Dom Dogon
dbv	\N	\N	Dungu
dbw	\N	\N	Bankan Tey Dogon
dby	\N	\N	Dibiyaso
dcc	\N	\N	Deccan
dcr	\N	\N	Negerhollands
dda	\N	\N	Dadi Dadi
ddd	\N	\N	Dongotono
dde	\N	\N	Doondo
ddg	\N	\N	Fataluku
ddi	\N	\N	West Goodenough
ddj	\N	\N	Jaru
ddn	\N	\N	Dendi (Benin)
ddo	\N	\N	Dido
ddr	\N	\N	Dhudhuroa
dds	\N	\N	Donno So Dogon
ddw	\N	\N	Dawera-Daweloor
deu	deu / ger* 	de	German
dec	\N	\N	Dagik
ded	\N	\N	Dedua
dee	\N	\N	Dewoin
def	\N	\N	Dezfuli
deg	\N	\N	Degema
deh	\N	\N	Dehwari
dei	\N	\N	Demisa
dek	\N	\N	Dek
del	del	\N	Delaware
dem	\N	\N	Dem
den	den	\N	Slave (Athapascan)
dep	\N	\N	Pidgin Delaware
deq	\N	\N	Dendi (Central African Republic)
der	\N	\N	Deori
des	\N	\N	Desano
dev	\N	\N	Domung
dez	\N	\N	Dengese
dga	\N	\N	Southern Dagaare
dgb	\N	\N	Bunoge Dogon
dgc	\N	\N	Casiguran Dumagat Agta
dgd	\N	\N	Dagaari Dioula
dge	\N	\N	Degenan
dgg	\N	\N	Doga
dgh	\N	\N	Dghwede
dgi	\N	\N	Northern Dagara
dgk	\N	\N	Dagba
dgl	\N	\N	Andaandi
dgn	\N	\N	Dagoman
dgo	\N	\N	Dogri (individual language)
dgr	dgr	\N	Dogrib
dgs	\N	\N	Dogoso
dgt	\N	\N	Ndra'ngith
dgu	\N	\N	Degaru
dgw	\N	\N	Daungwurrung
dgx	\N	\N	Doghoro
dgz	\N	\N	Daga
dhd	\N	\N	Dhundari
dhg	\N	\N	Dhangu-Djangu
dhi	\N	\N	Dhimal
dhl	\N	\N	Dhalandji
dhm	\N	\N	Zemba
dhn	\N	\N	Dhanki
dho	\N	\N	Dhodia
dhr	\N	\N	Dhargari
dhs	\N	\N	Dhaiso
dhu	\N	\N	Dhurga
dhv	\N	\N	Dehu
dhw	\N	\N	Dhanwar (Nepal)
dhx	\N	\N	Dhungaloo
dia	\N	\N	Dia
dib	\N	\N	South Central Dinka
dic	\N	\N	Lakota Dida
did	\N	\N	Didinga
dif	\N	\N	Dieri
dig	\N	\N	Digo
dih	\N	\N	Kumiai
dii	\N	\N	Dimbong
dij	\N	\N	Dai
dik	\N	\N	Southwestern Dinka
dil	\N	\N	Dilling
dim	\N	\N	Dime
din	din	\N	Dinka
dio	\N	\N	Dibo
dip	\N	\N	Northeastern Dinka
diq	\N	\N	Dimli (individual language)
dir	\N	\N	Dirim
dis	\N	\N	Dimasa
diu	\N	\N	Diriku
diw	\N	\N	Northwestern Dinka
dix	\N	\N	Dixon Reef
diy	\N	\N	Diuwe
diz	\N	\N	Ding
dja	\N	\N	Djadjawurrung
djb	\N	\N	Djinba
djc	\N	\N	Dar Daju Daju
djd	\N	\N	Djamindjung
dje	\N	\N	Zarma
djf	\N	\N	Djangun
dji	\N	\N	Djinang
djj	\N	\N	Djeebbana
djk	\N	\N	Eastern Maroon Creole
djm	\N	\N	Jamsay Dogon
djn	\N	\N	Jawoyn
djo	\N	\N	Jangkang
djr	\N	\N	Djambarrpuyngu
dju	\N	\N	Kapriman
djw	\N	\N	Djawi
dka	\N	\N	Dakpakha
dkk	\N	\N	Dakka
dkr	\N	\N	Kuijau
dks	\N	\N	Southeastern Dinka
dkx	\N	\N	Mazagway
dlg	\N	\N	Dolgan
dlk	\N	\N	Dahalik
dlm	\N	\N	Dalmatian
dln	\N	\N	Darlong
dma	\N	\N	Duma
dmb	\N	\N	Mombo Dogon
dmc	\N	\N	Gavak
dmd	\N	\N	Madhi Madhi
dme	\N	\N	Dugwor
dmg	\N	\N	Upper Kinabatangan
dmk	\N	\N	Domaaki
dml	\N	\N	Dameli
dmm	\N	\N	Dama
dmo	\N	\N	Kemedzung
dmr	\N	\N	East Damar
dms	\N	\N	Dampelas
dmu	\N	\N	Dubu
dmv	\N	\N	Dumpas
dmw	\N	\N	Mudburra
dmx	\N	\N	Dema
dmy	\N	\N	Demta
dna	\N	\N	Upper Grand Valley Dani
dnd	\N	\N	Daonda
dne	\N	\N	Ndendeule
dng	\N	\N	Dungan
dni	\N	\N	Lower Grand Valley Dani
dnj	\N	\N	Dan
dnk	\N	\N	Dengka
dnn	\N	\N	Dzùùngoo
dno	\N	\N	Ndrulo
dnr	\N	\N	Danaru
dnt	\N	\N	Mid Grand Valley Dani
dnu	\N	\N	Danau
dnv	\N	\N	Danu
dnw	\N	\N	Western Dani
dny	\N	\N	Dení
doa	\N	\N	Dom
dob	\N	\N	Dobu
doc	\N	\N	Northern Dong
doe	\N	\N	Doe
dof	\N	\N	Domu
doh	\N	\N	Dong
doi	doi	\N	Dogri (macrolanguage)
dok	\N	\N	Dondo
dol	\N	\N	Doso
don	\N	\N	Toura (Papua New Guinea)
doo	\N	\N	Dongo
dop	\N	\N	Lukpa
doq	\N	\N	Dominican Sign Language
dor	\N	\N	Dori'o
dos	\N	\N	Dogosé
dot	\N	\N	Dass
dov	\N	\N	Dombe
dow	\N	\N	Doyayo
dox	\N	\N	Bussa
doy	\N	\N	Dompo
doz	\N	\N	Dorze
dpp	\N	\N	Papar
\N	dra	\N	Dravidian languages
drb	\N	\N	Dair
drc	\N	\N	Minderico
drd	\N	\N	Darmiya
dre	\N	\N	Dolpo
drg	\N	\N	Rungus
dri	\N	\N	C'Lela
drl	\N	\N	Paakantyi
drn	\N	\N	West Damar
dro	\N	\N	Daro-Matu Melanau
drq	\N	\N	Dura
drr	\N	\N	Dororo
drs	\N	\N	Gedeo
drt	\N	\N	Drents
dru	\N	\N	Rukai
dry	\N	\N	Darai
dsb	dsb	\N	Lower Sorbian
dse	\N	\N	Dutch Sign Language
dsh	\N	\N	Daasanach
dsi	\N	\N	Disa
dsl	\N	\N	Danish Sign Language
dsn	\N	\N	Dusner
dso	\N	\N	Desiya
dsq	\N	\N	Tadaksahak
dta	\N	\N	Daur
dtb	\N	\N	Labuk-Kinabatangan Kadazan
dtd	\N	\N	Ditidaht
dth	\N	\N	Adithinngithigh
dti	\N	\N	Ana Tinga Dogon
dtk	\N	\N	Tene Kan Dogon
dtm	\N	\N	Tomo Kan Dogon
dtn	\N	\N	Daatsʼíin
dto	\N	\N	Tommo So Dogon
dtp	\N	\N	Kadazan Dusun
dtr	\N	\N	Lotud
dts	\N	\N	Toro So Dogon
dtt	\N	\N	Toro Tegu Dogon
dtu	\N	\N	Tebul Ure Dogon
dty	\N	\N	Dotyali
dua	dua	\N	Duala
dub	\N	\N	Dubli
duc	\N	\N	Duna
due	\N	\N	Umiray Dumaget Agta
duf	\N	\N	Dumbea
dug	\N	\N	Duruma
duh	\N	\N	Dungra Bhil
dui	\N	\N	Dumun
duk	\N	\N	Uyajitaya
dul	\N	\N	Alabat Island Agta
dum	dum	\N	Middle Dutch (ca. 1050-1350)
dun	\N	\N	Dusun Deyah
duo	\N	\N	Dupaninan Agta
dup	\N	\N	Duano
duq	\N	\N	Dusun Malang
dur	\N	\N	Dii
dus	\N	\N	Dumi
duu	\N	\N	Drung
duv	\N	\N	Duvle
duw	\N	\N	Dusun Witu
dux	\N	\N	Duungooma
duy	\N	\N	Dicamay Agta
duz	\N	\N	Duli-Gey
div	div	dv	Dhivehi
dva	\N	\N	Duau
dwa	\N	\N	Diri
dwr	\N	\N	Dawro
dws	\N	\N	Dutton World Speedwords
dwu	\N	\N	Dhuwal
dww	\N	\N	Dawawa
dwy	\N	\N	Dhuwaya
dwz	\N	\N	Dewas Rai
dya	\N	\N	Dyan
dyb	\N	\N	Dyaberdyaber
dyd	\N	\N	Dyugun
dyg	\N	\N	Villa Viciosa Agta
dyi	\N	\N	Djimini Senoufo
dym	\N	\N	Yanda Dom Dogon
dyn	\N	\N	Dyangadi
dyo	\N	\N	Jola-Fonyi
dyu	dyu	\N	Dyula
dyy	\N	\N	Djabugay
dzo	dzo	dz	Dzongkha
dza	\N	\N	Tunzu
dze	\N	\N	Djiwarli
dzg	\N	\N	Dazaga
dzl	\N	\N	Dzalakha
dzn	\N	\N	Dzando
eaa	\N	\N	Karenggapa
ebg	\N	\N	Ebughu
ebk	\N	\N	Eastern Bontok
ebo	\N	\N	Teke-Ebo
ebr	\N	\N	Ebrié
ebu	\N	\N	Embu
ecr	\N	\N	Eteocretan
ecs	\N	\N	Ecuadorian Sign Language
ecy	\N	\N	Eteocypriot
ewe	ewe	ee	Ewe
eee	\N	\N	E
efa	\N	\N	Efai
efe	\N	\N	Efe
efi	efi	\N	Efik
ega	\N	\N	Ega
egl	\N	\N	Emilian
ego	\N	\N	Eggon
egy	egy	\N	Egyptian (Ancient)
ehu	\N	\N	Ehueun
eip	\N	\N	Eipomek
eit	\N	\N	Eitiep
eiv	\N	\N	Askopan
eja	\N	\N	Ejamat
eka	eka	\N	Ekajuk
ekc	\N	\N	Eastern Karnic
eke	\N	\N	Ekit
ekg	\N	\N	Ekari
eki	\N	\N	Eki
ekk	\N	\N	Standard Estonian
ekl	\N	\N	Kol (Bangladesh)
ekm	\N	\N	Elip
eko	\N	\N	Koti
ekp	\N	\N	Ekpeye
ekr	\N	\N	Yace
eky	\N	\N	Eastern Kayah
ell	ell / gre* 	el	Modern Greek (1453-)
ele	\N	\N	Elepi
elh	\N	\N	El Hugeirat
eli	\N	\N	Nding
elk	\N	\N	Elkei
elm	\N	\N	Eleme
elo	\N	\N	El Molo
elu	\N	\N	Elu
elx	elx	\N	Elamite
ema	\N	\N	Emai-Iuleha-Ora
emb	\N	\N	Embaloh
eme	\N	\N	Emerillon
emg	\N	\N	Eastern Meohang
emi	\N	\N	Mussau-Emira
emk	\N	\N	Eastern Maninkakan
emm	\N	\N	Mamulique
emn	\N	\N	Eman
emp	\N	\N	Northern Emberá
ems	\N	\N	Pacific Gulf Yupik
emu	\N	\N	Eastern Muria
emw	\N	\N	Emplawas
emx	\N	\N	Erromintxela
emy	\N	\N	Epigraphic Mayan
eng	eng	en	English
ena	\N	\N	Apali
enb	\N	\N	Markweeta
enc	\N	\N	En
end	\N	\N	Ende
enf	\N	\N	Forest Enets
enh	\N	\N	Tundra Enets
enl	\N	\N	Enlhet
enm	enm	\N	Middle English (1100-1500)
enn	\N	\N	Engenni
eno	\N	\N	Enggano
enq	\N	\N	Enga
enr	\N	\N	Emumu
enu	\N	\N	Enu
env	\N	\N	Enwan (Edu State)
enw	\N	\N	Enwan (Akwa Ibom State)
enx	\N	\N	Enxet
epo	epo	eo	Esperanto
eot	\N	\N	Beti (Côte d'Ivoire)
epi	\N	\N	Epie
era	\N	\N	Eravallan
erg	\N	\N	Sie
erh	\N	\N	Eruwa
eri	\N	\N	Ogea
erk	\N	\N	South Efate
ero	\N	\N	Horpa
err	\N	\N	Erre
ers	\N	\N	Ersu
ert	\N	\N	Eritai
erw	\N	\N	Erokwanas
spa	spa	es	Spanish
ese	\N	\N	Ese Ejja
esg	\N	\N	Aheri Gondi
esh	\N	\N	Eshtehardi
esi	\N	\N	North Alaskan Inupiatun
esk	\N	\N	Northwest Alaska Inupiatun
esl	\N	\N	Egypt Sign Language
esm	\N	\N	Esuma
esn	\N	\N	Salvadoran Sign Language
eso	\N	\N	Estonian Sign Language
esq	\N	\N	Esselen
ess	\N	\N	Central Siberian Yupik
esu	\N	\N	Central Yupik
esy	\N	\N	Eskayan
est	est	et	Estonian
etb	\N	\N	Etebi
etc	\N	\N	Etchemin
eth	\N	\N	Ethiopian Sign Language
etn	\N	\N	Eton (Vanuatu)
eto	\N	\N	Eton (Cameroon)
etr	\N	\N	Edolo
ets	\N	\N	Yekhee
ett	\N	\N	Etruscan
etu	\N	\N	Ejagham
etx	\N	\N	Eten
etz	\N	\N	Semimi
eus	eus / baq* 	eu	Basque
eve	\N	\N	Even
evh	\N	\N	Uvbie
evn	\N	\N	Evenki
ewo	ewo	\N	Ewondo
ext	\N	\N	Extremaduran
eya	\N	\N	Eyak
eyo	\N	\N	Keiyo
eza	\N	\N	Ezaa
eze	\N	\N	Uzekwe
fas	fas / per* 	fa	Persian
faa	\N	\N	Fasu
faac	\N	\N	airport code
fab	\N	\N	Fa d'Ambu
fad	\N	\N	Wagi
faf	\N	\N	Fagani
fag	\N	\N	Finongan
fah	\N	\N	Baissa Fali
fai	\N	\N	Faiwol
faj	\N	\N	Faita
fak	\N	\N	Fang (Cameroon)
fal	\N	\N	South Fali
fam	\N	\N	Fam
fan	fan	\N	Fang (Equatorial Guinea)
fap	\N	\N	Paloor
far	\N	\N	Fataleka
fat	fat	\N	Fanti
fau	\N	\N	Fayu
fax	\N	\N	Fala
fay	\N	\N	Southwestern Fars
faz	\N	\N	Northwestern Fars
fbl	\N	\N	West Albay Bikol
fcs	\N	\N	Quebec Sign Language
fer	\N	\N	Feroge
ful	ful	ff	Fulah
ffi	\N	\N	Foia Foia
ffm	\N	\N	Maasina Fulfulde
fgr	\N	\N	Fongoro
fin	fin	fi	Finnish
fia	\N	\N	Nobiin
fie	\N	\N	Fyer
fil	fil	\N	Filipino
fip	\N	\N	Fipa
fir	\N	\N	Firan
fit	\N	\N	Tornedalen Finnish
\N	fiu	\N	Finno-Ugrian languages
fiw	\N	\N	Fiwaga
fij	fij	fj	Fijian
fkk	\N	\N	Kirya-Konzəl
fkv	\N	\N	Kven Finnish
fla	\N	\N	Kalispel-Pend d'Oreille
flh	\N	\N	Foau
fli	\N	\N	Fali
fll	\N	\N	North Fali
fln	\N	\N	Flinders Island
flr	\N	\N	Fuliiru
fly	\N	\N	Flaaitaal
fmp	\N	\N	Fe'fe'
fmu	\N	\N	Far Western Muria
fnb	\N	\N	Fanbak
fng	\N	\N	Fanagalo
fni	\N	\N	Fania
fao	fao	fo	Faroese
fod	\N	\N	Foodo
foi	\N	\N	Foi
fom	\N	\N	Foma
fon	fon	\N	Fon
for	\N	\N	Fore
fos	\N	\N	Siraya
fpe	\N	\N	Fernando Po Creole English
fqs	\N	\N	Fas
fra	fra / fre* 	fr	French
fr_1793	\N	\N	French Revolution name
frc	\N	\N	Cajun French
frd	\N	\N	Fordata
frk	\N	\N	Frankish
frm	frm	\N	Middle French (ca. 1400-1600)
fro	fro	\N	Old French (842-ca. 1400)
frp	\N	\N	Arpitan
frq	\N	\N	Forak
frr	frr	\N	Northern Frisian
frs	frs	\N	Eastern Frisian
frt	\N	\N	Fortsenal
fse	\N	\N	Finnish Sign Language
fsl	\N	\N	French Sign Language
fss	\N	\N	Finland-Swedish Sign Language
fub	\N	\N	Adamawa Fulfulde
fuc	\N	\N	Pulaar
fud	\N	\N	East Futuna
fue	\N	\N	Borgu Fulfulde
fuf	\N	\N	Pular
fuh	\N	\N	Western Niger Fulfulde
fui	\N	\N	Bagirmi Fulfulde
fuj	\N	\N	Ko
fum	\N	\N	Fum
fun	\N	\N	Fulniô
fuq	\N	\N	Central-Eastern Niger Fulfulde
fur	fur	\N	Friulian
fut	\N	\N	Futuna-Aniwa
fuu	\N	\N	Furu
fuv	\N	\N	Nigerian Fulfulde
fuy	\N	\N	Fuyug
fvr	\N	\N	Fur
fwa	\N	\N	Fwâi
fwe	\N	\N	Fwe
fry	fry	fy	Western Frisian
gle	gle	ga	Irish
gaa	gaa	\N	Ga
gab	\N	\N	Gabri
gac	\N	\N	Mixed Great Andamanese
gad	\N	\N	Gaddang
gae	\N	\N	Guarequena
gaf	\N	\N	Gende
gag	\N	\N	Gagauz
gah	\N	\N	Alekano
gai	\N	\N	Borei
gaj	\N	\N	Gadsup
gak	\N	\N	Gamkonora
gal	\N	\N	Galolen
gam	\N	\N	Kandawo
gan	\N	\N	Gan Chinese
gao	\N	\N	Gants
gap	\N	\N	Gal
gaq	\N	\N	Gata'
gar	\N	\N	Galeya
gas	\N	\N	Adiwasi Garasia
gat	\N	\N	Kenati
gau	\N	\N	Mudhili Gadaba
gaw	\N	\N	Nobonob
gax	\N	\N	Borana-Arsi-Guji Oromo
gay	gay	\N	Gayo
gaz	\N	\N	West Central Oromo
gba	gba	\N	Gbaya (Central African Republic)
gbb	\N	\N	Kaytetye
gbd	\N	\N	Karajarri
gbe	\N	\N	Niksek
gbf	\N	\N	Gaikundi
gbg	\N	\N	Gbanziri
gbh	\N	\N	Defi Gbe
gbi	\N	\N	Galela
gbj	\N	\N	Bodo Gadaba
gbk	\N	\N	Gaddi
gbl	\N	\N	Gamit
gbm	\N	\N	Garhwali
gbn	\N	\N	Mo'da
gbo	\N	\N	Northern Grebo
gbp	\N	\N	Gbaya-Bossangoa
gbq	\N	\N	Gbaya-Bozoum
gbr	\N	\N	Gbagyi
gbs	\N	\N	Gbesi Gbe
gbu	\N	\N	Gagadu
gbv	\N	\N	Gbanu
gbw	\N	\N	Gabi-Gabi
gbx	\N	\N	Eastern Xwla Gbe
gby	\N	\N	Gbari
gbz	\N	\N	Zoroastrian Dari
gcc	\N	\N	Mali
gcd	\N	\N	Ganggalida
gce	\N	\N	Galice
gcf	\N	\N	Guadeloupean Creole French
gcl	\N	\N	Grenadian Creole English
gcn	\N	\N	Gaina
gcr	\N	\N	Guianese Creole French
gct	\N	\N	Colonia Tovar German
gla	gla	gd	Scottish Gaelic
gda	\N	\N	Gade Lohar
gdb	\N	\N	Pottangi Ollar Gadaba
gdc	\N	\N	Gugu Badhun
gdd	\N	\N	Gedaged
gde	\N	\N	Gude
gdf	\N	\N	Guduf-Gava
gdg	\N	\N	Ga'dang
gdh	\N	\N	Gadjerawang
gdi	\N	\N	Gundi
gdj	\N	\N	Gurdjar
gdk	\N	\N	Gadang
gdl	\N	\N	Dirasha
gdm	\N	\N	Laal
gdn	\N	\N	Umanakaina
gdo	\N	\N	Ghodoberi
gdq	\N	\N	Mehri
gdr	\N	\N	Wipi
gds	\N	\N	Ghandruk Sign Language
gdt	\N	\N	Kungardutyi
gdu	\N	\N	Gudu
gdx	\N	\N	Godwari
gea	\N	\N	Geruma
geb	\N	\N	Kire
gec	\N	\N	Gboloo Grebo
ged	\N	\N	Gade
geg	\N	\N	Gengle
geh	\N	\N	Hutterite German
gei	\N	\N	Gebe
gej	\N	\N	Gen
gek	\N	\N	Ywom
gel	\N	\N	ut-Ma'in
\N	gem	\N	Germanic languages
geq	\N	\N	Geme
ges	\N	\N	Geser-Gorom
gev	\N	\N	Eviya
gew	\N	\N	Gera
gex	\N	\N	Garre
gey	\N	\N	Enya
gez	gez	\N	Geez
gfk	\N	\N	Patpatar
gft	\N	\N	Gafat
gga	\N	\N	Gao
ggb	\N	\N	Gbii
ggd	\N	\N	Gugadj
gge	\N	\N	Gurr-goni
ggg	\N	\N	Gurgula
ggk	\N	\N	Kungarakany
ggl	\N	\N	Ganglau
ggt	\N	\N	Gitua
ggu	\N	\N	Gagu
ggw	\N	\N	Gogodala
gha	\N	\N	Ghadamès
ghc	\N	\N	Hiberno-Scottish Gaelic
ghe	\N	\N	Southern Ghale
ghh	\N	\N	Northern Ghale
ghk	\N	\N	Geko Karen
ghl	\N	\N	Ghulfan
ghn	\N	\N	Ghanongga
gho	\N	\N	Ghomara
ghr	\N	\N	Ghera
ghs	\N	\N	Guhu-Samane
ght	\N	\N	Kuke
gia	\N	\N	Kija
gib	\N	\N	Gibanawa
gic	\N	\N	Gail
gid	\N	\N	Gidar
gie	\N	\N	Gaɓogbo
gig	\N	\N	Goaria
gih	\N	\N	Githabul
gil	gil	\N	Gilbertese
gim	\N	\N	Gimi (Eastern Highlands)
gin	\N	\N	Hinukh
gip	\N	\N	Gimi (West New Britain)
giq	\N	\N	Green Gelao
gir	\N	\N	Red Gelao
gis	\N	\N	North Giziga
git	\N	\N	Gitxsan
giu	\N	\N	Mulao
giw	\N	\N	White Gelao
gix	\N	\N	Gilima
giy	\N	\N	Giyug
giz	\N	\N	South Giziga
gji	\N	\N	Geji
gjk	\N	\N	Kachi Koli
gjm	\N	\N	Gunditjmara
gjn	\N	\N	Gonja
gjr	\N	\N	Gurindji Kriol
gju	\N	\N	Gujari
gka	\N	\N	Guya
gkd	\N	\N	Magɨ (Madang Province)
gke	\N	\N	Ndai
gkn	\N	\N	Gokana
gko	\N	\N	Kok-Nar
gkp	\N	\N	Guinea Kpelle
gku	\N	\N	ǂUngkue
glg	glg	gl	Galician
glc	\N	\N	Bon Gula
gld	\N	\N	Nanai
glh	\N	\N	Northwest Pashai
gli	\N	\N	Guliguli
glj	\N	\N	Gula Iro
glk	\N	\N	Gilaki
gll	\N	\N	Garlali
glo	\N	\N	Galambu
glr	\N	\N	Glaro-Twabo
glu	\N	\N	Gula (Chad)
glw	\N	\N	Glavda
gly	\N	\N	Gule
gma	\N	\N	Gambera
gmb	\N	\N	Gula'alaa
gmd	\N	\N	Mághdì
gmg	\N	\N	Magɨyi
gmh	gmh	\N	Middle High German (ca. 1050-1500)
gml	\N	\N	Middle Low German
gmm	\N	\N	Gbaya-Mbodomo
gmn	\N	\N	Gimnime
gmu	\N	\N	Gumalu
gmv	\N	\N	Gamo
gmx	\N	\N	Magoma
gmy	\N	\N	Mycenaean Greek
gmz	\N	\N	Mgbolizhia
grn	grn	gn	Guarani
gna	\N	\N	Kaansa
gnb	\N	\N	Gangte
gnc	\N	\N	Guanche
gnd	\N	\N	Zulgo-Gemzek
gne	\N	\N	Ganang
gng	\N	\N	Ngangam
gnh	\N	\N	Lere
gni	\N	\N	Gooniyandi
gnj	\N	\N	Ngen
gnk	\N	\N	ǁGana
gnl	\N	\N	Gangulu
gnm	\N	\N	Ginuman
gnn	\N	\N	Gumatj
gno	\N	\N	Northern Gondi
gnq	\N	\N	Gana
gnr	\N	\N	Gureng Gureng
gnt	\N	\N	Guntai
gnu	\N	\N	Gnau
gnw	\N	\N	Western Bolivian Guaraní
gnz	\N	\N	Ganzi
goa	\N	\N	Guro
gob	\N	\N	Playero
goc	\N	\N	Gorakor
god	\N	\N	Godié
goe	\N	\N	Gongduk
gof	\N	\N	Gofa
gog	\N	\N	Gogo
goh	goh	\N	Old High German (ca. 750-1050)
goi	\N	\N	Gobasi
goj	\N	\N	Gowlan
gok	\N	\N	Gowli
gol	\N	\N	Gola
gom	\N	\N	Goan Konkani
gon	gon	\N	Gondi
goo	\N	\N	Gone Dau
gop	\N	\N	Yeretuar
goq	\N	\N	Gorap
gor	gor	\N	Gorontalo
gos	\N	\N	Gronings
got	got	\N	Gothic
gou	\N	\N	Gavar
gow	\N	\N	Gorowa
gox	\N	\N	Gobu
goy	\N	\N	Goundo
goz	\N	\N	Gozarkhani
gpa	\N	\N	Gupa-Abawa
gpe	\N	\N	Ghanaian Pidgin English
gpn	\N	\N	Taiap
gqa	\N	\N	Ga'anda
gqi	\N	\N	Guiqiong
gqn	\N	\N	Guana (Brazil)
gqr	\N	\N	Gor
gqu	\N	\N	Qau
gra	\N	\N	Rajput Garasia
grb	grb	\N	Grebo
grc	grc	\N	Ancient Greek (to 1453)
grd	\N	\N	Guruntum-Mbaaru
grg	\N	\N	Madi
grh	\N	\N	Gbiri-Niragu
gri	\N	\N	Ghari
grj	\N	\N	Southern Grebo
grm	\N	\N	Kota Marudu Talantang
gro	\N	\N	Groma
grq	\N	\N	Gorovu
grr	\N	\N	Taznatit
grs	\N	\N	Gresi
grt	\N	\N	Garo
gru	\N	\N	Kistane
grv	\N	\N	Central Grebo
grw	\N	\N	Gweda
grx	\N	\N	Guriaso
gry	\N	\N	Barclayville Grebo
grz	\N	\N	Guramalum
gse	\N	\N	Ghanaian Sign Language
gsg	\N	\N	German Sign Language
gsl	\N	\N	Gusilay
gsm	\N	\N	Guatemalan Sign Language
gsn	\N	\N	Nema
gso	\N	\N	Southwest Gbaya
gsp	\N	\N	Wasembo
gss	\N	\N	Greek Sign Language
gsw	gsw	\N	Swiss German
gta	\N	\N	Guató
gtu	\N	\N	Aghu-Tharnggala
guj	guj	gu	Gujarati
gua	\N	\N	Shiki
gub	\N	\N	Guajajára
guc	\N	\N	Wayuu
gud	\N	\N	Yocoboué Dida
gue	\N	\N	Gurindji
guf	\N	\N	Gupapuyngu
gug	\N	\N	Paraguayan Guaraní
guh	\N	\N	Guahibo
gui	\N	\N	Eastern Bolivian Guaraní
guk	\N	\N	Gumuz
gul	\N	\N	Sea Island Creole English
gum	\N	\N	Guambiano
gun	\N	\N	Mbyá Guaraní
guo	\N	\N	Guayabero
gup	\N	\N	Gunwinggu
guq	\N	\N	Aché
gur	\N	\N	Farefare
gus	\N	\N	Guinean Sign Language
gut	\N	\N	Maléku Jaíka
guu	\N	\N	Yanomamö
guw	\N	\N	Gun
gux	\N	\N	Gourmanchéma
guz	\N	\N	Gusii
glv	glv	gv	Manx
gva	\N	\N	Guana (Paraguay)
gvc	\N	\N	Guanano
gve	\N	\N	Duwet
gvf	\N	\N	Golin
gvj	\N	\N	Guajá
gvl	\N	\N	Gulay
gvm	\N	\N	Gurmana
gvn	\N	\N	Kuku-Yalanji
gvo	\N	\N	Gavião Do Jiparaná
gvp	\N	\N	Pará Gavião
gvr	\N	\N	Gurung
gvs	\N	\N	Gumawana
gvy	\N	\N	Guyani
gwa	\N	\N	Mbato
gwb	\N	\N	Gwa
gwc	\N	\N	Kalami
gwd	\N	\N	Gawwada
gwe	\N	\N	Gweno
gwf	\N	\N	Gowro
gwg	\N	\N	Moo
gwi	gwi	\N	Gwichʼin
gwj	\N	\N	ǀGwi
gwm	\N	\N	Awngthim
gwn	\N	\N	Gwandara
gwr	\N	\N	Gwere
gwt	\N	\N	Gawar-Bati
gwu	\N	\N	Guwamu
gww	\N	\N	Kwini
gwx	\N	\N	Gua
gxx	\N	\N	Wè Southern
gya	\N	\N	Northwest Gbaya
gyb	\N	\N	Garus
gyd	\N	\N	Kayardild
gye	\N	\N	Gyem
gyf	\N	\N	Gungabula
gyg	\N	\N	Gbayi
gyi	\N	\N	Gyele
gyl	\N	\N	Gayil
gym	\N	\N	Ngäbere
gyn	\N	\N	Guyanese Creole English
gyo	\N	\N	Gyalsumdo
gyr	\N	\N	Guarayu
gyy	\N	\N	Gunya
gza	\N	\N	Ganza
gzi	\N	\N	Gazi
gzn	\N	\N	Gane
hau	hau	ha	Hausa
haa	\N	\N	Han
hab	\N	\N	Hanoi Sign Language
hac	\N	\N	Gurani
had	\N	\N	Hatam
hae	\N	\N	Eastern Oromo
haf	\N	\N	Haiphong Sign Language
hag	\N	\N	Hanga
hah	\N	\N	Hahon
hai	hai	\N	Haida
haj	\N	\N	Hajong
hak	\N	\N	Hakka Chinese
hal	\N	\N	Halang
ham	\N	\N	Hewa
han	\N	\N	Hangaza
hao	\N	\N	Hakö
hap	\N	\N	Hupla
haq	\N	\N	Ha
har	\N	\N	Harari
has	\N	\N	Haisla
hav	\N	\N	Havu
haw	haw	\N	Hawaiian
hax	\N	\N	Southern Haida
hay	\N	\N	Haya
haz	\N	\N	Hazaragi
hba	\N	\N	Hamba
hbb	\N	\N	Huba
hbn	\N	\N	Heiban
hbo	\N	\N	Ancient Hebrew
hbu	\N	\N	Habu
hca	\N	\N	Andaman Creole Hindi
hch	\N	\N	Huichol
hdn	\N	\N	Northern Haida
hds	\N	\N	Honduras Sign Language
hdy	\N	\N	Hadiyya
heb	heb	he	Hebrew
hea	\N	\N	Northern Qiandong Miao
hed	\N	\N	Herdé
heg	\N	\N	Helong
heh	\N	\N	Hehe
hei	\N	\N	Heiltsuk
hem	\N	\N	Hemba
hgm	\N	\N	Haiǁom
hgw	\N	\N	Haigwai
hhi	\N	\N	Hoia Hoia
hhr	\N	\N	Kerak
hhy	\N	\N	Hoyahoya
hin	hin	hi	Hindi
hia	\N	\N	Lamang
hib	\N	\N	Hibito
hid	\N	\N	Hidatsa
hif	\N	\N	Fiji Hindi
hig	\N	\N	Kamwe
hih	\N	\N	Pamosu
hii	\N	\N	Hinduri
hij	\N	\N	Hijuk
hik	\N	\N	Seit-Kaitetu
hil	hil	\N	Hiligaynon
\N	him	\N	Himachali languages; Western Pahari languages
hio	\N	\N	Tsoa
hir	\N	\N	Himarimã
hit	hit	\N	Hittite
hiw	\N	\N	Hiw
hix	\N	\N	Hixkaryána
hji	\N	\N	Haji
hka	\N	\N	Kahe
hke	\N	\N	Hunde
hkk	\N	\N	Hunjara-Kaina Ke
hkn	\N	\N	Mel-Khaonh
hks	\N	\N	Hong Kong Sign Language
hla	\N	\N	Halia
hlb	\N	\N	Halbi
hld	\N	\N	Halang Doan
hle	\N	\N	Hlersu
hlt	\N	\N	Matu Chin
hlu	\N	\N	Hieroglyphic Luwian
hma	\N	\N	Southern Mashan Hmong
hmb	\N	\N	Humburi Senni Songhay
hmc	\N	\N	Central Huishui Hmong
hmd	\N	\N	Large Flowery Miao
hme	\N	\N	Eastern Huishui Hmong
hmf	\N	\N	Hmong Don
hmg	\N	\N	Southwestern Guiyang Hmong
hmh	\N	\N	Southwestern Huishui Hmong
hmi	\N	\N	Northern Huishui Hmong
hmj	\N	\N	Ge
hmk	\N	\N	Maek
hml	\N	\N	Luopohe Hmong
hmm	\N	\N	Central Mashan Hmong
hmn	hmn	\N	Hmong
hmp	\N	\N	Northern Mashan Hmong
hmq	\N	\N	Eastern Qiandong Miao
hmr	\N	\N	Hmar
hms	\N	\N	Southern Qiandong Miao
hmt	\N	\N	Hamtai
hmu	\N	\N	Hamap
hmv	\N	\N	Hmong Dô
hmw	\N	\N	Western Mashan Hmong
hmy	\N	\N	Southern Guiyang Hmong
hmz	\N	\N	Hmong Shua
hna	\N	\N	Mina (Cameroon)
hnd	\N	\N	Southern Hindko
hne	\N	\N	Chhattisgarhi
hnh	\N	\N	ǁAni
hni	\N	\N	Hani
hnj	\N	\N	Hmong Njua
hnn	\N	\N	Hanunoo
hno	\N	\N	Northern Hindko
hns	\N	\N	Caribbean Hindustani
hnu	\N	\N	Hung
hmo	hmo	ho	Hiri Motu
hoa	\N	\N	Hoava
hob	\N	\N	Mari (Madang Province)
hoc	\N	\N	Ho
hod	\N	\N	Holma
hoe	\N	\N	Horom
hoh	\N	\N	Hobyót
hoi	\N	\N	Holikachuk
hoj	\N	\N	Hadothi
hol	\N	\N	Holu
hom	\N	\N	Homa
hoo	\N	\N	Holoholo
hop	\N	\N	Hopi
hor	\N	\N	Horo
hos	\N	\N	Ho Chi Minh City Sign Language
hot	\N	\N	Hote
hov	\N	\N	Hovongan
how	\N	\N	Honi
hoy	\N	\N	Holiya
hoz	\N	\N	Hozo
hpo	\N	\N	Hpon
hps	\N	\N	Hawai'i Sign Language (HSL)
hrv	hrv	hr	Croatian
hra	\N	\N	Hrangkhol
hrc	\N	\N	Niwer Mil
hre	\N	\N	Hre
hrk	\N	\N	Haruku
hrm	\N	\N	Horned Miao
hro	\N	\N	Haroi
hrp	\N	\N	Nhirrpi
hrt	\N	\N	Hértevin
hru	\N	\N	Hruso
hrw	\N	\N	Warwar Feni
hrx	\N	\N	Hunsrik
hrz	\N	\N	Harzani
hsb	hsb	\N	Upper Sorbian
hsh	\N	\N	Hungarian Sign Language
hsl	\N	\N	Hausa Sign Language
hsn	\N	\N	Xiang Chinese
hss	\N	\N	Harsusi
hat	hat	ht	Haitian
hti	\N	\N	Hoti
hto	\N	\N	Minica Huitoto
hts	\N	\N	Hadza
htu	\N	\N	Hitu
htx	\N	\N	Middle Hittite
hun	hun	hu	Hungarian
hub	\N	\N	Huambisa
huc	\N	\N	ǂHua
hud	\N	\N	Huaulu
hue	\N	\N	San Francisco Del Mar Huave
huf	\N	\N	Humene
hug	\N	\N	Huachipaeri
huh	\N	\N	Huilliche
hui	\N	\N	Huli
huj	\N	\N	Northern Guiyang Hmong
huk	\N	\N	Hulung
hul	\N	\N	Hula
hum	\N	\N	Hungana
huo	\N	\N	Hu
hup	hup	\N	Hupa
huq	\N	\N	Tsat
hur	\N	\N	Halkomelem
hus	\N	\N	Huastec
hut	\N	\N	Humla
huu	\N	\N	Murui Huitoto
huv	\N	\N	San Mateo Del Mar Huave
huw	\N	\N	Hukumina
hux	\N	\N	Nüpode Huitoto
huy	\N	\N	Hulaulá
huz	\N	\N	Hunzib
hvc	\N	\N	Haitian Vodoun Culture Language
hve	\N	\N	San Dionisio Del Mar Huave
hvk	\N	\N	Haveke
hvn	\N	\N	Sabu
hvv	\N	\N	Santa María Del Mar Huave
hwa	\N	\N	Wané
hwc	\N	\N	Hawai'i Creole English
hwo	\N	\N	Hwana
hye	hye / arm* 	hy	Armenian
hya	\N	\N	Hya
hyw	\N	\N	Western Armenian
her	her	hz	Herero
ina	ina	ia	Interlingua (International Auxiliary Language Association)
iai	\N	\N	Iaai
ian	\N	\N	Iatmul
iar	\N	\N	Purari
iata	\N	\N	airport code
iba	iba	\N	Iban
ibb	\N	\N	Ibibio
ibd	\N	\N	Iwaidja
ibe	\N	\N	Akpes
ibg	\N	\N	Ibanag
ibh	\N	\N	Bih
ibl	\N	\N	Ibaloi
ibm	\N	\N	Agoi
ibn	\N	\N	Ibino
ibr	\N	\N	Ibuoro
ibu	\N	\N	Ibu
iby	\N	\N	Ibani
ica	\N	\N	Ede Ica
icao	\N	\N	airport code
ich	\N	\N	Etkywan
icl	\N	\N	Icelandic Sign Language
icr	\N	\N	Islander Creole English
ind	ind	id	Indonesian
ida	\N	\N	Idakho-Isukha-Tiriki
idb	\N	\N	Indo-Portuguese
idc	\N	\N	Idon
idd	\N	\N	Ede Idaca
ide	\N	\N	Idere
idi	\N	\N	Idi
idr	\N	\N	Indri
ids	\N	\N	Idesa
idt	\N	\N	Idaté
idu	\N	\N	Idoma
ile	ile	ie	Interlingue
ifa	\N	\N	Amganad Ifugao
ifb	\N	\N	Batad Ifugao
ife	\N	\N	Ifè
iff	\N	\N	Ifo
ifk	\N	\N	Tuwali Ifugao
ifm	\N	\N	Teke-Fuumu
ifu	\N	\N	Mayoyao Ifugao
ify	\N	\N	Keley-I Kallahan
ibo	ibo	ig	Igbo
igb	\N	\N	Ebira
ige	\N	\N	Igede
igg	\N	\N	Igana
igl	\N	\N	Igala
igm	\N	\N	Kanggape
ign	\N	\N	Ignaciano
igo	\N	\N	Isebe
igs	\N	\N	Interglossa
igw	\N	\N	Igwe
ihb	\N	\N	Iha Based Pidgin
ihi	\N	\N	Ihievbe
ihp	\N	\N	Iha
ihw	\N	\N	Bidhawal
iii	iii	ii	Sichuan Yi
iin	\N	\N	Thiin
ijc	\N	\N	Izon
ije	\N	\N	Biseni
ijj	\N	\N	Ede Ije
ijn	\N	\N	Kalabari
\N	ijo	\N	Ijo languages
ijs	\N	\N	Southeast Ijo
ipk	ipk	ik	Inupiaq
ike	\N	\N	Eastern Canadian Inuktitut
iki	\N	\N	Iko
ikk	\N	\N	Ika
ikl	\N	\N	Ikulu
iko	\N	\N	Olulumo-Ikom
ikp	\N	\N	Ikpeshi
ikr	\N	\N	Ikaranggal
iks	\N	\N	Inuit Sign Language
ikt	\N	\N	Inuinnaqtun
ikv	\N	\N	Iku-Gora-Ankwa
ikw	\N	\N	Ikwere
ikx	\N	\N	Ik
ikz	\N	\N	Ikizu
ila	\N	\N	Ile Ape
ilb	\N	\N	Ila
ilg	\N	\N	Garig-Ilgar
ili	\N	\N	Ili Turki
ilk	\N	\N	Ilongot
ilm	\N	\N	Iranun (Malaysia)
ilo	ilo	\N	Iloko
ilp	\N	\N	Iranun (Philippines)
ils	\N	\N	International Sign
ilu	\N	\N	Ili'uun
ilv	\N	\N	Ilue
ima	\N	\N	Mala Malasar
imi	\N	\N	Anamgura
iml	\N	\N	Miluk
imn	\N	\N	Imonda
imo	\N	\N	Imbongu
imr	\N	\N	Imroing
ims	\N	\N	Marsian
imy	\N	\N	Milyan
inb	\N	\N	Inga
\N	inc	\N	Indic languages
\N	ine	\N	Indo-European languages
ing	\N	\N	Degexit'an
inh	inh	\N	Ingush
inj	\N	\N	Jungle Inga
inl	\N	\N	Indonesian Sign Language
inm	\N	\N	Minaean
inn	\N	\N	Isinai
ino	\N	\N	Inoke-Yate
inp	\N	\N	Iñapari
ins	\N	\N	Indian Sign Language
int	\N	\N	Intha
inz	\N	\N	Ineseño
ido	ido	io	Ido
ior	\N	\N	Inor
iou	\N	\N	Tuma-Irumu
iow	\N	\N	Iowa-Oto
ipi	\N	\N	Ipili
ipo	\N	\N	Ipiko
iqu	\N	\N	Iquito
iqw	\N	\N	Ikwo
\N	ira	\N	Iranian languages
ire	\N	\N	Iresim
irh	\N	\N	Irarutu
iri	\N	\N	Rigwe
irk	\N	\N	Iraqw
irn	\N	\N	Irántxe
\N	iro	\N	Iroquoian languages
irr	\N	\N	Ir
iru	\N	\N	Irula
irx	\N	\N	Kamberau
iry	\N	\N	Iraya
isl	isl / ice* 	is	Icelandic
isa	\N	\N	Isabi
isc	\N	\N	Isconahua
isd	\N	\N	Isnag
ise	\N	\N	Italian Sign Language
isg	\N	\N	Irish Sign Language
ish	\N	\N	Esan
isi	\N	\N	Nkem-Nkum
isk	\N	\N	Ishkashimi
ism	\N	\N	Masimasi
isn	\N	\N	Isanzu
iso	\N	\N	Isoko
isr	\N	\N	Israeli Sign Language
ist	\N	\N	Istriot
isu	\N	\N	Isu (Menchum Division)
ita	ita	it	Italian
itb	\N	\N	Binongan Itneg
itd	\N	\N	Southern Tidung
ite	\N	\N	Itene
iti	\N	\N	Inlaod Itneg
itk	\N	\N	Judeo-Italian
itl	\N	\N	Itelmen
itm	\N	\N	Itu Mbon Uzo
ito	\N	\N	Itonama
itr	\N	\N	Iteri
its	\N	\N	Isekiri
itt	\N	\N	Maeng Itneg
itv	\N	\N	Itawit
itw	\N	\N	Ito
itx	\N	\N	Itik
ity	\N	\N	Moyadan Itneg
itz	\N	\N	Itzá
iku	iku	iu	Inuktitut
ium	\N	\N	Iu Mien
ivb	\N	\N	Ibatan
ivv	\N	\N	Ivatan
iwk	\N	\N	I-Wak
iwm	\N	\N	Iwam
iwo	\N	\N	Iwur
iws	\N	\N	Sepik Iwam
ixc	\N	\N	Ixcatec
ixl	\N	\N	Ixil
iya	\N	\N	Iyayu
iyo	\N	\N	Mesaka
iyx	\N	\N	Yaka (Congo)
izh	\N	\N	Ingrian
izr	\N	\N	Izere
izz	\N	\N	Izii
jpn	jpn	ja	Japanese
jaa	\N	\N	Jamamadí
jab	\N	\N	Hyam
jac	\N	\N	Popti'
jad	\N	\N	Jahanka
jae	\N	\N	Yabem
jaf	\N	\N	Jara
jah	\N	\N	Jah Hut
jaj	\N	\N	Zazao
jak	\N	\N	Jakun
jal	\N	\N	Yalahatan
jam	\N	\N	Jamaican Creole English
jan	\N	\N	Jandai
jao	\N	\N	Yanyuwa
jaq	\N	\N	Yaqay
jas	\N	\N	New Caledonian Javanese
jat	\N	\N	Jakati
jau	\N	\N	Yaur
jax	\N	\N	Jambi Malay
jay	\N	\N	Yan-nhangu
jaz	\N	\N	Jawe
jbe	\N	\N	Judeo-Berber
jbi	\N	\N	Badjiri
jbj	\N	\N	Arandai
jbk	\N	\N	Barikewa
jbn	\N	\N	Nafusi
jbo	jbo	\N	Lojban
jbr	\N	\N	Jofotek-Bromnya
jbt	\N	\N	Jabutí
jbu	\N	\N	Jukun Takum
jbw	\N	\N	Yawijibaya
jcs	\N	\N	Jamaican Country Sign Language
jct	\N	\N	Krymchak
jda	\N	\N	Jad
jdg	\N	\N	Jadgali
jdt	\N	\N	Judeo-Tat
jeb	\N	\N	Jebero
jee	\N	\N	Jerung
jeh	\N	\N	Jeh
jei	\N	\N	Yei
jek	\N	\N	Jeri Kuo
jel	\N	\N	Yelmek
jen	\N	\N	Dza
jer	\N	\N	Jere
jet	\N	\N	Manem
jeu	\N	\N	Jonkor Bourmataguil
jgb	\N	\N	Ngbee
jge	\N	\N	Judeo-Georgian
jgk	\N	\N	Gwak
jgo	\N	\N	Ngomba
jhi	\N	\N	Jehai
jhs	\N	\N	Jhankot Sign Language
jia	\N	\N	Jina
jib	\N	\N	Jibu
jic	\N	\N	Tol
jid	\N	\N	Bu
jie	\N	\N	Jilbe
jig	\N	\N	Jingulu
jih	\N	\N	sTodsde
jii	\N	\N	Jiiddu
jil	\N	\N	Jilim
jim	\N	\N	Jimi (Cameroon)
jio	\N	\N	Jiamao
jiq	\N	\N	Guanyinqiao
jit	\N	\N	Jita
jiu	\N	\N	Youle Jinuo
jiv	\N	\N	Shuar
jiy	\N	\N	Buyuan Jinuo
jje	\N	\N	Jejueo
jjr	\N	\N	Bankal
jka	\N	\N	Kaera
jkm	\N	\N	Mobwa Karen
jko	\N	\N	Kubo
jkp	\N	\N	Paku Karen
jkr	\N	\N	Koro (India)
jku	\N	\N	Labir
jle	\N	\N	Ngile
jls	\N	\N	Jamaican Sign Language
jma	\N	\N	Dima
jmb	\N	\N	Zumbun
jmc	\N	\N	Machame
jmd	\N	\N	Yamdena
jmi	\N	\N	Jimi (Nigeria)
jml	\N	\N	Jumli
jmn	\N	\N	Makuri Naga
jmr	\N	\N	Kamara
jms	\N	\N	Mashi (Nigeria)
jmw	\N	\N	Mouwase
jmx	\N	\N	Western Juxtlahuaca Mixtec
jna	\N	\N	Jangshung
jnd	\N	\N	Jandavra
jng	\N	\N	Yangman
jni	\N	\N	Janji
jnj	\N	\N	Yemsa
jnl	\N	\N	Rawat
jns	\N	\N	Jaunsari
job	\N	\N	Joba
jod	\N	\N	Wojenaka
jog	\N	\N	Jogi
jor	\N	\N	Jorá
jos	\N	\N	Jordanian Sign Language
jow	\N	\N	Jowulu
jpa	\N	\N	Jewish Palestinian Aramaic
jpr	jpr	\N	Judeo-Persian
jqr	\N	\N	Jaqaru
jra	\N	\N	Jarai
jrb	jrb	\N	Judeo-Arabic
jrr	\N	\N	Jiru
jrt	\N	\N	Jorto
jru	\N	\N	Japrería
jsl	\N	\N	Japanese Sign Language
jua	\N	\N	Júma
jub	\N	\N	Wannu
juc	\N	\N	Jurchen
jud	\N	\N	Worodougou
juh	\N	\N	Hõne
jui	\N	\N	Ngadjuri
juk	\N	\N	Wapan
jul	\N	\N	Jirel
jum	\N	\N	Jumjum
jun	\N	\N	Juang
juo	\N	\N	Jiba
jup	\N	\N	Hupdë
jur	\N	\N	Jurúna
jus	\N	\N	Jumla Sign Language
jut	\N	\N	Jutish
juu	\N	\N	Ju
juw	\N	\N	Wãpha
juy	\N	\N	Juray
jav	jav	jv	Javanese
jvd	\N	\N	Javindo
jvn	\N	\N	Caribbean Javanese
jwi	\N	\N	Jwira-Pepesa
jya	\N	\N	Jiarong
jye	\N	\N	Judeo-Yemeni Arabic
jyy	\N	\N	Jaya
kat	kat / geo* 	ka	Georgian
kaa	kaa	\N	Kara-Kalpak
kab	kab	\N	Kabyle
kac	kac	\N	Kachin
kad	\N	\N	Adara
kae	\N	\N	Ketangalan
kaf	\N	\N	Katso
kag	\N	\N	Kajaman
kah	\N	\N	Kara (Central African Republic)
kai	\N	\N	Karekare
kaj	\N	\N	Jju
kak	\N	\N	Kalanguya
kam	kam	\N	Kamba (Kenya)
kao	\N	\N	Xaasongaxango
kap	\N	\N	Bezhta
kaq	\N	\N	Capanahua
\N	kar	\N	Karen languages
kav	\N	\N	Katukína
kaw	kaw	\N	Kawi
kax	\N	\N	Kao
kay	\N	\N	Kamayurá
kba	\N	\N	Kalarko
kbb	\N	\N	Kaxuiâna
kbc	\N	\N	Kadiwéu
kbd	kbd	\N	Kabardian
kbe	\N	\N	Kanju
kbg	\N	\N	Khamba
kbh	\N	\N	Camsá
kbi	\N	\N	Kaptiau
kbj	\N	\N	Kari
kbk	\N	\N	Grass Koiari
kbl	\N	\N	Kanembu
kbm	\N	\N	Iwal
kbn	\N	\N	Kare (Central African Republic)
kbo	\N	\N	Keliko
kbp	\N	\N	Kabiyè
kbq	\N	\N	Kamano
kbr	\N	\N	Kafa
kbs	\N	\N	Kande
kbt	\N	\N	Abadi
kbu	\N	\N	Kabutra
kbv	\N	\N	Dera (Indonesia)
kbw	\N	\N	Kaiep
kbx	\N	\N	Ap Ma
kby	\N	\N	Manga Kanuri
kbz	\N	\N	Duhwa
kca	\N	\N	Khanty
kcb	\N	\N	Kawacha
kcc	\N	\N	Lubila
kcd	\N	\N	Ngkâlmpw Kanum
kce	\N	\N	Kaivi
kcf	\N	\N	Ukaan
kcg	\N	\N	Tyap
kch	\N	\N	Vono
kci	\N	\N	Kamantan
kcj	\N	\N	Kobiana
kck	\N	\N	Kalanga
kcl	\N	\N	Kela (Papua New Guinea)
kcm	\N	\N	Gula (Central African Republic)
kcn	\N	\N	Nubi
kco	\N	\N	Kinalakna
kcp	\N	\N	Kanga
kcq	\N	\N	Kamo
kcr	\N	\N	Katla
kcs	\N	\N	Koenoem
kct	\N	\N	Kaian
kcu	\N	\N	Kami (Tanzania)
kcv	\N	\N	Kete
kcw	\N	\N	Kabwari
kcx	\N	\N	Kachama-Ganjule
kcy	\N	\N	Korandje
kcz	\N	\N	Konongo
kda	\N	\N	Worimi
kdc	\N	\N	Kutu
kdd	\N	\N	Yankunytjatjara
kde	\N	\N	Makonde
kdf	\N	\N	Mamusi
kdg	\N	\N	Seba
kdh	\N	\N	Tem
kdi	\N	\N	Kumam
kdj	\N	\N	Karamojong
kdk	\N	\N	Numèè
kdl	\N	\N	Tsikimba
kdm	\N	\N	Kagoma
kdn	\N	\N	Kunda
kdp	\N	\N	Kaningdon-Nindem
kdq	\N	\N	Koch
kdr	\N	\N	Karaim
kdt	\N	\N	Kuy
kdu	\N	\N	Kadaru
kdw	\N	\N	Koneraw
kdx	\N	\N	Kam
kdy	\N	\N	Keder
kdz	\N	\N	Kwaja
kea	\N	\N	Kabuverdianu
keb	\N	\N	Kélé
kec	\N	\N	Keiga
ked	\N	\N	Kerewe
kee	\N	\N	Eastern Keres
kef	\N	\N	Kpessi
keg	\N	\N	Tese
keh	\N	\N	Keak
kei	\N	\N	Kei
kej	\N	\N	Kadar
kek	\N	\N	Kekchí
kel	\N	\N	Kela (Democratic Republic of Congo)
kem	\N	\N	Kemak
ken	\N	\N	Kenyang
keo	\N	\N	Kakwa
kep	\N	\N	Kaikadi
keq	\N	\N	Kamar
ker	\N	\N	Kera
kes	\N	\N	Kugbo
ket	\N	\N	Ket
keu	\N	\N	Akebu
kev	\N	\N	Kanikkaran
kew	\N	\N	West Kewa
kex	\N	\N	Kukna
key	\N	\N	Kupia
kez	\N	\N	Kukele
kfa	\N	\N	Kodava
kfb	\N	\N	Northwestern Kolami
kfc	\N	\N	Konda-Dora
kfd	\N	\N	Korra Koraga
kfe	\N	\N	Kota (India)
kff	\N	\N	Koya
kfg	\N	\N	Kudiya
kfh	\N	\N	Kurichiya
kfi	\N	\N	Kannada Kurumba
kfj	\N	\N	Kemiehua
kfk	\N	\N	Kinnauri
kfl	\N	\N	Kung
kfm	\N	\N	Khunsari
kfn	\N	\N	Kuk
kfo	\N	\N	Koro (Côte d'Ivoire)
kfp	\N	\N	Korwa
kfq	\N	\N	Korku
kfr	\N	\N	Kachhi
kfs	\N	\N	Bilaspuri
kft	\N	\N	Kanjari
kfu	\N	\N	Katkari
kfv	\N	\N	Kurmukar
kfw	\N	\N	Kharam Naga
kfx	\N	\N	Kullu Pahari
kfy	\N	\N	Kumaoni
kfz	\N	\N	Koromfé
kon	kon	kg	Kongo
kga	\N	\N	Koyaga
kgb	\N	\N	Kawe
kge	\N	\N	Komering
kgf	\N	\N	Kube
kgg	\N	\N	Kusunda
kgi	\N	\N	Selangor Sign Language
kgj	\N	\N	Gamale Kham
kgk	\N	\N	Kaiwá
kgl	\N	\N	Kunggari
kgm	\N	\N	Karipúna
kgn	\N	\N	Karingani
kgo	\N	\N	Krongo
kgp	\N	\N	Kaingang
kgq	\N	\N	Kamoro
kgr	\N	\N	Abun
kgs	\N	\N	Kumbainggar
kgt	\N	\N	Somyev
kgu	\N	\N	Kobol
kgv	\N	\N	Karas
kgw	\N	\N	Karon Dori
kgx	\N	\N	Kamaru
kgy	\N	\N	Kyerung
kha	kha	\N	Khasi
khb	\N	\N	Lü
khc	\N	\N	Tukang Besi North
khd	\N	\N	Bädi Kanum
khe	\N	\N	Korowai
khf	\N	\N	Khuen
khg	\N	\N	Khams Tibetan
khh	\N	\N	Kehu
\N	khi	\N	Khoisan languages
khj	\N	\N	Kuturmi
khk	\N	\N	Halh Mongolian
khl	\N	\N	Lusi
khn	\N	\N	Khandesi
kho	kho	\N	Khotanese
khp	\N	\N	Kapori
khq	\N	\N	Koyra Chiini Songhay
khr	\N	\N	Kharia
khs	\N	\N	Kasua
kht	\N	\N	Khamti
khu	\N	\N	Nkhumbi
khv	\N	\N	Khvarshi
khw	\N	\N	Khowar
khx	\N	\N	Kanu
khy	\N	\N	Kele (Democratic Republic of Congo)
khz	\N	\N	Keapara
kik	kik	ki	Kikuyu
kia	\N	\N	Kim
kib	\N	\N	Koalib
kic	\N	\N	Kickapoo
kid	\N	\N	Koshin
kie	\N	\N	Kibet
kif	\N	\N	Eastern Parbate Kham
kig	\N	\N	Kimaama
kih	\N	\N	Kilmeri
kii	\N	\N	Kitsai
kij	\N	\N	Kilivila
kil	\N	\N	Kariya
kim	\N	\N	Karagas
kio	\N	\N	Kiowa
kip	\N	\N	Sheshi Kham
kiq	\N	\N	Kosadle
kis	\N	\N	Kis
kit	\N	\N	Agob
kiu	\N	\N	Kirmanjki (individual language)
kiv	\N	\N	Kimbu
kiw	\N	\N	Northeast Kiwai
kix	\N	\N	Khiamniungan Naga
kiy	\N	\N	Kirikiri
kiz	\N	\N	Kisi
kua	kua	kj	Kuanyama
kja	\N	\N	Mlap
kjb	\N	\N	Q'anjob'al
kjc	\N	\N	Coastal Konjo
kjd	\N	\N	Southern Kiwai
kje	\N	\N	Kisar
kjf	\N	\N	Khalaj
kjg	\N	\N	Khmu
kjh	\N	\N	Khakas
kji	\N	\N	Zabana
kjj	\N	\N	Khinalugh
kjk	\N	\N	Highland Konjo
kjl	\N	\N	Western Parbate Kham
kjm	\N	\N	Kháng
kjn	\N	\N	Kunjen
kjo	\N	\N	Harijan Kinnauri
kjp	\N	\N	Pwo Eastern Karen
kjq	\N	\N	Western Keres
kjr	\N	\N	Kurudu
kjs	\N	\N	East Kewa
kjt	\N	\N	Phrae Pwo Karen
kju	\N	\N	Kashaya
kjv	\N	\N	Kaikavian Literary Language
kjx	\N	\N	Ramopa
kjy	\N	\N	Erave
kjz	\N	\N	Bumthangkha
kaz	kaz	kk	Kazakh
kka	\N	\N	Kakanda
kkb	\N	\N	Kwerisa
kkc	\N	\N	Odoodee
kkd	\N	\N	Kinuku
kke	\N	\N	Kakabe
kkf	\N	\N	Kalaktang Monpa
kkg	\N	\N	Mabaka Valley Kalinga
kkh	\N	\N	Khün
kki	\N	\N	Kagulu
kkj	\N	\N	Kako
kkk	\N	\N	Kokota
kkl	\N	\N	Kosarek Yale
kkm	\N	\N	Kiong
kkn	\N	\N	Kon Keu
kko	\N	\N	Karko
kkp	\N	\N	Gugubera
kkq	\N	\N	Kaiku
kkr	\N	\N	Kir-Balar
kks	\N	\N	Giiwo
kkt	\N	\N	Koi
kku	\N	\N	Tumi
kkv	\N	\N	Kangean
kkw	\N	\N	Teke-Kukuya
kkx	\N	\N	Kohin
kky	\N	\N	Guugu Yimidhirr
kkz	\N	\N	Kaska
kal	kal	kl	Kalaallisut
kla	\N	\N	Klamath-Modoc
klb	\N	\N	Kiliwa
klc	\N	\N	Kolbila
kld	\N	\N	Gamilaraay
kle	\N	\N	Kulung (Nepal)
klf	\N	\N	Kendeje
klg	\N	\N	Tagakaulo
klh	\N	\N	Weliki
kli	\N	\N	Kalumpang
klj	\N	\N	Turkic Khalaj
klk	\N	\N	Kono (Nigeria)
kll	\N	\N	Kagan Kalagan
klm	\N	\N	Migum
kln	\N	\N	Kalenjin
klo	\N	\N	Kapya
klp	\N	\N	Kamasa
klq	\N	\N	Rumu
klr	\N	\N	Khaling
kls	\N	\N	Kalasha
klt	\N	\N	Nukna
klu	\N	\N	Klao
klv	\N	\N	Maskelynes
klw	\N	\N	Tado
klx	\N	\N	Koluwawa
kly	\N	\N	Kalao
klz	\N	\N	Kabola
khm	khm	km	Khmer
kma	\N	\N	Konni
kmb	kmb	\N	Kimbundu
kmc	\N	\N	Southern Dong
kmd	\N	\N	Majukayang Kalinga
kme	\N	\N	Bakole
kmf	\N	\N	Kare (Papua New Guinea)
kmg	\N	\N	Kâte
kmh	\N	\N	Kalam
kmi	\N	\N	Kami (Nigeria)
kmj	\N	\N	Kumarbhag Paharia
kmk	\N	\N	Limos Kalinga
kml	\N	\N	Tanudan Kalinga
kmm	\N	\N	Kom (India)
kmn	\N	\N	Awtuw
kmo	\N	\N	Kwoma
kmp	\N	\N	Gimme
kmq	\N	\N	Kwama
kmr	\N	\N	Northern Kurdish
kms	\N	\N	Kamasau
kmt	\N	\N	Kemtuik
kmu	\N	\N	Kanite
kmv	\N	\N	Karipúna Creole French
kmw	\N	\N	Komo (Democratic Republic of Congo)
kmx	\N	\N	Waboda
kmy	\N	\N	Koma
kmz	\N	\N	Khorasani Turkish
kan	kan	kn	Kannada
kna	\N	\N	Dera (Nigeria)
knb	\N	\N	Lubuagan Kalinga
knc	\N	\N	Central Kanuri
knd	\N	\N	Konda
kne	\N	\N	Kankanaey
knf	\N	\N	Mankanya
kng	\N	\N	Koongo
kni	\N	\N	Kanufi
knj	\N	\N	Western Kanjobal
knk	\N	\N	Kuranko
knl	\N	\N	Keninjal
knm	\N	\N	Kanamarí
knn	\N	\N	Konkani (individual language)
kno	\N	\N	Kono (Sierra Leone)
knp	\N	\N	Kwanja
knq	\N	\N	Kintaq
knr	\N	\N	Kaningra
kns	\N	\N	Kensiu
knt	\N	\N	Panoan Katukína
knu	\N	\N	Kono (Guinea)
knv	\N	\N	Tabo
knw	\N	\N	Kung-Ekoka
knx	\N	\N	Kendayan
kny	\N	\N	Kanyok
knz	\N	\N	Kalamsé
kor	kor	ko	Korean
koa	\N	\N	Konomala
koc	\N	\N	Kpati
kod	\N	\N	Kodi
koe	\N	\N	Kacipo-Balesi
kof	\N	\N	Kubi
kog	\N	\N	Cogui
koh	\N	\N	Koyo
koi	\N	\N	Komi-Permyak
kok	kok	\N	Konkani (macrolanguage)
kol	\N	\N	Kol (Papua New Guinea)
koo	\N	\N	Konzo
kop	\N	\N	Waube
koq	\N	\N	Kota (Gabon)
kos	kos	\N	Kosraean
kot	\N	\N	Lagwan
kou	\N	\N	Koke
kov	\N	\N	Kudu-Camo
kow	\N	\N	Kugama
koy	\N	\N	Koyukon
koz	\N	\N	Korak
kpa	\N	\N	Kutto
kpb	\N	\N	Mullu Kurumba
kpc	\N	\N	Curripaco
kpd	\N	\N	Koba
kpe	kpe	\N	Kpelle
kpf	\N	\N	Komba
kpg	\N	\N	Kapingamarangi
kph	\N	\N	Kplang
kpi	\N	\N	Kofei
kpj	\N	\N	Karajá
kpk	\N	\N	Kpan
kpl	\N	\N	Kpala
kpm	\N	\N	Koho
kpn	\N	\N	Kepkiriwát
kpo	\N	\N	Ikposo
kpq	\N	\N	Korupun-Sela
kpr	\N	\N	Korafe-Yegha
kps	\N	\N	Tehit
kpt	\N	\N	Karata
kpu	\N	\N	Kafoa
kpv	\N	\N	Komi-Zyrian
kpw	\N	\N	Kobon
kpx	\N	\N	Mountain Koiali
kpy	\N	\N	Koryak
kpz	\N	\N	Kupsabiny
kqa	\N	\N	Mum
kqb	\N	\N	Kovai
kqc	\N	\N	Doromu-Koki
kqd	\N	\N	Koy Sanjaq Surat
kqe	\N	\N	Kalagan
kqf	\N	\N	Kakabai
kqg	\N	\N	Khe
kqh	\N	\N	Kisankasa
kqi	\N	\N	Koitabu
kqj	\N	\N	Koromira
kqk	\N	\N	Kotafon Gbe
kql	\N	\N	Kyenele
kqm	\N	\N	Khisa
kqn	\N	\N	Kaonde
kqo	\N	\N	Eastern Krahn
kqp	\N	\N	Kimré
kqq	\N	\N	Krenak
kqr	\N	\N	Kimaragang
kqs	\N	\N	Northern Kissi
kqt	\N	\N	Klias River Kadazan
kqu	\N	\N	Seroa
kqv	\N	\N	Okolod
kqw	\N	\N	Kandas
kqx	\N	\N	Mser
kqy	\N	\N	Koorete
kqz	\N	\N	Korana
kau	kau	kr	Kanuri
kra	\N	\N	Kumhali
krb	\N	\N	Karkin
krc	krc	\N	Karachay-Balkar
krd	\N	\N	Kairui-Midiki
kre	\N	\N	Panará
krf	\N	\N	Koro (Vanuatu)
krh	\N	\N	Kurama
kri	\N	\N	Krio
krj	\N	\N	Kinaray-A
krk	\N	\N	Kerek
krl	krl	\N	Karelian
krn	\N	\N	Sapo
\N	kro	\N	Kru languages
krp	\N	\N	Korop
krr	\N	\N	Krung
krs	\N	\N	Gbaya (Sudan)
krt	\N	\N	Tumari Kanuri
kru	kru	\N	Kurukh
krv	\N	\N	Kavet
krw	\N	\N	Western Krahn
krx	\N	\N	Karon
kry	\N	\N	Kryts
krz	\N	\N	Sota Kanum
kas	kas	ks	Kashmiri
ksa	\N	\N	Shuwa-Zamani
ksb	\N	\N	Shambala
ksc	\N	\N	Southern Kalinga
ksd	\N	\N	Kuanua
kse	\N	\N	Kuni
ksf	\N	\N	Bafia
ksg	\N	\N	Kusaghe
ksh	\N	\N	Kölsch
ksi	\N	\N	Krisa
ksj	\N	\N	Uare
ksk	\N	\N	Kansa
ksl	\N	\N	Kumalu
ksm	\N	\N	Kumba
ksn	\N	\N	Kasiguranin
kso	\N	\N	Kofa
ksp	\N	\N	Kaba
ksq	\N	\N	Kwaami
ksr	\N	\N	Borong
kss	\N	\N	Southern Kisi
kst	\N	\N	Winyé
ksu	\N	\N	Khamyang
ksv	\N	\N	Kusu
ksw	\N	\N	S'gaw Karen
ksx	\N	\N	Kedang
ksy	\N	\N	Kharia Thar
ksz	\N	\N	Kodaku
kta	\N	\N	Katua
ktb	\N	\N	Kambaata
ktc	\N	\N	Kholok
ktd	\N	\N	Kokata
kte	\N	\N	Nubri
ktf	\N	\N	Kwami
ktg	\N	\N	Kalkutung
kth	\N	\N	Karanga
kti	\N	\N	North Muyu
ktj	\N	\N	Plapo Krumen
ktk	\N	\N	Kaniet
ktl	\N	\N	Koroshi
ktm	\N	\N	Kurti
ktn	\N	\N	Karitiâna
kto	\N	\N	Kuot
ktp	\N	\N	Kaduo
ktq	\N	\N	Katabaga
kts	\N	\N	South Muyu
ktt	\N	\N	Ketum
ktu	\N	\N	Kituba (Democratic Republic of Congo)
ktv	\N	\N	Eastern Katu
ktw	\N	\N	Kato
ktx	\N	\N	Kaxararí
kty	\N	\N	Kango (Bas-Uélé District)
ktz	\N	\N	Juǀʼhoan
kur	kur	ku	Kurdish
kub	\N	\N	Kutep
kuc	\N	\N	Kwinsu
kud	\N	\N	'Auhelawa
kue	\N	\N	Kuman (Papua New Guinea)
kuf	\N	\N	Western Katu
kug	\N	\N	Kupa
kuh	\N	\N	Kushi
kui	\N	\N	Kuikúro-Kalapálo
kuj	\N	\N	Kuria
kuk	\N	\N	Kepo'
kul	\N	\N	Kulere
kum	kum	\N	Kumyk
kun	\N	\N	Kunama
kuo	\N	\N	Kumukio
kup	\N	\N	Kunimaipa
kuq	\N	\N	Karipuna
kus	\N	\N	Kusaal
kut	kut	\N	Kutenai
kuu	\N	\N	Upper Kuskokwim
kuv	\N	\N	Kur
kuw	\N	\N	Kpagua
kux	\N	\N	Kukatja
kuy	\N	\N	Kuuku-Ya'u
kuz	\N	\N	Kunza
kom	kom	kv	Komi
kva	\N	\N	Bagvalal
kvb	\N	\N	Kubu
kvc	\N	\N	Kove
kvd	\N	\N	Kui (Indonesia)
kve	\N	\N	Kalabakan
kvf	\N	\N	Kabalai
kvg	\N	\N	Kuni-Boazi
kvh	\N	\N	Komodo
kvi	\N	\N	Kwang
kvj	\N	\N	Psikye
kvk	\N	\N	Korean Sign Language
kvl	\N	\N	Kayaw
kvm	\N	\N	Kendem
kvn	\N	\N	Border Kuna
kvo	\N	\N	Dobel
kvp	\N	\N	Kompane
kvq	\N	\N	Geba Karen
kvr	\N	\N	Kerinci
kvt	\N	\N	Lahta Karen
kvu	\N	\N	Yinbaw Karen
kvv	\N	\N	Kola
kvw	\N	\N	Wersing
kvx	\N	\N	Parkari Koli
kvy	\N	\N	Yintale Karen
kvz	\N	\N	Tsakwambo
cor	cor	kw	Cornish
kwa	\N	\N	Dâw
kwb	\N	\N	Kwa
kwc	\N	\N	Likwala
kwd	\N	\N	Kwaio
kwe	\N	\N	Kwerba
kwf	\N	\N	Kwara'ae
kwg	\N	\N	Sara Kaba Deme
kwh	\N	\N	Kowiai
kwi	\N	\N	Awa-Cuaiquer
kwj	\N	\N	Kwanga
kwk	\N	\N	Kwakiutl
kwl	\N	\N	Kofyar
kwm	\N	\N	Kwambi
kwn	\N	\N	Kwangali
kwo	\N	\N	Kwomtari
kwp	\N	\N	Kodia
kwr	\N	\N	Kwer
kws	\N	\N	Kwese
kwt	\N	\N	Kwesten
kwu	\N	\N	Kwakum
kwv	\N	\N	Sara Kaba Náà
kww	\N	\N	Kwinti
kwx	\N	\N	Khirwar
kwy	\N	\N	San Salvador Kongo
kwz	\N	\N	Kwadi
kxa	\N	\N	Kairiru
kxb	\N	\N	Krobu
kxc	\N	\N	Konso
kxd	\N	\N	Brunei
kxf	\N	\N	Manumanaw Karen
kxh	\N	\N	Karo (Ethiopia)
kxi	\N	\N	Keningau Murut
kxj	\N	\N	Kulfa
kxk	\N	\N	Zayein Karen
kxl	\N	\N	Nepali Kurux
kxm	\N	\N	Northern Khmer
kxn	\N	\N	Kanowit-Tanjong Melanau
kxo	\N	\N	Kanoé
kxp	\N	\N	Wadiyara Koli
kxq	\N	\N	Smärky Kanum
kxr	\N	\N	Koro (Papua New Guinea)
kxs	\N	\N	Kangjia
kxt	\N	\N	Koiwat
kxu	\N	\N	Kui (India)
kxv	\N	\N	Kuvi
kxw	\N	\N	Konai
kxx	\N	\N	Likuba
kxy	\N	\N	Kayong
kxz	\N	\N	Kerewo
kir	kir	ky	Kirghiz
kya	\N	\N	Kwaya
kyb	\N	\N	Butbut Kalinga
kyc	\N	\N	Kyaka
kyd	\N	\N	Karey
kye	\N	\N	Krache
kyf	\N	\N	Kouya
kyg	\N	\N	Keyagana
kyh	\N	\N	Karok
kyi	\N	\N	Kiput
kyj	\N	\N	Karao
kyk	\N	\N	Kamayo
kyl	\N	\N	Kalapuya
kym	\N	\N	Kpatili
kyn	\N	\N	Northern Binukidnon
kyo	\N	\N	Kelon
kyp	\N	\N	Kang
kyq	\N	\N	Kenga
kyr	\N	\N	Kuruáya
kys	\N	\N	Baram Kayan
kyt	\N	\N	Kayagar
kyu	\N	\N	Western Kayah
kyv	\N	\N	Kayort
kyw	\N	\N	Kudmali
kyx	\N	\N	Rapoisi
kyy	\N	\N	Kambaira
kyz	\N	\N	Kayabí
kza	\N	\N	Western Karaboro
kzb	\N	\N	Kaibobo
kzc	\N	\N	Bondoukou Kulango
kzd	\N	\N	Kadai
kze	\N	\N	Kosena
kzf	\N	\N	Da'a Kaili
kzg	\N	\N	Kikai
kzi	\N	\N	Kelabit
kzk	\N	\N	Kazukuru
kzl	\N	\N	Kayeli
kzm	\N	\N	Kais
kzn	\N	\N	Kokola
kzo	\N	\N	Kaningi
kzp	\N	\N	Kaidipang
kzq	\N	\N	Kaike
kzr	\N	\N	Karang
kzs	\N	\N	Sugut Dusun
kzu	\N	\N	Kayupulau
kzv	\N	\N	Komyandaret
kzw	\N	\N	Karirí-Xocó
kzx	\N	\N	Kamarian
kzy	\N	\N	Kango (Tshopo District)
kzz	\N	\N	Kalabra
lat	lat	la	Latin
laa	\N	\N	Southern Subanen
lab	\N	\N	Linear A
lac	\N	\N	Lacandon
lad	lad	\N	Ladino
lae	\N	\N	Pattani
laf	\N	\N	Lafofa
lag	\N	\N	Langi
lah	lah	\N	Lahnda
lai	\N	\N	Lambya
laj	\N	\N	Lango (Uganda)
lak	\N	\N	Laka (Nigeria)
lal	\N	\N	Lalia
lam	lam	\N	Lamba
lan	\N	\N	Laru
lap	\N	\N	Laka (Chad)
laq	\N	\N	Qabiao
lar	\N	\N	Larteh
las	\N	\N	Lama (Togo)
lau	\N	\N	Laba
law	\N	\N	Lauje
lax	\N	\N	Tiwa
lay	\N	\N	Lama Bai
laz	\N	\N	Aribwatsa
ltz	ltz	lb	Luxembourgish
lbb	\N	\N	Label
lbc	\N	\N	Lakkia
lbe	\N	\N	Lak
lbf	\N	\N	Tinani
lbg	\N	\N	Laopang
lbi	\N	\N	La'bi
lbj	\N	\N	Ladakhi
lbk	\N	\N	Central Bontok
lbl	\N	\N	Libon Bikol
lbm	\N	\N	Lodhi
lbn	\N	\N	Rmeet
lbo	\N	\N	Laven
lbq	\N	\N	Wampar
lbr	\N	\N	Lohorung
lbs	\N	\N	Libyan Sign Language
lbt	\N	\N	Lachi
lbu	\N	\N	Labu
lbv	\N	\N	Lavatbura-Lamusong
lbw	\N	\N	Tolaki
lbx	\N	\N	Lawangan
lby	\N	\N	Lamalama
lbz	\N	\N	Lardil
lcc	\N	\N	Legenyem
lcd	\N	\N	Lola
lce	\N	\N	Loncong
lcf	\N	\N	Lubu
lch	\N	\N	Luchazi
lcl	\N	\N	Lisela
lcm	\N	\N	Tungag
lcp	\N	\N	Western Lawa
lcq	\N	\N	Luhu
lcs	\N	\N	Lisabata-Nuniali
lda	\N	\N	Kla-Dan
ldb	\N	\N	Dũya
ldd	\N	\N	Luri
ldg	\N	\N	Lenyima
ldh	\N	\N	Lamja-Dengsa-Tola
ldi	\N	\N	Laari
ldj	\N	\N	Lemoro
ldk	\N	\N	Leelau
ldl	\N	\N	Kaan
ldm	\N	\N	Landoma
ldn	\N	\N	Láadan
ldo	\N	\N	Loo
ldp	\N	\N	Tso
ldq	\N	\N	Lufu
lea	\N	\N	Lega-Shabunda
leb	\N	\N	Lala-Bisa
lec	\N	\N	Leco
led	\N	\N	Lendu
lee	\N	\N	Lyélé
lef	\N	\N	Lelemi
leh	\N	\N	Lenje
lei	\N	\N	Lemio
lej	\N	\N	Lengola
lek	\N	\N	Leipon
lel	\N	\N	Lele (Democratic Republic of Congo)
lem	\N	\N	Nomaande
len	\N	\N	Lenca
leo	\N	\N	Leti (Cameroon)
lep	\N	\N	Lepcha
leq	\N	\N	Lembena
ler	\N	\N	Lenkau
les	\N	\N	Lese
let	\N	\N	Lesing-Gelimi
leu	\N	\N	Kara (Papua New Guinea)
lev	\N	\N	Lamma
lew	\N	\N	Ledo Kaili
lex	\N	\N	Luang
ley	\N	\N	Lemolang
lez	lez	\N	Lezghian
lfa	\N	\N	Lefa
lfn	\N	\N	Lingua Franca Nova
lug	lug	lg	Ganda
lga	\N	\N	Lungga
lgb	\N	\N	Laghu
lgg	\N	\N	Lugbara
lgh	\N	\N	Laghuu
lgi	\N	\N	Lengilu
lgk	\N	\N	Lingarak
lgl	\N	\N	Wala
lgm	\N	\N	Lega-Mwenga
lgn	\N	\N	T'apo
lgq	\N	\N	Logba
lgr	\N	\N	Lengo
lgt	\N	\N	Pahi
lgu	\N	\N	Longgu
lgz	\N	\N	Ligenza
lha	\N	\N	Laha (Viet Nam)
lhh	\N	\N	Laha (Indonesia)
lhi	\N	\N	Lahu Shi
lhl	\N	\N	Lahul Lohar
lhm	\N	\N	Lhomi
lhn	\N	\N	Lahanan
lhp	\N	\N	Lhokpu
lhs	\N	\N	Mlahsö
lht	\N	\N	Lo-Toga
lhu	\N	\N	Lahu
lim	lim	li	Limburgan
lia	\N	\N	West-Central Limba
lib	\N	\N	Likum
lic	\N	\N	Hlai
lid	\N	\N	Nyindrou
lie	\N	\N	Likila
lif	\N	\N	Limbu
lig	\N	\N	Ligbi
lih	\N	\N	Lihir
lij	\N	\N	Ligurian
lik	\N	\N	Lika
lil	\N	\N	Lillooet
link	\N	\N	link to a website (mostly to wikipedia)
lio	\N	\N	Liki
lip	\N	\N	Sekpele
liq	\N	\N	Libido
lir	\N	\N	Liberian English
lis	\N	\N	Lisu
liu	\N	\N	Logorik
liv	\N	\N	Liv
liw	\N	\N	Col
lix	\N	\N	Liabuku
liy	\N	\N	Banda-Bambari
liz	\N	\N	Libinza
lja	\N	\N	Golpa
lje	\N	\N	Rampi
lji	\N	\N	Laiyolo
ljl	\N	\N	Li'o
ljp	\N	\N	Lampung Api
ljw	\N	\N	Yirandali
ljx	\N	\N	Yuru
lka	\N	\N	Lakalei
lkb	\N	\N	Kabras
lkc	\N	\N	Kucong
lkd	\N	\N	Lakondê
lke	\N	\N	Kenyi
lkh	\N	\N	Lakha
lki	\N	\N	Laki
lkj	\N	\N	Remun
lkl	\N	\N	Laeko-Libuat
lkm	\N	\N	Kalaamaya
lkn	\N	\N	Lakon
lko	\N	\N	Khayo
lkr	\N	\N	Päri
lks	\N	\N	Kisa
lkt	\N	\N	Lakota
lku	\N	\N	Kungkari
lky	\N	\N	Lokoya
lla	\N	\N	Lala-Roba
llb	\N	\N	Lolo
llc	\N	\N	Lele (Guinea)
lld	\N	\N	Ladin
lle	\N	\N	Lele (Papua New Guinea)
llf	\N	\N	Hermit
llg	\N	\N	Lole
llh	\N	\N	Lamu
lli	\N	\N	Teke-Laali
llj	\N	\N	Ladji Ladji
llk	\N	\N	Lelak
lll	\N	\N	Lilau
llm	\N	\N	Lasalimu
lln	\N	\N	Lele (Chad)
llp	\N	\N	North Efate
llq	\N	\N	Lolak
lls	\N	\N	Lithuanian Sign Language
llu	\N	\N	Lau
llx	\N	\N	Lauan
lma	\N	\N	East Limba
lmb	\N	\N	Merei
lmc	\N	\N	Limilngan
lmd	\N	\N	Lumun
lme	\N	\N	Pévé
lmf	\N	\N	South Lembata
lmg	\N	\N	Lamogai
lmh	\N	\N	Lambichhong
lmi	\N	\N	Lombi
lmj	\N	\N	West Lembata
lmk	\N	\N	Lamkang
lml	\N	\N	Hano
lmn	\N	\N	Lambadi
lmo	\N	\N	Lombard
lmp	\N	\N	Limbum
lmq	\N	\N	Lamatuka
lmr	\N	\N	Lamalera
lmu	\N	\N	Lamenu
lmv	\N	\N	Lomaiviti
lmw	\N	\N	Lake Miwok
lmx	\N	\N	Laimbue
lmy	\N	\N	Lamboya
lmz	\N	\N	Lumbee
lin	lin	ln	Lingala
lna	\N	\N	Langbashe
lnb	\N	\N	Mbalanhu
lnd	\N	\N	Lundayeh
lng	\N	\N	Langobardic
lnh	\N	\N	Lanoh
lni	\N	\N	Daantanai'
lnj	\N	\N	Leningitij
lnl	\N	\N	South Central Banda
lnm	\N	\N	Langam
lnn	\N	\N	Lorediakarkar
lno	\N	\N	Lango (South Sudan)
lns	\N	\N	Lamnso'
lnu	\N	\N	Longuda
lnw	\N	\N	Lanima
lnz	\N	\N	Lonzo
lao	lao	lo	Lao
loa	\N	\N	Loloda
lob	\N	\N	Lobi
loc	\N	\N	Inonhan
loe	\N	\N	Saluan
lof	\N	\N	Logol
log	\N	\N	Logo
loh	\N	\N	Narim
loi	\N	\N	Loma (Côte d'Ivoire)
loj	\N	\N	Lou
lok	\N	\N	Loko
lol	lol	\N	Mongo
lom	\N	\N	Loma (Liberia)
lon	\N	\N	Malawi Lomwe
loo	\N	\N	Lombo
lop	\N	\N	Lopa
loq	\N	\N	Lobala
lor	\N	\N	Téén
los	\N	\N	Loniu
lot	\N	\N	Otuho
lou	\N	\N	Louisiana Creole
lov	\N	\N	Lopi
low	\N	\N	Tampias Lobu
lox	\N	\N	Loun
loy	\N	\N	Loke
loz	loz	\N	Lozi
lpa	\N	\N	Lelepa
lpe	\N	\N	Lepki
lpn	\N	\N	Long Phuri Naga
lpo	\N	\N	Lipo
lpx	\N	\N	Lopit
lra	\N	\N	Rara Bakati'
lrc	\N	\N	Northern Luri
lre	\N	\N	Laurentian
lrg	\N	\N	Laragia
lri	\N	\N	Marachi
lrk	\N	\N	Loarki
lrl	\N	\N	Lari
lrm	\N	\N	Marama
lrn	\N	\N	Lorang
lro	\N	\N	Laro
lrr	\N	\N	Southern Yamphu
lrt	\N	\N	Larantuka Malay
lrv	\N	\N	Larevat
lrz	\N	\N	Lemerig
lsa	\N	\N	Lasgerdi
lsd	\N	\N	Lishana Deni
lse	\N	\N	Lusengo
lsh	\N	\N	Lish
lsi	\N	\N	Lashi
lsl	\N	\N	Latvian Sign Language
lsm	\N	\N	Saamia
lsn	\N	\N	Tibetan Sign Language
lso	\N	\N	Laos Sign Language
lsp	\N	\N	Panamanian Sign Language
lsr	\N	\N	Aruop
lss	\N	\N	Lasi
lst	\N	\N	Trinidad and Tobago Sign Language
lsv	\N	\N	Sivia Sign Language
lsy	\N	\N	Mauritian Sign Language
lit	lit	lt	Lithuanian
ltc	\N	\N	Late Middle Chinese
ltg	\N	\N	Latgalian
lth	\N	\N	Thur
lti	\N	\N	Leti (Indonesia)
ltn	\N	\N	Latundê
lto	\N	\N	Tsotso
lts	\N	\N	Tachoni
ltu	\N	\N	Latu
lub	lub	lu	Luba-Katanga
lua	lua	\N	Luba-Lulua
luc	\N	\N	Aringa
lud	\N	\N	Ludian
lue	\N	\N	Luvale
luf	\N	\N	Laua
lui	lui	\N	Luiseno
luj	\N	\N	Luna
luk	\N	\N	Lunanakha
lul	\N	\N	Olu'bo
lum	\N	\N	Luimbi
lun	lun	\N	Lunda
luo	luo	\N	Luo (Kenya and Tanzania)
lup	\N	\N	Lumbu
luq	\N	\N	Lucumi
lur	\N	\N	Laura
lus	lus	\N	Lushai
lut	\N	\N	Lushootseed
luu	\N	\N	Lumba-Yakkha
luv	\N	\N	Luwati
luw	\N	\N	Luo (Cameroon)
luy	\N	\N	Luyia
luz	\N	\N	Southern Luri
lav	lav	lv	Latvian
lva	\N	\N	Maku'a
lvi	\N	\N	Lavi
lvk	\N	\N	Lavukaleve
lvs	\N	\N	Standard Latvian
lvu	\N	\N	Levuka
lwa	\N	\N	Lwalu
lwe	\N	\N	Lewo Eleng
lwg	\N	\N	Wanga
lwh	\N	\N	White Lachi
lwl	\N	\N	Eastern Lawa
lwm	\N	\N	Laomian
lwo	\N	\N	Luwo
lws	\N	\N	Malawian Sign Language
lwt	\N	\N	Lewotobi
lwu	\N	\N	Lawu
lww	\N	\N	Lewo
lya	\N	\N	Layakha
lyg	\N	\N	Lyngngam
lyn	\N	\N	Luyana
lzh	\N	\N	Literary Chinese
lzl	\N	\N	Litzlitz
lzn	\N	\N	Leinong Naga
lzz	\N	\N	Laz
maa	\N	\N	San Jerónimo Tecóatl Mazatec
mab	\N	\N	Yutanduchi Mixtec
mad	mad	\N	Madurese
mae	\N	\N	Bo-Rukul
maf	\N	\N	Mafa
mag	mag	\N	Magahi
mai	mai	\N	Maithili
maj	\N	\N	Jalapa De Díaz Mazatec
mak	mak	\N	Makasar
mam	\N	\N	Mam
man	man	\N	Mandingo
\N	map	\N	Austronesian languages
maq	\N	\N	Chiquihuitlán Mazatec
mas	mas	\N	Masai
mat	\N	\N	San Francisco Matlatzinca
mau	\N	\N	Huautla Mazatec
mav	\N	\N	Sateré-Mawé
maw	\N	\N	Mampruli
max	\N	\N	North Moluccan Malay
maz	\N	\N	Central Mazahua
mba	\N	\N	Higaonon
mbb	\N	\N	Western Bukidnon Manobo
mbc	\N	\N	Macushi
mbd	\N	\N	Dibabawon Manobo
mbe	\N	\N	Molale
mbf	\N	\N	Baba Malay
mbh	\N	\N	Mangseng
mbi	\N	\N	Ilianen Manobo
mbj	\N	\N	Nadëb
mbk	\N	\N	Malol
mbl	\N	\N	Maxakalí
mbm	\N	\N	Ombamba
mbn	\N	\N	Macaguán
mbo	\N	\N	Mbo (Cameroon)
mbp	\N	\N	Malayo
mbq	\N	\N	Maisin
mbr	\N	\N	Nukak Makú
mbs	\N	\N	Sarangani Manobo
mbt	\N	\N	Matigsalug Manobo
mbu	\N	\N	Mbula-Bwazza
mbv	\N	\N	Mbulungish
mbw	\N	\N	Maring
mbx	\N	\N	Mari (East Sepik Province)
mby	\N	\N	Memoni
mbz	\N	\N	Amoltepec Mixtec
mca	\N	\N	Maca
mcb	\N	\N	Machiguenga
mcc	\N	\N	Bitur
mcd	\N	\N	Sharanahua
mce	\N	\N	Itundujia Mixtec
mcf	\N	\N	Matsés
mcg	\N	\N	Mapoyo
mch	\N	\N	Maquiritari
mci	\N	\N	Mese
mcj	\N	\N	Mvanip
mck	\N	\N	Mbunda
mcl	\N	\N	Macaguaje
mcm	\N	\N	Malaccan Creole Portuguese
mcn	\N	\N	Masana
mco	\N	\N	Coatlán Mixe
mcp	\N	\N	Makaa
mcq	\N	\N	Ese
mcr	\N	\N	Menya
mcs	\N	\N	Mambai
mct	\N	\N	Mengisa
mcu	\N	\N	Cameroon Mambila
mcv	\N	\N	Minanibai
mcw	\N	\N	Mawa (Chad)
mcx	\N	\N	Mpiemo
mcy	\N	\N	South Watut
mcz	\N	\N	Mawan
mda	\N	\N	Mada (Nigeria)
mdb	\N	\N	Morigi
mdc	\N	\N	Male (Papua New Guinea)
mdd	\N	\N	Mbum
mde	\N	\N	Maba (Chad)
mdf	mdf	\N	Moksha
mdg	\N	\N	Massalat
mdh	\N	\N	Maguindanaon
mdi	\N	\N	Mamvu
mdj	\N	\N	Mangbetu
mdk	\N	\N	Mangbutu
mdl	\N	\N	Maltese Sign Language
mdm	\N	\N	Mayogo
mdn	\N	\N	Mbati
mdp	\N	\N	Mbala
mdq	\N	\N	Mbole
mdr	mdr	\N	Mandar
mds	\N	\N	Maria (Papua New Guinea)
mdt	\N	\N	Mbere
mdu	\N	\N	Mboko
mdv	\N	\N	Santa Lucía Monteverde Mixtec
mdw	\N	\N	Mbosi
mdx	\N	\N	Dizin
mdy	\N	\N	Male (Ethiopia)
mdz	\N	\N	Suruí Do Pará
mea	\N	\N	Menka
meb	\N	\N	Ikobi
mec	\N	\N	Marra
med	\N	\N	Melpa
mee	\N	\N	Mengen
mef	\N	\N	Megam
meh	\N	\N	Southwestern Tlaxiaco Mixtec
mei	\N	\N	Midob
mej	\N	\N	Meyah
mek	\N	\N	Mekeo
mel	\N	\N	Central Melanau
mem	\N	\N	Mangala
men	men	\N	Mende (Sierra Leone)
meo	\N	\N	Kedah Malay
mep	\N	\N	Miriwoong
meq	\N	\N	Merey
mer	\N	\N	Meru
mes	\N	\N	Masmaje
met	\N	\N	Mato
meu	\N	\N	Motu
mev	\N	\N	Mano
mew	\N	\N	Maaka
mey	\N	\N	Hassaniyya
mez	\N	\N	Menominee
mfa	\N	\N	Pattani Malay
mfb	\N	\N	Bangka
mfc	\N	\N	Mba
mfd	\N	\N	Mendankwe-Nkwen
mfe	\N	\N	Morisyen
mff	\N	\N	Naki
mfg	\N	\N	Mogofin
mfh	\N	\N	Matal
mfi	\N	\N	Wandala
mfj	\N	\N	Mefele
mfk	\N	\N	North Mofu
mfl	\N	\N	Putai
mfm	\N	\N	Marghi South
mfn	\N	\N	Cross River Mbembe
mfo	\N	\N	Mbe
mfp	\N	\N	Makassar Malay
mfq	\N	\N	Moba
mfr	\N	\N	Marrithiyel
mfs	\N	\N	Mexican Sign Language
mft	\N	\N	Mokerang
mfu	\N	\N	Mbwela
mfv	\N	\N	Mandjak
mfw	\N	\N	Mulaha
mfx	\N	\N	Melo
mfy	\N	\N	Mayo
mfz	\N	\N	Mabaan
mlg	mlg	mg	Malagasy
mga	mga	\N	Middle Irish (900-1200)
mgb	\N	\N	Mararit
mgc	\N	\N	Morokodo
mgd	\N	\N	Moru
mge	\N	\N	Mango
mgf	\N	\N	Maklew
mgg	\N	\N	Mpumpong
mgh	\N	\N	Makhuwa-Meetto
mgi	\N	\N	Lijili
mgj	\N	\N	Abureni
mgk	\N	\N	Mawes
mgl	\N	\N	Maleu-Kilenge
mgm	\N	\N	Mambae
mgn	\N	\N	Mbangi
mgo	\N	\N	Meta'
mgp	\N	\N	Eastern Magar
mgq	\N	\N	Malila
mgr	\N	\N	Mambwe-Lungu
mgs	\N	\N	Manda (Tanzania)
mgt	\N	\N	Mongol
mgu	\N	\N	Mailu
mgv	\N	\N	Matengo
mgw	\N	\N	Matumbi
mgy	\N	\N	Mbunga
mgz	\N	\N	Mbugwe
mah	mah	mh	Marshallese
mha	\N	\N	Manda (India)
mhb	\N	\N	Mahongwe
mhc	\N	\N	Mocho
mhd	\N	\N	Mbugu
mhe	\N	\N	Besisi
mhf	\N	\N	Mamaa
mhg	\N	\N	Margu
mhi	\N	\N	Ma'di
mhj	\N	\N	Mogholi
mhk	\N	\N	Mungaka
mhl	\N	\N	Mauwake
mhm	\N	\N	Makhuwa-Moniga
mhn	\N	\N	Mócheno
mho	\N	\N	Mashi (Zambia)
mhp	\N	\N	Balinese Malay
mhq	\N	\N	Mandan
mhr	\N	\N	Eastern Mari
mhs	\N	\N	Buru (Indonesia)
mht	\N	\N	Mandahuaca
mhu	\N	\N	Digaro-Mishmi
mhw	\N	\N	Mbukushu
mhx	\N	\N	Maru
mhy	\N	\N	Ma'anyan
mhz	\N	\N	Mor (Mor Islands)
mri	mri / mao* 	mi	Maori
mia	\N	\N	Miami
mib	\N	\N	Atatláhuca Mixtec
mic	mic	\N	Mi'kmaq
mid	\N	\N	Mandaic
mie	\N	\N	Ocotepec Mixtec
mif	\N	\N	Mofu-Gudur
mig	\N	\N	San Miguel El Grande Mixtec
mih	\N	\N	Chayuco Mixtec
mii	\N	\N	Chigmecatitlán Mixtec
mij	\N	\N	Abar
mik	\N	\N	Mikasuki
mil	\N	\N	Peñoles Mixtec
mim	\N	\N	Alacatlatzala Mixtec
min	min	\N	Minangkabau
mio	\N	\N	Pinotepa Nacional Mixtec
mip	\N	\N	Apasco-Apoala Mixtec
miq	\N	\N	Mískito
mir	\N	\N	Isthmus Mixe
mit	\N	\N	Southern Puebla Mixtec
miu	\N	\N	Cacaloxtepec Mixtec
miw	\N	\N	Akoye
mix	\N	\N	Mixtepec Mixtec
miy	\N	\N	Ayutla Mixtec
miz	\N	\N	Coatzospan Mixtec
mjb	\N	\N	Makalero
mjc	\N	\N	San Juan Colorado Mixtec
mjd	\N	\N	Northwest Maidu
mje	\N	\N	Muskum
mjg	\N	\N	Tu
mjh	\N	\N	Mwera (Nyasa)
mji	\N	\N	Kim Mun
mjj	\N	\N	Mawak
mjk	\N	\N	Matukar
mjl	\N	\N	Mandeali
mjm	\N	\N	Medebur
mjn	\N	\N	Ma (Papua New Guinea)
mjo	\N	\N	Malankuravan
mjp	\N	\N	Malapandaram
mjq	\N	\N	Malaryan
mjr	\N	\N	Malavedan
mjs	\N	\N	Miship
mjt	\N	\N	Sauria Paharia
mju	\N	\N	Manna-Dora
mjv	\N	\N	Mannan
mjw	\N	\N	Karbi
mjx	\N	\N	Mahali
mjy	\N	\N	Mahican
mjz	\N	\N	Majhi
mkd	mkd / mac* 	mk	Macedonian
mka	\N	\N	Mbre
mkb	\N	\N	Mal Paharia
mkc	\N	\N	Siliput
mke	\N	\N	Mawchi
mkf	\N	\N	Miya
mkg	\N	\N	Mak (China)
\N	mkh	\N	Mon-Khmer languages
mki	\N	\N	Dhatki
mkj	\N	\N	Mokilese
mkk	\N	\N	Byep
mkl	\N	\N	Mokole
mkm	\N	\N	Moklen
mkn	\N	\N	Kupang Malay
mko	\N	\N	Mingang Doso
mkp	\N	\N	Moikodi
mkq	\N	\N	Bay Miwok
mkr	\N	\N	Malas
mks	\N	\N	Silacayoapan Mixtec
mkt	\N	\N	Vamale
mku	\N	\N	Konyanka Maninka
mkv	\N	\N	Mafea
mkw	\N	\N	Kituba (Congo)
mkx	\N	\N	Kinamiging Manobo
mky	\N	\N	East Makian
mkz	\N	\N	Makasae
mal	mal	ml	Malayalam
mla	\N	\N	Malo
mlb	\N	\N	Mbule
mlc	\N	\N	Cao Lan
mle	\N	\N	Manambu
mlf	\N	\N	Mal
mlh	\N	\N	Mape
mli	\N	\N	Malimpung
mlj	\N	\N	Miltu
mlk	\N	\N	Ilwana
mll	\N	\N	Malua Bay
mlm	\N	\N	Mulam
mln	\N	\N	Malango
mlo	\N	\N	Mlomp
mlp	\N	\N	Bargam
mlq	\N	\N	Western Maninkakan
mlr	\N	\N	Vame
mls	\N	\N	Masalit
mlu	\N	\N	To'abaita
mlv	\N	\N	Motlav
mlw	\N	\N	Moloko
mlx	\N	\N	Malfaxal
mlz	\N	\N	Malaynon
mma	\N	\N	Mama
mmb	\N	\N	Momina
mmc	\N	\N	Michoacán Mazahua
mmd	\N	\N	Maonan
mme	\N	\N	Mae
mmf	\N	\N	Mundat
mmg	\N	\N	North Ambrym
mmh	\N	\N	Mehináku
mmi	\N	\N	Musar
mmj	\N	\N	Majhwar
mmk	\N	\N	Mukha-Dora
mml	\N	\N	Man Met
mmm	\N	\N	Maii
mmn	\N	\N	Mamanwa
mmo	\N	\N	Mangga Buang
mmp	\N	\N	Siawi
mmq	\N	\N	Musak
mmr	\N	\N	Western Xiangxi Miao
mmt	\N	\N	Malalamai
mmu	\N	\N	Mmaala
mmv	\N	\N	Miriti
mmw	\N	\N	Emae
mmx	\N	\N	Madak
mmy	\N	\N	Migaama
mmz	\N	\N	Mabaale
mon	mon	mn	Mongolian
mna	\N	\N	Mbula
mnb	\N	\N	Muna
mnc	mnc	\N	Manchu
mnd	\N	\N	Mondé
mne	\N	\N	Naba
mnf	\N	\N	Mundani
mng	\N	\N	Eastern Mnong
mnh	\N	\N	Mono (Democratic Republic of Congo)
mni	mni	\N	Manipuri
mnj	\N	\N	Munji
mnk	\N	\N	Mandinka
mnl	\N	\N	Tiale
mnm	\N	\N	Mapena
mnn	\N	\N	Southern Mnong
\N	mno	\N	Manobo languages
mnp	\N	\N	Min Bei Chinese
mnq	\N	\N	Minriq
mnr	\N	\N	Mono (USA)
mns	\N	\N	Mansi
mnu	\N	\N	Mer
mnv	\N	\N	Rennell-Bellona
mnw	\N	\N	Mon
mnx	\N	\N	Manikion
mny	\N	\N	Manyawa
mnz	\N	\N	Moni
moa	\N	\N	Mwan
moc	\N	\N	Mocoví
mod	\N	\N	Mobilian
moe	\N	\N	Montagnais
mog	\N	\N	Mongondow
moh	moh	\N	Mohawk
moi	\N	\N	Mboi
moj	\N	\N	Monzombo
mok	\N	\N	Morori
mom	\N	\N	Mangue
moo	\N	\N	Monom
mop	\N	\N	Mopán Maya
moq	\N	\N	Mor (Bomberai Peninsula)
mor	\N	\N	Moro
mos	mos	\N	Mossi
mot	\N	\N	Barí
mou	\N	\N	Mogum
mov	\N	\N	Mohave
mow	\N	\N	Moi (Congo)
mox	\N	\N	Molima
moy	\N	\N	Shekkacho
moz	\N	\N	Mukulu
mpa	\N	\N	Mpoto
mpb	\N	\N	Malak Malak
mpc	\N	\N	Mangarrayi
mpd	\N	\N	Machinere
mpe	\N	\N	Majang
mpg	\N	\N	Marba
mph	\N	\N	Maung
mpi	\N	\N	Mpade
mpj	\N	\N	Martu Wangka
mpk	\N	\N	Mbara (Chad)
mpl	\N	\N	Middle Watut
mpm	\N	\N	Yosondúa Mixtec
mpn	\N	\N	Mindiri
mpo	\N	\N	Miu
mpp	\N	\N	Migabac
mpq	\N	\N	Matís
mpr	\N	\N	Vangunu
mps	\N	\N	Dadibi
mpt	\N	\N	Mian
mpu	\N	\N	Makuráp
mpv	\N	\N	Mungkip
mpw	\N	\N	Mapidian
mpx	\N	\N	Misima-Panaeati
mpy	\N	\N	Mapia
mpz	\N	\N	Mpi
mqa	\N	\N	Maba (Indonesia)
mqb	\N	\N	Mbuko
mqc	\N	\N	Mangole
mqe	\N	\N	Matepi
mqf	\N	\N	Momuna
mqg	\N	\N	Kota Bangun Kutai Malay
mqh	\N	\N	Tlazoyaltepec Mixtec
mqi	\N	\N	Mariri
mqj	\N	\N	Mamasa
mqk	\N	\N	Rajah Kabunsuwan Manobo
mql	\N	\N	Mbelime
mqm	\N	\N	South Marquesan
mqn	\N	\N	Moronene
mqo	\N	\N	Modole
mqp	\N	\N	Manipa
mqq	\N	\N	Minokok
mqr	\N	\N	Mander
mqs	\N	\N	West Makian
mqt	\N	\N	Mok
mqu	\N	\N	Mandari
mqv	\N	\N	Mosimo
mqw	\N	\N	Murupi
mqx	\N	\N	Mamuju
mqy	\N	\N	Manggarai
mqz	\N	\N	Pano
mar	mar	mr	Marathi
mra	\N	\N	Mlabri
mrb	\N	\N	Marino
mrc	\N	\N	Maricopa
mrd	\N	\N	Western Magar
mre	\N	\N	Martha's Vineyard Sign Language
mrf	\N	\N	Elseng
mrg	\N	\N	Mising
mrh	\N	\N	Mara Chin
mrj	\N	\N	Western Mari
mrk	\N	\N	Hmwaveke
mrl	\N	\N	Mortlockese
mrm	\N	\N	Merlav
mrn	\N	\N	Cheke Holo
mro	\N	\N	Mru
mrp	\N	\N	Morouas
mrq	\N	\N	North Marquesan
mrr	\N	\N	Maria (India)
mrs	\N	\N	Maragus
mrt	\N	\N	Marghi Central
mru	\N	\N	Mono (Cameroon)
mrv	\N	\N	Mangareva
mrw	\N	\N	Maranao
mrx	\N	\N	Maremgi
mry	\N	\N	Mandaya
mrz	\N	\N	Marind
msa	msa / may* 	ms	Malay (macrolanguage)
msb	\N	\N	Masbatenyo
msc	\N	\N	Sankaran Maninka
msd	\N	\N	Yucatec Maya Sign Language
mse	\N	\N	Musey
msf	\N	\N	Mekwei
msg	\N	\N	Moraid
msh	\N	\N	Masikoro Malagasy
msi	\N	\N	Sabah Malay
msj	\N	\N	Ma (Democratic Republic of Congo)
msk	\N	\N	Mansaka
msl	\N	\N	Molof
msm	\N	\N	Agusan Manobo
msn	\N	\N	Vurës
mso	\N	\N	Mombum
msp	\N	\N	Maritsauá
msq	\N	\N	Caac
msr	\N	\N	Mongolian Sign Language
mss	\N	\N	West Masela
msu	\N	\N	Musom
msv	\N	\N	Maslam
msw	\N	\N	Mansoanka
msx	\N	\N	Moresada
msy	\N	\N	Aruamu
msz	\N	\N	Momare
mlt	mlt	mt	Maltese
mta	\N	\N	Cotabato Manobo
mtb	\N	\N	Anyin Morofo
mtc	\N	\N	Munit
mtd	\N	\N	Mualang
mte	\N	\N	Mono (Solomon Islands)
mtf	\N	\N	Murik (Papua New Guinea)
mtg	\N	\N	Una
mth	\N	\N	Munggui
mti	\N	\N	Maiwa (Papua New Guinea)
mtj	\N	\N	Moskona
mtk	\N	\N	Mbe'
mtl	\N	\N	Montol
mtm	\N	\N	Mator
mtn	\N	\N	Matagalpa
mto	\N	\N	Totontepec Mixe
mtp	\N	\N	Wichí Lhamtés Nocten
mtq	\N	\N	Muong
mtr	\N	\N	Mewari
mts	\N	\N	Yora
mtt	\N	\N	Mota
mtu	\N	\N	Tututepec Mixtec
mtv	\N	\N	Asaro'o
mtw	\N	\N	Southern Binukidnon
mtx	\N	\N	Tidaá Mixtec
mty	\N	\N	Nabi
mua	\N	\N	Mundang
mub	\N	\N	Mubi
muc	\N	\N	Ajumbu
mud	\N	\N	Mednyj Aleut
mue	\N	\N	Media Lengua
mug	\N	\N	Musgu
muh	\N	\N	Mündü
mui	\N	\N	Musi
muj	\N	\N	Mabire
muk	\N	\N	Mugom
mum	\N	\N	Maiwala
\N	mun	\N	Munda languages
muo	\N	\N	Nyong
mup	\N	\N	Malvi
muq	\N	\N	Eastern Xiangxi Miao
mur	\N	\N	Murle
mus	mus	\N	Creek
mut	\N	\N	Western Muria
muu	\N	\N	Yaaku
muv	\N	\N	Muthuvan
mux	\N	\N	Bo-Ung
muy	\N	\N	Muyang
muz	\N	\N	Mursi
mva	\N	\N	Manam
mvb	\N	\N	Mattole
mvd	\N	\N	Mamboru
mve	\N	\N	Marwari (Pakistan)
mvf	\N	\N	Peripheral Mongolian
mvg	\N	\N	Yucuañe Mixtec
mvh	\N	\N	Mulgi
mvi	\N	\N	Miyako
mvk	\N	\N	Mekmek
mvl	\N	\N	Mbara (Australia)
mvm	\N	\N	Muya
mvn	\N	\N	Minaveha
mvo	\N	\N	Marovo
mvp	\N	\N	Duri
mvq	\N	\N	Moere
mvr	\N	\N	Marau
mvs	\N	\N	Massep
mvt	\N	\N	Mpotovoro
mvu	\N	\N	Marfa
mvv	\N	\N	Tagal Murut
mvw	\N	\N	Machinga
mvx	\N	\N	Meoswar
mvy	\N	\N	Indus Kohistani
mvz	\N	\N	Mesqan
mwa	\N	\N	Mwatebu
mwb	\N	\N	Juwal
mwc	\N	\N	Are
mwe	\N	\N	Mwera (Chimwera)
mwf	\N	\N	Murrinh-Patha
mwg	\N	\N	Aiklep
mwh	\N	\N	Mouk-Aria
mwi	\N	\N	Labo
mwk	\N	\N	Kita Maninkakan
mwl	mwl	\N	Mirandese
mwm	\N	\N	Sar
mwn	\N	\N	Nyamwanga
mwo	\N	\N	Central Maewo
mwp	\N	\N	Kala Lagaw Ya
mwq	\N	\N	Mün Chin
mwr	mwr	\N	Marwari
mws	\N	\N	Mwimbi-Muthambi
mwt	\N	\N	Moken
mwu	\N	\N	Mittu
mwv	\N	\N	Mentawai
mww	\N	\N	Hmong Daw
mwz	\N	\N	Moingi
mxa	\N	\N	Northwest Oaxaca Mixtec
mxb	\N	\N	Tezoatlán Mixtec
mxc	\N	\N	Manyika
mxd	\N	\N	Modang
mxe	\N	\N	Mele-Fila
mxf	\N	\N	Malgbe
mxg	\N	\N	Mbangala
mxh	\N	\N	Mvuba
mxi	\N	\N	Mozarabic
mxj	\N	\N	Miju-Mishmi
mxk	\N	\N	Monumbo
mxl	\N	\N	Maxi Gbe
mxm	\N	\N	Meramera
mxn	\N	\N	Moi (Indonesia)
mxo	\N	\N	Mbowe
mxp	\N	\N	Tlahuitoltepec Mixe
mxq	\N	\N	Juquila Mixe
mxr	\N	\N	Murik (Malaysia)
mxs	\N	\N	Huitepec Mixtec
mxt	\N	\N	Jamiltepec Mixtec
mxu	\N	\N	Mada (Cameroon)
mxv	\N	\N	Metlatónoc Mixtec
mxw	\N	\N	Namo
mxx	\N	\N	Mahou
mxy	\N	\N	Southeastern Nochixtlán Mixtec
mxz	\N	\N	Central Masela
mya	mya / bur* 	my	Burmese
myb	\N	\N	Mbay
myc	\N	\N	Mayeka
mye	\N	\N	Myene
myf	\N	\N	Bambassi
myg	\N	\N	Manta
myh	\N	\N	Makah
myj	\N	\N	Mangayat
myk	\N	\N	Mamara Senoufo
myl	\N	\N	Moma
mym	\N	\N	Me'en
\N	myn	\N	Mayan languages
myo	\N	\N	Anfillo
myp	\N	\N	Pirahã
myr	\N	\N	Muniche
mys	\N	\N	Mesmes
myu	\N	\N	Mundurukú
myv	myv	\N	Erzya
myw	\N	\N	Muyuw
myx	\N	\N	Masaaba
myy	\N	\N	Macuna
myz	\N	\N	Classical Mandaic
mza	\N	\N	Santa María Zacatepec Mixtec
mzb	\N	\N	Tumzabt
mzc	\N	\N	Madagascar Sign Language
mzd	\N	\N	Malimba
mze	\N	\N	Morawa
mzg	\N	\N	Monastic Sign Language
mzh	\N	\N	Wichí Lhamtés Güisnay
mzi	\N	\N	Ixcatlán Mazatec
mzj	\N	\N	Manya
mzk	\N	\N	Nigeria Mambila
mzl	\N	\N	Mazatlán Mixe
mzm	\N	\N	Mumuye
mzn	\N	\N	Mazanderani
mzo	\N	\N	Matipuhy
mzp	\N	\N	Movima
mzq	\N	\N	Mori Atas
mzr	\N	\N	Marúbo
mzs	\N	\N	Macanese
mzt	\N	\N	Mintil
mzu	\N	\N	Inapang
mzv	\N	\N	Manza
mzw	\N	\N	Deg
mzx	\N	\N	Mawayana
mzy	\N	\N	Mozambican Sign Language
mzz	\N	\N	Maiadomu
nau	nau	na	Nauru
naa	\N	\N	Namla
nab	\N	\N	Southern Nambikuára
nac	\N	\N	Narak
nae	\N	\N	Naka'ela
naf	\N	\N	Nabak
nag	\N	\N	Naga Pidgin
\N	nah	\N	Nahuatl languages
\N	nai	\N	North American Indian languages
naj	\N	\N	Nalu
nak	\N	\N	Nakanai
nal	\N	\N	Nalik
nam	\N	\N	Ngan'gityemerri
nan	\N	\N	Min Nan Chinese
nao	\N	\N	Naaba
nap	nap	\N	Neapolitan
naq	\N	\N	Khoekhoe
nar	\N	\N	Iguta
nas	\N	\N	Naasioi
nat	\N	\N	Ca̱hungwa̱rya̱
naw	\N	\N	Nawuri
nax	\N	\N	Nakwi
nay	\N	\N	Ngarrindjeri
naz	\N	\N	Coatepec Nahuatl
nob	nob	nb	Norwegian Bokmål
nba	\N	\N	Nyemba
nbb	\N	\N	Ndoe
nbc	\N	\N	Chang Naga
nbd	\N	\N	Ngbinda
nbe	\N	\N	Konyak Naga
nbg	\N	\N	Nagarchal
nbh	\N	\N	Ngamo
nbi	\N	\N	Mao Naga
nbj	\N	\N	Ngarinyman
nbk	\N	\N	Nake
nbm	\N	\N	Ngbaka Ma'bo
nbn	\N	\N	Kuri
nbo	\N	\N	Nkukoli
nbp	\N	\N	Nnam
nbq	\N	\N	Nggem
nbr	\N	\N	Numana
nbs	\N	\N	Namibian Sign Language
nbt	\N	\N	Na
nbu	\N	\N	Rongmei Naga
nbv	\N	\N	Ngamambo
nbw	\N	\N	Southern Ngbandi
nby	\N	\N	Ningera
nca	\N	\N	Iyo
ncb	\N	\N	Central Nicobarese
ncc	\N	\N	Ponam
ncd	\N	\N	Nachering
nce	\N	\N	Yale
ncf	\N	\N	Notsi
ncg	\N	\N	Nisga'a
nch	\N	\N	Central Huasteca Nahuatl
nci	\N	\N	Classical Nahuatl
ncj	\N	\N	Northern Puebla Nahuatl
nck	\N	\N	Na-kara
ncl	\N	\N	Michoacán Nahuatl
ncm	\N	\N	Nambo
ncn	\N	\N	Nauna
nco	\N	\N	Sibe
ncq	\N	\N	Northern Katang
ncr	\N	\N	Ncane
ncs	\N	\N	Nicaraguan Sign Language
nct	\N	\N	Chothe Naga
ncu	\N	\N	Chumburung
ncx	\N	\N	Central Puebla Nahuatl
ncz	\N	\N	Natchez
nde	nde	nd	North Ndebele
nda	\N	\N	Ndasa
ndb	\N	\N	Kenswei Nsei
ndc	\N	\N	Ndau
ndd	\N	\N	Nde-Nsele-Nta
ndf	\N	\N	Nadruvian
ndg	\N	\N	Ndengereko
ndh	\N	\N	Ndali
ndi	\N	\N	Samba Leko
ndj	\N	\N	Ndamba
ndk	\N	\N	Ndaka
ndl	\N	\N	Ndolo
ndm	\N	\N	Ndam
ndn	\N	\N	Ngundi
ndp	\N	\N	Ndo
ndq	\N	\N	Ndombe
ndr	\N	\N	Ndoola
nds	nds	\N	Low German
ndt	\N	\N	Ndunga
ndu	\N	\N	Dugun
ndv	\N	\N	Ndut
ndw	\N	\N	Ndobo
ndx	\N	\N	Nduga
ndy	\N	\N	Lutos
ndz	\N	\N	Ndogo
nep	nep	ne	Nepali (macrolanguage)
nea	\N	\N	Eastern Ngad'a
neb	\N	\N	Toura (Côte d'Ivoire)
nec	\N	\N	Nedebang
ned	\N	\N	Nde-Gbite
nee	\N	\N	Nêlêmwa-Nixumwak
nef	\N	\N	Nefamese
neg	\N	\N	Negidal
neh	\N	\N	Nyenkha
nei	\N	\N	Neo-Hittite
nej	\N	\N	Neko
nek	\N	\N	Neku
nem	\N	\N	Nemi
nen	\N	\N	Nengone
neo	\N	\N	Ná-Meo
neq	\N	\N	North Central Mixe
ner	\N	\N	Yahadian
nes	\N	\N	Bhoti Kinnauri
net	\N	\N	Nete
neu	\N	\N	Neo
nev	\N	\N	Nyaheun
new	new	\N	Newari
nex	\N	\N	Neme
ney	\N	\N	Neyo
nez	\N	\N	Nez Perce
nfa	\N	\N	Dhao
nfd	\N	\N	Ahwai
nfl	\N	\N	Ayiwo
nfr	\N	\N	Nafaanra
nfu	\N	\N	Mfumte
ndo	ndo	ng	Ndonga
nga	\N	\N	Ngbaka
ngb	\N	\N	Northern Ngbandi
ngc	\N	\N	Ngombe (Democratic Republic of Congo)
ngd	\N	\N	Ngando (Central African Republic)
nge	\N	\N	Ngemba
ngg	\N	\N	Ngbaka Manza
ngh	\N	\N	Nǁng
ngi	\N	\N	Ngizim
ngj	\N	\N	Ngie
ngk	\N	\N	Dalabon
ngl	\N	\N	Lomwe
ngm	\N	\N	Ngatik Men's Creole
ngn	\N	\N	Ngwo
ngo	\N	\N	Ngoni
ngp	\N	\N	Ngulu
ngq	\N	\N	Ngurimi
ngr	\N	\N	Engdewu
ngs	\N	\N	Gvoko
ngt	\N	\N	Kriang
ngu	\N	\N	Guerrero Nahuatl
ngv	\N	\N	Nagumi
ngw	\N	\N	Ngwaba
ngx	\N	\N	Nggwahyi
ngy	\N	\N	Tibea
ngz	\N	\N	Ngungwel
nha	\N	\N	Nhanda
nhb	\N	\N	Beng
nhc	\N	\N	Tabasco Nahuatl
nhd	\N	\N	Chiripá
nhe	\N	\N	Eastern Huasteca Nahuatl
nhf	\N	\N	Nhuwala
nhg	\N	\N	Tetelcingo Nahuatl
nhh	\N	\N	Nahari
nhi	\N	\N	Zacatlán-Ahuacatlán-Tepetzintla Nahuatl
nhk	\N	\N	Isthmus-Cosoleacaque Nahuatl
nhm	\N	\N	Morelos Nahuatl
nhn	\N	\N	Central Nahuatl
nho	\N	\N	Takuu
nhp	\N	\N	Isthmus-Pajapan Nahuatl
nhq	\N	\N	Huaxcaleca Nahuatl
nhr	\N	\N	Naro
nht	\N	\N	Ometepec Nahuatl
nhu	\N	\N	Noone
nhv	\N	\N	Temascaltepec Nahuatl
nhw	\N	\N	Western Huasteca Nahuatl
nhx	\N	\N	Isthmus-Mecayapan Nahuatl
nhy	\N	\N	Northern Oaxaca Nahuatl
nhz	\N	\N	Santa María La Alta Nahuatl
nia	nia	\N	Nias
nib	\N	\N	Nakame
\N	nic	\N	Niger-Kordofanian languages
nid	\N	\N	Ngandi
nie	\N	\N	Niellim
nif	\N	\N	Nek
nig	\N	\N	Ngalakgan
nih	\N	\N	Nyiha (Tanzania)
nii	\N	\N	Nii
nij	\N	\N	Ngaju
nik	\N	\N	Southern Nicobarese
nil	\N	\N	Nila
nim	\N	\N	Nilamba
nin	\N	\N	Ninzo
nio	\N	\N	Nganasan
niq	\N	\N	Nandi
nir	\N	\N	Nimboran
nis	\N	\N	Nimi
nit	\N	\N	Southeastern Kolami
niu	niu	\N	Niuean
niv	\N	\N	Gilyak
niw	\N	\N	Nimo
nix	\N	\N	Hema
niy	\N	\N	Ngiti
niz	\N	\N	Ningil
nja	\N	\N	Nzanyi
njb	\N	\N	Nocte Naga
njd	\N	\N	Ndonde Hamba
njh	\N	\N	Lotha Naga
nji	\N	\N	Gudanji
njj	\N	\N	Njen
njl	\N	\N	Njalgulgule
njm	\N	\N	Angami Naga
njn	\N	\N	Liangmai Naga
njo	\N	\N	Ao Naga
njr	\N	\N	Njerep
njs	\N	\N	Nisa
njt	\N	\N	Ndyuka-Trio Pidgin
nju	\N	\N	Ngadjunmaya
njx	\N	\N	Kunyi
njy	\N	\N	Njyem
njz	\N	\N	Nyishi
nka	\N	\N	Nkoya
nkb	\N	\N	Khoibu Naga
nkc	\N	\N	Nkongho
nkd	\N	\N	Koireng
nke	\N	\N	Duke
nkf	\N	\N	Inpui Naga
nkg	\N	\N	Nekgini
nkh	\N	\N	Khezha Naga
nki	\N	\N	Thangal Naga
nkj	\N	\N	Nakai
nkk	\N	\N	Nokuku
nkm	\N	\N	Namat
nkn	\N	\N	Nkangala
nko	\N	\N	Nkonya
nkp	\N	\N	Niuatoputapu
nkq	\N	\N	Nkami
nkr	\N	\N	Nukuoro
nks	\N	\N	North Asmat
nkt	\N	\N	Nyika (Tanzania)
nku	\N	\N	Bouna Kulango
nkv	\N	\N	Nyika (Malawi and Zambia)
nkw	\N	\N	Nkutu
nkx	\N	\N	Nkoroo
nkz	\N	\N	Nkari
nld	nld / dut* 	nl	Dutch
nla	\N	\N	Ngombale
nlc	\N	\N	Nalca
nle	\N	\N	East Nyala
nlg	\N	\N	Gela
nli	\N	\N	Grangali
nlj	\N	\N	Nyali
nlk	\N	\N	Ninia Yali
nll	\N	\N	Nihali
nlm	\N	\N	Mankiyali
nlo	\N	\N	Ngul
nlq	\N	\N	Lao Naga
nlu	\N	\N	Nchumbulu
nlv	\N	\N	Orizaba Nahuatl
nlw	\N	\N	Walangama
nlx	\N	\N	Nahali
nly	\N	\N	Nyamal
nlz	\N	\N	Nalögo
nma	\N	\N	Maram Naga
nmb	\N	\N	Big Nambas
nmc	\N	\N	Ngam
nmd	\N	\N	Ndumu
nme	\N	\N	Mzieme Naga
nmf	\N	\N	Tangkhul Naga (India)
nmg	\N	\N	Kwasio
nmh	\N	\N	Monsang Naga
nmi	\N	\N	Nyam
nmj	\N	\N	Ngombe (Central African Republic)
nmk	\N	\N	Namakura
nml	\N	\N	Ndemli
nmm	\N	\N	Manangba
nmn	\N	\N	ǃXóõ
nmo	\N	\N	Moyon Naga
nmp	\N	\N	Nimanbur
nmq	\N	\N	Nambya
nmr	\N	\N	Nimbari
nms	\N	\N	Letemboi
nmt	\N	\N	Namonuito
nmu	\N	\N	Northeast Maidu
nmv	\N	\N	Ngamini
nmw	\N	\N	Nimoa
nmx	\N	\N	Nama (Papua New Guinea)
nmy	\N	\N	Namuyi
nmz	\N	\N	Nawdm
nno	nno	nn	Norwegian Nynorsk
nna	\N	\N	Nyangumarta
nnb	\N	\N	Nande
nnc	\N	\N	Nancere
nnd	\N	\N	West Ambae
nne	\N	\N	Ngandyera
nnf	\N	\N	Ngaing
nng	\N	\N	Maring Naga
nnh	\N	\N	Ngiemboon
nni	\N	\N	North Nuaulu
nnj	\N	\N	Nyangatom
nnk	\N	\N	Nankina
nnl	\N	\N	Northern Rengma Naga
nnm	\N	\N	Namia
nnn	\N	\N	Ngete
nnp	\N	\N	Wancho Naga
nnq	\N	\N	Ngindo
nnr	\N	\N	Narungga
nnt	\N	\N	Nanticoke
nnu	\N	\N	Dwang
nnv	\N	\N	Nugunu (Australia)
nnw	\N	\N	Southern Nuni
nny	\N	\N	Nyangga
nnz	\N	\N	Nda'nda'
nor	nor	no	Norwegian
noa	\N	\N	Woun Meu
noc	\N	\N	Nuk
nod	\N	\N	Northern Thai
noe	\N	\N	Nimadi
nof	\N	\N	Nomane
nog	nog	\N	Nogai
noh	\N	\N	Nomu
noi	\N	\N	Noiri
noj	\N	\N	Nonuya
nok	\N	\N	Nooksack
nol	\N	\N	Nomlaki
nom	\N	\N	Nocamán
non	non	\N	Old Norse
nop	\N	\N	Numanggang
noq	\N	\N	Ngongo
nos	\N	\N	Eastern Nisu
not	\N	\N	Nomatsiguenga
nou	\N	\N	Ewage-Notu
nov	\N	\N	Novial
now	\N	\N	Nyambo
noy	\N	\N	Noy
noz	\N	\N	Nayi
npa	\N	\N	Nar Phu
npb	\N	\N	Nupbikha
npg	\N	\N	Ponyo-Gongwang Naga
nph	\N	\N	Phom Naga
npi	\N	\N	Nepali (individual language)
npl	\N	\N	Southeastern Puebla Nahuatl
npn	\N	\N	Mondropolon
npo	\N	\N	Pochuri Naga
nps	\N	\N	Nipsan
npu	\N	\N	Puimei Naga
npx	\N	\N	Noipx
npy	\N	\N	Napu
nqg	\N	\N	Southern Nago
nqk	\N	\N	Kura Ede Nago
nql	\N	\N	Ngendelengo
nqm	\N	\N	Ndom
nqn	\N	\N	Nen
nqo	nqo	\N	N'Ko
nqq	\N	\N	Kyan-Karyaw Naga
nqy	\N	\N	Akyaung Ari Naga
nbl	nbl	nr	South Ndebele
nra	\N	\N	Ngom
nrb	\N	\N	Nara
nrc	\N	\N	Noric
nre	\N	\N	Southern Rengma Naga
nrf	\N	\N	Jèrriais
nrg	\N	\N	Narango
nri	\N	\N	Chokri Naga
nrk	\N	\N	Ngarla
nrl	\N	\N	Ngarluma
nrm	\N	\N	Narom
nrn	\N	\N	Norn
nrp	\N	\N	North Picene
nrr	\N	\N	Norra
nrt	\N	\N	Northern Kalapuya
nru	\N	\N	Narua
nrx	\N	\N	Ngurmbur
nrz	\N	\N	Lala
nsa	\N	\N	Sangtam Naga
nsc	\N	\N	Nshi
nsd	\N	\N	Southern Nisu
nse	\N	\N	Nsenga
nsf	\N	\N	Northwestern Nisu
nsg	\N	\N	Ngasa
nsh	\N	\N	Ngoshie
nsi	\N	\N	Nigerian Sign Language
nsk	\N	\N	Naskapi
nsl	\N	\N	Norwegian Sign Language
nsm	\N	\N	Sumi Naga
nsn	\N	\N	Nehan
nso	nso	\N	Pedi
nsp	\N	\N	Nepalese Sign Language
nsq	\N	\N	Northern Sierra Miwok
nsr	\N	\N	Maritime Sign Language
nss	\N	\N	Nali
nst	\N	\N	Tase Naga
nsu	\N	\N	Sierra Negra Nahuatl
nsv	\N	\N	Southwestern Nisu
nsw	\N	\N	Navut
nsx	\N	\N	Nsongo
nsy	\N	\N	Nasal
nsz	\N	\N	Nisenan
ntd	\N	\N	Northern Tidung
nte	\N	\N	Nathembo
ntg	\N	\N	Ngantangarra
nti	\N	\N	Natioro
ntj	\N	\N	Ngaanyatjarra
ntk	\N	\N	Ikoma-Nata-Isenye
ntm	\N	\N	Nateni
nto	\N	\N	Ntomba
ntp	\N	\N	Northern Tepehuan
ntr	\N	\N	Delo
ntu	\N	\N	Natügu
ntw	\N	\N	Nottoway
ntx	\N	\N	Tangkhul Naga (Myanmar)
nty	\N	\N	Mantsi
ntz	\N	\N	Natanzi
nua	\N	\N	Yuanga
\N	nub	\N	Nubian languages
nuc	\N	\N	Nukuini
nud	\N	\N	Ngala
nue	\N	\N	Ngundu
nuf	\N	\N	Nusu
nug	\N	\N	Nungali
nuh	\N	\N	Ndunda
nui	\N	\N	Ngumbi
nuj	\N	\N	Nyole
nuk	\N	\N	Nuu-chah-nulth
nul	\N	\N	Nusa Laut
num	\N	\N	Niuafo'ou
nun	\N	\N	Anong
nuo	\N	\N	Nguôn
nup	\N	\N	Nupe-Nupe-Tako
nuq	\N	\N	Nukumanu
nur	\N	\N	Nukuria
nus	\N	\N	Nuer
nut	\N	\N	Nung (Viet Nam)
nuu	\N	\N	Ngbundu
nuv	\N	\N	Northern Nuni
nuw	\N	\N	Nguluwan
nux	\N	\N	Mehek
nuy	\N	\N	Nunggubuyu
nuz	\N	\N	Tlamacazapa Nahuatl
nav	nav	nv	Navajo
nvh	\N	\N	Nasarian
nvm	\N	\N	Namiae
nvo	\N	\N	Nyokon
nwa	\N	\N	Nawathinehena
nwb	\N	\N	Nyabwa
nwc	nwc	\N	Classical Newari
nwe	\N	\N	Ngwe
nwg	\N	\N	Ngayawung
nwi	\N	\N	Southwest Tanna
nwm	\N	\N	Nyamusa-Molo
nwo	\N	\N	Nauo
nwr	\N	\N	Nawaru
nwx	\N	\N	Middle Newar
nwy	\N	\N	Nottoway-Meherrin
nxa	\N	\N	Nauete
nxd	\N	\N	Ngando (Democratic Republic of Congo)
nxe	\N	\N	Nage
nxg	\N	\N	Ngad'a
nxi	\N	\N	Nindi
nxk	\N	\N	Koki Naga
nxl	\N	\N	South Nuaulu
nxm	\N	\N	Numidian
nxn	\N	\N	Ngawun
nxo	\N	\N	Ndambomo
nxq	\N	\N	Naxi
nxr	\N	\N	Ninggerum
nxu	\N	\N	Narau
nxx	\N	\N	Nafri
nya	nya	ny	Nyanja
nyb	\N	\N	Nyangbo
nyc	\N	\N	Nyanga-li
nyd	\N	\N	Nyore
nye	\N	\N	Nyengo
nyf	\N	\N	Giryama
nyg	\N	\N	Nyindu
nyh	\N	\N	Nyikina
nyi	\N	\N	Ama (Sudan)
nyj	\N	\N	Nyanga
nyk	\N	\N	Nyaneka
nyl	\N	\N	Nyeu
nym	nym	\N	Nyamwezi
nyn	nyn	\N	Nyankole
nyo	nyo	\N	Nyoro
nyp	\N	\N	Nyang'i
nyq	\N	\N	Nayini
nyr	\N	\N	Nyiha (Malawi)
nys	\N	\N	Nyungar
nyt	\N	\N	Nyawaygi
nyu	\N	\N	Nyungwe
nyv	\N	\N	Nyulnyul
nyw	\N	\N	Nyaw
nyx	\N	\N	Nganyaywana
nyy	\N	\N	Nyakyusa-Ngonde
nza	\N	\N	Tigon Mbembe
nzb	\N	\N	Njebi
nzd	\N	\N	Nzadi
nzi	nzi	\N	Nzima
nzk	\N	\N	Nzakara
nzm	\N	\N	Zeme Naga
nzs	\N	\N	New Zealand Sign Language
nzu	\N	\N	Teke-Nzikou
nzy	\N	\N	Nzakambay
nzz	\N	\N	Nanga Dama Dogon
oaa	\N	\N	Orok
oac	\N	\N	Oroch
oar	\N	\N	Old Aramaic (up to 700 BCE)
oav	\N	\N	Old Avar
obi	\N	\N	Obispeño
obk	\N	\N	Southern Bontok
obl	\N	\N	Oblo
obm	\N	\N	Moabite
obo	\N	\N	Obo Manobo
obr	\N	\N	Old Burmese
obt	\N	\N	Old Breton
obu	\N	\N	Obulom
oci	oci	oc	Occitan (post 1500)
oca	\N	\N	Ocaina
och	\N	\N	Old Chinese
oco	\N	\N	Old Cornish
ocu	\N	\N	Atzingo Matlatzinca
oda	\N	\N	Odut
odk	\N	\N	Od
odt	\N	\N	Old Dutch
odu	\N	\N	Odual
ofo	\N	\N	Ofo
ofs	\N	\N	Old Frisian
ofu	\N	\N	Efutop
ogb	\N	\N	Ogbia
ogc	\N	\N	Ogbah
oge	\N	\N	Old Georgian
ogg	\N	\N	Ogbogolo
ogo	\N	\N	Khana
ogu	\N	\N	Ogbronuagum
oht	\N	\N	Old Hittite
ohu	\N	\N	Old Hungarian
oia	\N	\N	Oirata
oin	\N	\N	Inebu One
oji	oji	oj	Ojibwa
ojb	\N	\N	Northwestern Ojibwa
ojc	\N	\N	Central Ojibwa
ojg	\N	\N	Eastern Ojibwa
ojp	\N	\N	Old Japanese
ojs	\N	\N	Severn Ojibwa
ojv	\N	\N	Ontong Java
ojw	\N	\N	Western Ojibwa
oka	\N	\N	Okanagan
okb	\N	\N	Okobo
okd	\N	\N	Okodia
oke	\N	\N	Okpe (Southwestern Edo)
okg	\N	\N	Koko Babangk
okh	\N	\N	Koresh-e Rostam
oki	\N	\N	Okiek
okj	\N	\N	Oko-Juwoi
okk	\N	\N	Kwamtim One
okl	\N	\N	Old Kentish Sign Language
okm	\N	\N	Middle Korean (10th-16th cent.)
okn	\N	\N	Oki-No-Erabu
oko	\N	\N	Old Korean (3rd-9th cent.)
okr	\N	\N	Kirike
oks	\N	\N	Oko-Eni-Osayen
oku	\N	\N	Oku
okv	\N	\N	Orokaiva
okx	\N	\N	Okpe (Northwestern Edo)
ola	\N	\N	Walungge
old	\N	\N	Mochi
ole	\N	\N	Olekha
olk	\N	\N	Olkol
olm	\N	\N	Oloma
olo	\N	\N	Livvi
olr	\N	\N	Olrat
olt	\N	\N	Old Lithuanian
olu	\N	\N	Kuvale
orm	orm	om	Oromo
oma	\N	\N	Omaha-Ponca
omb	\N	\N	East Ambae
omc	\N	\N	Mochica
omg	\N	\N	Omagua
omi	\N	\N	Omi
omk	\N	\N	Omok
oml	\N	\N	Ombo
omn	\N	\N	Minoan
omo	\N	\N	Utarmbung
omp	\N	\N	Old Manipuri
omr	\N	\N	Old Marathi
omt	\N	\N	Omotik
omu	\N	\N	Omurano
omw	\N	\N	South Tairora
omx	\N	\N	Old Mon
ona	\N	\N	Ona
onb	\N	\N	Lingao
one	\N	\N	Oneida
ong	\N	\N	Olo
oni	\N	\N	Onin
onj	\N	\N	Onjob
onk	\N	\N	Kabore One
onn	\N	\N	Onobasulu
ono	\N	\N	Onondaga
onp	\N	\N	Sartang
onr	\N	\N	Northern One
ons	\N	\N	Ono
ont	\N	\N	Ontenu
onu	\N	\N	Unua
onw	\N	\N	Old Nubian
onx	\N	\N	Onin Based Pidgin
ood	\N	\N	Tohono O'odham
oog	\N	\N	Ong
oon	\N	\N	Önge
oor	\N	\N	Oorlams
oos	\N	\N	Old Ossetic
opa	\N	\N	Okpamheri
opk	\N	\N	Kopkaka
opm	\N	\N	Oksapmin
opo	\N	\N	Opao
opt	\N	\N	Opata
opy	\N	\N	Ofayé
ori	ori	or	Oriya (macrolanguage)
ora	\N	\N	Oroha
orc	\N	\N	Orma
ore	\N	\N	Orejón
org	\N	\N	Oring
orh	\N	\N	Oroqen
orn	\N	\N	Orang Kanaq
oro	\N	\N	Orokolo
orr	\N	\N	Oruma
ors	\N	\N	Orang Seletar
ort	\N	\N	Adivasi Oriya
oru	\N	\N	Ormuri
orv	\N	\N	Old Russian
orw	\N	\N	Oro Win
orx	\N	\N	Oro
ory	\N	\N	Odia
orz	\N	\N	Ormu
oss	oss	os	Ossetian
osa	osa	\N	Osage
osc	\N	\N	Oscan
osi	\N	\N	Osing
oso	\N	\N	Ososo
osp	\N	\N	Old Spanish
ost	\N	\N	Osatu
osu	\N	\N	Southern One
osx	\N	\N	Old Saxon
ota	ota	\N	Ottoman Turkish (1500-1928)
otb	\N	\N	Old Tibetan
otd	\N	\N	Ot Danum
ote	\N	\N	Mezquital Otomi
oti	\N	\N	Oti
otk	\N	\N	Old Turkish
otl	\N	\N	Tilapa Otomi
otm	\N	\N	Eastern Highland Otomi
otn	\N	\N	Tenango Otomi
\N	oto	\N	Otomian languages
otq	\N	\N	Querétaro Otomi
otr	\N	\N	Otoro
ots	\N	\N	Estado de México Otomi
ott	\N	\N	Temoaya Otomi
otu	\N	\N	Otuke
otw	\N	\N	Ottawa
otx	\N	\N	Texcatepec Otomi
oty	\N	\N	Old Tamil
otz	\N	\N	Ixtenco Otomi
oua	\N	\N	Tagargrent
oub	\N	\N	Glio-Oubi
oue	\N	\N	Oune
oui	\N	\N	Old Uighur
oum	\N	\N	Ouma
ovd	\N	\N	Elfdalian
owi	\N	\N	Owiniga
owl	\N	\N	Old Welsh
oyb	\N	\N	Oy
oyd	\N	\N	Oyda
oym	\N	\N	Wayampi
oyy	\N	\N	Oya'oya
ozm	\N	\N	Koonzime
pan	pan	pa	Panjabi
\N	paa	\N	Papuan languages
pab	\N	\N	Parecís
pac	\N	\N	Pacoh
pad	\N	\N	Paumarí
pae	\N	\N	Pagibete
paf	\N	\N	Paranawát
pag	pag	\N	Pangasinan
pah	\N	\N	Tenharim
pai	\N	\N	Pe
pak	\N	\N	Parakanã
pal	pal	\N	Pahlavi
pam	pam	\N	Pampanga
pao	\N	\N	Northern Paiute
pap	pap	\N	Papiamento
paq	\N	\N	Parya
par	\N	\N	Panamint
pas	\N	\N	Papasena
pat	\N	\N	Papitalai
pau	pau	\N	Palauan
pav	\N	\N	Pakaásnovos
paw	\N	\N	Pawnee
pax	\N	\N	Pankararé
pay	\N	\N	Pech
paz	\N	\N	Pankararú
pbb	\N	\N	Páez
pbc	\N	\N	Patamona
pbe	\N	\N	Mezontla Popoloca
pbf	\N	\N	Coyotepec Popoloca
pbg	\N	\N	Paraujano
pbh	\N	\N	E'ñapa Woromaipu
pbi	\N	\N	Parkwa
pbl	\N	\N	Mak (Nigeria)
pbm	\N	\N	Puebla Mazatec
pbn	\N	\N	Kpasam
pbo	\N	\N	Papel
pbp	\N	\N	Badyara
pbr	\N	\N	Pangwa
pbs	\N	\N	Central Pame
pbt	\N	\N	Southern Pashto
pbu	\N	\N	Northern Pashto
pbv	\N	\N	Pnar
pby	\N	\N	Pyu (Papua New Guinea)
pca	\N	\N	Santa Inés Ahuatempan Popoloca
pcb	\N	\N	Pear
pcc	\N	\N	Bouyei
pcd	\N	\N	Picard
pce	\N	\N	Ruching Palaung
pcf	\N	\N	Paliyan
pcg	\N	\N	Paniya
pch	\N	\N	Pardhan
pci	\N	\N	Duruwa
pcj	\N	\N	Parenga
pck	\N	\N	Paite Chin
pcl	\N	\N	Pardhi
pcm	\N	\N	Nigerian Pidgin
pcn	\N	\N	Piti
pcp	\N	\N	Pacahuara
pcw	\N	\N	Pyapun
pda	\N	\N	Anam
pdc	pdc	\N	Pennsylvania German
pdi	\N	\N	Pa Di
pdn	\N	\N	Podena
pdo	\N	\N	Padoe
pdt	\N	\N	Plautdietsch
pdu	\N	\N	Kayan
pea	\N	\N	Peranakan Indonesian
peb	\N	\N	Eastern Pomo
ped	\N	\N	Mala (Papua New Guinea)
pee	\N	\N	Taje
pef	\N	\N	Northeastern Pomo
peg	\N	\N	Pengo
peh	\N	\N	Bonan
pei	\N	\N	Chichimeca-Jonaz
pej	\N	\N	Northern Pomo
pek	\N	\N	Penchal
pel	\N	\N	Pekal
pem	\N	\N	Phende
peo	peo	\N	Old Persian (ca. 600-400 B.C.)
pep	\N	\N	Kunja
peq	\N	\N	Southern Pomo
pes	\N	\N	Iranian Persian
pev	\N	\N	Pémono
pex	\N	\N	Petats
pey	\N	\N	Petjo
pez	\N	\N	Eastern Penan
pfa	\N	\N	Pááfang
pfe	\N	\N	Peere
pfl	\N	\N	Pfaelzisch
pga	\N	\N	Sudanese Creole Arabic
pgd	\N	\N	Gāndhārī
pgg	\N	\N	Pangwali
pgi	\N	\N	Pagi
pgk	\N	\N	Rerep
pgl	\N	\N	Primitive Irish
pgn	\N	\N	Paelignian
pgs	\N	\N	Pangseng
pgu	\N	\N	Pagu
pgz	\N	\N	Papua New Guinean Sign Language
pha	\N	\N	Pa-Hng
phd	\N	\N	Phudagi
phg	\N	\N	Phuong
phh	\N	\N	Phukha
\N	phi	\N	Philippine languages
phk	\N	\N	Phake
phl	\N	\N	Phalura
phm	\N	\N	Phimbi
phn	phn	\N	Phoenician
pho	\N	\N	Phunoi
phq	\N	\N	Phana'
phr	\N	\N	Pahari-Potwari
pht	\N	\N	Phu Thai
phu	\N	\N	Phuan
phv	\N	\N	Pahlavani
phw	\N	\N	Phangduwali
pli	pli	pi	Pali
pia	\N	\N	Pima Bajo
pib	\N	\N	Yine
pic	\N	\N	Pinji
pid	\N	\N	Piaroa
pie	\N	\N	Piro
pif	\N	\N	Pingelapese
pig	\N	\N	Pisabo
pih	\N	\N	Pitcairn-Norfolk
pii	\N	\N	Pini
pij	\N	\N	Pijao
pil	\N	\N	Yom
pim	\N	\N	Powhatan
pin	\N	\N	Piame
pio	\N	\N	Piapoco
pip	\N	\N	Pero
pir	\N	\N	Piratapuyo
pis	\N	\N	Pijin
pit	\N	\N	Pitta Pitta
piu	\N	\N	Pintupi-Luritja
piv	\N	\N	Pileni
piw	\N	\N	Pimbwe
pix	\N	\N	Piu
piy	\N	\N	Piya-Kwonci
piz	\N	\N	Pije
pjt	\N	\N	Pitjantjatjara
pka	\N	\N	Ardhamāgadhī Prākrit
pkb	\N	\N	Pokomo
pkc	\N	\N	Paekche
pkg	\N	\N	Pak-Tong
pkh	\N	\N	Pankhu
pkn	\N	\N	Pakanha
pko	\N	\N	Pökoot
pkp	\N	\N	Pukapuka
pkr	\N	\N	Attapady Kurumba
pks	\N	\N	Pakistan Sign Language
pkt	\N	\N	Maleng
pku	\N	\N	Paku
pol	pol	pl	Polish
pla	\N	\N	Miani
plb	\N	\N	Polonombauk
plc	\N	\N	Central Palawano
pld	\N	\N	Polari
ple	\N	\N	Palu'e
plg	\N	\N	Pilagá
plh	\N	\N	Paulohi
plj	\N	\N	Polci
plk	\N	\N	Kohistani Shina
pll	\N	\N	Shwe Palaung
pln	\N	\N	Palenquero
plo	\N	\N	Oluta Popoluca
plp	\N	\N	Palpa
plq	\N	\N	Palaic
plr	\N	\N	Palaka Senoufo
pls	\N	\N	San Marcos Tlacoyalco Popoloca
plt	\N	\N	Plateau Malagasy
plu	\N	\N	Palikúr
plv	\N	\N	Southwest Palawano
plw	\N	\N	Brooke's Point Palawano
ply	\N	\N	Bolyu
plz	\N	\N	Paluan
pma	\N	\N	Paama
pmb	\N	\N	Pambia
pmd	\N	\N	Pallanganmiddang
pme	\N	\N	Pwaamei
pmf	\N	\N	Pamona
pmh	\N	\N	Māhārāṣṭri Prākrit
pmi	\N	\N	Northern Pumi
pmj	\N	\N	Southern Pumi
pmk	\N	\N	Pamlico
pml	\N	\N	Lingua Franca
pmm	\N	\N	Pomo
pmn	\N	\N	Pam
pmo	\N	\N	Pom
pmq	\N	\N	Northern Pame
pmr	\N	\N	Paynamar
pms	\N	\N	Piemontese
pmt	\N	\N	Tuamotuan
pmw	\N	\N	Plains Miwok
pmx	\N	\N	Poumei Naga
pmy	\N	\N	Papuan Malay
pmz	\N	\N	Southern Pame
pna	\N	\N	Punan Bah-Biau
pnb	\N	\N	Western Panjabi
pnc	\N	\N	Pannei
pnd	\N	\N	Mpinda
pne	\N	\N	Western Penan
png	\N	\N	Pongu
pnh	\N	\N	Penrhyn
pni	\N	\N	Aoheng
pnj	\N	\N	Pinjarup
pnk	\N	\N	Paunaka
pnl	\N	\N	Paleni
pnm	\N	\N	Punan Batu 1
pnn	\N	\N	Pinai-Hagahai
pno	\N	\N	Panobo
pnp	\N	\N	Pancana
pnq	\N	\N	Pana (Burkina Faso)
pnr	\N	\N	Panim
pns	\N	\N	Ponosakan
pnt	\N	\N	Pontic
pnu	\N	\N	Jiongnai Bunu
pnv	\N	\N	Pinigura
pnw	\N	\N	Banyjima
pnx	\N	\N	Phong-Kniang
pny	\N	\N	Pinyin
pnz	\N	\N	Pana (Central African Republic)
poc	\N	\N	Poqomam
poe	\N	\N	San Juan Atzingo Popoloca
pof	\N	\N	Poke
pog	\N	\N	Potiguára
poh	\N	\N	Poqomchi'
poi	\N	\N	Highland Popoluca
pok	\N	\N	Pokangá
pom	\N	\N	Southeastern Pomo
pon	pon	\N	Pohnpeian
poo	\N	\N	Central Pomo
pop	\N	\N	Pwapwâ
poq	\N	\N	Texistepec Popoluca
pos	\N	\N	Sayula Popoluca
post	\N	\N	postal code
pot	\N	\N	Potawatomi
pov	\N	\N	Upper Guinea Crioulo
pow	\N	\N	San Felipe Otlaltepec Popoloca
pox	\N	\N	Polabian
poy	\N	\N	Pogolo
ppe	\N	\N	Papi
ppi	\N	\N	Paipai
ppk	\N	\N	Uma
ppl	\N	\N	Pipil
ppm	\N	\N	Papuma
ppn	\N	\N	Papapana
ppo	\N	\N	Folopa
ppp	\N	\N	Pelende
ppq	\N	\N	Pei
pps	\N	\N	San Luís Temalacayuca Popoloca
ppt	\N	\N	Pare
ppu	\N	\N	Papora
pqa	\N	\N	Pa'a
pqm	\N	\N	Malecite-Passamaquoddy
\N	pra	\N	Prakrit languages
prc	\N	\N	Parachi
prd	\N	\N	Parsi-Dari
pre	\N	\N	Principense
prf	\N	\N	Paranan
prg	\N	\N	Prussian
prh	\N	\N	Porohanon
pri	\N	\N	Paicî
prk	\N	\N	Parauk
prl	\N	\N	Peruvian Sign Language
prm	\N	\N	Kibiri
prn	\N	\N	Prasuni
pro	pro	\N	Old Provençal (to 1500)
prp	\N	\N	Parsi
prq	\N	\N	Ashéninka Perené
prr	\N	\N	Puri
prs	\N	\N	Dari
prt	\N	\N	Phai
pru	\N	\N	Puragi
prw	\N	\N	Parawen
prx	\N	\N	Purik
prz	\N	\N	Providencia Sign Language
pus	pus	ps	Pushto
psa	\N	\N	Asue Awyu
psc	\N	\N	Persian Sign Language
psd	\N	\N	Plains Indian Sign Language
pse	\N	\N	Central Malay
psg	\N	\N	Penang Sign Language
psh	\N	\N	Southwest Pashai
psi	\N	\N	Southeast Pashai
psl	\N	\N	Puerto Rican Sign Language
psm	\N	\N	Pauserna
psn	\N	\N	Panasuan
pso	\N	\N	Polish Sign Language
psp	\N	\N	Philippine Sign Language
psq	\N	\N	Pasi
psr	\N	\N	Portuguese Sign Language
pss	\N	\N	Kaulong
pst	\N	\N	Central Pashto
psu	\N	\N	Sauraseni Prākrit
psw	\N	\N	Port Sandwich
psy	\N	\N	Piscataway
por	por	pt	Portuguese
pta	\N	\N	Pai Tavytera
pth	\N	\N	Pataxó Hã-Ha-Hãe
pti	\N	\N	Pindiini
ptn	\N	\N	Patani
pto	\N	\N	Zo'é
ptp	\N	\N	Patep
ptq	\N	\N	Pattapu
ptr	\N	\N	Piamatsina
ptt	\N	\N	Enrekang
ptu	\N	\N	Bambam
ptv	\N	\N	Port Vato
ptw	\N	\N	Pentlatch
pty	\N	\N	Pathiya
pua	\N	\N	Western Highland Purepecha
pub	\N	\N	Purum
puc	\N	\N	Punan Merap
pud	\N	\N	Punan Aput
pue	\N	\N	Puelche
puf	\N	\N	Punan Merah
pug	\N	\N	Phuie
pui	\N	\N	Puinave
puj	\N	\N	Punan Tubu
pum	\N	\N	Puma
puo	\N	\N	Puoc
pup	\N	\N	Pulabu
puq	\N	\N	Puquina
pur	\N	\N	Puruborá
put	\N	\N	Putoh
puu	\N	\N	Punu
puw	\N	\N	Puluwatese
pux	\N	\N	Puare
puy	\N	\N	Purisimeño
pwa	\N	\N	Pawaia
pwb	\N	\N	Panawa
pwg	\N	\N	Gapapaiwa
pwi	\N	\N	Patwin
pwm	\N	\N	Molbog
pwn	\N	\N	Paiwan
pwo	\N	\N	Pwo Western Karen
pwr	\N	\N	Powari
pww	\N	\N	Pwo Northern Karen
pxm	\N	\N	Quetzaltepec Mixe
pye	\N	\N	Pye Krumen
pym	\N	\N	Fyam
pyn	\N	\N	Poyanáwa
pys	\N	\N	Paraguayan Sign Language
pyu	\N	\N	Puyuma
pyx	\N	\N	Pyu (Myanmar)
pyy	\N	\N	Pyen
pzn	\N	\N	Para Naga
que	que	qu	Quechua
qua	\N	\N	Quapaw
qub	\N	\N	Huallaga Huánuco Quechua
quc	\N	\N	K'iche'
qud	\N	\N	Calderón Highland Quichua
quf	\N	\N	Lambayeque Quechua
qug	\N	\N	Chimborazo Highland Quichua
quh	\N	\N	South Bolivian Quechua
qui	\N	\N	Quileute
quk	\N	\N	Chachapoyas Quechua
qul	\N	\N	North Bolivian Quechua
qum	\N	\N	Sipacapense
qun	\N	\N	Quinault
qup	\N	\N	Southern Pastaza Quechua
quq	\N	\N	Quinqui
qur	\N	\N	Yanahuanca Pasco Quechua
qus	\N	\N	Santiago del Estero Quichua
quv	\N	\N	Sacapulteco
quw	\N	\N	Tena Lowland Quichua
qux	\N	\N	Yauyos Quechua
quy	\N	\N	Ayacucho Quechua
quz	\N	\N	Cusco Quechua
qva	\N	\N	Ambo-Pasco Quechua
qvc	\N	\N	Cajamarca Quechua
qve	\N	\N	Eastern Apurímac Quechua
qvh	\N	\N	Huamalíes-Dos de Mayo Huánuco Quechua
qvi	\N	\N	Imbabura Highland Quichua
qvj	\N	\N	Loja Highland Quichua
qvl	\N	\N	Cajatambo North Lima Quechua
qvm	\N	\N	Margos-Yarowilca-Lauricocha Quechua
qvn	\N	\N	North Junín Quechua
qvo	\N	\N	Napo Lowland Quechua
qvp	\N	\N	Pacaraos Quechua
qvs	\N	\N	San Martín Quechua
qvw	\N	\N	Huaylla Wanca Quechua
qvy	\N	\N	Queyu
qvz	\N	\N	Northern Pastaza Quichua
qwa	\N	\N	Corongo Ancash Quechua
qwc	\N	\N	Classical Quechua
qwh	\N	\N	Huaylas Ancash Quechua
qwm	\N	\N	Kuman (Russia)
qws	\N	\N	Sihuas Ancash Quechua
qwt	\N	\N	Kwalhioqua-Tlatskanai
qxa	\N	\N	Chiquián Ancash Quechua
qxc	\N	\N	Chincha Quechua
qxh	\N	\N	Panao Huánuco Quechua
qxl	\N	\N	Salasaca Highland Quichua
qxn	\N	\N	Northern Conchucos Ancash Quechua
qxo	\N	\N	Southern Conchucos Ancash Quechua
qxp	\N	\N	Puno Quechua
qxq	\N	\N	Qashqa'i
qxr	\N	\N	Cañar Highland Quichua
qxs	\N	\N	Southern Qiang
qxt	\N	\N	Santa Ana de Tusi Pasco Quechua
qxu	\N	\N	Arequipa-La Unión Quechua
qxw	\N	\N	Jauja Wanca Quechua
qya	\N	\N	Quenya
qyp	\N	\N	Quiripi
raa	\N	\N	Dungmali
rab	\N	\N	Camling
rac	\N	\N	Rasawa
rad	\N	\N	Rade
raf	\N	\N	Western Meohang
rag	\N	\N	Logooli
rah	\N	\N	Rabha
rai	\N	\N	Ramoaaina
raj	raj	\N	Rajasthani
rak	\N	\N	Tulu-Bohuai
ral	\N	\N	Ralte
ram	\N	\N	Canela
ran	\N	\N	Riantana
rao	\N	\N	Rao
rap	rap	\N	Rapanui
raq	\N	\N	Saam
rar	rar	\N	Rarotongan
ras	\N	\N	Tegali
rat	\N	\N	Razajerdi
rau	\N	\N	Raute
rav	\N	\N	Sampang
raw	\N	\N	Rawang
rax	\N	\N	Rang
ray	\N	\N	Rapa
raz	\N	\N	Rahambuu
rbb	\N	\N	Rumai Palaung
rbk	\N	\N	Northern Bontok
rbl	\N	\N	Miraya Bikol
rbp	\N	\N	Barababaraba
rcf	\N	\N	Réunion Creole French
rdb	\N	\N	Rudbari
rea	\N	\N	Rerau
reb	\N	\N	Rembong
ree	\N	\N	Rejang Kayan
reg	\N	\N	Kara (Tanzania)
rei	\N	\N	Reli
rej	\N	\N	Rejang
rel	\N	\N	Rendille
rem	\N	\N	Remo
ren	\N	\N	Rengao
rer	\N	\N	Rer Bare
res	\N	\N	Reshe
ret	\N	\N	Retta
rey	\N	\N	Reyesano
rga	\N	\N	Roria
rge	\N	\N	Romano-Greek
rgk	\N	\N	Rangkas
rgn	\N	\N	Romagnol
rgr	\N	\N	Resígaro
rgs	\N	\N	Southern Roglai
rgu	\N	\N	Ringgou
rhg	\N	\N	Rohingya
rhp	\N	\N	Yahang
ria	\N	\N	Riang (India)
rif	\N	\N	Tarifit
ril	\N	\N	Riang Lang
rim	\N	\N	Nyaturu
rin	\N	\N	Nungu
rir	\N	\N	Ribun
rit	\N	\N	Ritharrngu
riu	\N	\N	Riung
rjg	\N	\N	Rajong
rji	\N	\N	Raji
rjs	\N	\N	Rajbanshi
rka	\N	\N	Kraol
rkb	\N	\N	Rikbaktsa
rkh	\N	\N	Rakahanga-Manihiki
rki	\N	\N	Rakhine
rkm	\N	\N	Marka
rkt	\N	\N	Rangpuri
rkw	\N	\N	Arakwal
roh	roh	rm	Romansh
rma	\N	\N	Rama
rmb	\N	\N	Rembarrnga
rmc	\N	\N	Carpathian Romani
rmd	\N	\N	Traveller Danish
rme	\N	\N	Angloromani
rmf	\N	\N	Kalo Finnish Romani
rmg	\N	\N	Traveller Norwegian
rmh	\N	\N	Murkim
rmi	\N	\N	Lomavren
rmk	\N	\N	Romkun
rml	\N	\N	Baltic Romani
rmm	\N	\N	Roma
rmn	\N	\N	Balkan Romani
rmo	\N	\N	Sinte Romani
rmp	\N	\N	Rempi
rmq	\N	\N	Caló
rms	\N	\N	Romanian Sign Language
rmt	\N	\N	Domari
rmu	\N	\N	Tavringer Romani
rmv	\N	\N	Romanova
rmw	\N	\N	Welsh Romani
rmx	\N	\N	Romam
rmy	\N	\N	Vlax Romani
rmz	\N	\N	Marma
run	run	rn	Rundi
rnd	\N	\N	Ruund
rng	\N	\N	Ronga
rnl	\N	\N	Ranglong
rnn	\N	\N	Roon
rnp	\N	\N	Rongpo
rnr	\N	\N	Nari Nari
rnw	\N	\N	Rungwa
ron	ron / rum* 	ro	Romanian
\N	roa	\N	Romance languages
rob	\N	\N	Tae'
roc	\N	\N	Cacgia Roglai
rod	\N	\N	Rogo
roe	\N	\N	Ronji
rof	\N	\N	Rombo
rog	\N	\N	Northern Roglai
rol	\N	\N	Romblomanon
rom	rom	\N	Romany
roo	\N	\N	Rotokas
rop	\N	\N	Kriol
ror	\N	\N	Rongga
rou	\N	\N	Runga
row	\N	\N	Dela-Oenale
rpn	\N	\N	Repanbitip
rpt	\N	\N	Rapting
rri	\N	\N	Ririo
rro	\N	\N	Waima
rrt	\N	\N	Arritinngithigh
rsb	\N	\N	Romano-Serbian
rsl	\N	\N	Russian Sign Language
rsm	\N	\N	Miriwoong Sign Language
rtc	\N	\N	Rungtu Chin
rth	\N	\N	Ratahan
rtm	\N	\N	Rotuman
rts	\N	\N	Yurats
rtw	\N	\N	Rathawi
rus	rus	ru	Russian
rub	\N	\N	Gungu
ruc	\N	\N	Ruuli
rue	\N	\N	Rusyn
ruf	\N	\N	Luguru
rug	\N	\N	Roviana
ruh	\N	\N	Ruga
rui	\N	\N	Rufiji
ruk	\N	\N	Che
ruo	\N	\N	Istro Romanian
rup	rup	\N	Macedo-Romanian
ruq	\N	\N	Megleno Romanian
rut	\N	\N	Rutul
ruu	\N	\N	Lanas Lobu
ruy	\N	\N	Mala (Nigeria)
ruz	\N	\N	Ruma
kin	kin	rw	Kinyarwanda
rwa	\N	\N	Rawo
rwk	\N	\N	Rwa
rwm	\N	\N	Amba (Uganda)
rwo	\N	\N	Rawa
rwr	\N	\N	Marwari (India)
rxd	\N	\N	Ngardi
rxw	\N	\N	Karuwali
ryn	\N	\N	Northern Amami-Oshima
rys	\N	\N	Yaeyama
ryu	\N	\N	Central Okinawan
rzh	\N	\N	Rāziḥī
san	san	sa	Sanskrit
saa	\N	\N	Saba
sab	\N	\N	Buglere
sac	\N	\N	Meskwaki
sad	sad	\N	Sandawe
sae	\N	\N	Sabanê
saf	\N	\N	Safaliba
sah	sah	\N	Yakut
\N	sai	\N	South American Indian (Other)
saj	\N	\N	Sahu
sak	\N	\N	Sake
\N	sal	\N	Salishan languages
sam	sam	\N	Samaritan Aramaic
sao	\N	\N	Sause
saq	\N	\N	Samburu
sar	\N	\N	Saraveca
sas	sas	\N	Sasak
sat	sat	\N	Santali
sau	\N	\N	Saleman
sav	\N	\N	Saafi-Saafi
saw	\N	\N	Sawi
sax	\N	\N	Sa
say	\N	\N	Saya
saz	\N	\N	Saurashtra
sba	\N	\N	Ngambay
sbb	\N	\N	Simbo
sbc	\N	\N	Kele (Papua New Guinea)
sbd	\N	\N	Southern Samo
sbe	\N	\N	Saliba
sbf	\N	\N	Chabu
sbg	\N	\N	Seget
sbh	\N	\N	Sori-Harengan
sbi	\N	\N	Seti
sbj	\N	\N	Surbakhal
sbk	\N	\N	Safwa
sbl	\N	\N	Botolan Sambal
sbm	\N	\N	Sagala
sbn	\N	\N	Sindhi Bhil
sbo	\N	\N	Sabüm
sbp	\N	\N	Sangu (Tanzania)
sbq	\N	\N	Sileibi
sbr	\N	\N	Sembakung Murut
sbs	\N	\N	Subiya
sbt	\N	\N	Kimki
sbu	\N	\N	Stod Bhoti
sbv	\N	\N	Sabine
sbw	\N	\N	Simba
sbx	\N	\N	Seberuang
sby	\N	\N	Soli
sbz	\N	\N	Sara Kaba
srd	srd	sc	Sardinian
scb	\N	\N	Chut
sce	\N	\N	Dongxiang
scf	\N	\N	San Miguel Creole French
scg	\N	\N	Sanggau
sch	\N	\N	Sakachep
sci	\N	\N	Sri Lankan Creole Malay
sck	\N	\N	Sadri
scl	\N	\N	Shina
scn	scn	\N	Sicilian
sco	sco	\N	Scots
scp	\N	\N	Hyolmo
scq	\N	\N	Sa'och
scs	\N	\N	North Slavey
sct	\N	\N	Southern Katang
scu	\N	\N	Shumcho
scv	\N	\N	Sheni
scw	\N	\N	Sha
scx	\N	\N	Sicel
snd	snd	sd	Sindhi
sda	\N	\N	Toraja-Sa'dan
sdb	\N	\N	Shabak
sdc	\N	\N	Sassarese Sardinian
sde	\N	\N	Surubu
sdf	\N	\N	Sarli
sdg	\N	\N	Savi
sdh	\N	\N	Southern Kurdish
sdj	\N	\N	Suundi
sdk	\N	\N	Sos Kundi
sdl	\N	\N	Saudi Arabian Sign Language
sdm	\N	\N	Semandang
sdn	\N	\N	Gallurese Sardinian
sdo	\N	\N	Bukar-Sadung Bidayuh
sdp	\N	\N	Sherdukpen
sdr	\N	\N	Oraon Sadri
sds	\N	\N	Sened
sdt	\N	\N	Shuadit
sdu	\N	\N	Sarudu
sdx	\N	\N	Sibu Melanau
sdz	\N	\N	Sallands
sme	sme	se	Northern Sami
sea	\N	\N	Semai
seb	\N	\N	Shempire Senoufo
sec	\N	\N	Sechelt
sed	\N	\N	Sedang
see	\N	\N	Seneca
sef	\N	\N	Cebaara Senoufo
seg	\N	\N	Segeju
seh	\N	\N	Sena
sei	\N	\N	Seri
sej	\N	\N	Sene
sek	\N	\N	Sekani
sel	sel	\N	Selkup
\N	sem	\N	Semitic languages
sen	\N	\N	Nanerigé Sénoufo
seo	\N	\N	Suarmin
sep	\N	\N	Sìcìté Sénoufo
seq	\N	\N	Senara Sénoufo
ser	\N	\N	Serrano
ses	\N	\N	Koyraboro Senni Songhai
set	\N	\N	Sentani
seu	\N	\N	Serui-Laut
sev	\N	\N	Nyarafolo Senoufo
sew	\N	\N	Sewa Bay
sey	\N	\N	Secoya
sez	\N	\N	Senthang Chin
sfb	\N	\N	Langue des signes de Belgique Francophone
sfe	\N	\N	Eastern Subanen
sfm	\N	\N	Small Flowery Miao
sfs	\N	\N	South African Sign Language
sfw	\N	\N	Sehwi
sag	sag	sg	Sango
sga	sga	\N	Old Irish (to 900)
sgb	\N	\N	Mag-antsi Ayta
sgc	\N	\N	Kipsigis
sgd	\N	\N	Surigaonon
sge	\N	\N	Segai
sgg	\N	\N	Swiss-German Sign Language
sgh	\N	\N	Shughni
sgi	\N	\N	Suga
sgj	\N	\N	Surgujia
sgk	\N	\N	Sangkong
sgm	\N	\N	Singa
\N	sgn	\N	Sign Languages
sgp	\N	\N	Singpho
sgr	\N	\N	Sangisari
sgs	\N	\N	Samogitian
sgt	\N	\N	Brokpake
sgu	\N	\N	Salas
sgw	\N	\N	Sebat Bet Gurage
sgx	\N	\N	Sierra Leone Sign Language
sgy	\N	\N	Sanglechi
sgz	\N	\N	Sursurunga
hbs	\N	sh	Serbo-Croatian
sha	\N	\N	Shall-Zwall
shb	\N	\N	Ninam
shc	\N	\N	Sonde
shd	\N	\N	Kundal Shahi
she	\N	\N	Sheko
shg	\N	\N	Shua
shh	\N	\N	Shoshoni
shi	\N	\N	Tachelhit
shj	\N	\N	Shatt
shk	\N	\N	Shilluk
shl	\N	\N	Shendu
shm	\N	\N	Shahrudi
shn	shn	\N	Shan
sho	\N	\N	Shanga
shp	\N	\N	Shipibo-Conibo
shq	\N	\N	Sala
shr	\N	\N	Shi
shs	\N	\N	Shuswap
sht	\N	\N	Shasta
shu	\N	\N	Chadian Arabic
shv	\N	\N	Shehri
shw	\N	\N	Shwai
shx	\N	\N	She
shy	\N	\N	Tachawit
shz	\N	\N	Syenara Senoufo
sin	sin	si	Sinhala
sia	\N	\N	Akkala Sami
sib	\N	\N	Sebop
sid	sid	\N	Sidamo
sie	\N	\N	Simaa
sif	\N	\N	Siamou
sig	\N	\N	Paasaal
sih	\N	\N	Zire
sii	\N	\N	Shom Peng
sij	\N	\N	Numbami
sik	\N	\N	Sikiana
sil	\N	\N	Tumulung Sisaala
sim	\N	\N	Mende (Papua New Guinea)
\N	sio	\N	Siouan languages
sip	\N	\N	Sikkimese
siq	\N	\N	Sonia
sir	\N	\N	Siri
sis	\N	\N	Siuslaw
\N	sit	\N	Sino-Tibetan languages
siu	\N	\N	Sinagen
siv	\N	\N	Sumariup
siw	\N	\N	Siwai
six	\N	\N	Sumau
siy	\N	\N	Sivandi
siz	\N	\N	Siwi
sja	\N	\N	Epena
sjb	\N	\N	Sajau Basap
sjd	\N	\N	Kildin Sami
sje	\N	\N	Pite Sami
sjg	\N	\N	Assangori
sjk	\N	\N	Kemi Sami
sjl	\N	\N	Sajalong
sjm	\N	\N	Mapun
sjn	\N	\N	Sindarin
sjo	\N	\N	Xibe
sjp	\N	\N	Surjapuri
sjr	\N	\N	Siar-Lak
sjs	\N	\N	Senhaja De Srair
sjt	\N	\N	Ter Sami
sju	\N	\N	Ume Sami
sjw	\N	\N	Shawnee
slk	slk / slo* 	sk	Slovak
ska	\N	\N	Skagit
skb	\N	\N	Saek
skc	\N	\N	Ma Manda
skd	\N	\N	Southern Sierra Miwok
ske	\N	\N	Seke (Vanuatu)
skf	\N	\N	Sakirabiá
skg	\N	\N	Sakalava Malagasy
skh	\N	\N	Sikule
ski	\N	\N	Sika
skj	\N	\N	Seke (Nepal)
skm	\N	\N	Kutong
skn	\N	\N	Kolibugan Subanon
sko	\N	\N	Seko Tengah
skp	\N	\N	Sekapan
skq	\N	\N	Sininkere
skr	\N	\N	Saraiki
sks	\N	\N	Maia
skt	\N	\N	Sakata
sku	\N	\N	Sakao
skv	\N	\N	Skou
skw	\N	\N	Skepi Creole Dutch
skx	\N	\N	Seko Padang
sky	\N	\N	Sikaiana
skz	\N	\N	Sekar
slv	slv	sl	Slovenian
\N	sla	\N	Slavic languages
slc	\N	\N	Sáliba
sld	\N	\N	Sissala
sle	\N	\N	Sholaga
slf	\N	\N	Swiss-Italian Sign Language
slg	\N	\N	Selungai Murut
slh	\N	\N	Southern Puget Sound Salish
sli	\N	\N	Lower Silesian
slj	\N	\N	Salumá
sll	\N	\N	Salt-Yui
slm	\N	\N	Pangutaran Sama
sln	\N	\N	Salinan
slp	\N	\N	Lamaholot
slq	\N	\N	Salchuq
slr	\N	\N	Salar
sls	\N	\N	Singapore Sign Language
slt	\N	\N	Sila
slu	\N	\N	Selaru
slw	\N	\N	Sialum
slx	\N	\N	Salampasu
sly	\N	\N	Selayar
slz	\N	\N	Ma'ya
smo	smo	sm	Samoan
sma	sma	\N	Southern Sami
smb	\N	\N	Simbari
smc	\N	\N	Som
smd	\N	\N	Sama
smf	\N	\N	Auwe
smg	\N	\N	Simbali
smh	\N	\N	Samei
\N	smi	\N	Sami languages
smj	smj	\N	Lule Sami
smk	\N	\N	Bolinao
sml	\N	\N	Central Sama
smm	\N	\N	Musasa
smn	smn	\N	Inari Sami
smp	\N	\N	Samaritan
smq	\N	\N	Samo
smr	\N	\N	Simeulue
sms	sms	\N	Skolt Sami
smt	\N	\N	Simte
smu	\N	\N	Somray
smv	\N	\N	Samvedi
smw	\N	\N	Sumbawa
smx	\N	\N	Samba
smy	\N	\N	Semnani
smz	\N	\N	Simeku
sna	sna	sn	Shona
snb	\N	\N	Sebuyau
snc	\N	\N	Sinaugoro
sne	\N	\N	Bau Bidayuh
snf	\N	\N	Noon
sng	\N	\N	Sanga (Democratic Republic of Congo)
sni	\N	\N	Sensi
snj	\N	\N	Riverain Sango
snk	snk	\N	Soninke
snl	\N	\N	Sangil
snm	\N	\N	Southern Ma'di
snn	\N	\N	Siona
sno	\N	\N	Snohomish
snp	\N	\N	Siane
snq	\N	\N	Sangu (Gabon)
snr	\N	\N	Sihan
sns	\N	\N	South West Bay
snu	\N	\N	Senggi
snv	\N	\N	Sa'ban
snw	\N	\N	Selee
snx	\N	\N	Sam
sny	\N	\N	Saniyo-Hiyewe
snz	\N	\N	Kou
som	som	so	Somali
soa	\N	\N	Thai Song
sob	\N	\N	Sobei
soc	\N	\N	So (Democratic Republic of Congo)
sod	\N	\N	Songoora
soe	\N	\N	Songomeno
sog	sog	\N	Sogdian
soh	\N	\N	Aka
soi	\N	\N	Sonha
soj	\N	\N	Soi
sok	\N	\N	Sokoro
sol	\N	\N	Solos
\N	son	\N	Songhai languages
soo	\N	\N	Songo
sop	\N	\N	Songe
soq	\N	\N	Kanasi
sor	\N	\N	Somrai
sos	\N	\N	Seeku
sou	\N	\N	Southern Thai
sov	\N	\N	Sonsorol
sow	\N	\N	Sowanda
sox	\N	\N	Swo
soy	\N	\N	Miyobe
soz	\N	\N	Temi
spb	\N	\N	Sepa (Indonesia)
spc	\N	\N	Sapé
spd	\N	\N	Saep
spe	\N	\N	Sepa (Papua New Guinea)
spg	\N	\N	Sian
spi	\N	\N	Saponi
spk	\N	\N	Sengo
spl	\N	\N	Selepet
spm	\N	\N	Akukem
spn	\N	\N	Sanapaná
spo	\N	\N	Spokane
spp	\N	\N	Supyire Senoufo
spq	\N	\N	Loreto-Ucayali Spanish
spr	\N	\N	Saparua
sps	\N	\N	Saposa
spt	\N	\N	Spiti Bhoti
spu	\N	\N	Sapuan
spv	\N	\N	Sambalpuri
spx	\N	\N	South Picene
spy	\N	\N	Sabaot
sqi	sqi / alb* 	sq	Albanian
sqa	\N	\N	Shama-Sambuga
sqh	\N	\N	Shau
sqk	\N	\N	Albanian Sign Language
sqm	\N	\N	Suma
sqn	\N	\N	Susquehannock
sqo	\N	\N	Sorkhei
sqq	\N	\N	Sou
sqr	\N	\N	Siculo Arabic
sqs	\N	\N	Sri Lankan Sign Language
sqt	\N	\N	Soqotri
squ	\N	\N	Squamish
srp	srp	sr	Serbian
sra	\N	\N	Saruga
srb	\N	\N	Sora
src	\N	\N	Logudorese Sardinian
sre	\N	\N	Sara
srf	\N	\N	Nafi
srg	\N	\N	Sulod
srh	\N	\N	Sarikoli
sri	\N	\N	Siriano
srk	\N	\N	Serudung Murut
srl	\N	\N	Isirawa
srm	\N	\N	Saramaccan
srn	srn	\N	Sranan Tongo
sro	\N	\N	Campidanese Sardinian
srq	\N	\N	Sirionó
srr	srr	\N	Serer
srs	\N	\N	Sarsi
srt	\N	\N	Sauri
sru	\N	\N	Suruí
srv	\N	\N	Southern Sorsoganon
srw	\N	\N	Serua
srx	\N	\N	Sirmauri
sry	\N	\N	Sera
srz	\N	\N	Shahmirzadi
ssw	ssw	ss	Swati
\N	ssa	\N	Nilo-Saharan languages
ssb	\N	\N	Southern Sama
ssc	\N	\N	Suba-Simbiti
ssd	\N	\N	Siroi
sse	\N	\N	Balangingi
ssf	\N	\N	Thao
ssg	\N	\N	Seimat
ssh	\N	\N	Shihhi Arabic
ssi	\N	\N	Sansi
ssj	\N	\N	Sausi
ssk	\N	\N	Sunam
ssl	\N	\N	Western Sisaala
ssm	\N	\N	Semnam
ssn	\N	\N	Waata
sso	\N	\N	Sissano
ssp	\N	\N	Spanish Sign Language
ssq	\N	\N	So'a
ssr	\N	\N	Swiss-French Sign Language
sss	\N	\N	Sô
sst	\N	\N	Sinasina
ssu	\N	\N	Susuami
ssv	\N	\N	Shark Bay
ssx	\N	\N	Samberigi
ssy	\N	\N	Saho
ssz	\N	\N	Sengseng
sot	sot	st	Southern Sotho
sta	\N	\N	Settla
stb	\N	\N	Northern Subanen
std	\N	\N	Sentinel
ste	\N	\N	Liana-Seti
stf	\N	\N	Seta
stg	\N	\N	Trieng
sth	\N	\N	Shelta
sti	\N	\N	Bulo Stieng
stj	\N	\N	Matya Samo
stk	\N	\N	Arammba
stl	\N	\N	Stellingwerfs
stm	\N	\N	Setaman
stn	\N	\N	Owa
sto	\N	\N	Stoney
stp	\N	\N	Southeastern Tepehuan
stq	\N	\N	Saterfriesisch
str	\N	\N	Straits Salish
sts	\N	\N	Shumashti
stt	\N	\N	Budeh Stieng
stu	\N	\N	Samtao
stv	\N	\N	Silt'e
stw	\N	\N	Satawalese
sty	\N	\N	Siberian Tatar
sun	sun	su	Sundanese
sua	\N	\N	Sulka
sub	\N	\N	Suku
suc	\N	\N	Western Subanon
sue	\N	\N	Suena
sug	\N	\N	Suganga
sui	\N	\N	Suki
suj	\N	\N	Shubi
suk	suk	\N	Sukuma
suq	\N	\N	Suri
sur	\N	\N	Mwaghavul
sus	sus	\N	Susu
sut	\N	\N	Subtiaba
suv	\N	\N	Puroik
suw	\N	\N	Sumbwa
sux	sux	\N	Sumerian
suy	\N	\N	Suyá
suz	\N	\N	Sunwar
swe	swe	sv	Swedish
sva	\N	\N	Svan
svb	\N	\N	Ulau-Suain
svc	\N	\N	Vincentian Creole English
sve	\N	\N	Serili
svk	\N	\N	Slovakian Sign Language
svm	\N	\N	Slavomolisano
svs	\N	\N	Savosavo
svx	\N	\N	Skalvian
swa	swa	sw	Swahili (macrolanguage)
swb	\N	\N	Maore Comorian
swc	\N	\N	Congo Swahili
swf	\N	\N	Sere
swg	\N	\N	Swabian
swh	\N	\N	Swahili (individual language)
swi	\N	\N	Sui
swj	\N	\N	Sira
swk	\N	\N	Malawi Sena
swl	\N	\N	Swedish Sign Language
swm	\N	\N	Samosa
swn	\N	\N	Sawknah
swo	\N	\N	Shanenawa
swp	\N	\N	Suau
swq	\N	\N	Sharwa
swr	\N	\N	Saweru
sws	\N	\N	Seluwasan
swt	\N	\N	Sawila
swu	\N	\N	Suwawa
swv	\N	\N	Shekhawati
sww	\N	\N	Sowa
swx	\N	\N	Suruahá
swy	\N	\N	Sarua
sxb	\N	\N	Suba
sxc	\N	\N	Sicanian
sxe	\N	\N	Sighu
sxg	\N	\N	Shuhi
sxk	\N	\N	Southern Kalapuya
sxl	\N	\N	Selian
sxm	\N	\N	Samre
sxn	\N	\N	Sangir
sxo	\N	\N	Sorothaptic
sxr	\N	\N	Saaroa
sxs	\N	\N	Sasaru
sxu	\N	\N	Upper Saxon
sxw	\N	\N	Saxwe Gbe
sya	\N	\N	Siang
syb	\N	\N	Central Subanen
syc	syc	\N	Classical Syriac
syi	\N	\N	Seki
syk	\N	\N	Sukur
syl	\N	\N	Sylheti
sym	\N	\N	Maya Samo
syn	\N	\N	Senaya
syo	\N	\N	Suoy
syr	syr	\N	Syriac
sys	\N	\N	Sinyar
syw	\N	\N	Kagate
syx	\N	\N	Samay
syy	\N	\N	Al-Sayyid Bedouin Sign Language
sza	\N	\N	Semelai
szb	\N	\N	Ngalum
szc	\N	\N	Semaq Beri
szd	\N	\N	Seru
sze	\N	\N	Seze
szg	\N	\N	Sengele
szl	\N	\N	Silesian
szn	\N	\N	Sula
szp	\N	\N	Suabo
szs	\N	\N	Solomon Islands Sign Language
szv	\N	\N	Isu (Fako Division)
szw	\N	\N	Sawai
szy	\N	\N	Sakizaya
tam	tam	ta	Tamil
taa	\N	\N	Lower Tanana
tab	\N	\N	Tabassaran
tac	\N	\N	Lowland Tarahumara
tad	\N	\N	Tause
tae	\N	\N	Tariana
taf	\N	\N	Tapirapé
tag	\N	\N	Tagoi
\N	tai	\N	Tai languages
taj	\N	\N	Eastern Tamang
tak	\N	\N	Tala
tal	\N	\N	Tal
tan	\N	\N	Tangale
tao	\N	\N	Yami
tap	\N	\N	Taabwa
taq	\N	\N	Tamasheq
tar	\N	\N	Central Tarahumara
tas	\N	\N	Tay Boi
tau	\N	\N	Upper Tanana
tav	\N	\N	Tatuyo
taw	\N	\N	Tai
tax	\N	\N	Tamki
tay	\N	\N	Atayal
taz	\N	\N	Tocho
tba	\N	\N	Aikanã
tbb	\N	\N	Tapeba
tbc	\N	\N	Takia
tbd	\N	\N	Kaki Ae
tbe	\N	\N	Tanimbili
tbf	\N	\N	Mandara
tbg	\N	\N	North Tairora
tbh	\N	\N	Dharawal
tbi	\N	\N	Gaam
tbj	\N	\N	Tiang
tbk	\N	\N	Calamian Tagbanwa
tbl	\N	\N	Tboli
tbm	\N	\N	Tagbu
tbn	\N	\N	Barro Negro Tunebo
tbo	\N	\N	Tawala
tbp	\N	\N	Taworta
tbr	\N	\N	Tumtum
tbs	\N	\N	Tanguat
tbt	\N	\N	Tembo (Kitembo)
tbu	\N	\N	Tubar
tbv	\N	\N	Tobo
tbw	\N	\N	Tagbanwa
tbx	\N	\N	Kapin
tby	\N	\N	Tabaru
tbz	\N	\N	Ditammari
tca	\N	\N	Ticuna
tcb	\N	\N	Tanacross
tcc	\N	\N	Datooga
tcd	\N	\N	Tafi
tce	\N	\N	Southern Tutchone
tcf	\N	\N	Malinaltepec Me'phaa
tcg	\N	\N	Tamagario
tch	\N	\N	Turks And Caicos Creole English
tci	\N	\N	Wára
tck	\N	\N	Tchitchege
tcl	\N	\N	Taman (Myanmar)
tcm	\N	\N	Tanahmerah
tcn	\N	\N	Tichurong
tco	\N	\N	Taungyo
tcp	\N	\N	Tawr Chin
tcq	\N	\N	Kaiy
tcs	\N	\N	Torres Strait Creole
tct	\N	\N	T'en
tcu	\N	\N	Southeastern Tarahumara
tcw	\N	\N	Tecpatlán Totonac
tcx	\N	\N	Toda
tcy	\N	\N	Tulu
tcz	\N	\N	Thado Chin
tda	\N	\N	Tagdal
tdb	\N	\N	Panchpargania
tdc	\N	\N	Emberá-Tadó
tdd	\N	\N	Tai Nüa
tde	\N	\N	Tiranige Diga Dogon
tdf	\N	\N	Talieng
tdg	\N	\N	Western Tamang
tdh	\N	\N	Thulung
tdi	\N	\N	Tomadino
tdj	\N	\N	Tajio
tdk	\N	\N	Tambas
tdl	\N	\N	Sur
tdm	\N	\N	Taruma
tdn	\N	\N	Tondano
tdo	\N	\N	Teme
tdq	\N	\N	Tita
tdr	\N	\N	Todrah
tds	\N	\N	Doutai
tdt	\N	\N	Tetun Dili
tdv	\N	\N	Toro
tdx	\N	\N	Tandroy-Mahafaly Malagasy
tdy	\N	\N	Tadyawan
tel	tel	te	Telugu
tea	\N	\N	Temiar
teb	\N	\N	Tetete
tec	\N	\N	Terik
ted	\N	\N	Tepo Krumen
tee	\N	\N	Huehuetla Tepehua
tef	\N	\N	Teressa
teg	\N	\N	Teke-Tege
teh	\N	\N	Tehuelche
tei	\N	\N	Torricelli
tek	\N	\N	Ibali Teke
tem	tem	\N	Timne
ten	\N	\N	Tama (Colombia)
teo	\N	\N	Teso
tep	\N	\N	Tepecano
teq	\N	\N	Temein
ter	ter	\N	Tereno
tes	\N	\N	Tengger
tet	tet	\N	Tetum
teu	\N	\N	Soo
tev	\N	\N	Teor
tew	\N	\N	Tewa (USA)
tex	\N	\N	Tennet
tey	\N	\N	Tulishi
tez	\N	\N	Tetserret
tfi	\N	\N	Tofin Gbe
tfn	\N	\N	Tanaina
tfo	\N	\N	Tefaro
tfr	\N	\N	Teribe
tft	\N	\N	Ternate
tgk	tgk	tg	Tajik
tga	\N	\N	Sagalla
tgb	\N	\N	Tobilung
tgc	\N	\N	Tigak
tgd	\N	\N	Ciwogai
tge	\N	\N	Eastern Gorkha Tamang
tgf	\N	\N	Chalikha
tgh	\N	\N	Tobagonian Creole English
tgi	\N	\N	Lawunuia
tgj	\N	\N	Tagin
tgn	\N	\N	Tandaganon
tgo	\N	\N	Sudest
tgp	\N	\N	Tangoa
tgq	\N	\N	Tring
tgr	\N	\N	Tareng
tgs	\N	\N	Nume
tgt	\N	\N	Central Tagbanwa
tgu	\N	\N	Tanggu
tgv	\N	\N	Tingui-Boto
tgw	\N	\N	Tagwana Senoufo
tgx	\N	\N	Tagish
tgy	\N	\N	Togoyo
tgz	\N	\N	Tagalaka
tha	tha	th	Thai
thd	\N	\N	Kuuk Thaayorre
the	\N	\N	Chitwania Tharu
thf	\N	\N	Thangmi
thh	\N	\N	Northern Tarahumara
thi	\N	\N	Tai Long
thk	\N	\N	Tharaka
thl	\N	\N	Dangaura Tharu
thm	\N	\N	Aheu
thn	\N	\N	Thachanadan
thp	\N	\N	Thompson
thq	\N	\N	Kochila Tharu
thr	\N	\N	Rana Tharu
ths	\N	\N	Thakali
tht	\N	\N	Tahltan
thu	\N	\N	Thuri
thv	\N	\N	Tahaggart Tamahaq
thw	\N	\N	Thudam
thy	\N	\N	Tha
thz	\N	\N	Tayart Tamajeq
tir	tir	ti	Tigrinya
tia	\N	\N	Tidikelt Tamazight
tic	\N	\N	Tira
tif	\N	\N	Tifal
tig	tig	\N	Tigre
tih	\N	\N	Timugon Murut
tii	\N	\N	Tiene
tij	\N	\N	Tilung
tik	\N	\N	Tikar
til	\N	\N	Tillamook
tim	\N	\N	Timbe
tin	\N	\N	Tindi
tio	\N	\N	Teop
tip	\N	\N	Trimuris
tiq	\N	\N	Tiéfo
tis	\N	\N	Masadiit Itneg
tit	\N	\N	Tinigua
tiu	\N	\N	Adasen
tiv	tiv	\N	Tiv
tiw	\N	\N	Tiwi
tix	\N	\N	Southern Tiwa
tiy	\N	\N	Tiruray
tiz	\N	\N	Tai Hongjin
tja	\N	\N	Tajuasohn
tjg	\N	\N	Tunjung
tji	\N	\N	Northern Tujia
tjj	\N	\N	Tjungundji
tjl	\N	\N	Tai Laing
tjm	\N	\N	Timucua
tjn	\N	\N	Tonjon
tjo	\N	\N	Temacine Tamazight
tjp	\N	\N	Tjupany
tjs	\N	\N	Southern Tujia
tju	\N	\N	Tjurruru
tjw	\N	\N	Djabwurrung
tuk	tuk	tk	Turkmen
tka	\N	\N	Truká
tkb	\N	\N	Buksa
tkd	\N	\N	Tukudede
tke	\N	\N	Takwane
tkf	\N	\N	Tukumanféd
tkg	\N	\N	Tesaka Malagasy
tkl	tkl	\N	Tokelau
tkm	\N	\N	Takelma
tkn	\N	\N	Toku-No-Shima
tkp	\N	\N	Tikopia
tkq	\N	\N	Tee
tkr	\N	\N	Tsakhur
tks	\N	\N	Takestani
tkt	\N	\N	Kathoriya Tharu
tku	\N	\N	Upper Necaxa Totonac
tkv	\N	\N	Mur Pano
tkw	\N	\N	Teanu
tkx	\N	\N	Tangko
tkz	\N	\N	Takua
tgl	tgl	tl	Tagalog
tla	\N	\N	Southwestern Tepehuan
tlb	\N	\N	Tobelo
tlc	\N	\N	Yecuatla Totonac
tld	\N	\N	Talaud
tlf	\N	\N	Telefol
tlg	\N	\N	Tofanma
tlh	tlh	\N	Klingon
tli	tli	\N	Tlingit
tlj	\N	\N	Talinga-Bwisi
tlk	\N	\N	Taloki
tll	\N	\N	Tetela
tlm	\N	\N	Tolomako
tln	\N	\N	Talondo'
tlo	\N	\N	Talodi
tlp	\N	\N	Filomena Mata-Coahuitlán Totonac
tlq	\N	\N	Tai Loi
tlr	\N	\N	Talise
tls	\N	\N	Tambotalo
tlt	\N	\N	Sou Nama
tlu	\N	\N	Tulehu
tlv	\N	\N	Taliabu
tlx	\N	\N	Khehek
tly	\N	\N	Talysh
tma	\N	\N	Tama (Chad)
tmb	\N	\N	Katbol
tmc	\N	\N	Tumak
tmd	\N	\N	Haruai
tme	\N	\N	Tremembé
tmf	\N	\N	Toba-Maskoy
tmg	\N	\N	Ternateño
tmh	tmh	\N	Tamashek
tmi	\N	\N	Tutuba
tmj	\N	\N	Samarokena
tmk	\N	\N	Northwestern Tamang
tml	\N	\N	Tamnim Citak
tmm	\N	\N	Tai Thanh
tmn	\N	\N	Taman (Indonesia)
tmo	\N	\N	Temoq
tmq	\N	\N	Tumleo
tmr	\N	\N	Jewish Babylonian Aramaic (ca. 200-1200 CE)
tms	\N	\N	Tima
tmt	\N	\N	Tasmate
tmu	\N	\N	Iau
tmv	\N	\N	Tembo (Motembo)
tmw	\N	\N	Temuan
tmy	\N	\N	Tami
tmz	\N	\N	Tamanaku
tsn	tsn	tn	Tswana
tna	\N	\N	Tacana
tnb	\N	\N	Western Tunebo
tnc	\N	\N	Tanimuca-Retuarã
tnd	\N	\N	Angosturas Tunebo
tng	\N	\N	Tobanga
tnh	\N	\N	Maiani
tni	\N	\N	Tandia
tnk	\N	\N	Kwamera
tnl	\N	\N	Lenakel
tnm	\N	\N	Tabla
tnn	\N	\N	North Tanna
tno	\N	\N	Toromono
tnp	\N	\N	Whitesands
tnq	\N	\N	Taino
tnr	\N	\N	Ménik
tns	\N	\N	Tenis
tnt	\N	\N	Tontemboan
tnu	\N	\N	Tay Khang
tnv	\N	\N	Tangchangya
tnw	\N	\N	Tonsawang
tnx	\N	\N	Tanema
tny	\N	\N	Tongwe
tnz	\N	\N	Ten'edn
ton	ton	to	Tonga (Tonga Islands)
tob	\N	\N	Toba
toc	\N	\N	Coyutla Totonac
tod	\N	\N	Toma
tof	\N	\N	Gizrra
tog	tog	\N	Tonga (Nyasa)
toh	\N	\N	Gitonga
toi	\N	\N	Tonga (Zambia)
toj	\N	\N	Tojolabal
tol	\N	\N	Tolowa
tom	\N	\N	Tombulu
too	\N	\N	Xicotepec De Juárez Totonac
top	\N	\N	Papantla Totonac
toq	\N	\N	Toposa
tor	\N	\N	Togbo-Vara Banda
tos	\N	\N	Highland Totonac
tou	\N	\N	Tho
tov	\N	\N	Upper Taromi
tow	\N	\N	Jemez
tox	\N	\N	Tobian
toy	\N	\N	Topoiyo
toz	\N	\N	To
tpa	\N	\N	Taupota
tpc	\N	\N	Azoyú Me'phaa
tpe	\N	\N	Tippera
tpf	\N	\N	Tarpia
tpg	\N	\N	Kula
tpi	tpi	\N	Tok Pisin
tpj	\N	\N	Tapieté
tpk	\N	\N	Tupinikin
tpl	\N	\N	Tlacoapa Me'phaa
tpm	\N	\N	Tampulma
tpn	\N	\N	Tupinambá
tpo	\N	\N	Tai Pao
tpp	\N	\N	Pisaflores Tepehua
tpq	\N	\N	Tukpa
tpr	\N	\N	Tuparí
tpt	\N	\N	Tlachichilco Tepehua
tpu	\N	\N	Tampuan
tpv	\N	\N	Tanapag
tpw	\N	\N	Tupí
tpx	\N	\N	Acatepec Me'phaa
tpy	\N	\N	Trumai
tpz	\N	\N	Tinputz
tqb	\N	\N	Tembé
tql	\N	\N	Lehali
tqm	\N	\N	Turumsa
tqn	\N	\N	Tenino
tqo	\N	\N	Toaripi
tqp	\N	\N	Tomoip
tqq	\N	\N	Tunni
tqr	\N	\N	Torona
tqt	\N	\N	Western Totonac
tqu	\N	\N	Touo
tqw	\N	\N	Tonkawa
tur	tur	tr	Turkish
tra	\N	\N	Tirahi
trb	\N	\N	Terebu
trc	\N	\N	Copala Triqui
trd	\N	\N	Turi
tre	\N	\N	East Tarangan
trf	\N	\N	Trinidadian Creole English
trg	\N	\N	Lishán Didán
trh	\N	\N	Turaka
tri	\N	\N	Trió
trj	\N	\N	Toram
trl	\N	\N	Traveller Scottish
trm	\N	\N	Tregami
trn	\N	\N	Trinitario
tro	\N	\N	Tarao Naga
trp	\N	\N	Kok Borok
trq	\N	\N	San Martín Itunyoso Triqui
trr	\N	\N	Taushiro
trs	\N	\N	Chicahuaxtla Triqui
trt	\N	\N	Tunggare
tru	\N	\N	Turoyo
trv	\N	\N	Taroko
trw	\N	\N	Torwali
trx	\N	\N	Tringgus-Sembaan Bidayuh
try	\N	\N	Turung
trz	\N	\N	Torá
tso	tso	ts	Tsonga
tsa	\N	\N	Tsaangi
tsb	\N	\N	Tsamai
tsc	\N	\N	Tswa
tsd	\N	\N	Tsakonian
tse	\N	\N	Tunisian Sign Language
tsg	\N	\N	Tausug
tsh	\N	\N	Tsuvan
tsi	tsi	\N	Tsimshian
tsj	\N	\N	Tshangla
tsk	\N	\N	Tseku
tsl	\N	\N	Ts'ün-Lao
tsm	\N	\N	Turkish Sign Language
tsp	\N	\N	Northern Toussian
tsq	\N	\N	Thai Sign Language
tsr	\N	\N	Akei
tss	\N	\N	Taiwan Sign Language
tst	\N	\N	Tondi Songway Kiini
tsu	\N	\N	Tsou
tsv	\N	\N	Tsogo
tsw	\N	\N	Tsishingini
tsx	\N	\N	Mubami
tsy	\N	\N	Tebul Sign Language
tsz	\N	\N	Purepecha
tat	tat	tt	Tatar
tta	\N	\N	Tutelo
ttb	\N	\N	Gaa
ttc	\N	\N	Tektiteko
ttd	\N	\N	Tauade
tte	\N	\N	Bwanabwana
ttf	\N	\N	Tuotomb
ttg	\N	\N	Tutong
tth	\N	\N	Upper Ta'oih
tti	\N	\N	Tobati
ttj	\N	\N	Tooro
ttk	\N	\N	Totoro
ttl	\N	\N	Totela
ttm	\N	\N	Northern Tutchone
ttn	\N	\N	Towei
tto	\N	\N	Lower Ta'oih
ttp	\N	\N	Tombelala
ttq	\N	\N	Tawallammat Tamajaq
ttr	\N	\N	Tera
tts	\N	\N	Northeastern Thai
ttt	\N	\N	Muslim Tat
ttu	\N	\N	Torau
ttv	\N	\N	Titan
ttw	\N	\N	Long Wat
tty	\N	\N	Sikaritai
ttz	\N	\N	Tsum
tua	\N	\N	Wiarumus
tub	\N	\N	Tübatulabal
tuc	\N	\N	Mutu
tud	\N	\N	Tuxá
tue	\N	\N	Tuyuca
tuf	\N	\N	Central Tunebo
tug	\N	\N	Tunia
tuh	\N	\N	Taulil
tui	\N	\N	Tupuri
tuj	\N	\N	Tugutil
tul	\N	\N	Tula
tum	tum	\N	Tumbuka
tun	\N	\N	Tunica
tuo	\N	\N	Tucano
\N	tup	\N	Tupi languages
tuq	\N	\N	Tedaga
tus	\N	\N	Tuscarora
\N	tut	\N	Altaic languages
tuu	\N	\N	Tututni
tuv	\N	\N	Turkana
tux	\N	\N	Tuxináwa
tuy	\N	\N	Tugen
tuz	\N	\N	Turka
tva	\N	\N	Vaghua
tvd	\N	\N	Tsuvadi
tve	\N	\N	Te'un
tvk	\N	\N	Southeast Ambrym
tvl	tvl	\N	Tuvalu
tvm	\N	\N	Tela-Masbuar
tvn	\N	\N	Tavoyan
tvo	\N	\N	Tidore
tvs	\N	\N	Taveta
tvt	\N	\N	Tutsa Naga
tvu	\N	\N	Tunen
tvw	\N	\N	Sedoa
tvx	\N	\N	Taivoan
tvy	\N	\N	Timor Pidgin
twi	twi	tw	Twi
twa	\N	\N	Twana
twb	\N	\N	Western Tawbuid
twc	\N	\N	Teshenawa
twd	\N	\N	Twents
twe	\N	\N	Tewa (Indonesia)
twf	\N	\N	Northern Tiwa
twg	\N	\N	Tereweng
twh	\N	\N	Tai Dón
twl	\N	\N	Tawara
twm	\N	\N	Tawang Monpa
twn	\N	\N	Twendi
two	\N	\N	Tswapong
twp	\N	\N	Ere
twq	\N	\N	Tasawaq
twr	\N	\N	Southwestern Tarahumara
twt	\N	\N	Turiwára
twu	\N	\N	Termanu
tww	\N	\N	Tuwari
twx	\N	\N	Tewe
twy	\N	\N	Tawoyan
txa	\N	\N	Tombonuo
txb	\N	\N	Tokharian B
txc	\N	\N	Tsetsaut
txe	\N	\N	Totoli
txg	\N	\N	Tangut
txh	\N	\N	Thracian
txi	\N	\N	Ikpeng
txj	\N	\N	Tarjumo
txm	\N	\N	Tomini
txn	\N	\N	West Tarangan
txo	\N	\N	Toto
txq	\N	\N	Tii
txr	\N	\N	Tartessian
txs	\N	\N	Tonsea
txt	\N	\N	Citak
txu	\N	\N	Kayapó
txx	\N	\N	Tatana
txy	\N	\N	Tanosy Malagasy
tah	tah	ty	Tahitian
tya	\N	\N	Tauya
tye	\N	\N	Kyanga
tyh	\N	\N	O'du
tyi	\N	\N	Teke-Tsaayi
tyj	\N	\N	Tai Do
tyl	\N	\N	Thu Lao
tyn	\N	\N	Kombai
typ	\N	\N	Thaypan
tyr	\N	\N	Tai Daeng
tys	\N	\N	Tày Sa Pa
tyt	\N	\N	Tày Tac
tyu	\N	\N	Kua
tyv	tyv	\N	Tuvinian
tyx	\N	\N	Teke-Tyee
tyz	\N	\N	Tày
tza	\N	\N	Tanzanian Sign Language
tzh	\N	\N	Tzeltal
tzj	\N	\N	Tz'utujil
tzl	\N	\N	Talossan
tzm	\N	\N	Central Atlas Tamazight
tzn	\N	\N	Tugun
tzo	\N	\N	Tzotzil
tzx	\N	\N	Tabriak
uam	\N	\N	Uamué
uan	\N	\N	Kuan
uar	\N	\N	Tairuma
uba	\N	\N	Ubang
ubi	\N	\N	Ubi
ubl	\N	\N	Buhi'non Bikol
ubr	\N	\N	Ubir
ubu	\N	\N	Umbu-Ungu
uby	\N	\N	Ubykh
uda	\N	\N	Uda
ude	\N	\N	Udihe
udg	\N	\N	Muduga
udi	\N	\N	Udi
udj	\N	\N	Ujir
udl	\N	\N	Wuzlam
udm	udm	\N	Udmurt
udu	\N	\N	Uduk
ues	\N	\N	Kioko
ufi	\N	\N	Ufim
uig	uig	ug	Uighur
uga	uga	\N	Ugaritic
ugb	\N	\N	Kuku-Ugbanh
uge	\N	\N	Ughele
ugn	\N	\N	Ugandan Sign Language
ugo	\N	\N	Ugong
ugy	\N	\N	Uruguayan Sign Language
uha	\N	\N	Uhami
uhn	\N	\N	Damal
uis	\N	\N	Uisai
uiv	\N	\N	Iyive
uji	\N	\N	Tanjijili
ukr	ukr	uk	Ukrainian
uka	\N	\N	Kaburi
ukg	\N	\N	Ukuriguma
ukh	\N	\N	Ukhwejo
ukk	\N	\N	Muak Sa-aak
ukl	\N	\N	Ukrainian Sign Language
ukp	\N	\N	Ukpe-Bayobiri
ukq	\N	\N	Ukwa
uks	\N	\N	Urubú-Kaapor Sign Language
uku	\N	\N	Ukue
ukw	\N	\N	Ukwuani-Aboh-Ndoni
uky	\N	\N	Kuuk-Yak
ula	\N	\N	Fungwa
ulb	\N	\N	Ulukwumi
ulc	\N	\N	Ulch
ule	\N	\N	Lule
ulf	\N	\N	Usku
uli	\N	\N	Ulithian
ulk	\N	\N	Meriam Mir
ull	\N	\N	Ullatan
ulm	\N	\N	Ulumanda'
uln	\N	\N	Unserdeutsch
ulu	\N	\N	Uma' Lung
ulw	\N	\N	Ulwa
uma	\N	\N	Umatilla
umb	umb	\N	Umbundu
umc	\N	\N	Marrucinian
umd	\N	\N	Umbindhamu
umg	\N	\N	Morrobalama
umi	\N	\N	Ukit
umm	\N	\N	Umon
umn	\N	\N	Makyan Naga
umo	\N	\N	Umotína
ump	\N	\N	Umpila
umr	\N	\N	Umbugarla
ums	\N	\N	Pendau
umu	\N	\N	Munsee
una	\N	\N	North Watut
une	\N	\N	Uneme
ung	\N	\N	Ngarinyin
unk	\N	\N	Enawené-Nawé
unlc	\N	\N	UN Code for Trade and Transport Locations
unm	\N	\N	Unami
unn	\N	\N	Kurnai
unr	\N	\N	Mundari
unu	\N	\N	Unubahe
unx	\N	\N	Munda
unz	\N	\N	Unde Kaili
upi	\N	\N	Umeda
upv	\N	\N	Uripiv-Wala-Rano-Atchin
urd	urd	ur	Urdu
ura	\N	\N	Urarina
urb	\N	\N	Urubú-Kaapor
urc	\N	\N	Urningangg
ure	\N	\N	Uru
urf	\N	\N	Uradhi
urg	\N	\N	Urigina
urh	\N	\N	Urhobo
uri	\N	\N	Urim
urk	\N	\N	Urak Lawoi'
url	\N	\N	Urali
urm	\N	\N	Urapmin
urn	\N	\N	Uruangnirin
uro	\N	\N	Ura (Papua New Guinea)
urp	\N	\N	Uru-Pa-In
urr	\N	\N	Lehalurup
urt	\N	\N	Urat
uru	\N	\N	Urumi
urv	\N	\N	Uruava
urw	\N	\N	Sop
urx	\N	\N	Urimo
ury	\N	\N	Orya
urz	\N	\N	Uru-Eu-Wau-Wau
usa	\N	\N	Usarufa
ush	\N	\N	Ushojo
usi	\N	\N	Usui
usk	\N	\N	Usaghade
usp	\N	\N	Uspanteco
uss	\N	\N	us-Saare
usu	\N	\N	Uya
uta	\N	\N	Otank
ute	\N	\N	Ute-Southern Paiute
uth	\N	\N	ut-Hun
utp	\N	\N	Amba (Solomon Islands)
utr	\N	\N	Etulo
utu	\N	\N	Utu
uum	\N	\N	Urum
uun	\N	\N	Kulon-Pazeh
uur	\N	\N	Ura (Vanuatu)
uuu	\N	\N	U
uve	\N	\N	West Uvean
uvh	\N	\N	Uri
uvl	\N	\N	Lote
uwa	\N	\N	Kuku-Uwanh
uya	\N	\N	Doko-Uyanga
uzb	uzb	uz	Uzbek
uzn	\N	\N	Northern Uzbek
uzs	\N	\N	Southern Uzbek
vaa	\N	\N	Vaagri Booli
vae	\N	\N	Vale
vaf	\N	\N	Vafsi
vag	\N	\N	Vagla
vah	\N	\N	Varhadi-Nagpuri
vai	vai	\N	Vai
vaj	\N	\N	Sekele
val	\N	\N	Vehes
vam	\N	\N	Vanimo
van	\N	\N	Valman
vao	\N	\N	Vao
vap	\N	\N	Vaiphei
var	\N	\N	Huarijio
vas	\N	\N	Vasavi
vau	\N	\N	Vanuma
vav	\N	\N	Varli
vay	\N	\N	Wayu
vbb	\N	\N	Southeast Babar
vbk	\N	\N	Southwestern Bontok
ven	ven	ve	Venda
vec	\N	\N	Venetian
ved	\N	\N	Veddah
vel	\N	\N	Veluws
vem	\N	\N	Vemgo-Mabas
veo	\N	\N	Ventureño
vep	\N	\N	Veps
ver	\N	\N	Mom Jango
vgr	\N	\N	Vaghri
vgt	\N	\N	Vlaamse Gebarentaal
vie	vie	vi	Vietnamese
vic	\N	\N	Virgin Islands Creole English
vid	\N	\N	Vidunda
vif	\N	\N	Vili
vig	\N	\N	Viemo
vil	\N	\N	Vilela
vin	\N	\N	Vinza
vis	\N	\N	Vishavan
vit	\N	\N	Viti
viv	\N	\N	Iduna
vka	\N	\N	Kariyarra
vki	\N	\N	Ija-Zuba
vkj	\N	\N	Kujarge
vkk	\N	\N	Kaur
vkl	\N	\N	Kulisusu
vkm	\N	\N	Kamakan
vko	\N	\N	Kodeoha
vkp	\N	\N	Korlai Creole Portuguese
vkt	\N	\N	Tenggarong Kutai Malay
vku	\N	\N	Kurrama
vlp	\N	\N	Valpei
vls	\N	\N	Vlaams
vma	\N	\N	Martuyhunira
vmb	\N	\N	Barbaram
vmc	\N	\N	Juxtlahuaca Mixtec
vmd	\N	\N	Mudu Koraga
vme	\N	\N	East Masela
vmf	\N	\N	Mainfränkisch
vmg	\N	\N	Lungalunga
vmh	\N	\N	Maraghei
vmi	\N	\N	Miwa
vmj	\N	\N	Ixtayutla Mixtec
vmk	\N	\N	Makhuwa-Shirima
vml	\N	\N	Malgana
vmm	\N	\N	Mitlatongo Mixtec
vmp	\N	\N	Soyaltepec Mazatec
vmq	\N	\N	Soyaltepec Mixtec
vmr	\N	\N	Marenje
vms	\N	\N	Moksela
vmu	\N	\N	Muluridyi
vmv	\N	\N	Valley Maidu
vmw	\N	\N	Makhuwa
vmx	\N	\N	Tamazola Mixtec
vmy	\N	\N	Ayautla Mazatec
vmz	\N	\N	Mazatlán Mazatec
vnk	\N	\N	Vano
vnm	\N	\N	Vinmavis
vnp	\N	\N	Vunapu
vol	vol	vo	Volapük
vor	\N	\N	Voro
vot	vot	\N	Votic
vra	\N	\N	Vera'a
vro	\N	\N	Võro
vrs	\N	\N	Varisi
vrt	\N	\N	Burmbar
vsi	\N	\N	Moldova Sign Language
vsl	\N	\N	Venezuelan Sign Language
vsv	\N	\N	Valencian Sign Language
vto	\N	\N	Vitou
vum	\N	\N	Vumbu
vun	\N	\N	Vunjo
vut	\N	\N	Vute
vwa	\N	\N	Awa (China)
wln	wln	wa	Walloon
waa	\N	\N	Walla Walla
wab	\N	\N	Wab
wac	\N	\N	Wasco-Wishram
wad	\N	\N	Wandamen
wae	\N	\N	Walser
waf	\N	\N	Wakoná
wag	\N	\N	Wa'ema
wah	\N	\N	Watubela
wai	\N	\N	Wares
waj	\N	\N	Waffa
\N	wak	\N	Wakashan languages
wal	wal	\N	Wolaytta
wam	\N	\N	Wampanoag
wan	\N	\N	Wan
wao	\N	\N	Wappo
wap	\N	\N	Wapishana
waq	\N	\N	Wagiman
war	war	\N	Waray (Philippines)
was	was	\N	Washo
wat	\N	\N	Kaninuwa
wau	\N	\N	Waurá
wav	\N	\N	Waka
waw	\N	\N	Waiwai
wax	\N	\N	Watam
way	\N	\N	Wayana
waz	\N	\N	Wampur
wba	\N	\N	Warao
wbb	\N	\N	Wabo
wbe	\N	\N	Waritai
wbf	\N	\N	Wara
wbh	\N	\N	Wanda
wbi	\N	\N	Vwanji
wbj	\N	\N	Alagwa
wbk	\N	\N	Waigali
wbl	\N	\N	Wakhi
wbm	\N	\N	Wa
wbp	\N	\N	Warlpiri
wbq	\N	\N	Waddar
wbr	\N	\N	Wagdi
wbs	\N	\N	West Bengal Sign Language
wbt	\N	\N	Warnman
wbv	\N	\N	Wajarri
wbw	\N	\N	Woi
wca	\N	\N	Yanomámi
wci	\N	\N	Waci Gbe
wdd	\N	\N	Wandji
wdg	\N	\N	Wadaginam
wdj	\N	\N	Wadjiginy
wdk	\N	\N	Wadikali
wdu	\N	\N	Wadjigu
wdy	\N	\N	Wadjabangayi
wea	\N	\N	Wewaw
wec	\N	\N	Wè Western
wed	\N	\N	Wedau
weg	\N	\N	Wergaia
weh	\N	\N	Weh
wei	\N	\N	Kiunum
wem	\N	\N	Weme Gbe
\N	wen	\N	Sorbian languages
weo	\N	\N	Wemale
wep	\N	\N	Westphalien
wer	\N	\N	Weri
wes	\N	\N	Cameroon Pidgin
wet	\N	\N	Perai
weu	\N	\N	Rawngtu Chin
wew	\N	\N	Wejewa
wfg	\N	\N	Yafi
wga	\N	\N	Wagaya
wgb	\N	\N	Wagawaga
wgg	\N	\N	Wangkangurru
wgi	\N	\N	Wahgi
wgo	\N	\N	Waigeo
wgu	\N	\N	Wirangu
wgy	\N	\N	Warrgamay
wha	\N	\N	Sou Upaa
whg	\N	\N	North Wahgi
whk	\N	\N	Wahau Kenyah
whu	\N	\N	Wahau Kayan
wib	\N	\N	Southern Toussian
wic	\N	\N	Wichita
wie	\N	\N	Wik-Epa
wif	\N	\N	Wik-Keyangan
wig	\N	\N	Wik Ngathan
wih	\N	\N	Wik-Me'anha
wii	\N	\N	Minidien
wij	\N	\N	Wik-Iiyanh
wik	\N	\N	Wikalkan
wil	\N	\N	Wilawila
wim	\N	\N	Wik-Mungkan
win	\N	\N	Ho-Chunk
wir	\N	\N	Wiraféd
wiu	\N	\N	Wiru
wiv	\N	\N	Vitu
wiy	\N	\N	Wiyot
wja	\N	\N	Waja
wji	\N	\N	Warji
wka	\N	\N	Kw'adza
wkb	\N	\N	Kumbaran
wkd	\N	\N	Wakde
wkdt	\N	\N	wikidata id (link: https://www.wikidata.org/wiki/WIKIDATA_ID)
wkl	\N	\N	Kalanadi
wkr	\N	\N	Keerray-Woorroong
wku	\N	\N	Kunduvadi
wkw	\N	\N	Wakawaka
wky	\N	\N	Wangkayutyuru
wla	\N	\N	Walio
wlc	\N	\N	Mwali Comorian
wle	\N	\N	Wolane
wlg	\N	\N	Kunbarlang
wli	\N	\N	Waioli
wlk	\N	\N	Wailaki
wll	\N	\N	Wali (Sudan)
wlm	\N	\N	Middle Welsh
wlo	\N	\N	Wolio
wlr	\N	\N	Wailapa
wls	\N	\N	Wallisian
wlu	\N	\N	Wuliwuli
wlv	\N	\N	Wichí Lhamtés Vejoz
wlw	\N	\N	Walak
wlx	\N	\N	Wali (Ghana)
wly	\N	\N	Waling
wma	\N	\N	Mawa (Nigeria)
wmb	\N	\N	Wambaya
wmc	\N	\N	Wamas
wmd	\N	\N	Mamaindé
wme	\N	\N	Wambule
wmh	\N	\N	Waima'a
wmi	\N	\N	Wamin
wmm	\N	\N	Maiwa (Indonesia)
wmn	\N	\N	Waamwang
wmo	\N	\N	Wom (Papua New Guinea)
wms	\N	\N	Wambon
wmt	\N	\N	Walmajarri
wmw	\N	\N	Mwani
wmx	\N	\N	Womo
wnb	\N	\N	Wanambre
wnc	\N	\N	Wantoat
wnd	\N	\N	Wandarang
wne	\N	\N	Waneci
wng	\N	\N	Wanggom
wni	\N	\N	Ndzwani Comorian
wnk	\N	\N	Wanukaka
wnm	\N	\N	Wanggamala
wnn	\N	\N	Wunumara
wno	\N	\N	Wano
wnp	\N	\N	Wanap
wnu	\N	\N	Usan
wnw	\N	\N	Wintu
wny	\N	\N	Wanyi
wol	wol	wo	Wolof
woa	\N	\N	Kuwema
wob	\N	\N	Wè Northern
woc	\N	\N	Wogeo
wod	\N	\N	Wolani
woe	\N	\N	Woleaian
wof	\N	\N	Gambian Wolof
wog	\N	\N	Wogamusin
woi	\N	\N	Kamang
wok	\N	\N	Longto
wom	\N	\N	Wom (Nigeria)
won	\N	\N	Wongo
woo	\N	\N	Manombai
wor	\N	\N	Woria
wos	\N	\N	Hanga Hundi
wow	\N	\N	Wawonii
woy	\N	\N	Weyto
wpc	\N	\N	Maco
wra	\N	\N	Warapu
wrb	\N	\N	Waluwarra
wrd	\N	\N	Warduji
wrg	\N	\N	Warungu
wrh	\N	\N	Wiradjuri
wri	\N	\N	Wariyangga
wrk	\N	\N	Garrwa
wrl	\N	\N	Warlmanpa
wrm	\N	\N	Warumungu
wrn	\N	\N	Warnang
wro	\N	\N	Worrorra
wrp	\N	\N	Waropen
wrr	\N	\N	Wardaman
wrs	\N	\N	Waris
wru	\N	\N	Waru
wrv	\N	\N	Waruna
wrw	\N	\N	Gugu Warra
wrx	\N	\N	Wae Rana
wry	\N	\N	Merwari
wrz	\N	\N	Waray (Australia)
wsa	\N	\N	Warembori
wsg	\N	\N	Adilabad Gondi
wsi	\N	\N	Wusi
wsk	\N	\N	Waskia
wsr	\N	\N	Owenia
wss	\N	\N	Wasa
wsu	\N	\N	Wasu
wsv	\N	\N	Wotapuri-Katarqalai
wtf	\N	\N	Watiwa
wth	\N	\N	Wathawurrung
wti	\N	\N	Berta
wtk	\N	\N	Watakataui
wtm	\N	\N	Mewati
wtw	\N	\N	Wotu
wua	\N	\N	Wikngenchera
wub	\N	\N	Wunambal
wud	\N	\N	Wudu
wuh	\N	\N	Wutunhua
wul	\N	\N	Silimo
wum	\N	\N	Wumbvu
wun	\N	\N	Bungu
wur	\N	\N	Wurrugu
wut	\N	\N	Wutung
wuu	\N	\N	Wu Chinese
wuv	\N	\N	Wuvulu-Aua
wux	\N	\N	Wulna
wuy	\N	\N	Wauyai
wwa	\N	\N	Waama
wwb	\N	\N	Wakabunga
wwo	\N	\N	Wetamut
wwr	\N	\N	Warrwa
www	\N	\N	Wawa
wxa	\N	\N	Waxianghua
wxw	\N	\N	Wardandi
wya	\N	\N	Wyandot
wyb	\N	\N	Wangaaybuwan-Ngiyambaa
wyi	\N	\N	Woiwurrung
wym	\N	\N	Wymysorys
wyr	\N	\N	Wayoró
wyy	\N	\N	Western Fijian
xaa	\N	\N	Andalusian Arabic
xab	\N	\N	Sambe
xac	\N	\N	Kachari
xad	\N	\N	Adai
xae	\N	\N	Aequian
xag	\N	\N	Aghwan
xai	\N	\N	Kaimbé
xaj	\N	\N	Ararandewára
xak	\N	\N	Máku
xal	xal	\N	Kalmyk
xam	\N	\N	ǀXam
xan	\N	\N	Xamtanga
xao	\N	\N	Khao
xap	\N	\N	Apalachee
xaq	\N	\N	Aquitanian
xar	\N	\N	Karami
xas	\N	\N	Kamas
xat	\N	\N	Katawixi
xau	\N	\N	Kauwera
xav	\N	\N	Xavánte
xaw	\N	\N	Kawaiisu
xay	\N	\N	Kayan Mahakam
xbb	\N	\N	Lower Burdekin
xbc	\N	\N	Bactrian
xbd	\N	\N	Bindal
xbe	\N	\N	Bigambal
xbg	\N	\N	Bunganditj
xbi	\N	\N	Kombio
xbj	\N	\N	Birrpayi
xbm	\N	\N	Middle Breton
xbn	\N	\N	Kenaboi
xbo	\N	\N	Bolgarian
xbp	\N	\N	Bibbulman
xbr	\N	\N	Kambera
xbw	\N	\N	Kambiwá
xby	\N	\N	Batjala
xcb	\N	\N	Cumbric
xcc	\N	\N	Camunic
xce	\N	\N	Celtiberian
xcg	\N	\N	Cisalpine Gaulish
xch	\N	\N	Chemakum
xcl	\N	\N	Classical Armenian
xcm	\N	\N	Comecrudo
xcn	\N	\N	Cotoname
xco	\N	\N	Chorasmian
xcr	\N	\N	Carian
xct	\N	\N	Classical Tibetan
xcu	\N	\N	Curonian
xcv	\N	\N	Chuvantsy
xcw	\N	\N	Coahuilteco
xcy	\N	\N	Cayuse
xda	\N	\N	Darkinyung
xdc	\N	\N	Dacian
xdk	\N	\N	Dharuk
xdm	\N	\N	Edomite
xdo	\N	\N	Kwandu
xdy	\N	\N	Malayic Dayak
xeb	\N	\N	Eblan
xed	\N	\N	Hdi
xeg	\N	\N	ǁXegwi
xel	\N	\N	Kelo
xem	\N	\N	Kembayan
xep	\N	\N	Epi-Olmec
xer	\N	\N	Xerénte
xes	\N	\N	Kesawai
xet	\N	\N	Xetá
xeu	\N	\N	Keoru-Ahia
xfa	\N	\N	Faliscan
xga	\N	\N	Galatian
xgb	\N	\N	Gbin
xgd	\N	\N	Gudang
xgf	\N	\N	Gabrielino-Fernandeño
xgg	\N	\N	Goreng
xgi	\N	\N	Garingbal
xgl	\N	\N	Galindan
xgm	\N	\N	Dharumbal
xgr	\N	\N	Garza
xgu	\N	\N	Unggumi
xgw	\N	\N	Guwa
xho	xho	xh	Xhosa
xha	\N	\N	Harami
xhc	\N	\N	Hunnic
xhd	\N	\N	Hadrami
xhe	\N	\N	Khetrani
xhr	\N	\N	Hernican
xht	\N	\N	Hattic
xhu	\N	\N	Hurrian
xhv	\N	\N	Khua
xib	\N	\N	Iberian
xii	\N	\N	Xiri
xil	\N	\N	Illyrian
xin	\N	\N	Xinca
xir	\N	\N	Xiriâna
xis	\N	\N	Kisan
xiv	\N	\N	Indus Valley Language
xiy	\N	\N	Xipaya
xjb	\N	\N	Minjungbal
xjt	\N	\N	Jaitmatang
xka	\N	\N	Kalkoti
xkb	\N	\N	Northern Nago
xkc	\N	\N	Kho'ini
xkd	\N	\N	Mendalam Kayan
xke	\N	\N	Kereho
xkf	\N	\N	Khengkha
xkg	\N	\N	Kagoro
xki	\N	\N	Kenyan Sign Language
xkj	\N	\N	Kajali
xkk	\N	\N	Kaco'
xkl	\N	\N	Mainstream Kenyah
xkn	\N	\N	Kayan River Kayan
xko	\N	\N	Kiorr
xkp	\N	\N	Kabatei
xkq	\N	\N	Koroni
xkr	\N	\N	Xakriabá
xks	\N	\N	Kumbewaha
xkt	\N	\N	Kantosi
xku	\N	\N	Kaamba
xkv	\N	\N	Kgalagadi
xkw	\N	\N	Kembra
xkx	\N	\N	Karore
xky	\N	\N	Uma' Lasan
xkz	\N	\N	Kurtokha
xla	\N	\N	Kamula
xlb	\N	\N	Loup B
xlc	\N	\N	Lycian
xld	\N	\N	Lydian
xle	\N	\N	Lemnian
xlg	\N	\N	Ligurian (Ancient)
xli	\N	\N	Liburnian
xln	\N	\N	Alanic
xlo	\N	\N	Loup A
xlp	\N	\N	Lepontic
xls	\N	\N	Lusitanian
xlu	\N	\N	Cuneiform Luwian
xly	\N	\N	Elymian
xma	\N	\N	Mushungulu
xmb	\N	\N	Mbonga
xmc	\N	\N	Makhuwa-Marrevone
xmd	\N	\N	Mbudum
xme	\N	\N	Median
xmf	\N	\N	Mingrelian
xmg	\N	\N	Mengaka
xmh	\N	\N	Kugu-Muminh
xmj	\N	\N	Majera
xmk	\N	\N	Ancient Macedonian
xml	\N	\N	Malaysian Sign Language
xmm	\N	\N	Manado Malay
xmn	\N	\N	Manichaean Middle Persian
xmo	\N	\N	Morerebi
xmp	\N	\N	Kuku-Mu'inh
xmq	\N	\N	Kuku-Mangk
xmr	\N	\N	Meroitic
xms	\N	\N	Moroccan Sign Language
xmt	\N	\N	Matbat
xmu	\N	\N	Kamu
xmv	\N	\N	Antankarana Malagasy
xmw	\N	\N	Tsimihety Malagasy
xmx	\N	\N	Maden
xmy	\N	\N	Mayaguduna
xmz	\N	\N	Mori Bawah
xna	\N	\N	Ancient North Arabian
xnb	\N	\N	Kanakanabu
xng	\N	\N	Middle Mongolian
xnh	\N	\N	Kuanhua
xni	\N	\N	Ngarigu
xnk	\N	\N	Nganakarti
xnn	\N	\N	Northern Kankanay
xno	\N	\N	Anglo-Norman
xnr	\N	\N	Kangri
xns	\N	\N	Kanashi
xnt	\N	\N	Narragansett
xnu	\N	\N	Nukunul
xny	\N	\N	Nyiyaparli
xnz	\N	\N	Kenzi
xoc	\N	\N	O'chi'chi'
xod	\N	\N	Kokoda
xog	\N	\N	Soga
xoi	\N	\N	Kominimung
xok	\N	\N	Xokleng
xom	\N	\N	Komo (Sudan)
xon	\N	\N	Konkomba
xoo	\N	\N	Xukurú
xop	\N	\N	Kopar
xor	\N	\N	Korubo
xow	\N	\N	Kowaki
xpa	\N	\N	Pirriya
xpc	\N	\N	Pecheneg
xpe	\N	\N	Liberia Kpelle
xpg	\N	\N	Phrygian
xpi	\N	\N	Pictish
xpj	\N	\N	Mpalitjanh
xpk	\N	\N	Kulina Pano
xpm	\N	\N	Pumpokol
xpn	\N	\N	Kapinawá
xpo	\N	\N	Pochutec
xpp	\N	\N	Puyo-Paekche
xpq	\N	\N	Mohegan-Pequot
xpr	\N	\N	Parthian
xps	\N	\N	Pisidian
xpt	\N	\N	Punthamara
xpu	\N	\N	Punic
xpy	\N	\N	Puyo
xqa	\N	\N	Karakhanid
xqt	\N	\N	Qatabanian
xra	\N	\N	Krahô
xrb	\N	\N	Eastern Karaboro
xrd	\N	\N	Gundungurra
xre	\N	\N	Kreye
xrg	\N	\N	Minang
xri	\N	\N	Krikati-Timbira
xrm	\N	\N	Armazic
xrn	\N	\N	Arin
xrq	\N	\N	Karranga
xrr	\N	\N	Raetic
xrt	\N	\N	Aranama-Tamique
xru	\N	\N	Marriammu
xrw	\N	\N	Karawa
xsa	\N	\N	Sabaean
xsb	\N	\N	Sambal
xsc	\N	\N	Scythian
xsd	\N	\N	Sidetic
xse	\N	\N	Sempan
xsh	\N	\N	Shamang
xsi	\N	\N	Sio
xsj	\N	\N	Subi
xsl	\N	\N	South Slavey
xsm	\N	\N	Kasem
xsn	\N	\N	Sanga (Nigeria)
xso	\N	\N	Solano
xsp	\N	\N	Silopi
xsq	\N	\N	Makhuwa-Saka
xsr	\N	\N	Sherpa
xss	\N	\N	Assan
xsu	\N	\N	Sanumá
xsv	\N	\N	Sudovian
xsy	\N	\N	Saisiyat
xta	\N	\N	Alcozauca Mixtec
xtb	\N	\N	Chazumba Mixtec
xtc	\N	\N	Katcha-Kadugli-Miri
xtd	\N	\N	Diuxi-Tilantongo Mixtec
xte	\N	\N	Ketengban
xtg	\N	\N	Transalpine Gaulish
xth	\N	\N	Yitha Yitha
xti	\N	\N	Sinicahua Mixtec
xtj	\N	\N	San Juan Teita Mixtec
xtl	\N	\N	Tijaltepec Mixtec
xtm	\N	\N	Magdalena Peñasco Mixtec
xtn	\N	\N	Northern Tlaxiaco Mixtec
xto	\N	\N	Tokharian A
xtp	\N	\N	San Miguel Piedras Mixtec
xtq	\N	\N	Tumshuqese
xtr	\N	\N	Early Tripuri
xts	\N	\N	Sindihui Mixtec
xtt	\N	\N	Tacahua Mixtec
xtu	\N	\N	Cuyamecalco Mixtec
xtv	\N	\N	Thawa
xtw	\N	\N	Tawandê
xty	\N	\N	Yoloxochitl Mixtec
xtz	\N	\N	Tasmanian
xua	\N	\N	Alu Kurumba
xub	\N	\N	Betta Kurumba
xud	\N	\N	Umiida
xug	\N	\N	Kunigami
xuj	\N	\N	Jennu Kurumba
xul	\N	\N	Ngunawal
xum	\N	\N	Umbrian
xun	\N	\N	Unggaranggu
xuo	\N	\N	Kuo
xup	\N	\N	Upper Umpqua
xur	\N	\N	Urartian
xut	\N	\N	Kuthant
xuu	\N	\N	Kxoe
xve	\N	\N	Venetic
xvi	\N	\N	Kamviri
xvn	\N	\N	Vandalic
xvo	\N	\N	Volscian
xvs	\N	\N	Vestinian
xwa	\N	\N	Kwaza
xwc	\N	\N	Woccon
xwd	\N	\N	Wadi Wadi
xwe	\N	\N	Xwela Gbe
xwg	\N	\N	Kwegu
xwj	\N	\N	Wajuk
xwk	\N	\N	Wangkumara
xwl	\N	\N	Western Xwla Gbe
xwo	\N	\N	Written Oirat
xwr	\N	\N	Kwerba Mamberamo
xwt	\N	\N	Wotjobaluk
xww	\N	\N	Wemba Wemba
xxb	\N	\N	Boro (Ghana)
xxk	\N	\N	Ke'o
xxm	\N	\N	Minkin
xxr	\N	\N	Koropó
xxt	\N	\N	Tambora
xya	\N	\N	Yaygir
xyb	\N	\N	Yandjibara
xyj	\N	\N	Mayi-Yapi
xyk	\N	\N	Mayi-Kulan
xyl	\N	\N	Yalakalore
xyt	\N	\N	Mayi-Thakurti
xyy	\N	\N	Yorta Yorta
xzh	\N	\N	Zhang-Zhung
xzm	\N	\N	Zemgalian
xzp	\N	\N	Ancient Zapotec
yaa	\N	\N	Yaminahua
yab	\N	\N	Yuhup
yac	\N	\N	Pass Valley Yali
yad	\N	\N	Yagua
yae	\N	\N	Pumé
yaf	\N	\N	Yaka (Democratic Republic of Congo)
yag	\N	\N	Yámana
yah	\N	\N	Yazgulyam
yai	\N	\N	Yagnobi
yaj	\N	\N	Banda-Yangere
yak	\N	\N	Yakama
yal	\N	\N	Yalunka
yam	\N	\N	Yamba
yan	\N	\N	Mayangna
yao	yao	\N	Yao
yap	yap	\N	Yapese
yaq	\N	\N	Yaqui
yar	\N	\N	Yabarana
yas	\N	\N	Nugunu (Cameroon)
yat	\N	\N	Yambeta
yau	\N	\N	Yuwana
yav	\N	\N	Yangben
yaw	\N	\N	Yawalapití
yax	\N	\N	Yauma
yay	\N	\N	Agwagwune
yaz	\N	\N	Lokaa
yba	\N	\N	Yala
ybb	\N	\N	Yemba
ybe	\N	\N	West Yugur
ybh	\N	\N	Yakha
ybi	\N	\N	Yamphu
ybj	\N	\N	Hasha
ybk	\N	\N	Bokha
ybl	\N	\N	Yukuben
ybm	\N	\N	Yaben
ybn	\N	\N	Yabaâna
ybo	\N	\N	Yabong
ybx	\N	\N	Yawiyo
yby	\N	\N	Yaweyuha
ych	\N	\N	Chesu
ycl	\N	\N	Lolopo
ycn	\N	\N	Yucuna
ycp	\N	\N	Chepya
yda	\N	\N	Yanda
ydd	\N	\N	Eastern Yiddish
yde	\N	\N	Yangum Dey
ydg	\N	\N	Yidgha
ydk	\N	\N	Yoidik
yea	\N	\N	Ravula
yec	\N	\N	Yeniche
yee	\N	\N	Yimas
yei	\N	\N	Yeni
yej	\N	\N	Yevanic
yel	\N	\N	Yela
yer	\N	\N	Tarok
yes	\N	\N	Nyankpa
yet	\N	\N	Yetfa
yeu	\N	\N	Yerukula
yev	\N	\N	Yapunda
yey	\N	\N	Yeyi
yga	\N	\N	Malyangapa
ygi	\N	\N	Yiningayi
ygl	\N	\N	Yangum Gel
ygm	\N	\N	Yagomi
ygp	\N	\N	Gepo
ygr	\N	\N	Yagaria
ygs	\N	\N	Yolŋu Sign Language
ygu	\N	\N	Yugul
ygw	\N	\N	Yagwoia
yha	\N	\N	Baha Buyang
yhd	\N	\N	Judeo-Iraqi Arabic
yhl	\N	\N	Hlepho Phowa
yhs	\N	\N	Yan-nhaŋu Sign Language
yid	yid	yi	Yiddish
yia	\N	\N	Yinggarda
yif	\N	\N	Ache
yig	\N	\N	Wusa Nasu
yih	\N	\N	Western Yiddish
yii	\N	\N	Yidiny
yij	\N	\N	Yindjibarndi
yik	\N	\N	Dongshanba Lalo
yil	\N	\N	Yindjilandji
yim	\N	\N	Yimchungru Naga
yin	\N	\N	Riang Lai
yip	\N	\N	Pholo
yiq	\N	\N	Miqie
yir	\N	\N	North Awyu
yis	\N	\N	Yis
yit	\N	\N	Eastern Lalu
yiu	\N	\N	Awu
yiv	\N	\N	Northern Nisu
yix	\N	\N	Axi Yi
yiz	\N	\N	Azhe
yka	\N	\N	Yakan
ykg	\N	\N	Northern Yukaghir
yki	\N	\N	Yoke
ykk	\N	\N	Yakaikeke
ykl	\N	\N	Khlula
ykm	\N	\N	Kap
ykn	\N	\N	Kua-nsi
yko	\N	\N	Yasa
ykr	\N	\N	Yekora
ykt	\N	\N	Kathu
yku	\N	\N	Kuamasi
yky	\N	\N	Yakoma
yla	\N	\N	Yaul
ylb	\N	\N	Yaleba
yle	\N	\N	Yele
ylg	\N	\N	Yelogu
yli	\N	\N	Angguruk Yali
yll	\N	\N	Yil
ylm	\N	\N	Limi
yln	\N	\N	Langnian Buyang
ylo	\N	\N	Naluo Yi
ylr	\N	\N	Yalarnnga
ylu	\N	\N	Aribwaung
yly	\N	\N	Nyâlayu
ymb	\N	\N	Yambes
ymc	\N	\N	Southern Muji
ymd	\N	\N	Muda
yme	\N	\N	Yameo
ymg	\N	\N	Yamongeri
ymh	\N	\N	Mili
ymi	\N	\N	Moji
ymk	\N	\N	Makwe
yml	\N	\N	Iamalele
ymm	\N	\N	Maay
ymn	\N	\N	Yamna
ymo	\N	\N	Yangum Mon
ymp	\N	\N	Yamap
ymq	\N	\N	Qila Muji
ymr	\N	\N	Malasar
yms	\N	\N	Mysian
ymx	\N	\N	Northern Muji
ymz	\N	\N	Muzi
yna	\N	\N	Aluo
ynd	\N	\N	Yandruwandha
yne	\N	\N	Lang'e
yng	\N	\N	Yango
ynk	\N	\N	Naukan Yupik
ynl	\N	\N	Yangulam
ynn	\N	\N	Yana
yno	\N	\N	Yong
ynq	\N	\N	Yendang
yns	\N	\N	Yansi
ynu	\N	\N	Yahuna
yor	yor	yo	Yoruba
yob	\N	\N	Yoba
yog	\N	\N	Yogad
yoi	\N	\N	Yonaguni
yok	\N	\N	Yokuts
yol	\N	\N	Yola
yom	\N	\N	Yombe
yon	\N	\N	Yongkom
yot	\N	\N	Yotti
yox	\N	\N	Yoron
yoy	\N	\N	Yoy
ypa	\N	\N	Phala
ypb	\N	\N	Labo Phowa
ypg	\N	\N	Phola
yph	\N	\N	Phupha
\N	ypk	\N	Yupik languages
ypm	\N	\N	Phuma
ypn	\N	\N	Ani Phowa
ypo	\N	\N	Alo Phola
ypp	\N	\N	Phupa
ypz	\N	\N	Phuza
yra	\N	\N	Yerakai
yrb	\N	\N	Yareba
yre	\N	\N	Yaouré
yrk	\N	\N	Nenets
yrl	\N	\N	Nhengatu
yrm	\N	\N	Yirrk-Mel
yrn	\N	\N	Yerong
yro	\N	\N	Yaroamë
yrs	\N	\N	Yarsun
yrw	\N	\N	Yarawata
yry	\N	\N	Yarluyandi
ysc	\N	\N	Yassic
ysd	\N	\N	Samatao
ysg	\N	\N	Sonaga
ysl	\N	\N	Yugoslavian Sign Language
ysn	\N	\N	Sani
yso	\N	\N	Nisi (China)
ysp	\N	\N	Southern Lolopo
ysr	\N	\N	Sirenik Yupik
yss	\N	\N	Yessan-Mayo
ysy	\N	\N	Sanie
yta	\N	\N	Talu
ytl	\N	\N	Tanglang
ytp	\N	\N	Thopho
ytw	\N	\N	Yout Wam
yty	\N	\N	Yatay
yua	\N	\N	Yucateco
yub	\N	\N	Yugambal
yuc	\N	\N	Yuchi
yud	\N	\N	Judeo-Tripolitanian Arabic
yue	\N	\N	Yue Chinese
yuf	\N	\N	Havasupai-Walapai-Yavapai
yug	\N	\N	Yug
yui	\N	\N	Yurutí
yuj	\N	\N	Karkar-Yuri
yuk	\N	\N	Yuki
yul	\N	\N	Yulu
yum	\N	\N	Quechan
yun	\N	\N	Bena (Nigeria)
yup	\N	\N	Yukpa
yuq	\N	\N	Yuqui
yur	\N	\N	Yurok
yut	\N	\N	Yopno
yuw	\N	\N	Yau (Morobe Province)
yux	\N	\N	Southern Yukaghir
yuy	\N	\N	East Yugur
yuz	\N	\N	Yuracare
yva	\N	\N	Yawa
yvt	\N	\N	Yavitero
ywa	\N	\N	Kalou
ywg	\N	\N	Yinhawangka
ywl	\N	\N	Western Lalu
ywn	\N	\N	Yawanawa
ywq	\N	\N	Wuding-Luquan Yi
ywr	\N	\N	Yawuru
ywt	\N	\N	Xishanba Lalo
ywu	\N	\N	Wumeng Nasu
yww	\N	\N	Yawarawarga
yxa	\N	\N	Mayawali
yxg	\N	\N	Yagara
yxl	\N	\N	Yardliyawarra
yxm	\N	\N	Yinwum
yxu	\N	\N	Yuyu
yxy	\N	\N	Yabula Yabula
yyr	\N	\N	Yir Yoront
yyu	\N	\N	Yau (Sandaun Province)
yyz	\N	\N	Ayizi
yzg	\N	\N	E'ma Buyang
yzk	\N	\N	Zokhuo
zha	zha	za	Zhuang
zaa	\N	\N	Sierra de Juárez Zapotec
zab	\N	\N	Western Tlacolula Valley Zapotec
zac	\N	\N	Ocotlán Zapotec
zad	\N	\N	Cajonos Zapotec
zae	\N	\N	Yareni Zapotec
zaf	\N	\N	Ayoquesco Zapotec
zag	\N	\N	Zaghawa
zah	\N	\N	Zangwal
zai	\N	\N	Isthmus Zapotec
zaj	\N	\N	Zaramo
zak	\N	\N	Zanaki
zal	\N	\N	Zauzou
zam	\N	\N	Miahuatlán Zapotec
zao	\N	\N	Ozolotepec Zapotec
zap	zap	\N	Zapotec
zaq	\N	\N	Aloápam Zapotec
zar	\N	\N	Rincón Zapotec
zas	\N	\N	Santo Domingo Albarradas Zapotec
zat	\N	\N	Tabaa Zapotec
zau	\N	\N	Zangskari
zav	\N	\N	Yatzachi Zapotec
zaw	\N	\N	Mitla Zapotec
zax	\N	\N	Xadani Zapotec
zay	\N	\N	Zayse-Zergulla
zaz	\N	\N	Zari
zbc	\N	\N	Central Berawan
zbe	\N	\N	East Berawan
zbl	zbl	\N	Blissymbols
zbt	\N	\N	Batui
zbw	\N	\N	West Berawan
zca	\N	\N	Coatecas Altas Zapotec
zch	\N	\N	Central Hongshuihe Zhuang
zdj	\N	\N	Ngazidja Comorian
zea	\N	\N	Zeeuws
zeg	\N	\N	Zenag
zeh	\N	\N	Eastern Hongshuihe Zhuang
zen	zen	\N	Zenaga
zga	\N	\N	Kinga
zgb	\N	\N	Guibei Zhuang
zgh	zgh	\N	Standard Moroccan Tamazight
zgm	\N	\N	Minz Zhuang
zgn	\N	\N	Guibian Zhuang
zgr	\N	\N	Magori
zho	zho / chi* 	zh	Chinese
zhb	\N	\N	Zhaba
zhd	\N	\N	Dai Zhuang
zhi	\N	\N	Zhire
zhn	\N	\N	Nong Zhuang
zhw	\N	\N	Zhoa
zia	\N	\N	Zia
zib	\N	\N	Zimbabwe Sign Language
zik	\N	\N	Zimakani
zil	\N	\N	Zialo
zim	\N	\N	Mesme
zin	\N	\N	Zinza
zir	\N	\N	Ziriya
ziw	\N	\N	Zigula
ziz	\N	\N	Zizilivakan
zka	\N	\N	Kaimbulawa
zkb	\N	\N	Koibal
zkd	\N	\N	Kadu
zkg	\N	\N	Koguryo
zkh	\N	\N	Khorezmian
zkk	\N	\N	Karankawa
zkn	\N	\N	Kanan
zko	\N	\N	Kott
zkp	\N	\N	São Paulo Kaingáng
zkr	\N	\N	Zakhring
zkt	\N	\N	Kitan
zku	\N	\N	Kaurna
zkv	\N	\N	Krevinian
zkz	\N	\N	Khazar
zlj	\N	\N	Liujiang Zhuang
zlm	\N	\N	Malay (individual language)
zln	\N	\N	Lianshan Zhuang
zlq	\N	\N	Liuqian Zhuang
zma	\N	\N	Manda (Australia)
zmb	\N	\N	Zimba
zmc	\N	\N	Margany
zmd	\N	\N	Maridan
zme	\N	\N	Mangerr
zmf	\N	\N	Mfinu
zmg	\N	\N	Marti Ke
zmh	\N	\N	Makolkol
zmi	\N	\N	Negeri Sembilan Malay
zmj	\N	\N	Maridjabin
zmk	\N	\N	Mandandanyi
zml	\N	\N	Matngala
zmm	\N	\N	Marimanindji
zmn	\N	\N	Mbangwe
zmo	\N	\N	Molo
zmp	\N	\N	Mpuono
zmq	\N	\N	Mituku
zmr	\N	\N	Maranunggu
zms	\N	\N	Mbesa
zmt	\N	\N	Maringarr
zmu	\N	\N	Muruwari
zmv	\N	\N	Mbariman-Gudhinma
zmw	\N	\N	Mbo (Democratic Republic of Congo)
zmx	\N	\N	Bomitaba
zmy	\N	\N	Mariyedi
zmz	\N	\N	Mbandja
zna	\N	\N	Zan Gula
\N	znd	\N	Zande languages
zne	\N	\N	Zande (individual language)
zng	\N	\N	Mang
znk	\N	\N	Manangkari
zns	\N	\N	Mangas
zoc	\N	\N	Copainalá Zoque
zoh	\N	\N	Chimalapa Zoque
zom	\N	\N	Zou
zoo	\N	\N	Asunción Mixtepec Zapotec
zoq	\N	\N	Tabasco Zoque
zor	\N	\N	Rayón Zoque
zos	\N	\N	Francisco León Zoque
zpa	\N	\N	Lachiguiri Zapotec
zpb	\N	\N	Yautepec Zapotec
zpc	\N	\N	Choapan Zapotec
zpd	\N	\N	Southeastern Ixtlán Zapotec
zpe	\N	\N	Petapa Zapotec
zpf	\N	\N	San Pedro Quiatoni Zapotec
zpg	\N	\N	Guevea De Humboldt Zapotec
zph	\N	\N	Totomachapan Zapotec
zpi	\N	\N	Santa María Quiegolani Zapotec
zpj	\N	\N	Quiavicuzas Zapotec
zpk	\N	\N	Tlacolulita Zapotec
zpl	\N	\N	Lachixío Zapotec
zpm	\N	\N	Mixtepec Zapotec
zpn	\N	\N	Santa Inés Yatzechi Zapotec
zpo	\N	\N	Amatlán Zapotec
zpp	\N	\N	El Alto Zapotec
zpq	\N	\N	Zoogocho Zapotec
zpr	\N	\N	Santiago Xanica Zapotec
zps	\N	\N	Coatlán Zapotec
zpt	\N	\N	San Vicente Coatlán Zapotec
zpu	\N	\N	Yalálag Zapotec
zpv	\N	\N	Chichicapan Zapotec
zpw	\N	\N	Zaniza Zapotec
zpx	\N	\N	San Baltazar Loxicha Zapotec
zpy	\N	\N	Mazaltepec Zapotec
zpz	\N	\N	Texmelucan Zapotec
zqe	\N	\N	Qiubei Zhuang
zra	\N	\N	Kara (Korea)
zrg	\N	\N	Mirgan
zrn	\N	\N	Zerenkel
zro	\N	\N	Záparo
zrp	\N	\N	Zarphatic
zrs	\N	\N	Mairasi
zsa	\N	\N	Sarasira
zsk	\N	\N	Kaskean
zsl	\N	\N	Zambian Sign Language
zsm	\N	\N	Standard Malay
zsr	\N	\N	Southern Rincon Zapotec
zsu	\N	\N	Sukurum
zte	\N	\N	Elotepec Zapotec
ztg	\N	\N	Xanaguía Zapotec
ztl	\N	\N	Lapaguía-Guivini Zapotec
ztm	\N	\N	San Agustín Mixtepec Zapotec
ztn	\N	\N	Santa Catarina Albarradas Zapotec
ztp	\N	\N	Loxicha Zapotec
ztq	\N	\N	Quioquitani-Quierí Zapotec
zts	\N	\N	Tilquiapan Zapotec
ztt	\N	\N	Tejalapan Zapotec
ztu	\N	\N	Güilá Zapotec
ztx	\N	\N	Zaachila Zapotec
zty	\N	\N	Yatee Zapotec
zul	zul	zu	Zulu
zua	\N	\N	Zeem
zuh	\N	\N	Tokano
zum	\N	\N	Kumzari
zun	zun	\N	Zuni
zuy	\N	\N	Zumaya
zwa	\N	\N	Zay
zyb	\N	\N	Yongbei Zhuang
zyg	\N	\N	Yang Zhuang
zyj	\N	\N	Youjiang Zhuang
zyn	\N	\N	Yongnan Zhuang
zyp	\N	\N	Zyphe Chin
zza	zza	\N	Zaza
zzj	\N	\N	Zuojiang Zhuang
\.

COPY fp_admin.categories FROM stdin;
accessibility	accessibility in the arts
anti-racism	anti-racism resources
blogs-en	publications in english
blogs-other	publications in other languages
fp-radio	archived f:p radio shows
help	support and crisis lines
lgbt	lgbtqi+ and gender resources
networks	networks, collectives, indices
production	music production, gear, tech
resources	various resources
spaces	safer spaces
stem	stem resources
streams	radios and streams
\.

COPY fp_admin.fieldsgenres FROM stdin;
2-step	broken beats	t
3d modeling	media art	t
accordion	instruments	t
acid house	house	t
acid jazz	downtempo	t
acid techno	techno	t
acousmatic music	art music	t
afrobeat	non-electronic	t
afro house	house	t
afrotech	techno	t
amapiano	house	t
ambient	electronica	t
analogue projections	installation art	t
animation	moving images	t
artist management	music business	t
artist relations	music business	t
art music	music genre	t
asian underground	broken beats	t
avant-garde music	art music	t
a/v shows	live visuals	t
balkan beats	house	t
bass guitar	instruments	t
bass music	broken beats	t
bastard pop	pop	t
big beat	broken beats	t
booking	music business	t
booking agent	music business	t
brazil	non-electronic	t
brazilectro	house	t
breakbeat	broken beats	t
breakcore	hardcore	t
bricolage	visual arts	t
broken beats	music genre	t
broken techno	techno	t
cello	instruments	t
chicago house	house	t
chiptune	electronica	t
choreography	performance	t
circuit bending	music creation	t
coding	engineering	t
collage	visual arts	t
comics	visual arts	t
composer	music creation	t
computer art	media art	t
computer music	art music	t
conductor	performance	t
consultant	education & research	t
contemporary classical	art music	t
costume design	scenography	t
cover artwork	design	t
creative director	music business	t
cultural manager	music business	t
cultural worker	education & research	t
cumbia	non-electronic	t
curator	education & research	t
dancehall	broken beats	t
dance-punk	pop	t
dancer	performance	t
dark techno	techno	t
dark wave	pop	t
data visualization	design	t
decor	scenography	t
deep house	house	t
deep techno	techno	t
design	work field	f
desi hip hop	downtempo	t
detroit techno	techno	t
digital hardcore	hardcore	t
digital live painting	live visuals	t
disco	pop	t
disco house	house	t
dj	performance	t
downtempo	music genre	t
drawing	visual arts	t
dream pop	pop	t
drone	electronica	t
drum n bass	broken beats	t
drums	instruments	t
dub	downtempo	t
dub house	house	t
dubstep	broken beats	t
dub techno	techno	t
easy listening	pop	t
ebm	electronic rock	t
edm	techno	t
education & research	work field	f
educator	education & research	t
electro	techno	t
electroacoustic	art music	t
electroclash	techno	t
electro house	house	t
electromagnetic signals	visual arts	t
electronica	music genre	t
electronic rock	music genre	t
electropop	pop	t
engineering	work field	f
event management	music business	t
experimental electronics	electronica	t
experimental house	house	t
experimental techno	techno	t
extratone	hardcore	t
fashion design	scenography	t
field recordings	music creation	t
film editing	moving images	t
filmmaking	moving images	t
film projections	moving images	t
film score	music creation	t
flute	instruments	t
folk	non-electronic	t
folktronica	electronica	t
footwork	house	t
funk	non-electronic	t
funk carioca	broken beats	t
funky house	house	t
funky techno	techno	t
future bass	broken beats	t
gabber	hardcore	t
game music	music creation	t
garage house	house	t
generative music	music creation	t
generative visuals	live visuals	t
ghettotech	techno	t
glitch	electronica	t
glitch art	moving images	t
glitch hop	downtempo	t
global bass	broken beats	t
global music	non-electronic	t
gospel	non-electronic	t
gqom	house	t
granular synthesis	music creation	t
graphic design	design	t
grime	broken beats	t
guitar	instruments	t
hair & make up	scenography	t
happy hardcore	hardcore	t
hardcore	music genre	t
hardtechno	techno	t
heavy listening	electronica	t
hip hop	downtempo	t
house	music genre	t
hyperpop	pop	t
idm	electronica	t
illustration	visual arts	t
improvisation	performance	t
indie	pop	t
indietronica	electronic rock	t
industrial	electronic rock	t
industrial techno	techno	t
installation art	work field	f
installations	installation art	t
instrumentalist	performance	t
instrument maker	engineering	t
instruments	work field	f
interactive art	installation art	t
italo disco	house	t
jazz	non-electronic	t
jazz house	house	t
journalism & media	work field	f
journalist	journalism & media	t
juke	house	t
jungle	broken beats	t
kuduro	broken beats	t
label manager	music business	t
latin	non-electronic	t
lawyer	music business	t
leftfield pop	pop	t
light art	visual arts	t
lighting design	scenography	t
linocut	visual arts	t
live cinema	live visuals	t
live coding	performance	t
live performer	performance	t
live video mixing	live visuals	t
live visuals	work field	f
lyricist	music creation	t
mastering	music creation	t
mc	performance	t
media art	work field	f
media management	music business	t
melodic techno	techno	t
mentoring	education & research	t
minimal house	house	t
minimal techno	techno	t
modular synths	instruments	t
motion design	design	t
moving images	work field	f
multichannel sound	music creation	t
music business	work field	f
music creation	work field	f
music genre	\N	f
music producer	music creation	t
music publishing	music business	t
music video mixing	live visuals	t
music videos	moving images	t
musique concrète	art music	t
neue musik	art music	t
new age	electronica	t
new rave	electronic rock	t
new wave	pop	t
noise	electronica	t
non-electronic	music genre	t
nu-disco	house	t
nu jazz	electronica	t
painting	visual arts	t
percussive house	house	t
percussive techno	techno	t
performance	work field	f
photography	visual arts	t
piano	instruments	t
plunderphonics	electronica	t
podcasts	journalism & media	t
polyrhythmic beats	broken beats	t
pop	music genre	t
post-punk	non-electronic	t
pr	journalism & media	t
progressive house	house	t
psytrance	techno	t
punk	non-electronic	t
qa engineer	engineering	t
radio art	media art	t
radio host	journalism & media	t
rap	downtempo	t
rapper	performance	t
r&b	pop	t
recorder	instruments	t
record label owner	music business	t
reggae	downtempo	t
reggaeton	downtempo	t
remixer	music creation	t
researcher	education & research	t
rock	non-electronic	t
scenography	work field	f
sculpture	visual arts	t
singer	performance	t
slide projections	installation art	t
software development	engineering	t
songwriter	music creation	t
soul	non-electronic	t
sound art	music creation	t
sound design	music creation	t
sound engineer	music creation	t
sound installations	installation art	t
soundscape	art music	t
sound sculpture	installation art	t
speedcore	hardcore	t
street art	visual arts	t
swing	non-electronic	t
synth-pop	pop	t
synthwave	electronica	t
tango	non-electronic	t
tech house	techno	t
techno	music genre	t
theatre music	music creation	t
theremin	instruments	t
trance	techno	t
trap	broken beats	t
trip hop	downtempo	t
turntablism	performance	t
typography	design	t
uk funky	broken beats	t
uk garage	broken beats	t
ux/ui design	design	t
video art	moving images	t
video installations	installation art	t
video mapping	installation art	t
video producer	moving images	t
video tutorials	education & research	t
vinyl manufacturer	music business	t
virtual reality	media art	t
visual arts	work field	f
visual design	design	t
visuals	live visuals	t
vj	live visuals	t
vocal house	house	t
vocalist	performance	t
web art	media art	t
web design	design	t
witch house	downtempo	t
wonky	broken beats	t
work field	\N	f
writer	journalism & media	t
\.

COPY fp_admin.hist_catalog FROM stdin;
aliases	names	alias	name_type = 'alias'::name_type	all aliases as array, retrieved on insert/update/delete by trigger aliases
display_name	names	name	name_type = 'display_name'::name_type	display_name updates may be restricted if the new display_name triggers a new slug -> see comment on slug
slug	members	slug	\N	slug updates have to keep an interval defined in max_catalog. this interval restricts the update of display_name, if the new display_name triggers a new slug
\.

COPY fp_admin.media_catalog FROM stdin;
bandcamp	80
beatport	50
behance	50
blogspot	50
bluesky	50
buymusic.club	50
cargo	50
currents.fm	50
discogs	50
facebook	80
flickr	50
github	50
hearthis	50
imdb	50
instagram	80
last.fm	50
linkedin	80
linktree	80
mixcloud	80
music.apple	50
myspace	30
reddit	50
residentadvisor	80
resonate.is	50
reverbnation	50
soundcloud	80
spotify	50
subvert	50
tiktok	80
tumblr	50
twitch	50
vimeo	80
wikipedia	50
wordpress	50
x	80
youtube	80
\.

COPY fp_admin.media_dom FROM stdin;
bandcamp	bandcamp
bc.fm	bandcamp
beatport	beatport
behance	behance
blogspot	blogspot
bluesky.app	bluesky
bsky.app	bluesky
buymusic.club	buymusic.club
cargocollective	cargo
cargo.site	cargo
currents.fm	currents.fm
discogs	discogs
facebook	facebook
fb	facebook
fb.me	facebook
flickr	flickr
gh.io	github
github	github
github.io	github
hearthis	hearthis
imdb	imdb
instagr.am	instagram
instagram	instagram
last.fm	last.fm
linked.in	linkedin
linkedin	linkedin
lnkd.in	linkedin
linktr.ee	linktree
linktree	linktree
mix.cl	mixcloud
mixcloud	mixcloud
music.apple	music.apple
myspace	myspace
redd.it	reddit
reddit	reddit
ra.co	residentadvisor
residentadvisor	residentadvisor
resonate.is	resonate.is
reverbnation	reverbnation
snd.sc	soundcloud
soundcloud	soundcloud
spotify	spotify
subvert.fm	subvert
tiktok	tiktok
tumblr	tumblr
twitch	twitch
vimeo	vimeo
vimeopro	vimeo
vm.tn	vimeo
wikipedia	wikipedia
wordpress	wordpress
wp.me	wordpress
t.co	x
twitter	x
x	x
youtu.be	youtube
youtube	youtube
youtube-nocookie	youtube
\.

COPY fp_admin.max_catalog FROM stdin;
fieldsgenres_conn	music genre	12	\N
fieldsgenres_conn	work field	12	\N
geo_conn	all	3	\N
linkcheck_changes	retention	\N	1 year
linkchecks	result	\N	42 days
linkchecks	verdict	\N	42 days
log	anonymize	\N	1 year
members	create_account	\N	5 days
members	create_account_reminder	\N	2 days
members	email_verify	\N	24:00:00
members	invite_account	\N	7 days
members	invite_verify	\N	7 days
members	join_work_fields	3	\N
members	locked	\N	03:00:00
members	old_login_reset_password	\N	24:00:00
members	pw_reset	\N	01:00:00
ml_requests	re_subscription	\N	7 days
names	affiliation	6	\N
names	alias	3	\N
names	band	3	\N
names	booking_contact	2	\N
names	link	10	\N
names	slug_update	\N	6 mons
\.

COPY fp_admin.pronouns_catalog FROM stdin;
he/him/his	30
just my name	60
no pronouns	70
she/her/hers	10
they/them/theirs	20
xe/xem/xirs	50
ze/hir/hirs	40
\.
SELECT setval(pg_get_serial_sequence('fp_admin.pronouns_catalog', 'rank'), (SELECT max(rank) FROM fp_admin.pronouns_catalog));

COPY fp_admin.httpcodes (status, msg, description, triggers_retry, comment, admin_msg) FROM stdin;
1	Informational Response	An informational response indicates that the request was received and understood. It is issued on a provisional basis while request processing continues. It alerts the client to wait for a final response. The message consists only of the status line and optional header fields, and is terminated by an empty line. As the HTTP/1.0 standard did not define any 1xx status codes, servers must not send a 1xx response to an HTTP/1.0 compliant client except under experimental conditions.	\N	\N	\N
2	Success	This class of status codes indicates the action requested by the client was received, understood, and accepted.	\N	\N	\N
3	Redirection	This class of status code indicates the client must take additional action to complete the request. Many of these status codes are used in URL redirection.	\N	\N	\N
4	Client Errors	This class of status code is intended for situations in which the error seems to have been caused by the client. Except when responding to a HEAD request, the server should include an entity containing an explanation of the error situation, and whether it is a temporary or permanent condition. These status codes are applicable to any request method. User agents should display any included entity to the user.	\N	\N	\N
5	Server Errors	The server failed to fulfill a request. Response status codes beginning with the digit "5" indicate cases in which the server is aware that it has encountered an error or is otherwise incapable of performing the request. Except when responding to a HEAD request, the server should include an entity containing an explanation of the error situation, and indicate whether it is a temporary or permanent condition. Likewise, user agents should display any included entity to the user. These response codes are applicable to any request method.	\N	\N	\N
7	Unexpected	Just for a single Shopify code.	\N	\N	\N
8	Curl Error	Manually added by Andreas - the curl error code + 800 if the request cannot be processed by curl.	\N	\N	\N
9	Non-standard	Just for a single LinkedIn code	\N	\N	\N
100	Continue	The server has received the request headers and the client should proceed to send the request body (in the case of a request for which a body needs to be sent; for example, a POST request). Sending a large request body to a server after a request has been rejected for inappropriate headers would be inefficient. To have a server check the request's headers, a client must send Expect: 100-continue as a header in its initial request and receive a 100 Continue status code in response before sending the body. If the client receives an error code such as 403 (Forbidden) or 405 (Method Not Allowed) then it should not send the request's body. The response 417 Expectation Failed indicates that the request should be repeated without the Expect header as it indicates that the server does not support expectations (this is the case, for example, of HTTP/1.0 servers).	\N	\N	\N
101	Switching Protocols	The requester has asked the server to switch protocols and the server has agreed to do so.	\N	\N	\N
102	Processing (WebDAV; RFC 2518; deprecated)	A WebDAV request may contain many sub-requests involving file operations, requiring a long time to complete the request. This code indicates that the server has received and is processing the request, but no response is available yet. This prevents the client from timing out and assuming the request was lost. The status code is deprecated.	\N	\N	\N
103	Early Hints (RFC 8297)	Used to return some response headers before final HTTP message.	\N	\N	\N
200	OK	Standard response for successful HTTP requests. The actual response will depend on the request method used. In a GET request, the response will contain an entity corresponding to the requested resource. In a POST request, the response will contain an entity describing or containing the result of the action.	\N	\N	the page answered. ok if a rule confirms it, or if the host answers missing pages with 404
201	Created	The request has been fulfilled, resulting in the creation of a new resource.	\N	\N	\N
202	Accepted	The request has been accepted for processing, but the processing has not been completed. The request might or might not be eventually acted upon, and may be disallowed when processing occurs.	\N	\N	the site took the request but sent no page, often a bot wall. no verdict
203	Non-Authoritative Information (since HTTP/1.1)	The server is a transforming proxy (e.g. a Web accelerator) that received a 200 OK from its origin, but is returning a modified version of the origin's response.	\N	\N	\N
204	No Content	The server successfully processed the request, and is not returning any content.	\N	\N	\N
205	Reset Content	The server successfully processed the request, asks that the requester reset its document view, and is not returning any content.	\N	\N	\N
206	Partial Content	The server is delivering only part of the resource (byte serving) due to a range header sent by the client. The range header is used by HTTP clients to enable resuming of interrupted downloads, or split a download into multiple simultaneous streams.	\N	\N	\N
207	Multi-Status (WebDAV; RFC 4918)	The message body that follows is by default an XML message and can contain a number of separate response codes, depending on how many sub-requests were made.	\N	\N	\N
208	Already Reported (WebDAV; RFC 5842)	The members of a DAV binding have already been enumerated in a preceding part of the (multistatus) response, and are not being included again.	\N	\N	\N
218	This is fine (Apache HTTP Server)	Used by Apache servers. A catch-all error condition allowing the passage of message bodies through the server when the ProxyErrorOverride setting is enabled. It is displayed in this situation instead of a 4xx or 5xx error message.	\N	\N	\N
226	IM Used (RFC 3229)	The server has fulfilled a request for the resource, and the response is a representation of the result of one or more nstance-manipulations applied to the current instance.	\N	\N	\N
300	Multiple Choices	Indicates multiple options for the resource from which the client may choose (via agent-driven content negotiation). For example, this code could be used to present multiple video format options, to list files with different filename extensions, or to suggest word-sense disambiguation.	\N	\N	\N
301	Moved Permanently	This and all future requests should be directed to the given URI. 301 is used for permanent redirecting, meaning that links or records returning this response should be updated. The new URL should be provided in the Location field, included with the response. The 301 redirect is considered a best practice for upgrading users from HTTP to HTTPS	\N	\N	moved for good. if the chain starts with it, the new address is offered
302	Found (Previously "Moved temporarily")	Tells the client to look at (browse to) another URL. The HTTP/1.0 specification required the client to perform a temporary redirect with the same method (the original describing phrase was "Moved Temporarily"), but popular browsers implemented 302 redirects by changing the method to GET. Therefore, HTTP/1.1 added status codes 303 and 307 to distinguish between the two behaviours.	\N	\N	a temporary redirect. the link stays as it is
303	See Other (since HTTP/1.1), temporary	The response to the request can be found under another URI using the GET method. When received in response to a POST (or PUT/DELETE), the client should presume that the server has received the data and should issue a new GET request to the given URI. 303 is considered a temporary redirect.	\N	\N	sent to another page for now. the link stays as it is
304	Not Modified	Indicates that the resource has not been modified since the version specified by the request headers If-Modified-Since or If-None-Match. In such case, there is no need to retransmit the resource since the client still has a previously-downloaded copy.	\N	\N	the site sent no page, as if we had a cached copy. a misconfigured server, no verdict
305	Use Proxy (since HTTP/1.1)	The requested resource is available only through a proxy, the address for which is provided in the response. For security reasons, many HTTP clients (such as Mozilla Firefox and Internet Explorer) do not obey this status code.	\N	\N	\N
306	Switch Proxy	No longer used. Originally meant "Subsequent requests should use the specified proxy."	\N	\N	\N
307	Temporary Redirect (since HTTP/1.1)	In this case, the request should be repeated with another URI; however, future requests should still use the original URI. In contrast to how 302 was historically implemented, the request method is not allowed to be changed when reissuing the original request. For example, a POST request should be repeated using another POST request.	\N	\N	a temporary redirect. the link stays as it is
308	Permanent Redirect	This and all future requests should be directed to the given URI. 308 parallel the behaviour of 301, but does not allow the HTTP method to change. So, for example, submitting a form to a permanently redirected resource may continue smoothly.	\N	\N	moved for good. if the chain starts with it, the new address is offered
400	Bad Request	The server cannot or will not process the request due to an apparent client error (e.g., malformed request syntax, size too large, invalid request message framing, or deceptive request routing).	\N	\N	the request was not accepted. broken where a platform's rule says so, otherwise no verdict
401	Unauthorized	Similar to 403 Forbidden, but specifically for use when authentication is required and has failed or has not yet been provided. The response must include a WWW-Authenticate header field containing a challenge applicable to the requested resource. See Basic access authentication and Digest access authentication. 401 semantically means "unauthenticated", the user does not have valid authentication credentials for the target resource.	\N	\N	\N
402	Payment Required	Reserved for future use. The original intention was that this code might be used as part of some form of digital cash or micropayment scheme, as proposed, for example, by GNU Taler, but that has not yet happened, and this code is not widely used. Google Developers API uses this status if a particular developer has exceeded the daily limit on requests. Sipgate uses this code if an account does not have sufficient funds to start a call. Shopify uses this code when the store has not paid their fees and is temporarily disabled. Stripe uses this code for failed payments where parameters were correct, for example blocked fraudulent payments.	\N	\N	\N
403	Forbidden	The request contained valid data and was understood by the server, but the server is refusing action. This may be due to the user not having the necessary permissions for a resource or needing an account of some sort, or attempting a prohibited action (e.g. creating a duplicate record where only one is allowed). This code is also typically used if the request provided authentication by answering the WWW-Authenticate header field challenge, but the server did not accept that authentication. The request should not be repeated.	\N	\N	the site refused us. a refusal, never a verdict
404	Not Found	The requested resource could not be found but may be available in the future. Subsequent requests by the client are permissible.	\N	\N	the page does not exist. broken where the host is known to answer 404 for missing pages
405	Method Not Allowed	A request method is not supported for the requested resource; for example, a GET request on a form that requires data to be presented via POST, or a PUT request on a read-only resource.	\N	\N	the site does not accept this kind of request. no verdict
406	Not Acceptable	The requested resource is capable of generating only content not acceptable according to the Accept headers sent in the request. See Content negotiation https://en.wikipedia.org/wiki/Content_negotiation	\N	\N	\N
407	Proxy Authentication Required	The client must first authenticate itself with the proxy.	\N	\N	\N
408	Request Timeout	The server timed out waiting for the request. According to HTTP specifications: "The client did not produce a request within the time that the server was prepared to wait. The client MAY repeat the request without modifications at any later time."	t	\N	\N
409	Conflict	Indicates that the request could not be processed because of conflict in the current state of the resource, such as an edit conflict between multiple simultaneous updates.	\N	\N	\N
410	Gone	Indicates that the resource requested was previously in use but is no longer available and will not be available again. This should be used when a resource has been intentionally removed and the resource should be purged. Upon receiving a 410 status code, the client should not request the resource in the future. Clients such as search engines should remove the resource from their indices. Most use cases do not require clients and search engines to purge the resource, and a "404 Not Found" may be used instead.	\N	\N	\N
411	Length Required	The request did not specify the length of its content, which is required by the requested resource.	\N	\N	\N
412	Precondition Failed	The server does not meet one of the preconditions that the requester put on the request header fields.	\N	\N	\N
413	Payload Too Large	The request is larger than the server is willing or able to process. Previously called "Request Entity Too Large".	\N	\N	\N
414	URI Too Long	The URI provided was too long for the server to process. Often the result of too much data being encoded as a query-string of a GET request, in which case it should be converted to a POST request. Called "Request-URI Too Long" previously.	\N	\N	\N
415	Unsupported Media Type	The request entity has a media type which the server or resource does not support. For example, the client uploads an image as image/svg+xml, but the server requires that images use a different format.	\N	\N	\N
416	Range Not Satisfiable	The client has asked for a portion of the file (byte serving), but the server cannot supply that portion. For example, if the client asked for a part of the file that lies beyond the end of the file. Called "Requested Range Not Satisfiable" previously.	\N	\N	\N
417	Expectation Failed	The server cannot meet the requirements of the Expect request-header field.	\N	\N	\N
418	I'm a teapot (RFC 2324, RFC 7168)	This code was defined in 1998 as one of the traditional IETF April Fools' jokes, in RFC 2324, Hyper Text Coffee Pot Control Protocol, and is not expected to be implemented by actual HTTP servers. The RFC specifies this code should be returned by teapots requested to brew coffee. This HTTP status is used as an Easter egg in some websites, such as Google.com's "I'm a teapot" easter egg. Sometimes, this status code is also used as a response to a blocked request, instead of the more appropriate 403 Forbidden.	\N	\N	\N
419	Page Expired (Laravel Framework)	Used by the Laravel Framework when a CSRF Token is missing or expired.	\N	\N	\N
420	Method Failure/Enhance Your Calm (deprecated)	A deprecated response status proposed during the development of WebDAV[31] used by the Spring Framework when a method has failed.\n/ Returned by version 1 of the Twitter Search and Trends API when the client is being rate limited; versions 1.1 and later use the 429 Too Many Requests response code instead.[33] The phrase "Enhance your calm" comes from the 1993 movie Demolition Man, and its association with this number is likely a reference to cannabis.	\N	\N	\N
421	Misdirected Request	The request was directed at a server that is not able to produce a response (for example because of connection reuse).	\N	\N	\N
422	Unprocessable Content	The request was well-formed (i.e., syntactically correct) but could not be processed.	\N	\N	\N
423	Locked (WebDAV; RFC 4918)	The resource that is being accessed is locked.	\N	\N	\N
424	Failed Dependency (WebDAV; RFC 4918)	The request failed because it depended on another request and that request failed (e.g., a PROPPATCH).	\N	\N	\N
425	Too Early (RFC 8470)	Indicates that the server is unwilling to risk processing a request that might be replayed.	\N	\N	\N
426	Upgrade Required	The client should switch to a different protocol such as TLS/1.3, given in the Upgrade header field.	\N	\N	\N
428	Precondition Required (RFC 6585)	The origin server requires the request to be conditional. Intended to prevent the 'lost update' problem, where a client GETs a resource's state, modifies it, and PUTs it back to the server, when meanwhile a third party has modified the state on the server, leading to a conflict.	\N	\N	\N
429	Too Many Requests (RFC 6585)	The user has sent too many requests in a given amount of time. Intended for use with rate-limiting schemes.	t	Retry after the delay specified in the Retry-After header.	we asked too often. a refusal, never a verdict
430	Header Fields Too Large/Security Rejection (Shopify)	A deprecated response used by Shopify, instead of the 429 Too Many Requests response code, when too many URLs are requested within a certain time frame.\n/ Used by Shopify to signal that the request was deemed malicious.	\N	\N	\N
431	Request Header Fields Too Large (RFC 6585)	The server is unwilling to process the request because either an individual header field, or all the header fields collectively, are too large.	\N	\N	\N
450	Blocked by Windows Parental Controls (Microsoft)	The Microsoft extension code indicated when Windows Parental Controls are turned on and are blocking access to the requested webpage.	\N	\N	\N
451	Unavailable For Legal Reasons (RFC 7725)	A server operator has received a legal demand to deny access to a resource or to a set of resources that includes the requested resource. The code 451 was chosen as a reference to the novel Fahrenheit 451 (see the Acknowledgements in the RFC).	\N	\N	\N
498	Invalid Token (Esri)	Returned by ArcGIS for Server. Code 498 indicates an expired or otherwise invalid token.	\N	\N	\N
499	Token Required (Esri)	Returned by ArcGIS for Server. Code 499 indicates that a token is required but was not submitted.	\N	\N	\N
500	Internal Server Error	A generic error message, given when an unexpected condition was encountered and no more specific message is suitable.	t	\N	the site's software failed. no verdict; some sites answer missing pages this way
501	Not Implemented	The server either does not recognize the request method, or it lacks the ability to fulfil the request. Usually this implies future availability (e.g., a new feature of a web-service API).	\N	\N	\N
502	Bad Gateway	The server was acting as a gateway or proxy and received an invalid response from the upstream server.	t	\N	a server in front of the site got no answer from it. mostly temporary, no verdict
503	Service Unavailable	The server cannot handle the request (because it is overloaded or down for maintenance). Generally, this is a temporary state.	t	\N	the site is overloaded or in maintenance. mostly temporary, no verdict
504	Gateway Timeout	The server was acting as a gateway or proxy and did not receive a timely response from the upstream server.	t	\N	a server in front of the site got no answer from it in time. mostly temporary, no verdict
505	HTTP Version Not Supported	The server does not support the HTTP version used in the request.	\N	\N	\N
506	Variant Also Negotiates (RFC 2295)	Transparent content negotiation for the request results in a circular reference.	\N	\N	\N
507	Insufficient Storage (WebDAV; RFC 4918)	The server is unable to store the representation needed to complete the request.	\N	\N	\N
508	Loop Detected (WebDAV; RFC 5842)	The server detected an infinite loop while processing the request (sent instead of 208 Already Reported).	\N	\N	\N
509	Bandwidth Limit Exceeded (Apache Web Server/cPanel)	The server has exceeded the bandwidth specified by the server administrator; this is often used by shared hosting providers to limit the bandwidth of customers.	\N	\N	\N
510	Not Extended (RFC 2774)	Further extensions to the request are required for the server to fulfil it.	\N	\N	\N
511	Network Authentication Required (RFC 6585)	The client needs to authenticate to gain network access. Intended for use by intercepting proxies used to control access to the network (e.g., "captive portals" used to require agreement to Terms of Service before granting full Internet access via a Wi-Fi hotspot).	\N	\N	\N
520	Web Server Returned an Unknown Error (Cloudflare)	The origin server returned an empty, unknown, or unexpected response to Cloudflare.	\N	\N	the site's server sent cloudflare, in front of it, an answer it could not read. mostly temporary, no verdict
521	Web Server Is Down (Cloudflare)	Cloudflare could not connect to the origin server; the server refused the connection.	\N	\N	the site's server is down; cloudflare, in front of it, could not reach it. mostly temporary, no verdict
522	Connection Timed Out (Cloudflare)	Cloudflare could not open a connection to the origin server in time.	\N	\N	cloudflare, in front of the site, could not connect to its server in time. mostly temporary, no verdict
523	Origin Is Unreachable (Cloudflare)	Cloudflare could not reach the origin server, e.g. because of a wrong DNS record.	\N	\N	cloudflare, in front of the site, could not find its server. mostly temporary, no verdict
524	A Timeout Occurred (Cloudflare)	Cloudflare connected to the origin server, but it did not answer in time.	\N	\N	the site's server took too long to answer cloudflare, in front of it. mostly temporary, no verdict
525	SSL Handshake Failed (Cloudflare)	Cloudflare could not set up a secure connection to the origin server.	\N	\N	cloudflare, in front of the site, could not set up a secure connection to its server. no verdict
526	Invalid SSL Certificate (Cloudflare)	Cloudflare could not validate the certificate of the origin server.	\N	\N	cloudflare, in front of the site, found its server's certificate invalid. no verdict
529	Site is overloaded	Used by Qualys in the SSLLabs server testing API to signal that the site can not process the request.	\N	\N	\N
530	Site is frozen / Origin DNS Error (Shopify)	Used by the Pantheon Systems web platform to indicate a site that has been frozen due to inactivity.\n/ Used by Shopify to indicate that Cloudflare can't resolve the requested DNS record.	\N	\N	\N
540	Temporarily Disabled (Shopify)	Used by Shopify to indicate that the requested endpoint has been temporarily disabled.	\N	\N	\N
555	User Defined Resource Error	The 555 status code indicates that the server encountered an unexpected condition when evaluating a User Defined Resource that prevented the server from fulfilling the request. The 555 status code can be considered a specialization of the 500 status code.	\N	\N	\N
598	(Informal convention) Network read timeout error	Used by some HTTP proxies to signal a network read timeout behind the proxy to a client in front of the proxy.	\N	\N	\N
599	Network Connect Timeout Error	An error used by some HTTP proxies to signal a network connect timeout behind the proxy to a client in front of the proxy.	\N	\N	\N
783	Unexpected Token (Shopify)	Used by Shopify to indicate that the request includes a JSON syntax error.	\N	\N	\N
800	Request failed	the link check got no answer for a reason without a curl code - the error column holds Node's message	\N	\N	no answer; the error says why. no verdict
806	Could not resolve host	curl: (6) Could not resolve host: ...	\N	\N	the domain does not exist [any more]. broken
807	Couldn't connect to server	curl: (7) Failed to connect to HOST port .. after .. ms: Couldn't connect to server	\N	\N	the server refused the connection. no verdict
828	Timeout	curl: (28) Failed to connect to HOST port .. after .. ms: Timeout was reached / Resolving timed out after 7000 milliseconds	\N	\N	no answer in time [10 s, then 20 s]. no verdict
835	OpenSSL error	curl: (35) OpenSSL ...: error ...	\N	\N	\N
847	Too many redirects	curl: (47) Maximum (10) redirects followed	\N	\N	\N
852	Empty reply from server	Empty reply from server	\N	\N	\N
856	Recv failure: Connection reset by peer	"Connection reset by peer" will happen if the server closes the connection while there are still unread data from the client (among other causes).	\N	\N	\N
860	SSL certificate error	curl: (60) SSL: certificate problem ... - e.g. certificate has expired	\N	\N	the site's certificate is expired or incomplete. no verdict
892	PROTOCOL_ERROR (err 1)	curl: (92) HTTP/2 stream 1 was not closed cleanly: PROTOCOL_ERROR (err 1)	\N	\N	\N
999	Non-standard	Error 999 is used by LinkedIn and is related to being blocked/walled or unable to access their webpages without first signing in.	\N	\N	linkedin's own refusal. never a verdict
\.

COPY fp_admin.sources_cat FROM stdin;
events	info_link	link	t	\N
events	loc_link	link	t	\N
links	link	link	t	\N
names	web_link	link	t	\N
podcast_embed	comment_link	link	t	\N
podcast_embed	desc_link	link	t	\N
podcast_embed	track_link	link	t	\N
podcasts	podcast_link	link	t	\N
press	art_link	link	t	\N
projects	link	text	t	^/
staticlinks	link	link	f	\N
\.

COPY fp_admin.linkcheck_rules FROM stdin;
bandcamp-canonical	t	2026-12-02
bandcamp-embedded-player	t	2026-12-02
bandcamp-listed	t	2026-12-02
bandcamp-not-found	t	2026-12-02
behance-oembed	t	2026-12-02
blogspot-feed	t	2026-12-02
bluesky-resolvehandle	t	2026-12-02
discogs-api	t	2026-12-01
facebook-csp	t	2026-12-02
facebook-graph	t	2026-12-02
flickr-status	t	2026-12-02
github-api	t	2026-12-02
host-default	t	2026-12-02
imdb-suggestion	t	2026-12-02
instagram-document-only	t	2026-11-13
instagram-embed-account	t	2026-12-02
instagram-policy-set	t	2026-11-13
linkedin-status	t	2026-12-01
linktree-status	t	2026-12-02
mixcloud-genre-status	t	2026-12-02
mixcloud-oembed	t	2026-12-02
residentadvisor-graphql	t	2026-12-02
reverbnation-status	t	2026-12-02
soundcloud-oembed	t	2026-12-02
soundcloud-profile-status	t	2026-12-02
spotify-oembed	t	2026-12-02
tiktok-oembed	t	2026-12-02
tumblr-avatar	t	2026-12-02
vimeo-oembed	t	2026-12-02
vimeo-profile-status	t	2026-12-02
wayback-status	t	2026-12-02
wikipedia-api	t	2026-12-02
wordpress-not-found	t	2026-12-02
wordpress-status	t	2026-12-02
x-status	t	2026-12-02
youtube-channel-status	t	2026-12-01
youtube-oembed	t	2026-12-02
\.

COPY fp_admin.linkcheck_hosts (host, verdict, status_live, status_invented, probe_url, invented_url, checked_from, checked_on, location_invented) FROM stdin;
example.test	strict	200	404	https://example.test/	https://example.test/no-such-page	local	2026-10-30	\N
redirect.example.test	redirect	200	301	https://redirect.example.test/	https://redirect.example.test/no-such-page	local	2026-10-30	https://redirect.example.test/
soft404.example.test	soft404	200	200	https://soft404.example.test/	https://soft404.example.test/no-such-page	local	2026-10-30	\N
\.

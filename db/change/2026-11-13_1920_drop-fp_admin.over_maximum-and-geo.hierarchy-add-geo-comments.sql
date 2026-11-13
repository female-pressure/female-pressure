-- drop fp_admin.over_maximum and some geo comments
-- remember the current search path as psql variable old_search_path
show search_path \gset old_
-- drop view over_maximum
drop view fp_admin.over_maximum;
-- set the search_path to geo
set search_path to geo;
-- drop table hierarchy - the load file for this table is used directly to get countries.dependent_on
drop table hierarchy;
-- comments for geo
comment on schema geo is 'geo data for the femalepressure app, from https://www.geonames.org
all app data are in view geo.geo_v - populated places and islands with their countries and regions';

comment on table continents is 'the continents - referenced in table countries. in geonames.org there is an additional listing of countries for each continent which is different from the reference in countries. E.g. Cyprus is in this listing part of Asia.';
comment on column continents.cont_code is 'code for the continent. referenced in table countries';
comment on column continents.continent is 'name of the continent';
comment on column continents.geo_id is 'geo_id from geonames.org, does not reference table geo (no countries and continents in table geo)';

comment on table feature_classes is 'The main structure of the non hirachical geonames entries';
comment on column feature_classes.f_class is 'capital letter, abbriviation of the feature class, referenced in table geo.
View geo_v (all data for the app) contains only class P (populated places) and the islands from class T';
comment on column feature_classes.description is 'a short description of the feature class';

comment on table feature_codes is 'name and description for feature classes and their feature codes';
comment on column feature_codes.f_code is 'abbriviation of the feature code with 2-5 capital letters, referenced in table geo';
comment on column feature_codes.feature is 'a short description of the feature code';
comment on column feature_codes.description is 'long description of the feature code';

comment on table languages is 'languages and pseudo codes (e.g. post for postal codes or iata for airport codes), referenced in table altnames';
comment on column languages.lang3 is 'ISO 639-3 3-letter lang. codes + 4-7 letter pseudo codes for altnames, e.g. post, iata, link';
comment on column languages.lang2 is 'ISO 639-2 3-letter lang. codes. when 2 639-2 codes, the bibliographic (derived from the English name) has an * and the terminological is ident with ISO 639-3 and resembles the ISO 639-1 code';
comment on column languages.lang1 is 'ISO 639-1 2-letter lang. codes, for major languages. prefered code in altnames';

comment on table countries is 'country information : iso codes, fips codes, languages, capital ,...
beneath materialized view geo_v table countries is the only other table used  by the app';	
comment on column countries.iso2 is 'The countrycode XK temporarily stands for Kosvo:
http://geonames.wordpress.com/2010/03/08/xk-country-code-for-kosovo/
CS (Serbia and Montenegro) with geonameId = 8505033 no longer exists, but is needed for historic geonameIds.
AN (the Netherlands Antilles) was dissolved on 10 October 2010, but is needed for historic geonameIds.';
comment on column countries.iso3 is 'The ISO 3166-1 alpha-3 Three-letter country codes defined in ISO 3166-1
to represent countries, dependent territories, and special areas of geographical interest.
They allow a better visual association between the codes and the country names than the two-letter alpha-2 codes ';
comment on column countries.isonum is 'The ISO 3166-1 Three-digit numeric code to identify countries.
An advantage of numeric codes over alphabetic codes is script (writing system) independence.
Another advantage is that when countries merge or split, they will get a new numeric code, while the alphabetic code stays in use for (a part of) that country. A persistent number is needed in datasets with historical country information.';
comment on column countries.fips is 'FIPS (Federal Information Processing Standards of the United States, withdrawn since 2008) country codes for Countries, Dependencies, Areas of Special Sovereignty';
comment on column countries.country is 'Country (or territorry) name as specified in ISO 3166-1 alpha-2 codes in english';
comment on column countries.capital is 'The country''s capital';
comment on column countries.area_km2 is 'The country''s area in km²';
comment on column countries.population is 'The country''s population';
comment on column countries.cont_code is 'The country''s continent, references table continents';
comment on column countries.tld is 'The country''s top level domain (including the leading dot)';
comment on column countries.curr_code is 'A number of territories are not included in ISO 4217, because their currencies
are not per se an independent currency, but a variant of another currency. These currencies are:
1. FO : Faroese krona (1:1 pegged to the Danish krone)
2. GG : Guernsey pound (1:1 pegged to the pound sterling)
3. JE : Jersey pound (1:1 pegged to the pound sterling)
4. IM : Isle of Man pound (1:1 pegged to the pound sterling)
5. TV : Tuvaluan dollar (1:1 pegged to the Australian dollar).
6. CK : Cook Islands dollar (1:1 pegged to the New Zealand dollar).
The following non-ISO codes are, however, sometimes used: GGP for the Guernsey pound,
JEP for the Jersey pound and IMP for the Isle of Man pound (http://en.wikipedia.org/wiki/ISO_4217)
A list of currency symbols is available here: http://forum.geonames.org/gforum/posts/list/437.page
another list with fractional units is here: http://forum.geonames.org/gforum/posts/list/1961.page';
comment on column countries.curr_name is 'Name of the country''s currency';
comment on column countries.phone is 'The country''s international dialing code';
comment on column countries.post_code_format is 'The country''s post code format - # for a digit, @ for a (capital) character';
comment on column countries.post_code_regex is 'A regular expression for the country''s post code';
comment on column countries.languages is 'Lists the languages spoken in a country ordered by the number of speakers.
The language code is a ''locale'' where any two-letter primary-tag is an ISO-639 language abbreviation and any
two-letter initial subtag is an ISO-3166 country code. Example: es-AR is the Spanish variant spoken in Argentina.';
comment on column countries.geo_id is 'geo_id from geonames.org, does not reference table geo (no countries and continents in geo)';
comment on column countries.neighbours is 'Array of iso2 country codes of the country''s neighbours';
comment on column countries.equivalentfipscode is 'Equivalents for the withdrawn fips code';
comment on column countries.dependent_on is 'The controlling state if the country is a dependent area or territory.
As array (for Antarctica), data derived from hierarchy.txt, type dependency';
comment on column countries.flag is 'For every capital letter A-Z there is an equivalent regional indicator symbol 🇦-🇿.
Unicode codepoint of A is 65 and of 🇦 127462. The difference of 127397 is consistent for all regional indicators.
An emoji flag is constructed by the text rendering of your operating system using the concationation of
the 2 regional indicators corresponding to the 2 capital characters of the iso2 country code.';

comment on table timezones is 'Table for the IANA timezones, with iso2 country codes';
comment on column timezones.timezone is 'The IANA timezone id (also known as a TZ identifier or tzdata name): a standardized, region-based format maintained by the Internet Assigned Numbers Authority (IANA) to uniquely identify a time zone.
Pattern: Continent/City or Area/Location (e.g., Europe/Vienna, America/New_York, Asia/Tokyo).
Naming Convention: They are usually named after the largest city or a representative region within that time zone.';
comment on column timezones.iso2 is 'The ISO 3166-1 alpha-2 – two-letter country code';
comment on column timezones.gmt_offset is 'GMT offset 1. Jan 2022 (GMT - Greenwich Mean Time)';
comment on column timezones.dst_offset is 'DST offset 1. Jul 2022 (DST - Daylight Saving Time)';
comment on column timezones.raw_offset is 'rawOffset (independant of DST)';

comment on table admin1_help is 'help table to translate the current geo.admin1 values to the 2 or 3 character iso 3166-2 admin1 codes + display info';
comment on column admin1_help.iso2 is 'The ISO 3166-1 alpha-2 – two-letter country code';
comment on column admin1_help.country is 'The country for the iso2 code';
comment on column admin1_help.admin1_len is 'The length of the iso 3166-2 admin1 code per country';
comment on column admin1_help.comment is 'comment starts with OK -> cities names can be displayed with iso 3166-2 admin1 codes as suffix';

comment on table geo is 'amended data from geonames.org - for detail which data are retrieved see geo.lastupdate.sed_explain where tablename = ''geo.geo''';
comment on column geo.geo_id is 'id of record in geonames database';
comment on column geo.name is 'name of geographical point';
comment on column geo.asciiname is 'name in ascii characters';
comment on column geo.latitude is 'latitude in decimal degrees (wgs84 - World Geodetic System 1984)';
comment on column geo.longitude is 'longitude in decimal degrees (wgs84 - World Geodetic System 1984)';
comment on column geo.f_class is 'feature class - see feature_classes (for non hierarchy records only A and P imported)';
comment on column geo.f_code is 'feature code, maybe null - see table feature_codes';
comment on column geo.iso2 is 'ISO-3166 2-letter country code, see table countries, not null for f_class P';
comment on column geo.iso2_alt is 'array of alternate ISO-3166 2-letter country codes (in load file comma separated)';
comment on column geo.admin1 is 'together with iso2 code for 1st level admin division (states in the US)';
comment on column geo.admin2 is 'code for the 2nd administrative division, a county in the US';
comment on column geo.admin3 is 'code for the 3rd level administrative division';
comment on column geo.admin4 is 'code for the 4th level administrative division';
comment on column geo.admin5 is 'code for the 5th level administrative division, imported from adminCodes5.txt';
comment on column geo.population is 'population of this location. 0 if not set or unknown or, maybe actually 0';
comment on column geo.elevation is 'elevation in meters';
comment on column geo.elevmodel is 'digital elevation model, srtm3 or gtopo30, average elevation of 3''''x3'''' (ca 90mx90m)
or 30''''x30'''' (ca 900mx900m) area in meters. srtm processed by cgiar/ciat.';
comment on column geo.timezone is 'the IANA timezone id, see table timezones, not null for f_class P';
comment on column geo.moddate is 'date of last modification';
comment on column geo.adm1key is 'calculated field to find names for admin divisions: iso2 + modified admin1 code (null if only zeros), concatenated with a dot, no dots on start or end';
comment on column geo.adm2key is 'calculated field to find names for admin divisions: iso2 + modified admin1-2 code (null if only zeros), concatenated with a dot, no dots on start or end';
comment on column geo.adm3key is 'calculated field to find names for admin divisions: iso2 + modified admin1-3 code (null if only zeros), concatenated with a dot, no dots on start or end';
comment on column geo.adm4key is 'calculated field to find names for admin divisions: iso2 + modified admin1-4 code (null if only zeros), concatenated with a dot, no dots on start or end';
comment on column geo.adm5key is 'calculated field to find names for admin divisions: iso2 + modified admin1-5 code (null if only zeros), concatenated with a dot, no dots on start or end';
comment on column geo.adm_f_code is 'calculated field to find names for admin divisions: the f_code (ADM1-5) in f_class A (administrative divisions) - derived from the highest modified admin1-5 code';

comment on table altnames is 'Alternate names with language codes and geo_id - from geonames.org';
comment on column altnames.altname_id is 'Primary key for the alternate name';
comment on column altnames.geo_id is 'Id of the city, village, ilsland, ... in table geo';
comment on column altnames.lang_code is 'iso 639 language code, 2 or 3 characters, or 4 to 7 character pseudo code (see table languages).
supported language codes (for search terms in the femalepressure website) are
- the six official languages of the UN + German: ar, zh, en, fr, ru, es, de (Arabic, Chinese, English, French, Russian, Spanish, German)
- five useful pseudo codes: post - postal code, iata - 3 letter airport, abbr - abbreviation, link - to mostly wikipedia, wkdt - wikidata id';
comment on column altnames.lang_script is 'script part of lang_code, splitted off using hyphen, mostly an iso2 country code';
comment on column altnames.altname is 'alternate name or name variant';
comment on column altnames.ispreferred is 'true if this alternate name is an official/preferred name';
comment on column altnames.isshort is 'true if this is a short name like ''California'' for ''State of California''';
comment on column altnames.iscolloquial is 'true f this alternate name is a colloquial or slang term. Example: ''Big Apple'' for ''New York''';
comment on column altnames.ishistoric is 'true if this alternate name is historic and was used in the past. Example ''Bombay'' for ''Mumbai''';
comment on column altnames.from_period is 'from period when the name was used';
comment on column altnames.to_period is 'to period when the name was used';

comment on table lastupdate is 'catalog showing the last run of update for each imported table';
comment on column lastupdate.schemaname is 'The table''s schema';
comment on column lastupdate.tablename is 'The table''s name';
comment on column lastupdate.source is 'source from where the data were downloaded (url / location)';
comment on column lastupdate.sourcedate is 'Date when the download happened. The modification and delete files have the 1 day before as part of their name. This means: Yesterdays data + all changes from yesterday result in todays data.';
comment on column lastupdate.action is
'update and load have 2 sub actions, upsert (insert + on confilct update) and finish (delete after upsert)
update - the modification and delete files (for tables geo and altnames) are processed
load - the data files themselves, e.g. allCountries.txt are processed with delta upsert and delta delete
create - the table was dropped, newly created and loaded, processing the data files, e.g. allCountries.txt';
comment on column lastupdate.finished is 'timestamp when the action for the table was finished';
comment on column lastupdate.sed_cmd is
'sed command to create load files for \\copy. the command is intended for \\setenv sed_cmd :sed_cmd
-> notice :sed_cmd is unquoted! Don''t use double backslashes. the sed call is as follows: sed -En "$sed_cmd" ...';
comment on column lastupdate.sed_explain is 'comment to explain the sed_cmd (patterns, actions, etc.)';
-- set the search_path to the old_search_path
set search_path to :old_search_path;

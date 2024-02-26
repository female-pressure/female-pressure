interface Item {
  id: string;
  label: string;
}

interface Genre extends Item {
  children: Item & { children: Item[] }[];
}

interface WorkField extends Item {
  children: Item & { children: Item[] }[];
}

interface Locations {
  continents: { code: string; name: string }[];
  countries: { iso2: string; name: string; flag: string; cont_code: string }[];
  cities: { geo_id: number; name: string; iso2: string }[];
}

interface SearchResultMember {
  email: string;
  alias1: string;
  alias2: string;
  alias3: string;
  city_name: string;
  country_name: string;
  primary_city: string;
}

interface FilterData {
  genres: Genre[];
  workfields: WorkField[];
  locations: Locations;
}

interface Member {
  disclose_email: boolean;
  first_name: string;
  last_name: string;
  disclose_name: boolean;
  phone_number: string;
  disclose_phone: boolean;
  deceased: boolean;
  remote: string;
  personal_site: string;
  pronouns: string;
  facebook: string;
  instagram: string;
  bandcamp: string;
  beatport: string;
  tiktok: string;
  soundcloud: string;
  book_name_1: string;
  book_name_2: string;
  book_link_1: string;
  book_link_2: string;
  band1: string;
  band2: string;
  band3: string;
  alias1: string;
  alias2: string;
  alias3: string;
  blurb: string;
  affiliation_name_1: string;
  affiliation_link_1: string;
  affiliation_name_2: string;
  affiliation_link_2: string;
  genres: string[];
  locations: string[];
  professions: string[];
}

export type {
  Locations,
  FilterData,
  Genre,
  Member,
  WorkField,
  SearchResultMember,
};

interface Item {
  id: string
  label: string
}

interface GenreAndSubgenres extends Item {
  children: Item[]
}

interface ProfessionAndSubProfessions extends Item {
  children: Item[]
}

interface City extends Item {
  children: {
    id: string
    label: string
    children: {
      id: string
      label: string
      children: Item[]
    }[]
  }[]
}

interface SearchResultMember {
  email: string
  alias1: string
  alias2: string
  alias3: string
  city_name: string
  country_name: string
  primary_city: string
}

interface FilterData {
  professions: ProfessionAndSubProfessions[]
  genres: GenreAndSubgenres[]
  cities: City[]
}

interface Member {
  disclose_email: boolean
  first_name: string
  last_name: string
  disclose_name: boolean
  phone_number: string
  disclose_phone: boolean
  deceased: boolean
  remote: string
  personal_site: string
  pronouns: string
  facebook: string
  instagram: string
  bandcamp: string
  beatport: string
  tiktok: string
  soundcloud: string
  book_name_1: string
  book_name_2: string
  book_link_1: string
  book_link_2: string
  band1: string
  band2: string
  band3: string
  alias1: string
  alias2: string
  alias3: string
  blurb: string
  affiliation_name_1: string
  affiliation_link_1: string
  affiliation_name_2: string
  affiliation_link_2: string
  genres: string[]
  locations: string[]
  professions: string[]
}

export type {
  City,
  FilterData,
  GenreAndSubgenres,
  Member,
  ProfessionAndSubProfessions,
  SearchResultMember,
}

// the words the forms use for each schema key. safeParse reports keys, which are
// snake_case and sometimes differ from what the field is called on screen
// (workfields is labelled "work fields", booking is "booking contact"), so the
// note above the save button translates through here rather than printing the
// raw key. shared by the member and admin profile forms, which show the same
// note.
const fieldLabels: Record<string, string> = {
  first_name: "first name",
  last_name: "last name",
  nickname: "nickname",
  pronouns: "pronouns",
  blurb: "blurb",
  aliases: "aliases",
  affiliations: "affiliations",
  bands: "bands",
  locations: "locations",
  workfields: "work fields",
  genres: "genres",
  booking: "booking contact",
  links: "web links",
  phone: "phone number",
  disclose: "privacy settings",
  year_deceased: "deceased year",
}

export const fieldLabel = (name: string) => fieldLabels[name] ?? name

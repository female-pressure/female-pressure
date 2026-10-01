// safeParse reports schema keys, some of which differ from the label on screen,
// so the note above the save button translates through here
const fieldLabels: Record<string, string> = {
  firstName: "first name",
  lastName: "last name",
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
  yearDeceased: "deceased year",
}

export const fieldLabel = (name: string) => fieldLabels[name] ?? name

// the words the forms use for each schema key: safeParse reports keys, and
// some differ from the label on screen [workfields is "work fields", booking is
// "booking contact"], so the note above the save button translates through
// here. shared by both profile forms.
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

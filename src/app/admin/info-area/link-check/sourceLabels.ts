// where else a link is used, named as the link check names the places
const SOURCE_LABELS: Record<string, string> = {
  "press.art_link": "press review",
  "links.link": "links",
  "podcasts.podcast_link": "podcast [episode link]",
  "podcast_desclinks.desclink": "podcast [description]",
  "events.loc_link": "events",
  "events.info_link": "events",
  "projects.link": "projects",
  "staticlinks.link": "app code",
}

// sourcelinks' table.field, member profiles left out
export const otherPlaces = (sources: string[]) => [
  ...new Set(
    sources
      .filter((source) => source !== "names.web_link")
      .map((source) => SOURCE_LABELS[source] ?? source)
  ),
]

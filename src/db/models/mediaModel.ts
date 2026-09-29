import type { MediaDomain } from "@/interfaces/models/mediaDomain"

import { runQuery } from "../db"

// the domain parts that decide a link's medium, the same the database uses
// for names.web_link_sm, so a link shows its icon while it is typed
const getMediaDomains = async (): Promise<MediaDomain[]> => {
  const query = `
    SELECT name
         , dom_part AS "domPart"
      FROM media_dom
  ORDER BY name
         , dom_part
  `
  return runQuery<MediaDomain>(query)
}

export { getMediaDomains }

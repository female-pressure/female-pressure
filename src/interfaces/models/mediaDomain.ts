// a row of media_dom: a link whose host has domPart as a whole part belongs to
// the medium name (see set_web_link_sm in db-source)
export interface MediaDomain {
  smName: string
  domPart: string
}

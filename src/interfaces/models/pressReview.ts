interface PressReview {
  date: string
  journal: string
  article: string
  art_link: string | null
  iso2: string | null
  author: string | null
  // the row's version, from the admin list only
  version?: string
}

export default PressReview

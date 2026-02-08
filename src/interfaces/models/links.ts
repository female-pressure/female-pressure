export interface Link {
  link_name: string
  link: string
  language: string
}

export interface Category {
  cat_title: string
  links: Link[]
}

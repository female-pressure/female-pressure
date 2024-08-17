interface Link {
  link_name: string
  link: string
  language: string
}
export type { Link }

interface Category {
  cat_title: string
  links: Link[]
}

export default Category

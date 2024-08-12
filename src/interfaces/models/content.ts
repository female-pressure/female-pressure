interface Link {
  link_name: string
  link: string
  language: string
}
export type { Link }

interface Category {
  category: string
  links: Link[]
}

export default Category

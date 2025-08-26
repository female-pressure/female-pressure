import type { Route } from "next"
export default interface Project {
  project: string
  img: string
  link: Route | URL
  description: string
  year: string
}

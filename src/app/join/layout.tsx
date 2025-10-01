import { Metadata } from "next"
import Page from "./page" // import your Demo's page

export const metadata: Metadata = {
  title: "join",
}
export default function PageLayout() {
  return <Page />
}

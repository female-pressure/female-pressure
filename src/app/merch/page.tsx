import { Metadata } from "next"
import "../global.scss"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"

export const metadata: Metadata = {
  title: "merch",
}
export default function merchPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <section></section>
    </>
  )
}

import { Metadata } from "next"
import "../global.scss"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"

export const metadata: Metadata = {
  title: "login",
}
export default function loginPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <section></section>
    </>
  )
}

import "../global.scss"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "login",
})

export default function loginPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <section></section>
    </>
  )
}

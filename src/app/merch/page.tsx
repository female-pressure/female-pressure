import "../global.scss"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"
import GenerateMetaData from "@/app/components/shared/GenerateMetaData"

export const metadata = GenerateMetaData({
  title: "merch",
  description: "female:pressure merchandise",
})

export default function merchPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <section></section>
    </>
  )
}

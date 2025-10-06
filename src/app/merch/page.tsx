import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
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

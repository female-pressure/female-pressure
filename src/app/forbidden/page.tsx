import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"
import type { Metadata } from "next"
import GenerateMetaData from "@/components/shared/GenerateMetaData"

export const metadata: Metadata = GenerateMetaData({
  title: "Forbidden",
  description: "",
})

export default function AboutPage() {
  return (
    <>
      <ScrollToTopOnMount />
      <section>
        <h1>accesss restricted</h1>

        <p>you don't have permission to access this page.</p>
      </section>
    </>
  )
}

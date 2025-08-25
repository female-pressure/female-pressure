import ScrollToTopOnMount from "@/app/components/shared/ScrollToTopOnMount"
import "../../../global.scss"
// import "./dvd.scss"
import { Metadata } from "next"
// import Image from "next/image"
// import Link from "next/link"

export const metadata: Metadata = {
  title: "dvd1",
}

export default async () => {
  return (
    <>
      <ScrollToTopOnMount />
      <section></section>
    </>
  )
}

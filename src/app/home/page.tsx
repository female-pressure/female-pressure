import { connection } from "next/server"
import Homepage from "@/components/home/Homepage"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

export default async function Home() {
  await connection()
  return (
    <>
      <ScrollToTopOnMount />
      <Homepage />
    </>
  )
}

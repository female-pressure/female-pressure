import Homepage from "../components/home/Homepage"
import ScrollToTopOnMount from "../components/shared/ScrollToTopOnMount"

export const dynamic = "force-dynamic"

export default async function Home() {
  return (
    <>
      <ScrollToTopOnMount />
      <Homepage />
    </>
  )
}

import { connection } from "next/server"
import Homepage from "@/components/home/Homepage"
import ScrollToTopOnMount from "@/components/shared/ScrollToTopOnMount"

// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default async function Home() {
  await connection()
  return (
    <>
      <ScrollToTopOnMount />
      <Homepage />
    </>
  )
}

import { connection } from "next/server"
import Homepage from "@/components/home/Homepage"


// MIGRATED: Was export const dynamic = 'force-dynamic' (incompatible with Cache Components)
// Now using await connection() to opt into dynamic rendering
export default async function Home() {
  await connection()
  return <Homepage />
}

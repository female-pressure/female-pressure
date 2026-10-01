import { connection } from "next/server"
import Homepage from "@/components/home/Homepage"

export default async function Home() {
  await connection()
  return <Homepage />
}

"use server"

import { NextResponse } from "next/server"
import { getIconLinks } from "@/db/models/iconLinksModel"

export async function GET() {
  const iconLinks = await getIconLinks()
  return NextResponse.json({ iconLinks })
}

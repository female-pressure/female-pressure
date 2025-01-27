"use server"

import { NextResponse } from "next/server"
import { getGenres, getWorkFields } from "@/db/models/searchModel"

export async function GET() {
  const genres = await getGenres()
  const workFields = await getWorkFields()

  return NextResponse.json({ genres, workFields })
}

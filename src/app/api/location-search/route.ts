import { NextResponse, NextRequest } from "next/server"
import { findLocationsByTerm } from "@/db/models/geoModel"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

interface RequestData {
  term?: string
}

export async function POST(req: NextRequest) {
  let term: string | undefined

  try {
    const body: RequestData = await req.json()
    term = body.term
  } catch {
    // If JSON parsing fails, return empty results
    return NextResponse.json({ results: [] })
  }

  if (!term || term.length < 2) {
    return NextResponse.json({ results: [] })
  }

  try {
    const locations = await findLocationsByTerm(term)
    return Response.json(locations)
  } catch (error) {
    return NextResponse.json(
      { error: genericDatabaseError(error) },
      { status: 500 }
    )
  }
}

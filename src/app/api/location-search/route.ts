import { NextResponse, NextRequest } from "next/server"
import { findLocationsByTerm } from "../../../db/models/geoModel"

interface RequestData {
  term?: string
}

const MAX_SEARCH_RESULTS = 25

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
    const locations = await findLocationsByTerm(term, MAX_SEARCH_RESULTS)
    return Response.json(locations)
  } catch (error) {
    throw error
  }
}

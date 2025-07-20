"use server"

import { NextResponse, NextRequest } from "next/server"
import { findLocationsByTerm } from "../../../db/models/searchModel"

interface RequestData {
  term?: string
}

const MAX_SEARCH_RESULTS = 25

export async function POST(req: NextRequest) {
  const { term }: RequestData = await req.json()

  if (!term || term.length < 2) {
    return NextResponse.json({ results: [] })
  }

  try {
    const locations = await findLocationsByTerm(term, MAX_SEARCH_RESULTS)
    return Response.json(
      locations.map((loc: { geo_id: string; name: string; country: string }) =>
        loc.country === "united states"
          ? {
              geo_id: loc.geo_id,
              name: loc.name.replace(/, (.{2})$/, (v) => v.toUpperCase()),
              country: loc.country,
            }
          : loc
      )
    )
  } catch (error) {
    throw error
  }
}

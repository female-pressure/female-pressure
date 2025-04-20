"use server"

import { NextResponse, NextRequest } from "next/server"
import { auth } from "../../auth"
import { findMembersByTerm } from "../../../db/models/searchModel"

interface RequestData {
  term?: string
  genreFilters?: string[]
  workfieldFilters?: string[]
  locationFilters?: [string[], string[], string[]]
  offset?: number
  limit?: number
}

const MAX_SEARCH_RESULTS = 10_000

export async function POST(req: NextRequest) {
  const {
    term,
    genreFilters,
    locationFilters,
    workfieldFilters,
    offset,
    limit,
  }: RequestData = await req.json()
  const session = await auth()
  if (
    (!term || term.length < 2) &&
    (genreFilters === undefined || genreFilters.length === 0) &&
    (workfieldFilters === undefined || workfieldFilters.length === 0) &&
    (locationFilters === undefined ||
      locationFilters.every((i) => i.length === 0))
  ) {
    return NextResponse.json({ total: 0, results: [] })
  }

  const workfield = (workfieldFilters || []).filter((f) => !!f)
  const genre = (genreFilters || []).filter((f) => !!f)
  const [continent, country, city] = locationFilters || [[], [], []]
  const filters = { continent, country, city, workfield, genre }

  try {
    const { total, results } = await findMembersByTerm(
      term || "",
      filters,
      offset || 0,
      limit || MAX_SEARCH_RESULTS,
      session?.user.memberid
    )
    return Response.json({ total, results })
  } catch (error) {
    throw error
  }
}

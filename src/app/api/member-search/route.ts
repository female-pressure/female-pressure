"use server"

import { NextResponse, NextRequest } from "next/server"
import { findMembersByTerm } from "../../../db/models/searchModel"

interface RequestData {
  term?: string
  genreFilters?: string[]
  workfieldFilters?: string[]
  offset?: number
  limit?: number
}

const MAX_FILTERS = 10
const MAX_SEARCH_RESULTS = 10_000

export async function POST(req: NextRequest) {
  const { term, genreFilters, workfieldFilters, offset, limit }: RequestData =
    await req.json()
  if (
    (!term || term.length < 2) &&
    (genreFilters === undefined || genreFilters.length === 0) &&
    (workfieldFilters === undefined || workfieldFilters.length === 0)
  ) {
    return NextResponse.json({ total: 0, results: [] })
  }

  const workfield = (workfieldFilters || [])
    .filter((f) => !!f)
    .slice(0, MAX_FILTERS)
  const genre = (genreFilters || [])
    .filter((f) => !!f)
    .slice(0, MAX_FILTERS - workfield.length)
  const filters = { workfield, genre }

  try {
    const { total, results } = await findMembersByTerm(
      term || "",
      filters,
      offset || 0,
      limit || MAX_SEARCH_RESULTS
    )
    return Response.json({ total, results })
  } catch (error) {
    throw error
  }
}

"use server"

import { NextResponse, NextRequest } from "next/server"
import { auth } from "../../auth"
import { findMembersByTerm } from "../../../db/models/searchModel"

interface RequestData {
  term?: string
  genreCategoryFilters?: string[]
  genreFilters?: string[]
  workfieldFilters?: string[]
  locationFilters?: [string[], string[], string[]]
  offset?: number
  limit?: number
  order?: string
}

const MAX_SEARCH_RESULTS = 10_000

export async function POST(req: NextRequest) {
  const session = await auth()
  const {
    term,
    genreCategoryFilters,
    genreFilters,
    locationFilters,
    workfieldFilters,
    offset,
    limit,
    order,
  }: RequestData = await req.json()

  if (
    (!term || term.length < 2) &&
    (genreCategoryFilters === undefined || genreCategoryFilters.length === 0) &&
    (genreFilters === undefined || genreFilters.length === 0) &&
    (workfieldFilters === undefined || workfieldFilters.length === 0) &&
    (locationFilters === undefined ||
      locationFilters.every((i) => i.length === 0))
  ) {
    return NextResponse.json({ total: 0, results: [] })
  }

  const workfield = (workfieldFilters || []).filter((f) => !!f)
  const genre = (genreFilters || []).filter((f) => !!f)
  const genreCategory = (genreCategoryFilters || []).filter((f) => !!f)
  const [continent, country, city] = locationFilters || [[], [], []]
  const filters = { continent, country, city, workfield, genre, genreCategory }
  const sortOrder = order === "followed" ? "followed" : undefined

  try {
    const { total, results } = await findMembersByTerm(
      (term || "").trim(),
      filters,
      offset || 0,
      limit || MAX_SEARCH_RESULTS,
      sortOrder,
      session?.user.memberid
    )
    return Response.json({ total, results })
  } catch (error) {
    throw error
  }
}

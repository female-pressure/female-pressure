import { NextResponse, NextRequest } from "next/server"
import { auth } from "@/lib/auth-server"
import { findMembersByTerm } from "@/db/models/searchModel"
import { genericDatabaseError } from "@/lib/validation/databaseErrors"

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

  // the search box cancels the request still in flight whenever the criteria
  // change, which can cut the body short while it is being read. nobody reads
  // the response of a cancelled request, so this only has to not throw.
  let body: RequestData
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "invalid request body" }, { status: 400 })
  }

  const {
    term,
    genreCategoryFilters,
    genreFilters,
    locationFilters,
    workfieldFilters,
    offset,
    limit,
    order,
  } = body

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
  const sortOrder = order === "bookmarked" ? "bookmarked" : undefined

  // without this the throw leaves the handler, next answers 500 and prints the
  // error itself, undated and unreferenced, and the search box shows nothing.
  try {
    const { total, results } = await findMembersByTerm(
      (term || "").trim(),
      filters,
      offset || 0,
      limit || MAX_SEARCH_RESULTS,
      sortOrder,
      session?.user.memberId
    )
    return Response.json({ total, results })
  } catch (error) {
    return NextResponse.json(
      { error: genericDatabaseError(error) },
      { status: 500 }
    )
  }
}

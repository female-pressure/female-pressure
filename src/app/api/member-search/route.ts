"use server"

import { NextResponse, NextRequest } from "next/server"
import { findMembersByTerm } from "../../../db/models/searchModel"

interface RequestData {
  term: string
  genreFilters: string[]
  workfieldFilters: string[]
}

export async function POST(req: NextRequest) {
  const { term, genreFilters, workfieldFilters }: RequestData = await req.json()
  if (
    (!term || term.length < 2) &&
    (genreFilters === undefined || genreFilters.length === 0) &&
    (workfieldFilters === undefined || workfieldFilters.length === 0)
  ) {
    return NextResponse.json({ total: 0, results: [] })
  }

  const { total, results } = await findMembersByTerm(
    term,
    genreFilters,
    workfieldFilters
  )
  try {
    return Response.json({ total, results })
  } catch (error) {
    throw error
  }
}

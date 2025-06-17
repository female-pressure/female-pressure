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
    return NextResponse.json({ total: 0, results: [] })
  }

  try {
    const results = await findLocationsByTerm(term, MAX_SEARCH_RESULTS)
    return Response.json(results)
  } catch (error) {
    throw error
  }
}

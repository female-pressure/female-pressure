"use server"

import { NextResponse, NextRequest } from "next/server"
import { findMembersByTerm } from "../../../db/models/searchModel"

interface RequestData {
  term: string
}

export async function POST(req: NextRequest) {
  const { term }: RequestData = await req.json()
  if (term.length < 2) {
    return NextResponse.json({ total: 0, results: [] })
  }

  const { total, results } = await findMembersByTerm(term)
  try {
    return Response.json({ total, results })
  } catch (error) {
    throw error
  }
}

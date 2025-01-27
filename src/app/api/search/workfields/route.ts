"use server"

import { NextResponse } from "next/server"
import { getWorkFields } from "@/db/models/searchModel"

export async function GET() {
  const workFields = await getWorkFields()
  return NextResponse.json({ workFields })
}

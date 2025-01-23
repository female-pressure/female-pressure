"use server"

import { NextResponse } from "next/server"
import { getFieldsGenres } from "@/db/models/searchPage"; // Adjust the path to your database file

export async function GET() {
    const genres = await getFieldsGenres();    
    return NextResponse.json({ genres });
}

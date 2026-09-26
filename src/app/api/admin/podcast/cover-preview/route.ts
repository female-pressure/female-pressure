import { NextResponse, type NextRequest } from "next/server"
import { requireAdminSection } from "@/lib/auth-server"
import { downloadSoundCloudCover } from "@/lib/podcastCover"
import { logError } from "@/lib/log"

// previews an unsaved cover without the browser contacting SoundCloud
export async function GET(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  const url = req.nextUrl.searchParams.get("url")
  if (!url) {
    return NextResponse.json({ error: "url is required" }, { status: 400 })
  }
  try {
    const { input, contentType } = await downloadSoundCloudCover(url)
    return new Response(new Uint8Array(input), {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    })
  } catch (error) {
    logError(error)
    const message =
      error instanceof Error ? error.message : "failed to load the cover"
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

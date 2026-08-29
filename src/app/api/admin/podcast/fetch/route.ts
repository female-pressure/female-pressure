import { NextResponse, type NextRequest } from "next/server"
import { auth } from "@/lib/auth-server"
import {
  fetchSoundCloudOembed,
  parseSoundCloudOembed,
} from "@/lib/podcastSoundcloud"

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.memberId) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }

  if (!session.user.isAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 })
  }

  try {
    const { url } = (await req.json()) as { url?: string }
    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "url is required" }, { status: 400 })
    }

    const oembed = await fetchSoundCloudOembed(url)
    const draft = parseSoundCloudOembed(oembed)

    return NextResponse.json({ draft })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(error)
    const message =
      error instanceof Error ? error.message : "failed to fetch podcast data"
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

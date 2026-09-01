import { mkdtemp, readFile, rm } from "fs/promises"
import { tmpdir } from "os"
import path from "path"
import { afterEach, describe, expect, it, jest } from "@jest/globals"
import {
  podcastCoverAssetPath,
  podcastCoverFilename,
  savePodcastCover,
} from "../../src/lib/podcastCover"

describe("podcast cover paths", () => {
  const originalAssetsDir = process.env.ASSETS_DIR
  const originalFetch = global.fetch

  afterEach(() => {
    process.env.ASSETS_DIR = originalAssetsDir
    if (originalFetch) {
      global.fetch = originalFetch
    } else {
      Reflect.deleteProperty(global, "fetch")
    }
    jest.restoreAllMocks()
  })

  it("uses the episode number for a regular podcast", () => {
    expect(podcastCoverFilename(183, false)).toBe("183-cover.png")
    expect(podcastCoverAssetPath(183, false)).toBe(
      "images/podcast/183-cover.png"
    )
  })

  it("marks a special edition with X", () => {
    expect(podcastCoverFilename(183, true)).toBe("183-X-cover.png")
    expect(podcastCoverAssetPath(183, true)).toBe(
      "images/podcast/183-X-cover.png"
    )
  })

  it("downloads and stores a SoundCloud image as PNG", async () => {
    const assetsDir = await mkdtemp(path.join(tmpdir(), "fp-assets-"))
    process.env.ASSETS_DIR = assetsDir
    const source = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
      "base64"
    )
    const response = {
      ok: true,
      status: 200,
      url: "https://i1.sndcdn.com/artworks-test.png",
      headers: {
        get: (name: string) => {
          if (name === "content-type") {
            return "image/png"
          }
          if (name === "content-length") {
            return String(source.byteLength)
          }
          return null
        },
      },
      arrayBuffer: async () => source,
    } as unknown as Response
    global.fetch = jest.fn<typeof fetch>().mockResolvedValue(response)

    try {
      await expect(
        savePodcastCover("https://i1.sndcdn.com/artworks-test.jpg", 183, false)
      ).resolves.toBe("images/podcast/183-cover.png")

      const stored = await readFile(
        path.join(assetsDir, "images", "podcast", "183-cover.png")
      )
      expect(stored.subarray(0, 8)).toEqual(
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
      )
    } finally {
      await rm(assetsDir, { recursive: true, force: true })
    }
  })
})

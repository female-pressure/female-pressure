import { promises as fs } from "fs"
import path from "path"

const COVER_ASSET_DIRECTORY = "images/podcast"
const MAX_COVER_BYTES = 10 * 1024 * 1024
const EXTENSION = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const

type CoverExtension = (typeof EXTENSION)[keyof typeof EXTENSION]

const isSoundCloudImageUrl = (value: string): boolean => {
  try {
    const url = new URL(value)
    return (
      url.protocol === "https:" &&
      (url.hostname === "sndcdn.com" || url.hostname.endsWith(".sndcdn.com"))
    )
  } catch {
    return false
  }
}

export const podcastCoverFilename = (
  number: number,
  isSpecial: boolean,
  extension: CoverExtension = "png"
): string => `${number}${isSpecial ? "-X" : ""}-cover.${extension}`

export const podcastCoverAssetPath = (
  number: number,
  isSpecial: boolean,
  extension: CoverExtension = "png"
): string =>
  `${COVER_ASSET_DIRECTORY}/${podcastCoverFilename(number, isSpecial, extension)}`

const podcastCoverDirectory = (): string => {
  const root =
    process.env.ASSETS_DIR ??
    (process.env.NODE_ENV === "development"
      ? path.join(process.cwd(), "public", "assets")
      : null)
  if (!root) {
    throw new Error("the assets directory is not configured on the server")
  }
  return path.join(root, "images", "podcast")
}

const imageMatchesSignature = (
  extension: CoverExtension,
  input: Buffer
): boolean => {
  switch (extension) {
    case "jpg":
      return (
        input.length > 3 &&
        input[0] === 0xff &&
        input[1] === 0xd8 &&
        input[2] === 0xff
      )
    case "png":
      return (
        input.length > 8 &&
        input
          .subarray(0, 8)
          .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
      )
    case "webp":
      return (
        input.length > 12 &&
        input.subarray(0, 4).toString("ascii") === "RIFF" &&
        input.subarray(8, 12).toString("ascii") === "WEBP"
      )
  }
}

type SoundCloudCover = {
  input: Buffer
  contentType: keyof typeof EXTENSION
  extension: CoverExtension
}

// shared by the save and the admin preview; stores nothing
export async function downloadSoundCloudCover(
  sourceUrl: string
): Promise<SoundCloudCover> {
  if (!isSoundCloudImageUrl(sourceUrl)) {
    throw new Error("invalid soundcloud cover url")
  }

  const response = await fetch(sourceUrl)
  if (!response.ok) {
    throw new Error(`soundcloud cover request failed [${response.status}]`)
  }
  if (!isSoundCloudImageUrl(response.url)) {
    throw new Error("soundcloud cover redirected to an invalid url")
  }

  const contentType = (response.headers.get("content-type") ?? "")
    .split(";")[0]
    .trim()
  const extension = EXTENSION[contentType as keyof typeof EXTENSION]
  if (!extension) {
    throw new Error("soundcloud cover must be a jpg, png or webp image")
  }
  const contentLength = Number(response.headers.get("content-length"))
  if (contentLength > MAX_COVER_BYTES) {
    throw new Error("soundcloud cover is too large")
  }

  const input = Buffer.from(await response.arrayBuffer())
  if (input.byteLength > MAX_COVER_BYTES) {
    throw new Error("soundcloud cover is too large")
  }
  if (!imageMatchesSignature(extension, input)) {
    throw new Error(`soundcloud cover is not a valid ${extension} image`)
  }

  return {
    input,
    contentType: contentType as keyof typeof EXTENSION,
    extension,
  }
}

export async function savePodcastCover(
  sourceUrl: string,
  number: number,
  isSpecial: boolean
): Promise<string> {
  const { input, extension } = await downloadSoundCloudCover(sourceUrl)

  const directory = podcastCoverDirectory()
  const filename = podcastCoverFilename(number, isSpecial, extension)
  const destination = path.join(directory, filename)
  const temporary = path.join(directory, `.${filename}.${crypto.randomUUID()}`)

  await fs.mkdir(directory, { recursive: true })
  try {
    await fs.writeFile(temporary, input)
    await fs.rename(temporary, destination)
  } catch (error) {
    await fs.rm(temporary, { force: true })
    throw error
  }

  return podcastCoverAssetPath(number, isSpecial, extension)
}

export async function removePodcastCover(cover: string): Promise<void> {
  await fs.rm(path.join(podcastCoverDirectory(), path.basename(cover)), {
    force: true,
  })
}

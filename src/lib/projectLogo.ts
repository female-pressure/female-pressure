import { promises as fs } from "fs"
import path from "path"

const MAX_LOGO_BYTES = 3 * 1024 * 1024

const EXTENSION: Record<string, string> = {
  "image/svg+xml": "svg",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
}

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

// ASSETS_DIR is the doc-root behind assets.femalepressure.net
const projectLogoDir = (): string => {
  const root = process.env.ASSETS_DIR
  if (!root) {
    throw new Error("the assets directory is not configured on the server")
  }
  return path.join(root, "images", "project-logos")
}

// <img> never runs scripts, but the raw file url on the assets domain would;
// a targeted strip, not a dom sanitizer
const sanitizeSvg = (svg: string): string =>
  svg
    .replace(/<\s*(script|foreignObject)\b[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|foreignObject)\b[^>]*?\/\s*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+)/gi, "")
    .replace(/((?:xlink:)?href)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"')

const rasterMatchesSignature = (mime: string, buffer: Buffer): boolean => {
  switch (mime) {
    case "image/png":
      return (
        buffer.length > 8 &&
        buffer
          .subarray(0, 8)
          .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
      )
    case "image/jpeg":
      return (
        buffer.length > 3 &&
        buffer[0] === 0xff &&
        buffer[1] === 0xd8 &&
        buffer[2] === 0xff
      )
    case "image/gif": {
      const header = buffer.subarray(0, 6).toString("ascii")
      return header === "GIF87a" || header === "GIF89a"
    }
    case "image/webp":
      return (
        buffer.length > 12 &&
        buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
        buffer.subarray(8, 12).toString("ascii") === "WEBP"
      )
    default:
      return false
  }
}

// throws messages written for the admin
export const saveProjectLogo = async (
  file: File,
  filenameBase: string
): Promise<string> => {
  if (file.size === 0) {
    throw new Error("the image file is empty")
  }
  if (file.size > MAX_LOGO_BYTES) {
    throw new Error("the image must be 3 mb or smaller")
  }

  const extension = EXTENSION[file.type]
  if (!extension) {
    throw new Error("the image must be an svg, png, jpg, webp or gif")
  }

  const filename = `${filenameBase}.${extension}`
  const dir = projectLogoDir()
  await fs.mkdir(dir, { recursive: true })
  const target = path.join(dir, filename)

  if (file.type === "image/svg+xml") {
    const svg = await file.text()
    if (!svg.includes("<svg")) {
      throw new Error("the svg could not be processed")
    }
    await fs.writeFile(target, sanitizeSvg(svg), "utf8")
  } else {
    const buffer = Buffer.from(await file.arrayBuffer())
    if (!rasterMatchesSignature(file.type, buffer)) {
      throw new Error("the image file is not a valid " + extension)
    }
    await fs.writeFile(target, buffer)
  }

  return filename
}

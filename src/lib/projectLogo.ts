import { promises as fs } from "fs"
import path from "path"

export const MAX_LOGO_BYTES = 3 * 1024 * 1024

// mime → stored filename extension
const EXTENSION: Record<string, string> = {
  "image/svg+xml": "svg",
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
}

// a filesystem-safe slug for the stored filename (e.g. "FACTS 2024" → "facts-2024")
export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

// the project-logos directory inside the assets doc-root; ASSETS_DIR is the
// absolute path behind assets.femalepressure.net on the server
const projectLogoDir = (): string => {
  const root = process.env.ASSETS_DIR
  if (!root) {
    throw new Error("the assets directory is not configured on the server")
  }
  return path.join(root, "images", "project-logos")
}

// Strip the active/script content from an SVG so it's safe to serve as a
// standalone file. Logos render via <img>, where SVG scripts never run, but a
// raw file URL on the assets domain would execute them — so, defence in depth,
// this removes the known SVG script vectors before the file is written. It's a
// targeted strip (not a full DOM sanitizer): <script> / <foreignObject>
// elements, on* event-handler attributes, and javascript: href / xlink:href.
export const sanitizeSvg = (svg: string): string =>
  svg
    .replace(/<\s*(script|foreignObject)\b[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|foreignObject)\b[^>]*?\/\s*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s/>]+)/gi, "")
    .replace(/((?:xlink:)?href)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"')

// mime → the leading magic bytes we expect for that raster format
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

// Validate + sanitize the uploaded logo, write it into the assets project-logos
// directory, and return the stored filename. SVGs are sanitized (scripts and
// handlers stripped); raster files are checked against their format signature.
// Throws with a user-facing message on any validation failure.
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

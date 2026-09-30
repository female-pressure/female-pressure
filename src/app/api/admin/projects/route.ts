import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"

import {
  deleteProject,
  insertProject,
  projectExists,
  updateProject,
} from "@/db/models/projectsModel"
import { requireAdminSection } from "@/lib/auth-server"
import { saveProjectLogo, slugify } from "@/lib/projectLogo"
import { logError } from "@/lib/log"
import { adminErrorMessage } from "@/lib/validation/databaseErrors"
import { changedMeanwhileError } from "@/lib/validation/errorMessages"
import { projectSchema } from "@/lib/validation/schemas"

const exists = "a project with this start year and name already exists"
// start year and name together identify a project
const existsResponse = () =>
  NextResponse.json(
    { error: exists, errors: { year_from: [], project: [] } },
    { status: 409 }
  )

const imageRefused = (message: string) =>
  NextResponse.json(
    { error: message, errors: { image: [message] } },
    { status: 400 }
  )

const keySchema = z.object({
  year_from: z.number().int(),
  project: z.string().trim().min(1),
})

const asNullableString = (value: FormDataEntryValue | null): string | null => {
  const text = typeof value === "string" ? value.trim() : ""
  return text === "" ? null : text
}

const parseFields = (form: FormData) => ({
  year_from: asNullableString(form.get("year_from")) ?? "",
  year_to: asNullableString(form.get("year_to")),
  project:
    typeof form.get("project") === "string" ? String(form.get("project")) : "",
  link: asNullableString(form.get("link")),
  description:
    typeof form.get("description") === "string"
      ? String(form.get("description"))
      : "",
  current: form.get("current") === "true" || form.get("current") === "on",
})

// the stored image filename is generated (not taken from the uploaded file):
// "<year_from>-<slug of project name>", + the extension in saveProjectLogo — e.g.
// "2013-perspectives-festival.svg", matching the existing project-logo naming.
const logoBase = (yearFrom: number, project: string) =>
  `${yearFrom}-${slugify(project)}`

export async function POST(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const form = await req.formData()
    const parsed = projectSchema.safeParse(parseFields(form))
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid project data" },
        { status: 400 }
      )
    }
    const data = parsed.data

    if (await projectExists(data.year_from, data.project)) {
      return existsResponse()
    }

    const file = form.get("image")
    if (!(file instanceof File) || file.size === 0) {
      return imageRefused("please choose an image for the project")
    }

    let img: string
    try {
      img = await saveProjectLogo(file, logoBase(data.year_from, data.project))
    } catch (imageError) {
      logError(imageError)
      return imageRefused(
        imageError instanceof Error
          ? imageError.message
          : "failed to process the image"
      )
    }

    await insertProject({ ...data, img })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to save project") },
      { status: 500 }
    )
  }
}

export async function PUT(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const form = await req.formData()

    const parsedKey = keySchema.safeParse({
      year_from: Number(form.get("original_year_from")),
      project:
        typeof form.get("original_project") === "string"
          ? String(form.get("original_project"))
          : "",
    })
    if (!parsedKey.success) {
      return NextResponse.json(
        { error: "invalid project key" },
        { status: 400 }
      )
    }
    const original = parsedKey.data
    // the version the form loaded, so a save cannot overwrite a change made
    // since [src/db/rowVersion.ts]
    const version = form.get("original_version")
    if (typeof version !== "string" || version === "") {
      return NextResponse.json(
        { error: "invalid project version" },
        { status: 400 }
      )
    }

    const parsed = projectSchema.safeParse(parseFields(form))
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "invalid project data" },
        { status: 400 }
      )
    }
    const data = parsed.data

    const keyChanged =
      original.year_from !== data.year_from || original.project !== data.project
    if (keyChanged && (await projectExists(data.year_from, data.project))) {
      return existsResponse()
    }

    // a new file replaces the logo; otherwise keep the existing filename the
    // client sends back in `img`
    const file = form.get("image")
    let img: string
    if (file instanceof File && file.size > 0) {
      try {
        img = await saveProjectLogo(
          file,
          logoBase(data.year_from, data.project)
        )
      } catch (imageError) {
        logError(imageError)
        return imageRefused(
          imageError instanceof Error
            ? imageError.message
            : "failed to process the image"
        )
      }
    } else {
      const existing = asNullableString(form.get("img"))
      if (!existing) {
        return imageRefused("the project needs an image")
      }
      img = existing
    }

    const outcome = await updateProject(original, { ...data, img }, version)
    if (outcome === "gone") {
      return NextResponse.json(
        { error: "project not found or already removed" },
        { status: 404 }
      )
    }
    if (outcome === "changed") {
      return NextResponse.json(
        { error: changedMeanwhileError },
        { status: 409 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to update project") },
      { status: 500 }
    )
  }
}

export async function DELETE(req: NextRequest) {
  const { denied } = await requireAdminSection("edit-pages")
  if (denied) {
    return denied
  }
  try {
    const parsed = keySchema.safeParse(await req.json())
    if (!parsed.success) {
      return NextResponse.json(
        { error: "invalid project key" },
        { status: 400 }
      )
    }

    const deleted = await deleteProject(
      parsed.data.year_from,
      parsed.data.project
    )
    if (!deleted) {
      return NextResponse.json(
        { error: "project not found or already removed" },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: adminErrorMessage(error, "failed to delete project") },
      { status: 500 }
    )
  }
}

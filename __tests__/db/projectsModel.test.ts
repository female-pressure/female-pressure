/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("projectsModel", () => {
  let db: typeof import("@/db/db")
  let projectsModel: typeof import("@/db/models/projectsModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    projectsModel = await import("@/db/models/projectsModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  function uniqueSuffix() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }

  describe("getCurrentProjects", () => {
    it("returns only projects flagged as current", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM projects WHERE current = true`,
        []
      )
      const projects = await projectsModel.getCurrentProjects()
      expect(projects.length).toBe(Number(rows[0].count))
      expect(projects.length).toBeGreaterThan(0)
    })
  })

  describe("getProjects", () => {
    it("returns every project, current first then by year_from descending", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM projects`,
        []
      )
      const projects = await projectsModel.getProjects()
      expect(projects.length).toBe(Number(rows[0].count))
    })
  })

  describe("projectsAdminItems", () => {
    it("returns every project with admin fields, ordered by year_from descending", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM projects`,
        []
      )
      const projects = await projectsModel.projectsAdminItems()
      expect(projects.length).toBe(Number(rows[0].count))
      const years = projects.map((p) => p.year_from)
      expect(years).toEqual([...years].sort((a, b) => b - a))
    })
  })

  describe("projectExists", () => {
    it("is true for a seeded project and false for a made-up one", async () => {
      const rows = await db.runQuery<{ year_from: number; project: string }>(
        `SELECT year_from, project FROM projects ORDER BY year_from LIMIT 1`,
        []
      )
      const { year_from, project } = rows[0]
      expect(await projectsModel.projectExists(year_from, project)).toBe(true)
      expect(
        await projectsModel.projectExists(year_from, "no-such-project")
      ).toBe(false)
    })
  })

  describe("insertProject / updateProject / deleteProject", () => {
    it("creates, updates and deletes a project", async () => {
      const suffix = uniqueSuffix()
      // members_year_check-style constraint: year_from must stay under
      // current_year + 3, so this can't be a far-future placeholder like 2100.
      const yearFrom = new Date().getFullYear() + 2
      const project = `Test Project ${suffix}`
      const updatedProject = `${project} updated`

      await projectsModel.insertProject({
        year_from: yearFrom,
        year_to: null,
        project,
        img: "test.png",
        link: "https://example.test/project",
        description: "a test project",
        current: true,
      })
      try {
        expect(await projectsModel.projectExists(yearFrom, project)).toBe(true)
        const current = await projectsModel.getCurrentProjects()
        expect(current.some((p) => p.project === project)).toBe(true)

        // a save is refused unless it carries the row version the form read
        const adminRows = await projectsModel.projectsAdminItems()
        const version = adminRows.find(
          (row) => row.project === project
        )?.version
        expect(version).toBeDefined()

        const updated = await projectsModel.updateProject(
          { year_from: yearFrom, project },
          {
            year_from: yearFrom,
            year_to: yearFrom + 1,
            project: updatedProject,
            img: "test-updated.png",
            link: "https://example.test/project-updated",
            description: "an updated test project",
            current: null,
          },
          version!
        )
        expect(updated).toBe("saved")
        expect(await projectsModel.projectExists(yearFrom, project)).toBe(false)
        expect(
          await projectsModel.projectExists(yearFrom, updatedProject)
        ).toBe(true)
        const currentAfterUpdate = await projectsModel.getCurrentProjects()
        expect(
          currentAfterUpdate.some((p) => p.project === updatedProject)
        ).toBe(false)

        const deleted = await projectsModel.deleteProject(
          yearFrom,
          updatedProject
        )
        expect(deleted).toBe(true)
        expect(
          await projectsModel.projectExists(yearFrom, updatedProject)
        ).toBe(false)

        const deletedAgain = await projectsModel.deleteProject(
          yearFrom,
          updatedProject
        )
        expect(deletedAgain).toBe(false)
      } finally {
        // deleteProject is a no-op (returns false) if already gone, so both
        // calls are safe backstops regardless of which name (pre- or
        // post-rename) survived an assertion failure above.
        await projectsModel.deleteProject(yearFrom, project)
        await projectsModel.deleteProject(yearFrom, updatedProject)
      }
    })
  })
})

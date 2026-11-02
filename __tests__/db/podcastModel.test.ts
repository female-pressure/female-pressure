/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("podcastModel", () => {
  let db: typeof import("@/db/db")
  let podcastModel: typeof import("@/db/models/podcastModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    podcastModel = await import("@/db/models/podcastModel")
  })

  afterAll(async () => {
    await db?.pool?.end()
  })

  function uniqueSuffix() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }

  async function anyMemberId(): Promise<number> {
    const rows = await db.runQuery<{ member_id: number }>(
      `SELECT member_id FROM members WHERE member_status >= 'member' ORDER BY member_id LIMIT 1`,
      []
    )
    return rows[0].member_id
  }

  describe("podcastItems", () => {
    it("returns every podcast ordered by number descending, then is_special", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM fp_admin.podcasts`,
        []
      )
      const items = await podcastModel.podcastItems()
      expect(items.length).toBe(Number(rows[0].count))
      const numbers = items.map((i) => i.number)
      expect(numbers).toEqual([...numbers].sort((a, b) => b - a))
    })

    it("attaches the member's slug and display name when a podcast has a member_id", async () => {
      const rows = await db.runQuery<{ member_id: number; slug: string }>(
        `SELECT member_id, slug FROM fp_admin.podcasts p JOIN members m USING (member_id) WHERE p.member_id IS NOT NULL LIMIT 1`,
        []
      )
      expect(rows.length).toBe(1)
      const items = await podcastModel.podcastItems()
      const match = items.find((i) => i.member_id === rows[0].member_id)
      expect(match?.slug).toBe(rows[0].slug)
    })
  })

  describe("podcastExists", () => {
    it("is true for a seeded number/is_special pair and false for a made-up one", async () => {
      const rows = await db.runQuery<{ number: number; is_special: boolean }>(
        `SELECT number, is_special FROM fp_admin.podcasts ORDER BY number LIMIT 1`,
        []
      )
      const { number, is_special } = rows[0]
      expect(await podcastModel.podcastExists(number, is_special)).toBe(true)
      expect(await podcastModel.podcastExists(-1, is_special)).toBe(false)
    })
  })

  describe("podcastMemberExists", () => {
    it("is true for a seeded member at or above 'member' status and false otherwise", async () => {
      const memberId = await anyMemberId()
      expect(await podcastModel.podcastMemberExists(memberId)).toBe(true)
      expect(await podcastModel.podcastMemberExists(999999999)).toBe(false)
    })
  })

  describe("insertPodcast / updatePodcast / deletePodcast", () => {
    it("creates, renumbers and deletes a podcast, podcast_embed following", async () => {
      const suffix = uniqueSuffix()
      const number = 900000 + Math.floor(Math.random() * 90000)
      const renumbered = number + 100000
      const memberId = await anyMemberId()
      const descLink = `https://example.test/desc-${suffix}`
      const newDescLink = `https://example.test/desc-new-${suffix}`
      const trackLink = `https://example.test/track-${suffix}`
      const tracklist = ["Track 1", `<a href="${trackLink}">Track 2</a>`]
      // filled by the podcasts trigger
      const embedded = (podcastNumber: number) =>
        db.runQuery<{ field: string; link: string }>(
          `SELECT field, link::text FROM fp_admin.podcast_embed
            WHERE number = $1 AND is_special = false ORDER BY field`,
          [podcastNumber]
        )

      await podcastModel.insertPodcast({
        number,
        is_special: false,
        special_title: null,
        member_id: memberId,
        recording_artist: `Test Artist ${suffix}`,
        podcast_link: "https://example.test/podcast",
        cover: `test-cover-${suffix}.jpg`,
        description: `<p><a href="${descLink}">test</a></p>`,
        tracklist,
        comment: null,
      })
      try {
        expect(await podcastModel.podcastExists(number, false)).toBe(true)
        expect(await embedded(number)).toEqual([
          { field: "desc_link", link: descLink },
          { field: "track_link", link: trackLink },
        ])

        // a save is refused unless it carries the row version the form read
        const items = await podcastModel.podcastItems({ withVersion: true })
        const version = items.find(
          (item) => item.number === number && !item.is_special
        )?.version
        expect(version).toBeDefined()

        // as the edit form saves: a new number and a changed description at once
        const updated = await podcastModel.updatePodcast(
          number,
          false,
          {
            number: renumbered,
            is_special: false,
            special_title: null,
            member_id: memberId,
            recording_artist: `Test Artist ${suffix} updated`,
            podcast_link: "https://example.test/podcast-updated",
            cover: `test-cover-${suffix}-updated.jpg`,
            description: `<p><a href="${newDescLink}">updated</a></p>`,
            tracklist,
          },
          version!
        )
        expect(updated).toBe("saved")

        const rows = await db.runQuery<{ recording_artist: string }>(
          `SELECT recording_artist FROM fp_admin.podcasts WHERE number = $1 AND is_special = false`,
          [renumbered]
        )
        expect(rows[0].recording_artist).toBe(`Test Artist ${suffix} updated`)
        expect(await embedded(number)).toEqual([])
        expect(await embedded(renumbered)).toEqual([
          { field: "desc_link", link: newDescLink },
          { field: "track_link", link: trackLink },
        ])

        const deleted = await podcastModel.deletePodcast(renumbered, false)
        expect(deleted).toBe(true)
        expect(await podcastModel.podcastExists(renumbered, false)).toBe(false)
        expect(await embedded(renumbered)).toEqual([])

        const deletedAgain = await podcastModel.deletePodcast(renumbered, false)
        expect(deletedAgain).toBe(false)
      } finally {
        // a no-op (false) for the number the podcast doesn't have
        await podcastModel.deletePodcast(number, false)
        await podcastModel.deletePodcast(renumbered, false)
      }
    })
  })

  describe("updatePodcastImport", () => {
    it("writes the cover alone, or with the text, and nothing else", async () => {
      const suffix = uniqueSuffix()
      const number = 900000 + Math.floor(Math.random() * 90000)
      const memberId = await anyMemberId()
      const row = async () =>
        (
          await db.runQuery<{
            cover: string
            description: string
            tracklist: string[]
            recording_artist: string
            podcast_link: string
            comment: string
          }>(
            `SELECT cover, description, tracklist, recording_artist,
                    podcast_link, comment
               FROM fp_admin.podcasts WHERE number = $1 AND is_special = false`,
            [number]
          )
        )[0]
      const editorial = {
        recording_artist: `Test Artist ${suffix}`,
        podcast_link: "https://example.test/podcast",
        comment: "edited by hand",
      }

      await podcastModel.insertPodcast({
        number,
        is_special: false,
        special_title: null,
        member_id: memberId,
        ...editorial,
        cover: `test-cover-${suffix}.jpg`,
        description: "<p>written by hand</p>",
        tracklist: ["Track 1"],
      })
      try {
        expect(
          await podcastModel.updatePodcastImport(number, false, {
            cover: `test-cover-${suffix}-new.jpg`,
          })
        ).toBe(true)
        expect(await row()).toEqual({
          ...editorial,
          cover: `test-cover-${suffix}-new.jpg`,
          description: "<p>written by hand</p>",
          tracklist: ["Track 1"],
        })

        expect(
          await podcastModel.updatePodcastImport(number, false, {
            cover: `test-cover-${suffix}-again.jpg`,
            description: "<p>imported</p>",
            tracklist: ["Imported 1", "Imported 2"],
          })
        ).toBe(true)
        expect(await row()).toEqual({
          ...editorial,
          cover: `test-cover-${suffix}-again.jpg`,
          description: "<p>imported</p>",
          tracklist: ["Imported 1", "Imported 2"],
        })

        expect(
          await podcastModel.updatePodcastImport(number, true, {
            cover: `test-cover-${suffix}-none.jpg`,
          })
        ).toBe(false)
      } finally {
        await podcastModel.deletePodcast(number, false)
      }
    })
  })
})

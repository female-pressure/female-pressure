/**
 * @jest-environment node
 */
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
const dbTests = process.env.DB_TESTS === "1" ? describe : describe.skip

dbTests("eventsModel", () => {
  let db: typeof import("@/db/db")
  let eventsModel: typeof import("@/db/models/eventsModel")

  beforeAll(async () => {
    db = await import("@/db/db")
    eventsModel = await import("@/db/models/eventsModel")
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

  describe("getEvents", () => {
    it("returns seeded events ordered by date, with a lineup array", async () => {
      const rows = await db.runQuery<{ count: string }>(
        `SELECT COUNT(*) AS count FROM events`,
        []
      )
      const events = await eventsModel.getEvents()
      expect(events.length).toBe(Number(rows[0].count))
      const dates = events.map((e) => e.date)
      expect(dates).toEqual([...dates].sort())
      const withLineup = events.find(
        (e) => Array.isArray(e.lineup) && e.lineup.length > 0
      )
      expect(withLineup).toBeDefined()
      expect(withLineup!.lineup[0]).toHaveProperty("artist")
    })
  })

  describe("getEventFormOptions", () => {
    it("returns distinct intro words and the fixed connector list", async () => {
      const rows = await db.runQuery<{ value: string }>(
        `SELECT DISTINCT start_word AS value FROM events WHERE start_word IS NOT NULL AND start_word <> ''`,
        []
      )
      const options = await eventsModel.getEventFormOptions()
      expect(options.intros.length).toBe(rows.length)
      expect(options.connectors).toEqual([", ", " b2b ", ", w/ "])
    })
  })

  describe("eventExists", () => {
    it("is true for a seeded event and false for a made-up one", async () => {
      const rows = await db.runQuery<{
        date: string
        event: string
        location: string
      }>(
        `SELECT date::text, event, location FROM events ORDER BY date LIMIT 1`,
        []
      )
      const { date, event, location } = rows[0]
      expect(await eventsModel.eventExists(date, event, location)).toBe(true)
      expect(
        await eventsModel.eventExists(date, "no-such-event", location)
      ).toBe(false)
    })
  })

  describe("eventMembersExist", () => {
    it("is true for seeded member ids at or above 'member' status, empty input, and false when any id is missing", async () => {
      const memberId = await anyMemberId()
      expect(await eventsModel.eventMembersExist([memberId, memberId])).toBe(
        true
      )
      expect(await eventsModel.eventMembersExist([])).toBe(true)
      expect(await eventsModel.eventMembersExist([999999999])).toBe(false)
      expect(await eventsModel.eventMembersExist([memberId, 999999999])).toBe(
        false
      )
    })
  })

  describe("insertEvent / updateEvent / deleteEvent", () => {
    it("creates an event with artists, updates it, then deletes it", async () => {
      const suffix = uniqueSuffix()
      const memberId = await anyMemberId()
      const date = "2027-01-01"
      const event = `Test Event ${suffix}`
      const location = "Test Venue"

      await eventsModel.insertEvent({
        date,
        event,
        location,
        loc_link: null,
        city: "Berlin",
        info: null,
        info_link: null,
        start_word: "with",
        trailing_word: null,
        artists: [
          { artist: "Guest Artist", member_id: null, connector: null },
          { artist: "Second Artist", member_id: memberId, connector: null },
        ],
      })

      try {
        expect(await eventsModel.eventExists(date, event, location)).toBe(true)
        const artistRows = await db.runQuery<{
          artist: string
          rank: number
          member_id: number | null
        }>(
          `SELECT artist, rank, member_id FROM eventartists
            WHERE date = $1 AND event = $2 AND location = $3
         ORDER BY rank`,
          [date, event, location]
        )
        expect(artistRows.length).toBe(2)
        expect(artistRows[1].member_id).toBe(memberId)

        // a save is refused unless it carries the row version the form read,
        // so the test has to fetch it the way the admin list does
        const listed = await eventsModel.getEvents({ withVersion: true })
        const version = listed.find((row) => row.event === event)?.version
        expect(version).toBeDefined()

        const updated = await eventsModel.updateEvent(
          date,
          event,
          location,
          {
            date,
            event,
            location,
            loc_link: "https://example.test/venue",
            city: "Berlin",
            info: "updated info",
            info_link: null,
            start_word: "with",
            trailing_word: "live",
            artists: [
              { artist: "Solo Artist", member_id: null, connector: null },
            ],
          },
          version!
        )
        expect(updated).toBe("saved")

        const afterUpdate = await db.runQuery<{
          info: string
          artist: string
          delimiter: string | null
        }>(
          `SELECT e.info, a.artist, a.delimiter
             FROM events e
             JOIN eventartists a USING (date, event, location)
            WHERE e.date = $1 AND e.event = $2 AND e.location = $3`,
          [date, event, location]
        )
        expect(afterUpdate.length).toBe(1)
        expect(afterUpdate[0].info).toBe("updated info")
        expect(afterUpdate[0].artist).toBe("Solo Artist")
        expect(afterUpdate[0].delimiter).toBe(" live")

        const missingUpdate = await eventsModel.updateEvent(
          "1999-01-01",
          "no-such-event",
          "nowhere",
          {
            date,
            event,
            location,
            loc_link: null,
            city: null,
            info: null,
            info_link: null,
            start_word: "with",
            trailing_word: null,
            artists: [],
          },
          version!
        )
        // no row matches the key, so the save reports the row as gone
        expect(missingUpdate).toBe("gone")

        const deleted = await eventsModel.deleteEvent(date, event, location)
        expect(deleted).toBe(true)
        expect(await eventsModel.eventExists(date, event, location)).toBe(false)

        const deletedAgain = await eventsModel.deleteEvent(
          date,
          event,
          location
        )
        expect(deletedAgain).toBe(false)
      } finally {
        // deleteEvent is a no-op (returns false) if already deleted, so this
        // is safe to call unconditionally as a backstop against a stranded
        // row if an assertion above threw before the real delete ran.
        await eventsModel.deleteEvent(date, event, location)
      }
    })
  })
})

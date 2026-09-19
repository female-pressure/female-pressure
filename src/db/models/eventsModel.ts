import { runQuery, runUpdateQuery, withTransaction } from "../db"
import type { Executor } from "../db"
import { rowVersionSql, type SaveOutcome } from "../rowVersion"
import type Events from "@/interfaces/models/events"
import { webLinkForStorage } from "@/lib/webLinkForStorage"

interface EventArtistInsert {
  artist: string
  member_id: number | null
  connector: string | null
}

interface EventInsert {
  date: string
  event: string
  location: string
  loc_link: string | null
  city: string | null
  info: string | null
  info_link: string | null
  start_word: string
  trailing_word: string | null
  artists: EventArtistInsert[]
}

interface EventFormOptions {
  intros: string[]
  connectors: string[]
}

// delimiters include the spaces required when the public lineup is concatenated.
const EVENT_CONNECTORS = [", ", " b2b ", ", w/ "]

// an event's version covers its lineup too: the lineup lives in eventartists,
// and an edit rewrites both. "e" is the events row of the surrounding query.
const EVENT_VERSION_SQL = `
  md5(${rowVersionSql("e")} || COALESCE((
    SELECT string_agg(ea::text, ',' ORDER BY ea.rank)
      FROM eventartists ea
     WHERE ea.date = e.date AND ea.event = e.event AND ea.location = e.location
  ), ''))`

// withVersion for the admin page only: the public events page has no use for
// the row versions
const getEvents = async ({
  withVersion = false,
}: { withVersion?: boolean } = {}): Promise<Events[]> => {
  const query = `
        SELECT e.date::text AS date
             , e.event
             , e.location
             , e.loc_link
             , e.city
             , e.info
             , e.info_link
             , e.start_word
             , a.lineup
             ${withVersion ? `, ${EVENT_VERSION_SQL} AS version` : ""}
        FROM events e
        LEFT JOIN (
             SELECT ea.date
                  , ea.event
                  , ea.location
                  , jsonb_agg(
                       jsonb_build_object(
                            'artist', ea.artist,
                            'delimiter', ea.delimiter,
                            'member_id', ea.member_id,
                            'slug', m.slug,
                            'display_name', dn.name
                       ) 
                       ORDER BY ea.rank
                    ) AS lineup
             FROM eventartists ea
             LEFT JOIN members m USING (member_id) 
             LEFT JOIN names dn
                  ON dn.member_id = ea.member_id
                  AND dn.name_type = 'display_name'
             GROUP BY ea.date
                  , ea.event
                  , ea.location
        ) a USING (date, event, location)
        ORDER BY date
     `

  return await runQuery(query)
}

const getEventFormOptions = async (): Promise<EventFormOptions> => {
  const introRows = await runQuery<{ value: string }>(`
    SELECT DISTINCT start_word AS value
    FROM events
    WHERE start_word IS NOT NULL AND start_word <> ''
    ORDER BY value
  `)

  return {
    intros: introRows.map(({ value }) => value),
    connectors: EVENT_CONNECTORS,
  }
}

const eventExists = async (
  date: string,
  event: string,
  location: string
): Promise<boolean> => {
  const rows = await runQuery<{ exists: boolean }>(
    `
      SELECT EXISTS (
        SELECT FROM events WHERE date = $1 AND event = $2 AND location = $3
      ) AS exists
    `,
    [date, event, location]
  )

  return rows[0]?.exists ?? false
}

const eventMembersExist = async (memberIds: number[]): Promise<boolean> => {
  const uniqueIds = [...new Set(memberIds)]
  if (uniqueIds.length === 0) {
    return true
  }

  const rows = await runQuery<{ member_id: number }>(
    `
      SELECT member_id
      FROM members
      WHERE member_id = ANY($1::integer[]) AND member_status >= 'member'
    `,
    [uniqueIds]
  )

  return rows.length === uniqueIds.length
}

const insertEventArtists = async (
  event: EventInsert,
  executor: Executor
): Promise<void> => {
  for (const [index, artist] of event.artists.entries()) {
    const isLastArtist = index === event.artists.length - 1
    // the last artist has no successor, so its delimiter carries the optional
    // trailing word (e.g. "live"); a leading space keeps it off the name
    const delimiter = isLastArtist
      ? event.trailing_word
        ? ` ${event.trailing_word}`
        : null
      : (event.artists[index + 1]?.connector ?? null)
    await runUpdateQuery(
      `
        INSERT INTO eventartists (
          date, event, location, rank, artist, delimiter, member_id
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)
      `,
      [
        event.date,
        event.event,
        event.location,
        index + 1,
        artist.artist,
        delimiter,
        artist.member_id,
      ],
      executor
    )
  }
}

const insertEvent = async (event: EventInsert): Promise<void> => {
  await withTransaction(async (client) => {
    await runUpdateQuery(
      `
        INSERT INTO events (
          date, event, location, loc_link, city, info, info_link, start_word
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      `,
      [
        event.date,
        event.event,
        event.location,
        event.loc_link ? webLinkForStorage(event.loc_link) : null,
        event.city,
        event.info,
        event.info_link ? webLinkForStorage(event.info_link) : null,
        event.start_word,
      ],
      client
    )

    await insertEventArtists(event, client)
  })
}

const updateEvent = async (
  originalDate: string,
  originalEvent: string,
  originalLocation: string,
  event: EventInsert,
  version: string
): Promise<SaveOutcome> => {
  const updated = await withTransaction(async (client) => {
    const rowCount = await runUpdateQuery(
      `
        UPDATE events e
        SET date = $1,
            event = $2,
            location = $3,
            loc_link = $4,
            city = $5,
            info = $6,
            info_link = $7,
            start_word = $8
        WHERE date = $9 AND event = $10 AND location = $11
          AND ${EVENT_VERSION_SQL} = $12
      `,
      [
        event.date,
        event.event,
        event.location,
        event.loc_link ? webLinkForStorage(event.loc_link) : null,
        event.city,
        event.info,
        event.info_link ? webLinkForStorage(event.info_link) : null,
        event.start_word,
        originalDate,
        originalEvent,
        originalLocation,
        version,
      ],
      client
    )

    if (rowCount !== 1) {
      return false
    }

    await runUpdateQuery(
      `DELETE FROM eventartists WHERE date = $1 AND event = $2 AND location = $3`,
      [event.date, event.event, event.location],
      client
    )
    await insertEventArtists(event, client)
    return true
  })

  if (updated) {
    return "saved"
  }
  return (await eventExists(originalDate, originalEvent, originalLocation))
    ? "changed"
    : "gone"
}

const deleteEvent = async (
  date: string,
  event: string,
  location: string
): Promise<boolean> => {
  const rowCount = await runUpdateQuery(
    `DELETE FROM events WHERE date = $1 AND event = $2 AND location = $3`,
    [date, event, location]
  )
  return rowCount === 1
}

export {
  deleteEvent,
  eventExists,
  eventMembersExist,
  getEventFormOptions,
  getEvents,
  insertEvent,
  updateEvent,
}

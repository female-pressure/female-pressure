import { runQuery } from "../db"

interface Genres {
  [key: string]: string[] 
}

const getFieldsGenres = async function (): Promise<Genres> {
  const queryString = `
SELECT json_object_agg(
    parent,
    names
) AS genres
FROM (
    SELECT parent, json_agg(name) AS names
    FROM fieldsgenres
    WHERE parent IS NOT NULL
    GROUP BY parent
) subquery;
`

  const result = await runQuery<{ genres: Genres }>(queryString)
  const genres = result[0].genres 
  return genres
}

export { getFieldsGenres }

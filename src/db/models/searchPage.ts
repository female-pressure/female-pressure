/*
 * searchPage.js
 * Functions to handle search requests for the search page
 */


import { runQuery } from "../db"

const getFieldsGenres = async function (): Promise<
  Array<{ name: string; parent: string; connectable: boolean }>
> {
  const queryString = `
    SELECT 
      json_agg(row_to_json(fg)) AS result
    FROM 
      fieldsgenres fg;
  `;
  return await runQuery(queryString);
};

export { getFieldsGenres }

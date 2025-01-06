/*
 * searchModel.js
 * Functions to handle interactions between database and request handlers
 * for member searching and filtering
 */

/*
import {
  City,
  FilterData,
  GenreAndSubgenres,
  Member,
  ProfessionAndSubProfessions,
  SearchResultMember,
} from "@/interfaces/models/search"
*/

import { runQuery } from "../db"

const getMemberCount = async function (): Promise<number> {
  const queryString = `
   SELECT COUNT(*) as member_count
     FROM fp_admin.members
    WHERE member_status >= 'member'
  `
  const result = await runQuery<{ member_count: number }>(queryString)
  return result[0].member_count
}

const getMembersPerCountry = async function (): Promise<
  Array<{ id: string; value: number }>
> {
  const queryString = `
   SELECT g.iso2 as id, COUNT(DISTINCT m.member_id) as value
     FROM members m
     JOIN geo_conn gc ON gc.member_id = m.member_id
     JOIN geo.geo_v g ON g.geo_id = gc.geo_id
    WHERE member_status >= 'member'
    GROUP BY g.iso2
  `
  return await runQuery(queryString)
}

export { getMemberCount, getMembersPerCountry }

/*
 * searchModel.js
 * Functions to handle interactions between database and request handlers
 * for member searching and filtering
 */
import {
  City,
  FilterData,
  GenreAndSubgenres,
  Member,
  ProfessionAndSubProfessions,
  SearchResultMember,
} from "@/interfaces/models/search"

import { runQuery } from "../db"

const getMemberCount = async function (): Promise<number> {
  const queryString = `
   SELECT COUNT(*) as member_count
     FROM fp_admin.members
    WHERE member_status = 'member'
  `
  const result = await runQuery<{ member_count: number }>(queryString)
  return result[0].member_count
}

export { getMemberCount }

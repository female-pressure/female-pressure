import { runQuery } from "../db"
import type Artist from "../../interfaces/models/artist"

const getRandomMember = async (): Promise<Artist[]> => {
  const query = `
select n.name as display_name,
	g.name || ' - ' || g.country as location,
	u.musicgenres,
	w.workfields,
	a.aliases,
	m.slug
from (
	select member_id, slug 		-- https://femalepressure.net/p/
	from members
	where member_status >= 'member'::member_status
	-- and member_id = 3087 -- one of the maximum members
	-- and member_id = 3474 -- the minimum member
	order by random() limit 1
) m 	-- the query is much faster if order by random() limit 1 is done at an early stage
join names n on n.member_id = m.member_id
	and n.name_type = 'display_name'::name_type
join geo_conn gc on gc.member_id = m.member_id
	and gc.rank = (select min(rank) from geo_conn c where c.member_id = m.member_id)
join geo.geo_v g on g.geo_id = gc.geo_id
join (
	select c.member_id, string_agg(c.name, ', ') as workfields
	from fieldsgenres_conn c
	join fieldsgenres_v f on f.name = c.name
	where f.path[1] = 'work field'
	group by c.member_id
) w on w.member_id = m.member_id
left join (
	select c.member_id, string_agg(c.name, ', ') as musicgenres
	from fieldsgenres_conn c
	join fieldsgenres_v f on f.name = c.name
	where f.path[1] = 'music genre'
	group by c.member_id
) u on u.member_id = m.member_id
left join (
	select member_id, string_agg(name, ', ') as aliases
	from names
	where name_type = 'alias'::name_type
	group by member_id
) a on a.member_id = m.member_id
;
-- \gx  -- for psql only: display fields in vertical order -> good option: \pset format wrapped
  `

  return await runQuery(query)
}

export { getRandomMember }

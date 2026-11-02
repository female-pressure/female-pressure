-- Function: fp_admin.get_embed_links(embed_txt text)
-- returns a table of distinct embedded external href links (ret_link) and the occurrencies of that link in the embed_txt (ret_cnt)

CREATE OR REPLACE FUNCTION fp_admin.get_embed_links(embed_txt text)
 RETURNS TABLE(ret_link text, ret_cnt smallint)
 LANGUAGE plpgsql
AS $function$
begin
	return query
	select emb_link, count(*)::smallint
	from (select (regexp_matches(embed_txt, 'href="(http[^"]+)"', 'g'))[1] as emb_link) x
	group by emb_link;
end$function$


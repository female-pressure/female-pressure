-- Function: fp_admin.replace_embed_link(embed_txt text, old_link text, new_link text)
-- returns the text with the embedded links where the old_link is replaced with the new_link.
-- two replacements are done: 1) all occurrencies of old_link in doublequotes are replaced with new_link in doublequotes.
-- 2) all occurrencies of old_link, with or without protocol, in angel brackets, are replaced with new_link without protocol, in angel brackets. >https://example.com< is replaced with >example.com< (this will be in almost all cases the content of an a tag)

CREATE OR REPLACE FUNCTION fp_admin.replace_embed_link(embed_txt text, old_link text, new_link text)
 RETURNS text
 LANGUAGE plpgsql
AS $function$
declare
	new_link_without constant text := regexp_replace(new_link, '^https?://', '');	-- the link without protocol + delimiter (//)
begin
	-- replace all occurrencies of "old_link" with "new_link"
	embed_txt := replace(embed_txt, '"' || old_link || '"', '"' || new_link || '"');
	-- replacements between > and <
	-- replace all occurrencies of >old_link< with >new_link without protocol<
	embed_txt := replace(embed_txt, '>' || old_link || '<', '>' || new_link_without || '<');
	-- replace all occurrencies of  >old_link without protocol< with >new_link without protocol<
	return replace(embed_txt, '>' || regexp_replace(old_link, '^https?://', '') || '<',	'>' || new_link_without || '<');
end$function$


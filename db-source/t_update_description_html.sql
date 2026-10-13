-- Trigger: update_description_html on fp_admin.podcast_desclinks

CREATE TRIGGER update_description_html AFTER INSERT OR DELETE OR UPDATE ON podcast_desclinks FOR EACH ROW EXECUTE FUNCTION update_description_html();

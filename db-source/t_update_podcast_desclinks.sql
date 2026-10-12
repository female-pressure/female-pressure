-- Trigger: update_podcast_desclinks on fp_admin.podcasts

CREATE TRIGGER update_podcast_desclinks AFTER INSERT OR UPDATE OF description_html ON podcasts FOR EACH ROW EXECUTE FUNCTION update_podcast_desclinks();

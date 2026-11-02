-- Trigger: update_podcast_embed on fp_admin.podcast_embed

CREATE TRIGGER update_podcast_embed AFTER INSERT OR DELETE OR UPDATE ON podcast_embed FOR EACH ROW EXECUTE FUNCTION update_podcast_embed();

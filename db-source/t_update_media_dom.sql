-- Trigger: update_media_dom on fp_admin.media_dom

CREATE TRIGGER update_media_dom AFTER INSERT OR DELETE OR UPDATE OF dom_part ON media_dom FOR EACH ROW EXECUTE FUNCTION update_media_dom();

-- Trigger: urldecode_link on fp_admin.podcasts

CREATE TRIGGER urldecode_link BEFORE INSERT OR UPDATE OF podcast_link ON podcasts FOR EACH ROW EXECUTE FUNCTION urldecode_link();

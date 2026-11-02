-- Trigger: update_podcasts on fp_admin.podcasts

CREATE TRIGGER update_podcasts AFTER INSERT OR DELETE OR UPDATE ON podcasts FOR EACH ROW EXECUTE FUNCTION update_podcasts();

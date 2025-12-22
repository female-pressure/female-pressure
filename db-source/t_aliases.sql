-- Trigger: aliases on fp_admin.names

CREATE TRIGGER aliases AFTER INSERT OR DELETE OR UPDATE ON names FOR EACH ROW EXECUTE FUNCTION aliases();

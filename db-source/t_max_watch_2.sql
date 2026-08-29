-- Trigger: max_watch on fp_admin.names

CREATE TRIGGER max_watch BEFORE INSERT OR DELETE OR UPDATE ON names FOR EACH ROW EXECUTE FUNCTION max_watch();

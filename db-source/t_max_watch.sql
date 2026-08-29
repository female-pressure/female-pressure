-- Trigger: max_watch on fp_admin.fieldsgenres_conn

CREATE TRIGGER max_watch BEFORE INSERT OR DELETE OR UPDATE ON fieldsgenres_conn FOR EACH ROW EXECUTE FUNCTION max_watch();

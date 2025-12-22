-- Trigger: max_watch on fp_admin.geo_conn

CREATE TRIGGER max_watch BEFORE INSERT OR DELETE OR UPDATE ON geo_conn FOR EACH ROW EXECUTE FUNCTION max_watch();

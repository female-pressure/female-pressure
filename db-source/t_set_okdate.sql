-- Trigger: set_okdate on fp_admin.brokenlinks

CREATE TRIGGER set_okdate BEFORE UPDATE OF ok ON brokenlinks FOR EACH ROW EXECUTE FUNCTION set_okdate();

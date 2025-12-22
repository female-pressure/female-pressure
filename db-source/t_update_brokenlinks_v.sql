-- Trigger: update_brokenlinks_v on fp_admin.brokenlinks_v

CREATE TRIGGER update_brokenlinks_v INSTEAD OF UPDATE ON brokenlinks_v FOR EACH ROW EXECUTE FUNCTION update_brokenlinks_v();

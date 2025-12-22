-- Trigger: update_members on fp_admin.members

CREATE TRIGGER update_members BEFORE INSERT OR DELETE OR UPDATE ON members FOR EACH ROW EXECUTE FUNCTION update_members();

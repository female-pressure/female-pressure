-- Trigger: set_link_sm on fp_admin.brokenlinks

CREATE TRIGGER set_link_sm BEFORE INSERT OR UPDATE OF link, link_sm ON brokenlinks FOR EACH ROW EXECUTE FUNCTION set_web_link_sm();

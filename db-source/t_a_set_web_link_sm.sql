-- Trigger: a_set_web_link_sm on fp_admin.names

CREATE TRIGGER a_set_web_link_sm BEFORE INSERT OR UPDATE OF web_link, web_link_sm ON names FOR EACH ROW EXECUTE FUNCTION set_web_link_sm();

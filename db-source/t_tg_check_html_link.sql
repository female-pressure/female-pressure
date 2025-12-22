-- Trigger: tg_check_html_link on fp_admin.podcasts

CREATE TRIGGER tg_check_html_link BEFORE INSERT OR UPDATE OF description_html ON podcasts FOR EACH ROW EXECUTE FUNCTION tg_check_html_link();

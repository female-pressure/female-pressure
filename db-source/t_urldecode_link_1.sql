-- Trigger: urldecode_link on fp_admin.press

CREATE TRIGGER urldecode_link BEFORE INSERT OR UPDATE OF art_link ON press FOR EACH ROW EXECUTE FUNCTION urldecode_link();

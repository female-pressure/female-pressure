-- Trigger: update_fieldsgenres_v on fp_admin.fieldsgenres

CREATE TRIGGER update_fieldsgenres_v AFTER INSERT OR DELETE OR UPDATE OR TRUNCATE ON fieldsgenres FOR EACH STATEMENT EXECUTE FUNCTION refresh_fieldsgenres_v();

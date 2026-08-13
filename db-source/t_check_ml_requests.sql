-- Trigger: check_ml_requests on fp_admin.ml_requests

CREATE TRIGGER check_ml_requests BEFORE INSERT ON ml_requests FOR EACH ROW EXECUTE FUNCTION check_ml_requests();

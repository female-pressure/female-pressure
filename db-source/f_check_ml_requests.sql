-- Function: fp_admin.check_ml_requests()
-- trigger function to check in case of a re-subscription if the max_catalog interval (table ml_request, type re_subscription) is kept between the last and the current subscription

CREATE OR REPLACE FUNCTION fp_admin.check_ml_requests()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
declare
	last_request timestamp with time zone;
	subscr_interval interval;
begin
	if TG_OP <> 'INSERT' or TG_TABLE_NAME <> 'ml_requests' then
		raise exception 'wrong call by % trigger on %. only INSERT trigger on table ml_requests expected', TG_OP, TG_TABLE_NAME;
	end if;
	select max(request) into last_request from ml_requests where member_id = NEW.member_id;
	-- check interval if there is a last_request
	if last_request is not null then
		select interval into subscr_interval from max_catalog where type = 're_subscription';
		if last_request + subscr_interval > current_timestamp then
			raise exception 'the last subscription request is less than % ago. member_id: %', subscr_interval::text, NEW.member_id;
		end if;
	end if;
	return NEW;
end $function$


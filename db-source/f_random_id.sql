-- Function: fp_admin.random_id()
-- use with search_path fp_admin only. returns a random members.member_id where member_status >= 'member'
-- much faster than any other sollution. only every 10th guess a 2nd guess is needed. Other versions of this fuction could have parameters for table name and where clause
-- usage: ... WHERE member_id = (select random_id()) ... a wrong approach with very bad performance is ... WHERE member_id = random_id() ...
-- 	why use ... = (select random_id()) and not ... = random_id() ? the query optimizer treats the subquery result as a variable. the function itself cannot be treated the same, because it's volatile, not written in sql and therefore a black box for the optimizer. so he prefers a full table scan instead of using the index (the function could give different results on each comparison)

CREATE OR REPLACE FUNCTION fp_admin.random_id()
 RETURNS integer
 LANGUAGE plpgsql
AS $function$
	/* this is the simplest and fastest version
	where clause and table name could be parameters in a different version
	returns a members.member_id where member_status >= 'member' 
	-> in average every 10th call 1 loop is needed */
	declare
		min_id int;
		max_id int;
		span int;
		rand int;
		-- cnt int := 0;
	begin
		select min(member_id), max(member_id) into min_id, max_id
		from members where member_status >= 'member';
		span := max_id - min_id;
		loop
			-- cnt := cnt + 1;
			rand := min_id + (random() * span)::int;
			if exists (select from members where member_id = rand and member_status >= 'member') then
				-- return rand::text || ' ' || cnt;
				return rand;
			end if;
		end loop;
	end;
$function$


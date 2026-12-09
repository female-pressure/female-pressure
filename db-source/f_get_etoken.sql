-- Function: fp_admin.get_etoken(id integer, key_hex character, OUT etoken character, OUT hash character)
-- function to create an etoken (token + member_id, encrypted) - to be sent to the user via email as part of a link and the token's hash value (the first 4 bytes of the token's sha256 hash value, as 8 character hex string) - to be stored in the db for later check when the user has clicked on the link.
-- the app creates and checks etokens itself (in node, with LINK_TOKEN_KEY); this function is for manual use only.
-- returns record: etoken char(22), hash char(8) - hex string from the first 4 bytes of sha256(token)
-- mandatory IN parameter: id int - the member_id, key_hex char(32) - the hex string of the 16 byte secret key to encrypt token + member_id (LINK_TOKEN_KEY)
-- psql example call with key_hex = LINK_TOKEN_KEY from the stage environment
-- ------- paste and execute the psql commands one by one! -------------------------------------------
-- -- `` -> sh shell, so use . instead of source
-- \set link_key `. ~/stage/config/secrets; echo $LINK_TOKEN_KEY`
-- select min(member_id) as id from members where member_id > 1000 \gset
--     select :id as member_id, :'link_key' as key, etoken, hash
--     from get_etoken(:id, :'link_key');

CREATE OR REPLACE FUNCTION fp_admin.get_etoken(id integer, key_hex character, OUT etoken character, OUT hash character)
 RETURNS record
 LANGUAGE plpgsql
AS $function$
    declare
        key bytea;
        token constant bytea := gen_random_bytes(12);
    begin
        -- check IN parameter
        if id < 1 or id > 9000000 then     -- base64url
            raise exception 'id is probably no member_id (should be between 1 and 9 millions): %', id;
        elsif key_hex !~ '^[A-Fa-f0-9]+$' then      -- hex
            raise exception 'key_hex contains invalid characters (not hexadecimal): %', key_hex;
        end if;
        -- do the work
        key := '\x' || key_hex;
        etoken := rtrim(
                    translate(
                        encode(
                            encrypt(
                                token || int4send(id),  -- 12 byte token + 4 byte (member_)id
                                key,                    -- 16 bytes (AES-128)
                                'aes-ecb/pad:none'      -- Exact 16B block, no extra padding block added
                            ), 
                            'base64'
                        ),
                        '+/', '-_'      -- for base64url -> replace + with - and / with _
                    ),
                    '='                 -- for base64url -> trim the base64 padding with = (to get full 3 byte blocks)
                );
        hash := encode(substr(sha256(token), 1, 4), 'hex');
    end;
$function$


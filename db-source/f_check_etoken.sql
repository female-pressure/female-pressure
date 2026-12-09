-- Function: fp_admin.check_etoken(etoken character, key_hex character, OUT id integer, OUT hash character)
-- function to check an etoken (token + member_id, encrypted -> see function get_etoken) and get the id (member_id) and the tokens's hash value.
-- the app creates and checks etokens itself (in node, with LINK_TOKEN_KEY); this function is for manual decryption only.
-- returns record: id int - the member_id, hash char(8) - hex string from the first 4 bytes of sha256(token)
-- mandatory IN parameter: etoken char(22), key_hex char(32) - the hex string of the 16 byte secret key to encrypt token + member_id (LINK_TOKEN_KEY)
-- psql example call with key_hex = LINK_TOKEN_KEY from the stage environment
-- ------- paste and execute the psql commands one by one! -------------------------------------------
-- \set link_key `. ~/stage/config/secrets; echo $LINK_TOKEN_KEY`
-- \set etoken kvG1Jhh-I6mJeY6DoTkyxQ
--     select id as member_id, hash, :'etoken' as etoken, :'link_key' as key
--     from check_etoken(:'etoken', :'link_key');

CREATE OR REPLACE FUNCTION fp_admin.check_etoken(etoken character, key_hex character, OUT id integer, OUT hash character)
 RETURNS record
 LANGUAGE plpgsql
AS $function$
    declare
        key bytea;
        raw_bytes bytea;
    begin
        -- check IN parameter
        if etoken !~ '^[A-Za-z0-9_-]+$' then     -- base64url
            raise exception 'etoken contains invalid characters (not base64url): %', etoken;
        elsif key_hex !~ '^[A-Fa-f0-9]+$' then      -- hex
            raise exception 'key_hex contains invalid characters (not hexadecimal): %', key_hex;
        end if;
        -- do the work
        key := '\x' || key_hex;
        raw_bytes :=    decrypt(
                            decode(
                                rpad(
                                    translate(
                                        etoken, '-_', '+/'
                                    ),
                                    24,
                                    '='
                                ),
                                'base64'
                            ),
                            key,
                            'aes-ecb/pad:none'
                        );
        hash := encode(
                    substr(
                        sha256(
                            substr(
                                raw_bytes, 1, 12
                            )
                        ),
                        1, 4
                    ),
                    'hex'
                );
        id := ( 'x' ||
                encode(
                    substr(
                        raw_bytes, 13, 4
                    ),
                    'hex'
                )
            )::bit(32)::int4;
    end;
$function$


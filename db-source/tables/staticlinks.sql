-- Table: fp_admin.staticlinks
-- table to be truncated and loaded from file ~/public_html/prod/current/standalone/staticlinks.txt - serves as source for brokenlinks.
-- staticlinks.txt contains the app's static links, is built during deployment checks and deployed together with the app to the hetzner server.
-- format of the file staticlinks.txt: no header fields, every line contains 3 fields tab seperated: link, file (including path), count

CREATE TABLE fp_admin.staticlinks (
  link link NOT NULL,
  file text NOT NULL,
  cnt smallint NOT NULL,
  loaded timestamp(0) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT staticlinks_pkey PRIMARY KEY (link, file),
  CONSTRAINT staticlinks_cnt_check CHECK ((cnt > 0)),
  CONSTRAINT staticlinks_file_check CHECK ((file ~ '^/?[a-zA-Z0-9_](?:[a-zA-Z0-9_.-]*[a-zA-Z0-9_])*(?:/[a-zA-Z0-9_](?:[a-zA-Z0-9_.-]*[a-zA-Z0-9_])*)+$'::text))
);

COMMENT ON COLUMN fp_admin.staticlinks.link IS 'the static link hardcoded in the app. data type link ensures that the domain link constraints are matched';
COMMENT ON COLUMN fp_admin.staticlinks.file IS 'the filename in the github repository (not on the server!) where this link belongs to. must include at least one path item.
the path can be absolute or relative. directory names and file name must consist of [a-zA-Z0-9_.-] and not start or end with dot or dash.';
COMMENT ON COLUMN fp_admin.staticlinks.cnt IS 'count of occurrencies of this link in the file';
COMMENT ON COLUMN fp_admin.staticlinks.loaded IS 'timestamp without timezone, with pecision of minute. must not show when the file was generated, shows when the actual load happened - therfore this field must not be part of the copy fieldlist';

COMMENT ON TABLE fp_admin.staticlinks IS 'table to be truncated and loaded from file ~/public_html/prod/current/standalone/staticlinks.txt - serves as source for brokenlinks.
staticlinks.txt contains the app''s static links, is built during deployment checks and deployed together with the app to the hetzner server.
format of the file staticlinks.txt: no header fields, every line contains 3 fields tab seperated: link, file (including path), count';

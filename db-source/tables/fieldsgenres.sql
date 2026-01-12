-- Table: fp_admin.fieldsgenres
-- base table for work fields and music genres -> to select see view fieldsgenres_v

CREATE TABLE fp_admin.fieldsgenres (
  name text NOT NULL,
  parent text,
  connectable boolean DEFAULT true NOT NULL,
  CONSTRAINT fieldsgenres_pkey PRIMARY KEY (name),
  CONSTRAINT fieldsgenres_name_check CHECK (((name <> ''::text) AND (name = btrim(name))))
);

ALTER TABLE fp_admin.fieldsgenres
  ADD CONSTRAINT fieldsgenres_parent_fkey FOREIGN KEY (parent) REFERENCES fieldsgenres(name) ON UPDATE CASCADE;

COMMENT ON COLUMN fp_admin.fieldsgenres.name IS 'the name in the hierarchy of work fields and music genres - referenced by mig.professionstyle.new_name';
COMMENT ON COLUMN fp_admin.fieldsgenres.parent IS 'parent name - name of the next higher level in the hierarchy. null for root entries, e.g. work field';
COMMENT ON COLUMN fp_admin.fieldsgenres.connectable IS 'can a member be connected to this entry (work field or music genre)?';

COMMENT ON TABLE fp_admin.fieldsgenres IS 'base table for work fields and music genres -> to select see view fieldsgenres_v';

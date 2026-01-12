-- Table: fp_admin.hist_catalog
-- defines the attributes / fields whose values can be historized in table hist_attributes

CREATE TABLE fp_admin.hist_catalog (
  attribute text NOT NULL,
  table_name text NOT NULL,
  value_field text NOT NULL,
  where_clause text,
  comment text,
  CONSTRAINT hist_catalog_pkey PRIMARY KEY (attribute),
  CONSTRAINT hist_catalog_attribute_check CHECK (((attribute <> ''::text) AND (attribute = lt_unaccent(attribute)))),
  CONSTRAINT hist_catalog_table_name_check CHECK (((table_name <> ''::text) AND (table_name = lt_unaccent(table_name)))),
  CONSTRAINT hist_catalog_value_field_check CHECK (((value_field <> ''::text) AND (value_field = lt_unaccent(value_field))))
);

COMMENT ON COLUMN fp_admin.hist_catalog.attribute IS 'the unique name of the attribute, referenced in hist_attributes, e.g. slug, display_name';
COMMENT ON COLUMN fp_admin.hist_catalog.table_name IS 'the table where the attribute comes from';
COMMENT ON COLUMN fp_admin.hist_catalog.value_field IS 'the field containing the historized value';
COMMENT ON COLUMN fp_admin.hist_catalog.where_clause IS 'optional where clause to specify if not all values of the field are historized, eg. name_type = ''display_name''::name_type';
COMMENT ON COLUMN fp_admin.hist_catalog.comment IS 'optional comment, e.g. to explain why this attribute is historized';

COMMENT ON TABLE fp_admin.hist_catalog IS 'defines the attributes / fields whose values can be historized in table hist_attributes';

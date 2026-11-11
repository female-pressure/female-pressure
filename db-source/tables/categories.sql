-- Table: fp_admin.categories
-- categories of links -> https://femalepressure.net/links

CREATE TABLE fp_admin.categories (
  category text NOT NULL,
  cat_title text NOT NULL,
  CONSTRAINT categories_pkey PRIMARY KEY (category),
  CONSTRAINT categories_cat_title_check CHECK (((cat_title <> ''::text) AND (cat_title = btrim(cat_title)))),
  CONSTRAINT categories_category_check CHECK (((category <> ''::text) AND (category = btrim(category))))
);

COMMENT ON COLUMN fp_admin.categories.category IS 'the category''s name';
COMMENT ON COLUMN fp_admin.categories.cat_title IS 'the category''s long name';

COMMENT ON TABLE fp_admin.categories IS 'categories of links -> https://femalepressure.net/links';

-- Add a multi-image gallery to RUUM exhibitions. The first image is the cover.
-- Apply with:
--   wrangler d1 execute huuk-site-db --remote --file migrations/0005_ruum_exhibition_images.sql

ALTER TABLE ec_ruum_exhibitions ADD COLUMN images JSON;

UPDATE _emdash_fields
SET label = 'Fallback image URL (optional)'
WHERE collection_id = '01M99QESVQRAA7HQSVWVRH0CEM' AND slug = 'image';

INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99VNYGKSWR3EWC8W6T0DPAT', '01M99QESVQRAA7HQSVWVRH0CEM', 'images', 'Images', 'repeater', 'JSON', 0, 0,
  '{"subFields":[{"slug":"image","label":"Image","type":"image","required":true,"validation":{"allowedMimeTypes":["image/jpeg","image/png","image/webp","image/avif"]}},{"slug":"alt","label":"Alt text","type":"string"}],"maxItems":20}',
  7, 0, 0, 0
);

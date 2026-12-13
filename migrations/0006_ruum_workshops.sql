-- RUUM workshops CMS collection. Apply with:
--   wrangler d1 execute huuk-site-db --remote --file migrations/0006_ruum_workshops.sql
--
-- Replaces the exhibition catalogue (0004/0005) with capacity-ready workshops
-- and renames the booking columns that still used exhibition terminology.

DROP TABLE IF EXISTS ec_ruum_exhibitions;
DELETE FROM revisions WHERE collection = 'ruum_exhibitions';
DELETE FROM _emdash_fields WHERE collection_id = '01M99QESVQRAA7HQSVWVRH0CEM';
DELETE FROM _emdash_collections WHERE id = '01M99QESVQRAA7HQSVWVRH0CEM' OR slug = 'ruum_exhibitions';

ALTER TABLE ruum_bookings RENAME COLUMN exhibition_id TO workshop_id;
ALTER TABLE ruum_bookings RENAME COLUMN exhibition_title TO workshop_title;
DROP INDEX IF EXISTS idx_ruum_bookings_exhibition;
CREATE INDEX IF NOT EXISTS idx_ruum_bookings_workshop ON ruum_bookings(workshop_id);

DROP TABLE IF EXISTS ec_ruum_workshops;
DELETE FROM revisions WHERE collection = 'ruum_workshops';
DELETE FROM _emdash_fields WHERE collection_id IN (SELECT id FROM _emdash_collections WHERE slug = 'ruum_workshops');
DELETE FROM _emdash_collections WHERE id = '01M9QH33QG3GG5EXEAX22XVGDH' OR slug = 'ruum_workshops';

INSERT INTO _emdash_collections (id, slug, label, label_singular, description, icon, supports, source, has_seo, routable, sort_order, admin_config, title_field, edit_locking, nav_group) VALUES (
  '01M9QH33QG3GG5EXEAX22XVGDH', 'ruum_workshops', 'RUUM Workshops', 'RUUM Workshop', 'Workshop programme for RUUM.', 'calendar', '["drafts","revisions","preview"]', 'seed', 0, 0, 40, '{"listColumns":["instructor","duration_minutes","price_thb","sort_order"]}', 'title', 1, 'Content'
);

INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES
  ('01M9QH33QHW41Y2CSZE1Y16HCK', '01M9QH33QG3GG5EXEAX22XVGDH', 'title', 'Title', 'string', 'TEXT', 1, 0, NULL, 0, 0, 0, 0),
  ('01M9QH33QJRT5HCCFK35TD5APB', '01M9QH33QG3GG5EXEAX22XVGDH', 'summary', 'Summary', 'text', 'TEXT', 1, 0, NULL, 1, 0, 0, 0),
  ('01M9QH33QKCCSBSGPHQ1H4VGSF', '01M9QH33QG3GG5EXEAX22XVGDH', 'description', 'Description', 'text', 'TEXT', 0, 0, NULL, 2, 0, 0, 0),
  ('01M9QH33QM45W0A7ZVJKXFTQ24', '01M9QH33QG3GG5EXEAX22XVGDH', 'instructor', 'Instructor', 'string', 'TEXT', 1, 0, NULL, 3, 0, 0, 0),
  ('01M9QH33QN21KCW5GHH8RCTZRP', '01M9QH33QG3GG5EXEAX22XVGDH', 'duration_minutes', 'Duration (minutes)', 'integer', 'INTEGER', 1, 0, NULL, 4, 0, 0, 0),
  ('01M9QH33QP07EBQM0WM1DZAAPB', '01M9QH33QG3GG5EXEAX22XVGDH', 'price_thb', 'Price (THB)', 'integer', 'INTEGER', 1, 0, NULL, 5, 0, 0, 0),
  ('01M9QH33QQB3BM7E1350K2KE3W', '01M9QH33QG3GG5EXEAX22XVGDH', 'capacity', 'Capacity', 'integer', 'INTEGER', 1, 0, NULL, 6, 0, 0, 0),
  ('01M9QH33QR457C319QD4J83HR0', '01M9QH33QG3GG5EXEAX22XVGDH', 'categories', 'Categories (comma separated)', 'string', 'TEXT', 0, 0, NULL, 7, 0, 0, 0),
  ('01M9QH33QS5MP9J1BKJJ8Y4NND', '01M9QH33QG3GG5EXEAX22XVGDH', 'what_to_bring', 'What to bring (one item per line)', 'text', 'TEXT', 0, 0, NULL, 8, 0, 0, 0),
  ('01M9QH33QTHZZ3EB6415TK9PK4', '01M9QH33QG3GG5EXEAX22XVGDH', 'images', 'Images', 'repeater', 'JSON', 0, 0, '{"subFields":[{"slug":"image","label":"Image","type":"image","required":true,"validation":{"allowedMimeTypes":["image/jpeg","image/png","image/webp","image/avif"]}},{"slug":"alt","label":"Alt text","type":"string"}],"maxItems":20}', 9, 0, 0, 0),
  ('01M9QH33QVJXB1RJADYYBHXSK8', '01M9QH33QG3GG5EXEAX22XVGDH', 'image', 'Fallback image URL (optional)', 'string', 'TEXT', 0, 0, NULL, 10, 0, 0, 0),
  ('01M9QH33QWCFS3NP40GXN96ZAR', '01M9QH33QG3GG5EXEAX22XVGDH', 'sort_order', 'Order', 'integer', 'INTEGER', 0, 0, NULL, 11, 0, 0, 1);

CREATE TABLE IF NOT EXISTS "ec_ruum_workshops" (
  "id" text primary key,
  "slug" text,
  "status" text default 'draft',
  "author_id" text,
  "primary_byline_id" text,
  "created_at" text default (datetime('now')),
  "updated_at" text default (datetime('now')),
  "published_at" text,
  "scheduled_at" text,
  "deleted_at" text,
  "version" integer default 1,
  "live_revision_id" text references "revisions" ("id"),
  "draft_revision_id" text references "revisions" ("id"),
  "locale" text default 'en' not null,
  "translation_group" text,
  "title" text default '' not null,
  "summary" text,
  "description" text,
  "instructor" text,
  "duration_minutes" integer,
  "price_thb" integer,
  "capacity" integer,
  "categories" text,
  "what_to_bring" text,
  "images" json,
  "image" text,
  "sort_order" integer,
  constraint "ec_ruum_workshops_slug_locale_unique" unique ("slug", "locale")
);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_workshops_slug ON ec_ruum_workshops (slug);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_workshops_del_sched ON ec_ruum_workshops (deleted_at, scheduled_at) WHERE scheduled_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_ec_ruum_workshops_live_revision ON ec_ruum_workshops (live_revision_id);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_workshops_draft_revision ON ec_ruum_workshops (draft_revision_id);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_workshops_author ON ec_ruum_workshops (author_id);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_workshops_locale ON ec_ruum_workshops (locale);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M9QH33RRD7SHJBW96RHFGKWC', 'ruum_workshops', '01M9QH33R4FY6K1AWWNC09T10Q', '{"title":"Hand-Built Ceramics","summary":"Shape a set of cups and a small vessel by hand, then finish them in a stoneware glaze.","description":"A slow, grounding introduction to hand-building. You will learn pinch, coil and slab techniques, then use them to make three pieces of your own. Mali works with each maker individually on form, surface and proportion. All clay, tools, firing and glazes are included, and your finished pieces will be ready for collection three weeks after the session.","instructor":"Mali Thongchai","duration_minutes":180,"price_thb":1850,"capacity":12,"categories":"Ceramics, Hand-building","what_to_bring":"An apron or clothes you do not mind dusting with clay\nA hand towel\nYour favourite trimming tool, if you have one","images":[{"image":{"id":"/workshops/ceramics.jpg","src":"/workshops/ceramics.jpg"},"alt":"Hands shaping a clay vessel on a pottery wheel"}],"image":"/workshops/ceramics.jpg","sort_order":10}', '2026-12-13T10:00:00.000Z', 'seed'
);
INSERT INTO ec_ruum_workshops (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, summary, description, instructor, duration_minutes, price_thb, capacity, categories, what_to_bring, images, image, sort_order) VALUES (
  '01M9QH33R4FY6K1AWWNC09T10Q', 'hand-built-ceramics', 'published', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', 1, '01M9QH33RRD7SHJBW96RHFGKWC', 'en', '01M9QH33R4FY6K1AWWNC09T10Q', 'Hand-Built Ceramics', 'Shape a set of cups and a small vessel by hand, then finish them in a stoneware glaze.', 'A slow, grounding introduction to hand-building. You will learn pinch, coil and slab techniques, then use them to make three pieces of your own. Mali works with each maker individually on form, surface and proportion. All clay, tools, firing and glazes are included, and your finished pieces will be ready for collection three weeks after the session.', 'Mali Thongchai', 180, 1850, 12, 'Ceramics, Hand-building', 'An apron or clothes you do not mind dusting with clay
A hand towel
Your favourite trimming tool, if you have one', '[{"image":{"id":"/workshops/ceramics.jpg","src":"/workshops/ceramics.jpg"},"alt":"Hands shaping a clay vessel on a pottery wheel"}]', '/workshops/ceramics.jpg', 10
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M9QH33RS6JYVGDZNCN0JVKSW', 'ruum_workshops', '01M9QH33R5YHAWQGHMA7Y0MSK7', '{"title":"Abstract Painting","summary":"Build colour, gesture and texture across a large canvas in a single, generous session.","description":"Anan introduces the language of abstract painting through colour mixing, mark-making and composition. The session moves from quick warm-up studies to a larger canvas, with space to work intuitively and quiet guidance when you want it. Acrylic paint, brushes, canvas and aprons are provided.","instructor":"Anan Srisuk","duration_minutes":150,"price_thb":1650,"capacity":14,"categories":"Painting, Abstraction","what_to_bring":"Clothes you are happy to paint in\nA reference image or two, optional\nA notebook for colour notes","images":[{"image":{"id":"/workshops/abstract-painting.jpg","src":"/workshops/abstract-painting.jpg"},"alt":"A colourful abstract painting in progress"}],"image":"/workshops/abstract-painting.jpg","sort_order":20}', '2026-12-13T10:00:00.000Z', 'seed'
);
INSERT INTO ec_ruum_workshops (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, summary, description, instructor, duration_minutes, price_thb, capacity, categories, what_to_bring, images, image, sort_order) VALUES (
  '01M9QH33R5YHAWQGHMA7Y0MSK7', 'abstract-painting', 'published', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', 1, '01M9QH33RS6JYVGDZNCN0JVKSW', 'en', '01M9QH33R5YHAWQGHMA7Y0MSK7', 'Abstract Painting', 'Build colour, gesture and texture across a large canvas in a single, generous session.', 'Anan introduces the language of abstract painting through colour mixing, mark-making and composition. The session moves from quick warm-up studies to a larger canvas, with space to work intuitively and quiet guidance when you want it. Acrylic paint, brushes, canvas and aprons are provided.', 'Anan Srisuk', 150, 1650, 14, 'Painting, Abstraction', 'Clothes you are happy to paint in
A reference image or two, optional
A notebook for colour notes', '[{"image":{"id":"/workshops/abstract-painting.jpg","src":"/workshops/abstract-painting.jpg"},"alt":"A colourful abstract painting in progress"}]', '/workshops/abstract-painting.jpg', 20
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M9QH33RTEGBJXSQVW08D8KM6', 'ruum_workshops', '01M9QH33R696Z68G6PR49V3DEP', '{"title":"Risograph Zine Studio","summary":"Turn sketches into a two-colour risograph zine, from layout to the final staple.","description":"A hands-on afternoon in the print studio. Petch explains how risograph colour separation works, then helps you prepare artwork, expose screens and print a short run of your own zine. You will leave with twenty copies and a clear understanding of the process. Paper and two ink colours are included.","instructor":"Petch Lertwattana","duration_minutes":120,"price_thb":1200,"capacity":10,"categories":"Printmaking, Zines","what_to_bring":"A5 sketches or digital files on a USB drive\nAn idea for a short zine\nA light jacket for the print room","images":[{"image":{"id":"/workshops/risograph.jpg","src":"/workshops/risograph.jpg"},"alt":"Geometric risograph prints in bold colours"}],"image":"/workshops/risograph.jpg","sort_order":30}', '2026-12-13T10:00:00.000Z', 'seed'
);
INSERT INTO ec_ruum_workshops (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, summary, description, instructor, duration_minutes, price_thb, capacity, categories, what_to_bring, images, image, sort_order) VALUES (
  '01M9QH33R696Z68G6PR49V3DEP', 'risograph-zine-studio', 'published', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', 1, '01M9QH33RTEGBJXSQVW08D8KM6', 'en', '01M9QH33R696Z68G6PR49V3DEP', 'Risograph Zine Studio', 'Turn sketches into a two-colour risograph zine, from layout to the final staple.', 'A hands-on afternoon in the print studio. Petch explains how risograph colour separation works, then helps you prepare artwork, expose screens and print a short run of your own zine. You will leave with twenty copies and a clear understanding of the process. Paper and two ink colours are included.', 'Petch Lertwattana', 120, 1200, 10, 'Printmaking, Zines', 'A5 sketches or digital files on a USB drive
An idea for a short zine
A light jacket for the print room', '[{"image":{"id":"/workshops/risograph.jpg","src":"/workshops/risograph.jpg"},"alt":"Geometric risograph prints in bold colours"}]', '/workshops/risograph.jpg', 30
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M9QH33RVNZV8GNYW4GZ2D1AT', 'ruum_workshops', '01M9QH33R7KGRREH5DE10Q0JZ9', '{"title":"Observational Portrait","summary":"Draw a portrait from life with a focus on structure, light and a steadier line.","description":"Nok guides a small group through the fundamentals of observational portraiture. Short warm-up studies build into a longer sitting with a live model, and the focus stays on seeing clearly rather than making something polished. Easels, boards and paper are provided; please bring your preferred dry media.","instructor":"Nok Chaiyaporn","duration_minutes":180,"price_thb":1450,"capacity":10,"categories":"Drawing, Portrait","what_to_bring":"A sketchbook and your preferred dry media\nA favourite object or photograph to draw\nAn eraser and a soft cloth","images":[{"image":{"id":"/workshops/portrait.jpg","src":"/workshops/portrait.jpg"},"alt":"Paint brushes resting in a studio"}],"image":"/workshops/portrait.jpg","sort_order":40}', '2026-12-13T10:00:00.000Z', 'seed'
);
INSERT INTO ec_ruum_workshops (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, summary, description, instructor, duration_minutes, price_thb, capacity, categories, what_to_bring, images, image, sort_order) VALUES (
  '01M9QH33R7KGRREH5DE10Q0JZ9', 'observational-portrait', 'published', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', 1, '01M9QH33RVNZV8GNYW4GZ2D1AT', 'en', '01M9QH33R7KGRREH5DE10Q0JZ9', 'Observational Portrait', 'Draw a portrait from life with a focus on structure, light and a steadier line.', 'Nok guides a small group through the fundamentals of observational portraiture. Short warm-up studies build into a longer sitting with a live model, and the focus stays on seeing clearly rather than making something polished. Easels, boards and paper are provided; please bring your preferred dry media.', 'Nok Chaiyaporn', 180, 1450, 10, 'Drawing, Portrait', 'A sketchbook and your preferred dry media
A favourite object or photograph to draw
An eraser and a soft cloth', '[{"image":{"id":"/workshops/portrait.jpg","src":"/workshops/portrait.jpg"},"alt":"Paint brushes resting in a studio"}]', '/workshops/portrait.jpg', 40
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M9QH33RWVF7VZ60Z7EM5J9GC', 'ruum_workshops', '01M9QH33R8VK5GRR3C869BRCQF', '{"title":"Botanical Ink & Watercolour","summary":"Make your own botanical ink and use it to paint loose, observant studies of plants.","description":"Kanya begins with a short walk through the courtyard to gather leaves and flowers, then shows you how to extract colour into a simple ink. The rest of the session is spent painting botanical studies with ink and watercolour, learning how to layer washes without losing the line. Materials and a take-home ink bottle are included.","instructor":"Kanya Prasert","duration_minutes":120,"price_thb":1350,"capacity":12,"categories":"Painting, Botanical","what_to_bring":"An apron\nA few leaves or flowers from your garden, optional\nA small jar for your ink","images":[{"image":{"id":"/workshops/botanical-ink.jpg","src":"/workshops/botanical-ink.jpg"},"alt":"Painting supplies layered with colour on a studio table"}],"image":"/workshops/botanical-ink.jpg","sort_order":50}', '2026-12-13T10:00:00.000Z', 'seed'
);
INSERT INTO ec_ruum_workshops (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, summary, description, instructor, duration_minutes, price_thb, capacity, categories, what_to_bring, images, image, sort_order) VALUES (
  '01M9QH33R8VK5GRR3C869BRCQF', 'botanical-ink-watercolour', 'published', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', '2026-12-13T10:00:00.000Z', 1, '01M9QH33RWVF7VZ60Z7EM5J9GC', 'en', '01M9QH33R8VK5GRR3C869BRCQF', 'Botanical Ink & Watercolour', 'Make your own botanical ink and use it to paint loose, observant studies of plants.', 'Kanya begins with a short walk through the courtyard to gather leaves and flowers, then shows you how to extract colour into a simple ink. The rest of the session is spent painting botanical studies with ink and watercolour, learning how to layer washes without losing the line. Materials and a take-home ink bottle are included.', 'Kanya Prasert', 120, 1350, 12, 'Painting, Botanical', 'An apron
A few leaves or flowers from your garden, optional
A small jar for your ink', '[{"image":{"id":"/workshops/botanical-ink.jpg","src":"/workshops/botanical-ink.jpg"},"alt":"Painting supplies layered with colour on a studio table"}]', '/workshops/botanical-ink.jpg', 50
);

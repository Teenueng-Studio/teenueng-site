-- RUUM exhibitions CMS collection. Apply with:
--   wrangler d1 execute huuk-site-db --remote --file migrations/0004_ruum_exhibitions.sql

DROP TABLE IF EXISTS ec_ruum_exhibitions;
DELETE FROM _emdash_fields WHERE collection_id = '01M99QESVQRAA7HQSVWVRH0CEM';
DELETE FROM _emdash_collections WHERE id = '01M99QESVQRAA7HQSVWVRH0CEM' OR slug = 'ruum_exhibitions';

INSERT INTO _emdash_collections (id, slug, label, label_singular, description, icon, supports, source, has_seo, routable, sort_order, admin_config, title_field, edit_locking, nav_group) VALUES (
  '01M99QESVQRAA7HQSVWVRH0CEM', 'ruum_exhibitions', 'RUUM Exhibitions', 'RUUM Exhibition', 'Exhibition listings for RUUM.', 'calendar', '["drafts","revisions","preview"]', 'seed', 0, 0, 40, '{"listColumns":["date","location","sort_order"]}', 'title', 1, 'Content'
);

INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99QESX2DDRMYNEX065BHR4S', '01M99QESVQRAA7HQSVWVRH0CEM', 'title', 'Title', 'string', 'TEXT', 1, 0, NULL, 0, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99QESYEZZXN2H6QNGJYSJ27', '01M99QESVQRAA7HQSVWVRH0CEM', 'date', 'Date range', 'string', 'TEXT', 1, 0, NULL, 1, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99QESZXB9T5DXMG30AY17D7', '01M99QESVQRAA7HQSVWVRH0CEM', 'location', 'Location', 'string', 'TEXT', 1, 0, NULL, 2, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99QET17VMBCA7ES1V8PB8QH', '01M99QESVQRAA7HQSVWVRH0CEM', 'categories', 'Categories (comma separated)', 'string', 'TEXT', 0, 0, NULL, 3, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99QET2KH2FTB3B8V275XE7F', '01M99QESVQRAA7HQSVWVRH0CEM', 'description', 'Short description', 'text', 'TEXT', 0, 0, NULL, 4, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99QET3V49WMVEPQEX5ZW49W', '01M99QESVQRAA7HQSVWVRH0CEM', 'long_description', 'Long description', 'text', 'TEXT', 0, 0, NULL, 5, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99QET553HTFE5FY00GJ16Z5', '01M99QESVQRAA7HQSVWVRH0CEM', 'image', 'Image URL', 'string', 'TEXT', 0, 0, NULL, 6, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M99QET6C7T0R5KX88JVP9X9H', '01M99QESVQRAA7HQSVWVRH0CEM', 'sort_order', 'Order', 'integer', 'INTEGER', 0, 0, NULL, 7, 0, 0, 1
);

CREATE TABLE IF NOT EXISTS "ec_ruum_exhibitions" (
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
  "date" text,
  "location" text,
  "categories" text,
  "description" text,
  "long_description" text,
  "image" text,
  "sort_order" integer,
  constraint "ec_ruum_exhibitions_slug_locale_unique" unique ("slug", "locale")
);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_exhibitions_slug ON ec_ruum_exhibitions (slug);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_exhibitions_del_sched ON ec_ruum_exhibitions (deleted_at, scheduled_at) WHERE scheduled_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_ec_ruum_exhibitions_live_revision ON ec_ruum_exhibitions (live_revision_id);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_exhibitions_draft_revision ON ec_ruum_exhibitions (draft_revision_id);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_exhibitions_author ON ec_ruum_exhibitions (author_id);
CREATE INDEX IF NOT EXISTS idx_ec_ruum_exhibitions_locale ON ec_ruum_exhibitions (locale);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M99QETJT5N6015HD16Y274A3', 'ruum_exhibitions', '01M99QET7MGX5P2BZFZDH4E9FD', '{"title":"Echoes of Silence","date":"Oct 12 - Nov 30, 2026","location":"Paris, France","categories":"Installation, Minimalism","description":"A profound exploration of minimalistic spaces and the absence of noise in contemporary urban environments.","long_description":"Echoes of Silence challenges the viewer to step into a realm where sound is deliberately removed from the sensory equation. Through immersive installations, brutalist structures and delicate line work, the collection forces introspection.","image":"/mock/exhibition-1.svg","sort_order":10}', '2026-12-08T02:24:24.000Z', 'seed'
);
INSERT INTO ec_ruum_exhibitions (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, date, location, categories, description, long_description, image, sort_order) VALUES (
  '01M99QET7MGX5P2BZFZDH4E9FD', '1', 'published', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', 1, '01M99QETJT5N6015HD16Y274A3', 'en', '01M99QET7MGX5P2BZFZDH4E9FD', 'Echoes of Silence', 'Oct 12 - Nov 30, 2026', 'Paris, France', 'Installation, Minimalism', 'A profound exploration of minimalistic spaces and the absence of noise in contemporary urban environments.', 'Echoes of Silence challenges the viewer to step into a realm where sound is deliberately removed from the sensory equation. Through immersive installations, brutalist structures and delicate line work, the collection forces introspection.', '/mock/exhibition-1.svg', 10
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M99QETM8RKAJNHESVT2MQY9D', 'ruum_exhibitions', '01M99QET91KT47TN4AQQAKGVHE', '{"title":"Neon Horizons","date":"Dec 05 - Jan 20, 2027","location":"Tokyo, Japan","categories":"Digital Art, Installation","description":"Illuminating the future through vibrant light installations and cyberpunk-inspired digital artworks.","long_description":"An electrifying journey into the cyberpunk aesthetic, Neon Horizons showcases the intersection of technology and art.","image":"/mock/exhibition-2.svg","sort_order":20}', '2026-12-08T02:24:24.000Z', 'seed'
);
INSERT INTO ec_ruum_exhibitions (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, date, location, categories, description, long_description, image, sort_order) VALUES (
  '01M99QET91KT47TN4AQQAKGVHE', '2', 'published', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', 1, '01M99QETM8RKAJNHESVT2MQY9D', 'en', '01M99QET91KT47TN4AQQAKGVHE', 'Neon Horizons', 'Dec 05 - Jan 20, 2027', 'Tokyo, Japan', 'Digital Art, Installation', 'Illuminating the future through vibrant light installations and cyberpunk-inspired digital artworks.', 'An electrifying journey into the cyberpunk aesthetic, Neon Horizons showcases the intersection of technology and art.', '/mock/exhibition-2.svg', 20
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M99QETNNEDCK3VDBN72MC3ET', 'ruum_exhibitions', '01M99QETAHAGK15WK47PXG7K0A', '{"title":"The Raw Canvas","date":"Feb 14 - Mar 25, 2027","location":"New York, USA","categories":"Painting, Mixed Media","description":"Unfiltered, unedited, and raw. A collection of brutalist expressions from emerging underground artists.","long_description":"A visceral survey of raw, unmediated painting and mixed media. No themes, no filters — just the unedited voice of a new generation.","image":"/mock/exhibition-3.svg","sort_order":30}', '2026-12-08T02:24:24.000Z', 'seed'
);
INSERT INTO ec_ruum_exhibitions (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, date, location, categories, description, long_description, image, sort_order) VALUES (
  '01M99QETAHAGK15WK47PXG7K0A', '3', 'published', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', 1, '01M99QETNNEDCK3VDBN72MC3ET', 'en', '01M99QETAHAGK15WK47PXG7K0A', 'The Raw Canvas', 'Feb 14 - Mar 25, 2027', 'New York, USA', 'Painting, Mixed Media', 'Unfiltered, unedited, and raw. A collection of brutalist expressions from emerging underground artists.', 'A visceral survey of raw, unmediated painting and mixed media. No themes, no filters — just the unedited voice of a new generation.', '/mock/exhibition-3.svg', 30
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M99QETQ2P910160Z09WDB4GR', 'ruum_exhibitions', '01M99QETBSZ1XKQNG411EZVMEP', '{"title":"Material Reverie","date":"Mar 01 - Apr 15, 2027","location":"Berlin, Germany","categories":"Sculpture, Textile","description":"Textile and sculptural works exploring memory, decay, and the poetry of material.","long_description":"An intimate dialogue between cloth, clay, and rust. Artists transform the discarded and the fragile into meditations on time and touch.","image":"/mock/exhibition-4.svg","sort_order":40}', '2026-12-08T02:24:24.000Z', 'seed'
);
INSERT INTO ec_ruum_exhibitions (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, date, location, categories, description, long_description, image, sort_order) VALUES (
  '01M99QETBSZ1XKQNG411EZVMEP', '4', 'published', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', 1, '01M99QETQ2P910160Z09WDB4GR', 'en', '01M99QETBSZ1XKQNG411EZVMEP', 'Material Reverie', 'Mar 01 - Apr 15, 2027', 'Berlin, Germany', 'Sculpture, Textile', 'Textile and sculptural works exploring memory, decay, and the poetry of material.', 'An intimate dialogue between cloth, clay, and rust. Artists transform the discarded and the fragile into meditations on time and touch.', '/mock/exhibition-4.svg', 40
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M99QETREA6P9SWC4YS4DXTPB', 'ruum_exhibitions', '01M99QETD7JZNXPQ92N1N1Q1Z5', '{"title":"After Fire","date":"Apr 20 - Jun 10, 2027","location":"Athens, Greece","categories":"Installation, Photography","description":"Artists respond to climate disasters with works made from ash, burnt wood, and recovered materials.","long_description":"A powerful collective response to recent wildfires. Artists from affected regions present works created directly from the ruins.","image":"/mock/exhibition-5.svg","sort_order":50}', '2026-12-08T02:24:24.000Z', 'seed'
);
INSERT INTO ec_ruum_exhibitions (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, date, location, categories, description, long_description, image, sort_order) VALUES (
  '01M99QETD7JZNXPQ92N1N1Q1Z5', '5', 'published', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', 1, '01M99QETREA6P9SWC4YS4DXTPB', 'en', '01M99QETD7JZNXPQ92N1N1Q1Z5', 'After Fire', 'Apr 20 - Jun 10, 2027', 'Athens, Greece', 'Installation, Photography', 'Artists respond to climate disasters with works made from ash, burnt wood, and recovered materials.', 'A powerful collective response to recent wildfires. Artists from affected regions present works created directly from the ruins.', '/mock/exhibition-5.svg', 50
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M99QETSR7P7XN34G8VHFXPQ7', 'ruum_exhibitions', '01M99QETEJP40AT3ZABXZQBWH7', '{"title":"Infinite Loop","date":"May 01 - Jul 01, 2027","location":"Singapore","categories":"Digital Art, AI Art","description":"Generative systems and recursive algorithms that never resolve, presented by artists working with code and feedback loops.","long_description":"A group show of artists working with code, feedback loops, and self-modifying systems. The works are alive — they change every time you look.","image":"/mock/exhibition-6.svg","sort_order":60}', '2026-12-08T02:24:24.000Z', 'seed'
);
INSERT INTO ec_ruum_exhibitions (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, date, location, categories, description, long_description, image, sort_order) VALUES (
  '01M99QETEJP40AT3ZABXZQBWH7', '6', 'published', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', 1, '01M99QETSR7P7XN34G8VHFXPQ7', 'en', '01M99QETEJP40AT3ZABXZQBWH7', 'Infinite Loop', 'May 01 - Jul 01, 2027', 'Singapore', 'Digital Art, AI Art', 'Generative systems and recursive algorithms that never resolve, presented by artists working with code and feedback loops.', 'A group show of artists working with code, feedback loops, and self-modifying systems. The works are alive — they change every time you look.', '/mock/exhibition-6.svg', 60
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M99QETV64Y6BKK6THWKK8EJJ', 'ruum_exhibitions', '01M99QETG0Y21Y1AJ248GBX2ZD', '{"title":"Shadow Archive","date":"Jun 15 - Aug 20, 2027","location":"Mexico City, Mexico","categories":"Photography, Mixed Media","description":"Photographic and archival works that question what gets preserved and what is erased.","long_description":"Using found photographs, redacted documents, and personal archives, artists explore memory as both evidence and fiction.","image":"/mock/exhibition-7.svg","sort_order":70}', '2026-12-08T02:24:24.000Z', 'seed'
);
INSERT INTO ec_ruum_exhibitions (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, date, location, categories, description, long_description, image, sort_order) VALUES (
  '01M99QETG0Y21Y1AJ248GBX2ZD', '7', 'published', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', 1, '01M99QETV64Y6BKK6THWKK8EJJ', 'en', '01M99QETG0Y21Y1AJ248GBX2ZD', 'Shadow Archive', 'Jun 15 - Aug 20, 2027', 'Mexico City, Mexico', 'Photography, Mixed Media', 'Photographic and archival works that question what gets preserved and what is erased.', 'Using found photographs, redacted documents, and personal archives, artists explore memory as both evidence and fiction.', '/mock/exhibition-7.svg', 70
);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES (
  '01M99QETWK59MT6QK3TXWHYKE1', 'ruum_exhibitions', '01M99QETHG9CHYTMYNK15J70Q0', '{"title":"Machine Reverie","date":"Oct 05 - Nov 22, 2027","location":"Seoul, South Korea","categories":"Digital Art, AI Art","description":"New media artists explore what happens when machines begin to dream, from neural hallucinations to robotic sculpture.","long_description":"An ambitious survey of AI-generated art, robotic sculpture, and neural network hallucinations. The exhibition asks: when machines create, who is the real artist?","image":"/mock/exhibition-8.svg","sort_order":80}', '2026-12-08T02:24:24.000Z', 'seed'
);
INSERT INTO ec_ruum_exhibitions (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, date, location, categories, description, long_description, image, sort_order) VALUES (
  '01M99QETHG9CHYTMYNK15J70Q0', '8', 'published', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', '2026-12-08T02:24:24.000Z', 1, '01M99QETWK59MT6QK3TXWHYKE1', 'en', '01M99QETHG9CHYTMYNK15J70Q0', 'Machine Reverie', 'Oct 05 - Nov 22, 2027', 'Seoul, South Korea', 'Digital Art, AI Art', 'New media artists explore what happens when machines begin to dream, from neural hallucinations to robotic sculpture.', 'An ambitious survey of AI-generated art, robotic sculpture, and neural network hallucinations. The exhibition asks: when machines create, who is the real artist?', '/mock/exhibition-8.svg', 80
);


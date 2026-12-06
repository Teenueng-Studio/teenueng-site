-- Link Page CMS collection + initial /links entry. Apply with:
--   wrangler d1 execute huuk-site-db --remote --file migrations/0003_linktree_collection.sql

DROP TABLE IF EXISTS ec_linktree;
DELETE FROM _emdash_fields WHERE collection_id = '01M95T9MXMGZYKWHSGVNVPDVDB';
DELETE FROM _emdash_collections WHERE id = '01M95T9MXMGZYKWHSGVNVPDVDB' OR slug = 'linktree';
DELETE FROM revisions WHERE collection = 'linktree' AND entry_id = '01M95T9MXMMRFV0C933AKN9BMV';

INSERT INTO _emdash_collections (id, slug, label, label_singular, description, icon, supports, source, has_seo, routable, sort_order, admin_config, title_field, edit_locking, nav_group) VALUES (
  '01M95T9MXMGZYKWHSGVNVPDVDB', 'linktree', 'Link Page', 'Link Page', 'The public link-in-bio page at /links.', 'link', '["drafts","revisions","preview"]', 'seed', 0, 0, 35, '{"listColumns":["title","handle"]}', 'title', 1, 'Website'
);

INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M95T9MXMCMGYN84WKFF6ZNTP', '01M95T9MXMGZYKWHSGVNVPDVDB', 'title', 'Title', 'string', 'TEXT', 1, 0, NULL, 0, 1, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M95T9MXMYA5C9KEN4FGD2AT8', '01M95T9MXMGZYKWHSGVNVPDVDB', 'handle', 'Handle', 'string', 'TEXT', 0, 0, NULL, 1, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M95T9MXM97NB1SEFC1481RXX', '01M95T9MXMGZYKWHSGVNVPDVDB', 'bio_en', 'Bio (English)', 'text', 'TEXT', 0, 0, NULL, 2, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M95T9MXM37SVZ97SAMH22YRY', '01M95T9MXMGZYKWHSGVNVPDVDB', 'bio_th', 'Bio (Thai)', 'text', 'TEXT', 0, 0, NULL, 3, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M95T9MXMJXQBHCE087C9BEYW', '01M95T9MXMGZYKWHSGVNVPDVDB', 'email', 'Email', 'string', 'TEXT', 0, 0, NULL, 4, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M95T9MXMEDRM0EBCGNY9WPXF', '01M95T9MXMGZYKWHSGVNVPDVDB', 'location_en', 'Location (English)', 'string', 'TEXT', 0, 0, NULL, 5, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M95T9MXMDJR2VXXP94C42CSS', '01M95T9MXMGZYKWHSGVNVPDVDB', 'location_th', 'Location (Thai)', 'string', 'TEXT', 0, 0, NULL, 6, 0, 0, 0
);
INSERT INTO _emdash_fields (id, collection_id, slug, label, type, column_type, required, "unique", validation, sort_order, searchable, translatable, indexed) VALUES (
  '01M95T9MXM0N4Y9HRS7XQF8YP8', '01M95T9MXMGZYKWHSGVNVPDVDB', 'links', 'Links', 'repeater', 'JSON', 0, 0, '{"subFields":[{"slug":"group","label":"Group","type":"select","required":true,"options":["connect","social","products","resources"]},{"slug":"label_en","label":"Label (English)","type":"string","required":true},{"slug":"label_th","label":"Label (Thai)","type":"string"},{"slug":"detail_en","label":"Detail (English)","type":"string"},{"slug":"detail_th","label":"Detail (Thai)","type":"string"},{"slug":"url","label":"URL","type":"url","required":true},{"slug":"icon","label":"Icon","type":"string"},{"slug":"logo","label":"Logo","type":"image"},{"slug":"wordmark","label":"Wide wordmark","type":"boolean"},{"slug":"invert_on_dark","label":"Invert on dark","type":"boolean"},{"slug":"primary","label":"Primary action","type":"boolean"},{"slug":"enabled","label":"Enabled","type":"boolean"}]}', 7, 0, 0, 0
);

CREATE TABLE IF NOT EXISTS "ec_linktree" (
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
  "handle" text,
  "bio_en" text,
  "bio_th" text,
  "email" text,
  "location_en" text,
  "location_th" text,
  "links" json,
  constraint "ec_linktree_slug_locale_unique" unique ("slug", "locale")
);
CREATE INDEX IF NOT EXISTS idx_ec_linktree_slug ON ec_linktree (slug);
CREATE INDEX IF NOT EXISTS idx_ec_linktree_del_sched ON ec_linktree (deleted_at, scheduled_at) WHERE scheduled_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_ec_linktree_live_revision ON ec_linktree (live_revision_id);
CREATE INDEX IF NOT EXISTS idx_ec_linktree_draft_revision ON ec_linktree (draft_revision_id);
CREATE INDEX IF NOT EXISTS idx_ec_linktree_author ON ec_linktree (author_id);
CREATE INDEX IF NOT EXISTS idx_ec_linktree_primary_byline ON ec_linktree (primary_byline_id);
CREATE INDEX IF NOT EXISTS idx_ec_linktree_locale ON ec_linktree (locale);

INSERT INTO revisions (id, collection, entry_id, data, created_at, kind) VALUES ('01M95T9MXMBYV90N9F2EA78W3H', 'linktree', '01M95T9MXMMRFV0C933AKN9BMV', '{"title":"Teenueng Studio","handle":"teenueng.com","bio_en":"Independent software studio in Thailand. Calm, useful tools for content creators and marketers.","bio_th":"สตูดิโอซอฟต์แวร์อิสระจากกรุงเทพฯ เราสร้างเครื่องมือที่เรียบง่ายและใช้งานจริงสำหรับครีเอเตอร์และนักการตลาดคอนเทนต์","email":"info@teenueng.com","location_en":"Bangkok, Thailand","location_th":"กรุงเทพฯ ประเทศไทย","links":[{"group":"connect","label_en":"Start a project","label_th":"เริ่มโปรเจกต์","detail_en":"info@teenueng.com","detail_th":"info@teenueng.com","url":"mailto:info@teenueng.com","icon":"envelope","wordmark":false,"invert_on_dark":false,"primary":true,"enabled":true},{"group":"connect","label_en":"See our work","label_th":"ดูผลงานของเรา","detail_en":"Products and selected projects","detail_th":"สินค้าและโปรเจกต์ที่เลือกสรร","url":"https://www.teenueng.com/#work","icon":"globe","wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true},{"group":"products","label_en":"HUUK","label_th":"HUUK","detail_en":"Content planning & social studio","detail_th":"วางแผนคอนเทนต์และสตูดิโอโซเชียล","url":"https://huuk.teenueng.com","icon":"sparkle","logo":{"id":"/logos/huuk.svg","src":"/logos/huuk.svg","alt":""},"wordmark":true,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"products","label_en":"PUGU","label_th":"PUGU","detail_en":"Private AI secretary","detail_th":"เลขาส่วนตัว AI","url":"https://pugu.teenueng.com","icon":"sparkle","logo":{"id":"/logos/pugu.svg","src":"/logos/pugu.svg","alt":""},"wordmark":true,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"products","label_en":"RUUM","label_th":"RUUM","detail_en":"Discover art exhibitions worldwide","detail_th":"ค้นพบนิทรรศการศิลปะทั่วโลก","url":"https://ruum.teenueng.com","icon":"sparkle","logo":{"id":"/logos/ruum.svg","src":"/logos/ruum.svg","alt":""},"wordmark":true,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"social","label_en":"LinkedIn","label_th":"LinkedIn","detail_en":"Phuwadon Thontra · Founder","detail_th":"ผู้ก่อตั้ง Teenueng Studio","url":"https://www.linkedin.com/in/phuwadon-thontra","icon":"linkedin-logo","logo":{"id":"/logos/social/linkedin.svg","src":"/logos/social/linkedin.svg","alt":""},"wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true},{"group":"social","label_en":"X","label_th":"X","detail_en":"TeeNuenG.com","detail_th":"TeeNuenG.com","url":"https://x.com/teenueng","icon":"x-logo","logo":{"id":"/logos/social/x.svg","src":"/logos/social/x.svg","alt":""},"wordmark":false,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"social","label_en":"Instagram","label_th":"Instagram","detail_en":"@teenuengstudio","detail_th":"@teenuengstudio","url":"https://www.instagram.com/teenuengstudio","icon":"instagram-logo","logo":{"id":"/logos/social/instagram.svg","src":"/logos/social/instagram.svg","alt":""},"wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true},{"group":"social","label_en":"Facebook","label_th":"Facebook","detail_en":"@teenuengstudio","detail_th":"@teenuengstudio","url":"https://www.facebook.com/teenuengstudio","icon":"facebook-logo","logo":{"id":"/logos/social/facebook.svg","src":"/logos/social/facebook.svg","alt":""},"wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true},{"group":"social","label_en":"GitHub","label_th":"GitHub","detail_en":"Open-source work","detail_th":"ผลงานโอเพนซอร์ส","url":"https://github.com/Teenueng-Studio","icon":"github-logo","logo":{"id":"/logos/social/github.svg","src":"/logos/social/github.svg","alt":""},"wordmark":false,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"resources","label_en":"Documentation","label_th":"เอกสารการใช้งาน","detail_en":"Guides and API docs","detail_th":"คู่มือและเอกสาร API","url":"https://www.teenueng.com/docs","icon":"file-text","wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true}]}', datetime('now'), 'seed');

INSERT INTO ec_linktree (id, slug, status, created_at, updated_at, published_at, version, live_revision_id, locale, translation_group, title, handle, bio_en, bio_th, email, location_en, location_th, links) VALUES (
  '01M95T9MXMMRFV0C933AKN9BMV', 'links', 'published', datetime('now'), datetime('now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'), 1, '01M95T9MXMBYV90N9F2EA78W3H', 'en', '01M95T9MXMMRFV0C933AKN9BMV', 'Teenueng Studio', 'teenueng.com', 'Independent software studio in Thailand. Calm, useful tools for content creators and marketers.', 'สตูดิโอซอฟต์แวร์อิสระจากกรุงเทพฯ เราสร้างเครื่องมือที่เรียบง่ายและใช้งานจริงสำหรับครีเอเตอร์และนักการตลาดคอนเทนต์', 'info@teenueng.com', 'Bangkok, Thailand', 'กรุงเทพฯ ประเทศไทย', '[{"group":"connect","label_en":"Start a project","label_th":"เริ่มโปรเจกต์","detail_en":"info@teenueng.com","detail_th":"info@teenueng.com","url":"mailto:info@teenueng.com","icon":"envelope","wordmark":false,"invert_on_dark":false,"primary":true,"enabled":true},{"group":"connect","label_en":"See our work","label_th":"ดูผลงานของเรา","detail_en":"Products and selected projects","detail_th":"สินค้าและโปรเจกต์ที่เลือกสรร","url":"https://www.teenueng.com/#work","icon":"globe","wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true},{"group":"products","label_en":"HUUK","label_th":"HUUK","detail_en":"Content planning & social studio","detail_th":"วางแผนคอนเทนต์และสตูดิโอโซเชียล","url":"https://huuk.teenueng.com","icon":"sparkle","logo":{"id":"/logos/huuk.svg","src":"/logos/huuk.svg","alt":""},"wordmark":true,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"products","label_en":"PUGU","label_th":"PUGU","detail_en":"Private AI secretary","detail_th":"เลขาส่วนตัว AI","url":"https://pugu.teenueng.com","icon":"sparkle","logo":{"id":"/logos/pugu.svg","src":"/logos/pugu.svg","alt":""},"wordmark":true,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"products","label_en":"RUUM","label_th":"RUUM","detail_en":"Discover art exhibitions worldwide","detail_th":"ค้นพบนิทรรศการศิลปะทั่วโลก","url":"https://ruum.teenueng.com","icon":"sparkle","logo":{"id":"/logos/ruum.svg","src":"/logos/ruum.svg","alt":""},"wordmark":true,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"social","label_en":"LinkedIn","label_th":"LinkedIn","detail_en":"Phuwadon Thontra · Founder","detail_th":"ผู้ก่อตั้ง Teenueng Studio","url":"https://www.linkedin.com/in/phuwadon-thontra","icon":"linkedin-logo","logo":{"id":"/logos/social/linkedin.svg","src":"/logos/social/linkedin.svg","alt":""},"wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true},{"group":"social","label_en":"X","label_th":"X","detail_en":"TeeNuenG.com","detail_th":"TeeNuenG.com","url":"https://x.com/teenueng","icon":"x-logo","logo":{"id":"/logos/social/x.svg","src":"/logos/social/x.svg","alt":""},"wordmark":false,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"social","label_en":"Instagram","label_th":"Instagram","detail_en":"@teenuengstudio","detail_th":"@teenuengstudio","url":"https://www.instagram.com/teenuengstudio","icon":"instagram-logo","logo":{"id":"/logos/social/instagram.svg","src":"/logos/social/instagram.svg","alt":""},"wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true},{"group":"social","label_en":"Facebook","label_th":"Facebook","detail_en":"@teenuengstudio","detail_th":"@teenuengstudio","url":"https://www.facebook.com/teenuengstudio","icon":"facebook-logo","logo":{"id":"/logos/social/facebook.svg","src":"/logos/social/facebook.svg","alt":""},"wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true},{"group":"social","label_en":"GitHub","label_th":"GitHub","detail_en":"Open-source work","detail_th":"ผลงานโอเพนซอร์ส","url":"https://github.com/Teenueng-Studio","icon":"github-logo","logo":{"id":"/logos/social/github.svg","src":"/logos/social/github.svg","alt":""},"wordmark":false,"invert_on_dark":true,"primary":false,"enabled":true},{"group":"resources","label_en":"Documentation","label_th":"เอกสารการใช้งาน","detail_en":"Guides and API docs","detail_th":"คู่มือและเอกสาร API","url":"https://www.teenueng.com/docs","icon":"file-text","wordmark":false,"invert_on_dark":false,"primary":false,"enabled":true}]'
);

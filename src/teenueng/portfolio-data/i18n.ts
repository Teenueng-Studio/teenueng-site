export type Lang = "en" | "th";

type Entry = Record<Lang, string>;

export const dict: Record<string, Entry> = {
  "a11y.skip": { en: "Skip to contact", th: "ข้ามไปที่ติดต่อ" },
  "header.cta": { en: "Get in touch", th: "ติดต่อเรา" },

  "hero.title": {
    en: "Software for content<br />creators and marketers.",
    th: "ซอฟต์แวร์สำหรับ<br />ครีเอเตอร์และนักการตลาดคอนเทนต์",
  },
  "hero.lede": {
    en: "Teenueng is an independent software studio in Thailand. We build calm, useful tools for people who create and market content: planning, publishing, and everything around it. Quiet interfaces, honest engineering, data that stays yours.",
    th: "Teenueng คือสตูดิโอซอฟต์แวร์อิสระในประเทศไทย เราสร้างเครื่องมือที่เรียบง่ายและใช้งานได้จริงสำหรับคนที่สร้างและทำการตลาดคอนเทนต์: วางแผน เผยแพร่ และทุกอย่างที่เกี่ยวข้อง อินเทอร์เฟซที่สงบ การพัฒนาที่จริงใจ และข้อมูลที่เป็นของคุณ",
  },
  "cta.contact": { en: "Start a conversation", th: "เริ่มคุยกับเรา" },
  "cta.work": { en: "See what we build", th: "ดูสิ่งที่เราสร้าง" },
  "hero.note": { en: "The studio, at work.", th: "สตูดิโอของเรา กำลังทำงาน" },

  "work.title": { en: "What we build", th: "สิ่งที่เราสร้าง" },
  "product.0.meta": { en: "Productivity · Second brain · AI", th: "เครื่องมือทำงาน · สมองที่สอง · AI" },
  "product.0.desc": {
    en: "A private AI secretary that turns daily life into an RPG quest board: a structured database, a block-based editor, and an assistant that keeps your data entirely your own.",
    th: "เลขาส่วนตัว AI ที่เปลี่ยนชีวิตประจำวันให้เป็นกระดานเควสต์สไตล์ RPG: ฐานข้อมูลแบบมีโครงสร้าง เอดิเตอร์แบบบล็อก และผู้ช่วยที่เก็บข้อมูลของคุณไว้เป็นของคุณเองทั้งหมด",
  },
  "product.1.meta": { en: "Productivity · Content planning", th: "เครื่องมือทำงาน · วางแผนคอนเทนต์" },
  "product.1.desc": {
    en: "A bilingual content planner for Thai and English teams, rebuilt from a spreadsheet people already trusted: plan, review, measure, and budget in one place.",
    th: "เครื่องมือวางแผนคอนเทนต์สองภาษาไทยและอังกฤษ สร้างใหม่จากสเปรดชีตที่ทีมเชื่อถืออยู่แล้ว: วางแผน รีวิว วัดผล และคุมงบในที่เดียว",
  },
  "product.2.meta": { en: "Workshops · Craft", th: "เวิร์กช็อป · งานคราฟต์" },
  "product.2.desc": {
    en: "A small-group art workshop platform: browse the programme, book a place, and keep every booking in one calm place, with a light publishing CMS behind it.",
    th: "แพลตฟอร์มเวิร์กช็อปศิลปะแบบกลุ่มเล็ก: เลือกคอร์ส จองที่นั่ง และจัดการการจองในที่เดียว พร้อมระบบ CMS เบา ๆ ที่ทำงานอยู่เบื้องหลัง",
  },

  "product.0.feature.0": { en: "Private AI secretary", th: "เลขา AI ส่วนตัว" },
  "product.0.feature.1": { en: "RPG quest boards", th: "กระดานเควสต์ RPG" },
  "product.0.feature.2": { en: "Block-based editor", th: "เอดิเตอร์แบบบล็อก" },
  "product.0.feature.3": { en: "Webhooks & REST API", th: "Webhook และ REST API" },
  "product.1.feature.0": { en: "Monthly content planner", th: "วางแผนคอนเทนต์รายเดือน" },
  "product.1.feature.1": { en: "Smart calendar", th: "ปฏิทินอัตโนมัติ" },
  "product.1.feature.2": { en: "Feed review & approvals", th: "รีวิวฟีดและอนุมัติ" },
  "product.1.feature.3": { en: "Performance & budget", th: "วัดผลและงบประมาณ" },
  "product.2.feature.0": { en: "Small-group art workshops", th: "เวิร์กช็อปศิลปะแบบกลุ่มเล็ก" },
  "product.2.feature.1": { en: "Bilingual EN / TH", th: "สองภาษา EN / TH" },
  "product.2.feature.2": { en: "Publishing CMS", th: "ระบบ CMS สำหรับเผยแพร่" },
  "product.2.feature.3": { en: "Workshop galleries", th: "แกลเลอรีเวิร์กช็อป" },

  "principles.title": { en: "Why Teenueng", th: "ทำไมต้อง Teenueng" },
  "principle.0.title": { en: "Born from real content work", th: "เกิดจากงานคอนเทนต์จริง" },
  "principle.0.body": {
    en: "Every product starts from how creators and marketers actually work: calendars, drafts, approvals, feeds, and budgets. We build the version they deserved.",
    th: "ทุกผลิตภัณฑ์เริ่มจากวิธีที่ครีเอเตอร์และนักการตลาดทำงานจริง ๆ: ปฏิทิน แดรฟต์ การอนุมัติ ฟีด และงบประมาณ เราสร้างเวอร์ชันที่พวกเขาควรได้",
  },
  "principle.1.title": { en: "Small surface, whole job", th: "พื้นที่น้อย แต่งานครบ" },
  "principle.1.body": {
    en: "Calm interfaces with sharp edges. We design the least software that does the entire job (plan, publish, measure), then stop.",
    th: "อินเทอร์เฟซที่สงบแต่คมชัด เราออกแบบซอฟต์แวร์ที่น้อยที่สุดแต่ทำงานได้ครบ (วางแผน เผยแพร่ วัดผล) แล้วหยุด",
  },
  "principle.2.title": { en: "Own it, keep it fast", th: "เป็นเจ้าของ และเร็วเสมอ" },
  "principle.2.body": {
    en: "Self-hostable stacks, honest engineering, and data that belongs to you, never rented from someone else.",
    th: "สแตกที่ self-host ได้ วิศวกรรมที่จริงใจ และข้อมูลที่เป็นของคุณ ไม่เช่าจากใคร",
  },

  "capabilities.title": { en: "Capabilities", th: "ความสามารถ" },
  "capability.0": { en: "Product design & design systems", th: "ออกแบบผลิตภัณฑ์และดีไซน์ซิสเต็ม" },
  "capability.1": { en: "Web engineering & front-end", th: "วิศวกรรมเว็บและฟรอนต์เอนด์" },
  "capability.2": { en: "APIs, data & backend", th: "API ข้อมูล และแบ็กเอนด์" },
  "capability.3": {
    en: "Self-hosting, deployment & operations",
    th: "Self-hosting, การดีพลอย และปฏิบัติการ",
  },

  "team.title": { en: "Duo", th: "ดูโอ" },
  "member.0.role": {
    en: "Founder · Full-Stack Developer · Product Producer",
    th: "ผู้ก่อตั้ง · นักพัฒนา Full-Stack · โปรดิวเซอร์ผลิตภัณฑ์",
  },
  "member.0.bio": {
    en: "Founder, full-stack developer, and product producer. Sets the direction and builds every product end to end.",
    th: "ผู้ก่อตั้ง นักพัฒนา Full-Stack และโปรดิวเซอร์ผลิตภัณฑ์ กำหนดทิศทางและสร้างทุกผลิตภัณฑ์ตั้งแต่ต้นจนจบ",
  },
  "member.1.role": {
    en: "CEO · CFO · CMO · COO · CIO · CTO",
    th: "CEO · CFO · CMO · COO · CIO · CTO",
  },
  "member.1.bio": {
    en: "Runs the business side: strategy, finance, marketing, operations, and technology.",
    th: "ดูแลด้านธุรกิจทั้งหมด: กลยุทธ์ การเงิน การตลาด ปฏิบัติการ และเทคโนโลยี",
  },

  "contact.eyebrow": { en: "Contact", th: "ติดต่อ" },
  "contact.title": { en: "Let's build something useful.", th: "มาสร้างสิ่งที่มีประโยชน์กันเถอะ" },
  "contact.lede": {
    en: "Partnerships, product work, or just a good idea. We read everything.",
    th: "พาร์ตเนอร์ชิป งานโปรดักต์ หรือแค่ไอเดียดี ๆ เราอ่านทุกข้อความ",
  },

  "footer.copyright": {
    en: "© {year} Teenueng. All rights reserved.",
    th: "© {year} Teenueng สงวนลิขสิทธิ์",
  },

  "components.eyebrow": { en: "Design system", th: "ดีไซน์ซิสเต็ม" },
  "components.title": { en: "Components", th: "คอมโพเนนต์" },
  "components.lede": {
    en: "Every primitive below is the shared company kit — the same Vue files HUUK and PUGU render in production. Fully interactive.",
    th: "ทุกชิ้นด้านล่างคือ Kit กลางของบริษัท — ไฟล์ Vue ชุดเดียวกับที่ HUUK และ PUGU ใช้ในโปรดักชัน ทุกชิ้นกดเล่นได้จริง",
  },

  "page.back": { en: "Back to home", th: "กลับหน้าแรก" },
  "page.open": { en: "Open page →", th: "เปิดหน้า →" },
  "page.features": { en: "Features", th: "ฟีเจอร์" },
};

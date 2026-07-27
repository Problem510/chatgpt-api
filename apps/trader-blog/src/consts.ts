/**
 * แก้ไขข้อมูลทั้งหมดของเว็บได้ที่ไฟล์นี้ไฟล์เดียว
 * ไม่ต้องไปแก้ในไฟล์อื่นเลย
 */

export const SITE = {
  /** ชื่อเว็บ / ชื่อแบรนด์ของคุณ */
  name: 'บันทึกของเทรดเดอร์',
  /** ชื่อคุณ (ใช้ในลายเซ็น ท้ายบทความ และ metadata) */
  author: '[ชื่อเล่นของคุณ]',
  /** ประโยคเดียวที่บอกว่าเว็บนี้คืออะไร */
  tagline: 'มาเรียนรู้การเทรดไปพร้อมกัน ไม่ใช่ห้องเรียน แต่เป็นที่ที่เราแชร์กัน',
  /** คำอธิบายสำหรับ SEO (150–160 ตัวอักษรกำลังดี) */
  description:
    'บล็อกของคนที่ยังไม่กล้าเรียกตัวเองว่าสำเร็จ บันทึกทุกไม้ที่เทรดจริงทั้งได้และเจ๊ง ไม่เปิดคอร์ส ไม่ชี้เป้าหุ้น ชวนทุกคนมาแชร์ประสบการณ์และเตือนความเสี่ยงให้กัน',
  /** โดเมนจริงของคุณ — แก้ตรงนี้ก่อน deploy เพื่อให้ sitemap/OG ถูกต้อง */
  url: 'https://example.com',
  /** ภาษาและโลแคล */
  lang: 'th',
  locale: 'th_TH',
} as const;

/** ลิงก์โซเชียล — ลบบรรทัดที่ยังไม่มีออกได้เลย */
export const SOCIALS = [
  { label: 'Facebook', href: 'https://facebook.com/' },
  { label: 'X (Twitter)', href: 'https://x.com/' },
  { label: 'YouTube', href: 'https://youtube.com/' },
  { label: 'อีเมล', href: 'mailto:hello@example.com' },
] as const;

/** เมนูหลักด้านบน */
export const NAV = [
  { label: 'หน้าแรก', href: '/' },
  { label: 'บันทึก', href: '/blog/' },
  { label: 'เบื้องหลังพอร์ต', href: '/gallery/' },
  { label: 'เกี่ยวกับฉัน', href: '/about/' },
  { label: 'ร่วมชุมชน', href: '/contact/' },
] as const;

/**
 * หมวดหมู่บทความ
 * `slug` ใช้เป็น URL (ต้องเป็นภาษาอังกฤษ) — `label` คือชื่อที่คนเห็น
 * ค่า slug ต้องตรงกับ frontmatter `category:` ในไฟล์ Markdown
 */
export const CATEGORIES = [
  {
    slug: 'beginner',
    label: 'มือใหม่หัดเทรด',
    blurb: 'สิ่งที่ผมอยากรู้ตั้งแต่วันแรกที่เปิดพอร์ต',
  },
  {
    slug: 'psychology',
    label: 'จิตวิทยาการลงทุน',
    blurb: 'เรื่องใจ ความกลัว ความโลภ และการทนเห็นเงินหายไปต่อหน้า',
  },
  {
    slug: 'technical',
    label: 'กลยุทธ์ Technical',
    blurb: 'เครื่องมือที่ผมใช้จริง ไม่ใช่ที่อ่านมาแล้วไม่เคยลอง',
  },
  {
    slug: 'journal',
    label: 'บันทึกการเทรด',
    blurb: 'เปิดพอร์ตให้ดูทีละไม้ ทั้งที่ได้และที่เจ๊ง',
  },
  {
    slug: 'risk',
    label: 'ไปต่อหรือหยุด',
    blurb: 'จุดเสี่ยงที่ควรถอย และสัญญาณที่บอกว่ายังไปได้',
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const DISCLAIMER =
  'การลงทุนมีความเสี่ยง เนื้อหาในบล็อกนี้เป็นบันทึกและความคิดเห็นส่วนตัว ไม่ใช่คำแนะนำการลงทุน ผู้อ่านควรศึกษาข้อมูลและตัดสินใจด้วยตนเองเสมอ';

export function categoryOf(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

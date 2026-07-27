import { toString } from 'mdast-util-to-string';

/**
 * ประมาณเวลาอ่าน
 *
 * ภาษาไทยไม่เว้นวรรคระหว่างคำ นับ "จำนวนคำ" แบบภาษาอังกฤษจึงใช้ไม่ได้
 * เลยนับเป็นตัวอักษรแทน โดยใช้ ~500 ตัวอักษร/นาที เป็นค่าประมาณ
 */
const CHARS_PER_MINUTE = 500;

export function remarkReadingTime() {
  return function (tree, file) {
    const text = toString(tree).replace(/\s+/g, '');
    file.data.astro.frontmatter.minutesRead = Math.max(
      1,
      Math.round(text.length / CHARS_PER_MINUTE),
    );
  };
}

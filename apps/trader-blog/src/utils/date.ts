const formatter = new Intl.DateTimeFormat('th-TH', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Bangkok',
});

/** 15 มี.ค. 2569 */
export function formatThaiDate(date: Date): string {
  return formatter.format(date);
}

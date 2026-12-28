// Screenless Learning booklets that exist in public/screenless, oldest first.
// After running `node scripts/generate-screenless.mjs` for a new month, add that month here.
// The page shows the newest month that has started, so a booklet can be added early
// and it switches on by itself on the 1st of its month.
export const SCREENLESS_MONTHS = [
  { file: 'October2026', label: 'October 2026', year: 2026, month: 10 },
  { file: 'November2026', label: 'November 2026', year: 2026, month: 11 },
  { file: 'December2026', label: 'December 2026', year: 2026, month: 12 },
  { file: 'January2027', label: 'January 2027', year: 2027, month: 1 },
  { file: 'February2027', label: 'February 2027', year: 2027, month: 2 },
  { file: 'March2027', label: 'March 2027', year: 2027, month: 3 },
];

export const SCREENLESS_CLASSES = ['6', '7', '8', '9', '10'];

const monthKey = (year, month) => year * 12 + month;

// Newest booklet whose month has started. Falls back to the oldest one listed.
export function currentScreenlessMonth(now = new Date()) {
  const today = monthKey(now.getFullYear(), now.getMonth() + 1);
  let current = SCREENLESS_MONTHS[0];
  for (const m of SCREENLESS_MONTHS) {
    if (monthKey(m.year, m.month) <= today) current = m;
  }
  return current;
}

export function screenlessPdfUrl(cls, month = currentScreenlessMonth()) {
  return `/screenless/VedicMind_Screenless_Class${cls}_${month.file}.pdf`;
}

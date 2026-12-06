// Reasoning & Aptitude — Level 4 (Competitive Mastery) Question Bank
// 10 chapters × 20 questions = 200 questions, fully bilingual (English + Hindi).
// Each chapter runs as 2 lessons of 10 (easier half, harder half).
// Unlocked once the user passes ALL Level 3 chapters (≥ 60% each).

import { RA4_SC, RA4_PZ, RA4_SY, RA4_CR } from './ra4Logic.js';
import { RA4_PC, RA4_PR, RA4_ME, RA4_AL } from './ra4Maths.js';
import { RA4_DI, RA4_CP } from './ra4Data.js';

export const RA_LEVEL4_QUESTIONS = [
  ...RA4_SC,
  ...RA4_PZ,
  ...RA4_PC,
  ...RA4_PR,
  ...RA4_DI,
  ...RA4_SY,
  ...RA4_CR,
  ...RA4_ME,
  ...RA4_AL,
  ...RA4_CP,
];

export function getLevel4QuestionsByChapter(chapterId) {
  const arr = RA_LEVEL4_QUESTIONS.filter((q) => q.chapter === chapterId);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

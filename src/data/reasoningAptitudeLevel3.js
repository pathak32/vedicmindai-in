// Reasoning & Aptitude — Level 3 (Real Depth) Question Bank
// 10 chapters × 20 questions = 200 questions, fully bilingual (English + Hindi).
// Each chapter runs as 2 lessons of 10 (easier half, harder half).
// Unlocked once the user passes ALL Level 2 chapters (≥ 60% each).

import { RA3_CH1_TO_3 } from './ra3Chapters1to3.js';
import { RA3_CH4_TO_5 } from './ra3Chapters4to5.js';
import { RA3_LOGIC } from './ra3Logic.js';
import { RA3_CH8_TO_9 } from './ra3Chapters8to9.js';

export const RA_LEVEL3_QUESTIONS = [
  ...RA3_CH1_TO_3,
  ...RA3_CH4_TO_5,
  ...RA3_LOGIC,
  ...RA3_CH8_TO_9,
];

export function getLevel3QuestionsByChapter(chapterId) {
  const arr = RA_LEVEL3_QUESTIONS.filter((q) => q.chapter === chapterId);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

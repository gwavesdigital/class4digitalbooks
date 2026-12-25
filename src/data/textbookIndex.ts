import type {TextbookLesson} from '../types/textbook';
import {teC4L06Tb} from './telugu/lesson06.tb';
import {teC4L07Tb} from './telugu/lesson07.tb';

/**
 * Central registry linking each Class 4 Workbook lesson ID to its paired
 * interactive Textbook module (`te-c4-l06`, `te-c4-l07`, ...).
 */
export const TEXTBOOK_LESSONS: Record<string, TextbookLesson> = {
  [teC4L06Tb.id]: teC4L06Tb,
  [teC4L07Tb.id]: teC4L07Tb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}

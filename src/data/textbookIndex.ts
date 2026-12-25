import type {TextbookLesson} from '../types/textbook';
import {teC4L06Tb} from './telugu/lesson06.tb';
import {teC4L07Tb} from './telugu/lesson07.tb';
import {teC4L08Tb} from './telugu/lesson08.tb';
import {teC4L09Tb} from './telugu/lesson09.tb';
import {enC4U05Tb} from './english/unit05.tb';
import {enC4U06Tb} from './english/unit06.tb';
import {enC4U07Tb} from './english/unit07.tb';
import {enC4U08Tb} from './english/unit08.tb';

/**
 * Central registry linking each Class 4 Workbook lesson ID to its paired
 * interactive Textbook module (`te-c4-l06`–`te-c4-l09`, `en-c4-u05`–`en-c4-u08`, ...).
 */
export const TEXTBOOK_LESSONS: Record<string, TextbookLesson> = {
  [teC4L06Tb.id]: teC4L06Tb,
  [teC4L07Tb.id]: teC4L07Tb,
  [teC4L08Tb.id]: teC4L08Tb,
  [teC4L09Tb.id]: teC4L09Tb,
  [enC4U05Tb.id]: enC4U05Tb,
  [enC4U06Tb.id]: enC4U06Tb,
  [enC4U07Tb.id]: enC4U07Tb,
  [enC4U08Tb.id]: enC4U08Tb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}

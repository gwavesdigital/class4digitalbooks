export type SubjectId = 'telugu' | 'english' | 'maths' | 'evs';

export type SelfCheckLevel = 'stream' | 'mountain' | 'sky';

export type AppLang = 'te-IN' | 'en-IN';

export interface SortBucket {
  id: string;
  label: string;
  hint?: string;
  color?: string;
}

export interface SortItem {
  id: string;
  label: string;
  bucketId: string;
  emoji?: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
  leftEmoji?: string;
  rightEmoji?: string;
  speakText?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  emoji?: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface WordBranch {
  prefix: string;
  suffixes: string[];
  results: string[];
}

export interface TraceItem {
  text: string;
  hint?: string;
}

export interface MazeCell {
  label: string;
  isValid: boolean;
}

export interface ShopItem {
  name: string;
  price: number;
  emoji: string;
}

export interface ShopQuestion {
  prompt: string;
  items: string[];
  answer: number;
}

export interface PatternQuestion {
  id: string;
  prompt: string;
  sequence: string[];
  options: string[];
  correctIndex: number;
}

export interface WordSearchSpec {
  prompt: string;
  grid: string[][];
  words: string[];
}

export interface ReadingPassage {
  title: string;
  lines: string[];
  image?: string;
  questions: QuizQuestion[];
}

export interface NumberBondRow {
  total: number;
  a?: number;
  b?: number;
}

export interface NumberStripTask {
  start: number;
  delta: number; // positive for +, negative for -
  prompt: string;
}

export type ActivityBlock =
  | {
      type: 'info-cards';
      title: string;
      subtitle?: string;
      image?: string;
      cards: {title: string; subtitle?: string; emoji?: string; speak?: string}[];
    }
  | {
      type: 'color-trace';
      title: string;
      instruction: string;
      image?: string;
      dotWords?: string[];
    }
  | {
      type: 'sort';
      title: string;
      instruction: string;
      buckets: SortBucket[];
      items: SortItem[];
    }
  | {
      type: 'match';
      title: string;
      instruction: string;
      pairs: MatchPair[];
    }
  | {
      type: 'pair-grids';
      title: string;
      instruction: string;
      gridA: string[];
      gridB: string[];
    }
  | {
      type: 'maze';
      title: string;
      instruction: string;
      startLabel: string;
      endLabel: string;
      endEmoji?: string;
      targetRule: string;
      steps: {row: MazeCell[]}[];
    }
  | {
      type: 'word-builder';
      title: string;
      instruction: string;
      branches: WordBranch[];
      unscramble?: {scrambled: string; answer: string}[];
    }
  | {
      type: 'reading';
      title: string;
      passage: ReadingPassage;
    }
  | {
      type: 'quiz';
      title: string;
      instruction?: string;
      questions: QuizQuestion[];
    }
  | {
      type: 'word-search';
      title: string;
      spec: WordSearchSpec;
    }
  | {
      type: 'trace';
      title: string;
      instruction: string;
      words: TraceItem[];
    }
  | {
      type: 'number-bonds';
      title: string;
      instruction: string;
      rows: NumberBondRow[];
    }
  | {
      type: 'number-strip';
      title: string;
      instruction: string;
      max?: number;
      tasks: NumberStripTask[];
    }
  | {
      type: 'ten-frame';
      title: string;
      instruction: string;
      items: {number: number; word: string; wordTe?: string; emoji: string}[];
    }
  | {
      type: 'shop';
      title: string;
      instruction: string;
      image?: string;
      catalog: ShopItem[];
      questions: ShopQuestion[];
    }
  | {
      type: 'patterns';
      title: string;
      instruction: string;
      items: PatternQuestion[];
    };

export interface LessonStep {
  id: string;
  label: string;
  emoji: string;
  block: ActivityBlock;
}

export interface UnitLesson {
  id: string;
  subject: SubjectId;
  number: string;
  title: string;
  subtitle: string;
  month: string;
  pages: string;
  focusBadge: string;
  accent?: string;
  lang: AppLang;
  steps: LessonStep[];
}

export interface MisconceptionPoster {
  id: string;
  subject: SubjectId;
  subjectLabel: string;
  question: string;
  options: {label: string; text: string; pct: number; isCorrect?: boolean}[];
  mistakeSummary: string;
  explanation: string;
  correctionTips: string[];
  visualHint?: string;
}

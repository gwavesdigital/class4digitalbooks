import type {AppLang, SubjectId} from './curriculum';

export interface TbQuizQuestion {
  id: string;
  prompt: string;
  image?: string;
  options: {label: string; image?: string}[];
  correctIndex: number;
}

export interface TbBlendTask {
  question: string;
  indices?: number[];
  answer: string;
}

export interface TbPictureWord {
  word: string;
  image: string;
  highlight?: string[];
  syllables?: string[];
}

export type TextbookCard =
  | {
      type: 'rhyme';
      title: string;
      focusLetters: string[];
      outcomes: string[];
      lines: string[];
      image: string;
      imageCaption?: string;
    }
  | {
      type: 'listen-story';
      title: string;
      prompts: string[];
      image: string;
      imageAlt: string;
      story?: string[];
      questions?: TbQuizQuestion[];
    }
  | {
      type: 'read-circle';
      title: string;
      instruction: string;
      targetWords: string[];
      sentences: {text: string; image: string; alt: string}[];
    }
  | {
      type: 'letter-grid';
      title: string;
      breakdownTitle: string;
      breakdowns: {word: string; syllables: string[]; image: string}[];
      gridTitle: string;
      gridLetters: string[];
      tasks: TbBlendTask[];
    }
  | {
      type: 'picture-words';
      title: string;
      instruction: string;
      targetLetters: string[];
      items: TbPictureWord[];
    }
  | {
      type: 'word-bank';
      title: string;
      instruction: string;
      targetLetters: string[];
      columns: string[][];
      bottomSentences?: string[];
    }
  | {
      type: 'write-create';
      title: string;
      writeInstruction: string;
      letters: string[];
      creativityTitle: string;
      creativityInstruction: string;
      colorRefImage: string;
      outlineImage: string;
      tongueTwisterTitle?: string;
      tongueTwister?: string[];
      knowTitle?: string;
      knowText?: string;
    }
  | {
      type: 'tb-check';
      title: string;
      subtitle: string;
      items: (
        | {
            kind: 'mcq';
            id: string;
            number: number;
            prompt: string;
            image?: string;
            options: {label: string; image?: string}[];
            correctIndex: number;
          }
        | {
            kind: 'grid-build';
            id: string;
            number: number;
            prompt: string;
            letters: string[];
            hintAnswers: string[];
          }
        | {
            kind: 'picture-pair';
            id: string;
            number: number;
            prompt: string;
            pairs: {image: string; answer: string}[];
          }
        | {
            kind: 'reveal-answer';
            id: string;
            number: number;
            prompt: string;
            answer: string;
          }
      )[];
    }
  | {
      type: 'domain-map';
      title: string;
      rows: {domain: string; activity: string}[];
    }
  | {
      type: 'continued';
      nextPartLabel: string;
      pendingPages: string;
      note: string;
    };

export interface TextbookStep {
  id: string;
  label: string;
  emoji: string;
  card: TextbookCard;
}

export interface TextbookLesson {
  id: string;
  subject: SubjectId;
  number: string;
  title: string;
  subtitle: string;
  pages: string;
  focusBadge: string;
  lang: AppLang;
  partStatus: 'complete' | 'partial';
  continuedInPart?: string;
  steps: TextbookStep[];
}

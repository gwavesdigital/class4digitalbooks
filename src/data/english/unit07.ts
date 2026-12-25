import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Unit 7: Birbal Caught the Thief (Part 1)
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const unit07: UnitLesson = {
  id: 'en-c4-u07',
  subject: 'english',
  number: 'Unit 7',
  title: 'Birbal Caught the Thief',
  subtitle: 'Wisdom & wit · TB Part 1 (pp. 75–80)',
  month: 'Dec–Jan',
  pages: '75–80',
  focusBadge: 'Word Web · ABC Order',
  lang: 'en-IN',
  steps: [
    {
      id: 'match-glossary',
      label: 'Glossary',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Match Words with Meanings',
        instruction: 'Match each word from ‘Birbal Caught the Thief’ with its meaning.',
        pairs: [
          {id: 'g1', left: 'merchant', right: 'a person who buys and sells goods'},
          {id: 'g2', left: 'precious', right: 'something of great value'},
          {id: 'g3', left: 'denied', right: 'refused to agree'},
          {id: 'g4', left: 'narrated', right: 'told / described'},
          {id: 'g5', left: 'stolen', right: 'taken away secretly'},
          {id: 'g6', left: 'trick', right: 'an act of cleverness'},
        ],
      },
    },
    {
      id: 'quiz-u07',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Birbal Caught the Thief — Part 1 Quiz',
        questions: [
          {
            id: 'q1',
            prompt: 'Birbal gave _________ to all the servants.',
            options: ['sticks of unequal length', 'sticks of equal length', 'golden rings', 'silver coins'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'How did the thief give himself away?',
            options: ['He ran away', 'He cut his stick shorter by two inches', 'He hid the stick', 'He dropped a diamond'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'Which word comes FIRST in alphabetical order?',
            options: ['diamond', 'equal', 'catch', 'help'],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: 'What does ‘precious’ mean?',
            options: ['cheap', 'highly valuable', 'broken', 'ordinary'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

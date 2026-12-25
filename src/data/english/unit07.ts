import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Unit 7: Birbal Caught the Thief (COMPLETE)
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const unit07: UnitLesson = {
  id: 'en-c4-u07',
  subject: 'english',
  number: 'Unit 7',
  title: 'Birbal Caught the Thief',
  subtitle: 'Wisdom & wit · TB Complete (pp. 75–87)',
  month: 'Dec–Jan',
  pages: '75–87',
  focusBadge: 'Past Continuous · Apostrophe',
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
      id: 'sort-apostrophe',
      label: 'Apostrophe',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'Possession vs Contraction',
        instruction: 'Sort each word into Possession (belongs to someone) or Contraction (shortened form).',
        buckets: [
          {id: 'poss', label: 'Possession', color: '#1b7a45'},
          {id: 'cont', label: 'Contraction', color: '#2466a8'},
        ],
        items: [
          {id: 'a1', label: 'Kamala’s pen', bucketId: 'poss', emoji: '🖊️'},
          {id: 'a2', label: 'doctor’s room', bucketId: 'poss', emoji: '🏥'},
          {id: 'a3', label: 'merchant’s house', bucketId: 'poss', emoji: '🏠'},
          {id: 'a4', label: 'isn’t', bucketId: 'cont', emoji: '✂️'},
          {id: 'a5', label: 'won’t', bucketId: 'cont', emoji: '✂️'},
          {id: 'a6', label: 'couldn’t', bucketId: 'cont', emoji: '✂️'},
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
          {
            id: 'q5',
            prompt: 'The children _________ playing in the playground yesterday.',
            options: ['was', 'were', 'am', 'is'],
            correctIndex: 1,
          },
          {
            id: 'q6',
            prompt: 'Where did the crow keep its new food after Chirpy’s advice?',
            options: ['In the dry pond', 'Under the sand', 'In a hollow tree', 'In a pot'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};

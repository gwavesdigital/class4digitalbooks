import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Unit 5: The Magic Fish (COMPLETE)
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const unit05: UnitLesson = {
  id: 'en-c4-u05',
  subject: 'english',
  number: 'Unit 5',
  title: 'The Magic Fish',
  subtitle: 'Greed brings grief · TB Complete (pp. 47–61)',
  month: 'November',
  pages: '47–61',
  focusBadge: 'Past Tense · -ing Form',
  lang: 'en-IN',
  steps: [
    {
      id: 'match-glossary',
      label: 'Glossary',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Match Words with Meanings',
        instruction: 'Tap each word on the left and its correct meaning on the right.',
        pairs: [
          {id: 'g1', left: 'strange', right: 'unusual'},
          {id: 'g2', left: 'grant', right: 'to fulfill a wish formally'},
          {id: 'g3', left: 'pop up', right: 'appear suddenly'},
          {id: 'g4', left: 'palace', right: 'a royal/official residence'},
          {id: 'g5', left: 'throne', right: 'a royal seat'},
          {id: 'g6', left: 'storm', right: 'violent weather with strong winds'},
        ],
      },
    },
    {
      id: 'sort-verbs',
      label: 'Past Verbs',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'Regular vs Irregular Past Tense Verbs',
        instruction: 'Sort verbs ending in -ed into Regular Verbs, and others into Irregular Verbs.',
        buckets: [
          {id: 'regular', label: 'Regular (-ed)', color: '#1b7a45'},
          {id: 'irregular', label: 'Irregular', color: '#2466a8'},
        ],
        items: [
          {id: 'v1', label: 'lived', bucketId: 'regular', emoji: '✅'},
          {id: 'v2', label: 'called', bucketId: 'regular', emoji: '✅'},
          {id: 'v3', label: 'happened', bucketId: 'regular', emoji: '✅'},
          {id: 'v4', label: 'caught', bucketId: 'irregular', emoji: '⚡'},
          {id: 'v5', label: 'wore', bucketId: 'irregular', emoji: '⚡'},
          {id: 'v6', label: 'took', bucketId: 'irregular', emoji: '⚡'},
        ],
      },
    },
    {
      id: 'quiz-u05',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'The Magic Fish — Practice Quiz',
        questions: [
          {
            id: 'q1',
            prompt: 'What is the opposite of ‘foolish’?',
            options: ['wise', 'kind', 'greedy', 'strange'],
            correctIndex: 0,
          },
          {
            id: 'q2',
            prompt: 'What was the first wish Abhiram asked the magic fish?',
            options: ['A palace', 'To be ruler of the sea', 'A big house with a huge garden', 'A boat'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: 'Which sentence is in Present Continuous Tense?',
            options: ['He caught a fish.', 'I am reading a book.', 'She wore a crown.', 'He lived in a hut.'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: 'Which sentence uses quotation marks correctly?',
            options: [
              'The fish said, "Go back home."',
              '"The fish said Go back home."',
              'The fish "said" Go back home.',
              'The fish said Go back home.',
            ],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: 'What is the moral of ‘The Magic Fish’?',
            options: ['Slow and steady wins.', 'Greed brings grief!', 'Unity is strength.', 'Work is worship.'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

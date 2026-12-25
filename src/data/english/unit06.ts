import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Unit 6: The Seed of Truth (COMPLETE)
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const unit06: UnitLesson = {
  id: 'en-c4-u06',
  subject: 'english',
  number: 'Unit 6',
  title: 'The Seed of Truth',
  subtitle: 'Honesty is the best policy · TB Complete (pp. 62–74)',
  month: 'December',
  pages: '62–74',
  focusBadge: 'Prefixes · Future Tense',
  lang: 'en-IN',
  steps: [
    {
      id: 'match-glossary',
      label: 'Glossary',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Match Words with Meanings',
        instruction: 'Match each word from ‘The Seed of Truth’ with its meaning.',
        pairs: [
          {id: 'g1', left: 'just', right: 'fair and impartial'},
          {id: 'g2', left: 'successor', right: 'an heir, a person who replaces another'},
          {id: 'g3', left: 'anxious', right: 'feeling nervous and uncertain'},
          {id: 'g4', left: 'sprout', right: 'grow from a seed'},
          {id: 'g5', left: 'amazement', right: 'a feeling of great surprise'},
          {id: 'g6', left: 'bow', right: 'a way of showing respect'},
        ],
      },
    },
    {
      id: 'sort-prefixes',
      label: 'Prefixes',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'Choose the Correct Prefix (un- · dis- · im- · in- · il-)',
        instruction: 'Place each base word into the correct prefix bucket to form its opposite.',
        buckets: [
          {id: 'un', label: 'un-', color: '#1b7a45'},
          {id: 'dis', label: 'dis-', color: '#2466a8'},
          {id: 'im', label: 'im-', color: '#b45309'},
          {id: 'in', label: 'in-', color: '#be123c'},
        ],
        items: [
          {id: 'p1', label: 'happy', bucketId: 'un', emoji: '😊'},
          {id: 'p2', label: 'kind', bucketId: 'un', emoji: '💛'},
          {id: 'p3', label: 'obey', bucketId: 'dis', emoji: '📜'},
          {id: 'p4', label: 'honest', bucketId: 'dis', emoji: '🤝'},
          {id: 'p5', label: 'polite', bucketId: 'im', emoji: '🙏'},
          {id: 'p6', label: 'possible', bucketId: 'im', emoji: '✨'},
          {id: 'p7', label: 'direct', bucketId: 'in', emoji: '➡️'},
          {id: 'p8', label: 'correct', bucketId: 'in', emoji: '✅'},
        ],
      },
    },
    {
      id: 'quiz-u06',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'The Seed of Truth — Part 1 Quiz',
        questions: [
          {
            id: 'q1',
            prompt: 'Who was the king of Gandhara?',
            options: ['Pingala', 'Vidyadhara', 'Abhiram', 'Akbar'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'Why did Pingala’s seed fail to grow?',
            options: ['He forgot to water it', 'He had no pot', 'It was a roasted seed', 'Birds ate it'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: 'What moral does ‘The Seed of Truth’ teach?',
            options: ['Greed brings grief', 'Honesty is the best policy', 'Haste makes waste', 'Look before you leap'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: 'Which sentence is in Simple Future Tense?',
            options: ['I went to Delhi.', 'I will go to Delhi next week.', 'I am going to Delhi.', 'I go to Delhi daily.'],
            correctIndex: 1,
          },
          {
            id: 'q5',
            prompt: 'According to ‘Tell the Truth’, truth will last and make you _______.',
            options: ['cry', 'smile', 'sleep', 'run'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

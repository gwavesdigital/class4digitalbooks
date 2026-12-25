import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 English — Unit 8: The Tree and the River (COMPLETE)
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const unit08: UnitLesson = {
  id: 'en-c4-u08',
  subject: 'english',
  number: 'Unit 8',
  title: 'The Tree and the River',
  subtitle: 'Protect nature · TB Complete (pp. 88–106)',
  month: 'February',
  pages: '88–106',
  focusBadge: 'Anagrams · Adverbs of Place',
  lang: 'en-IN',
  steps: [
    {
      id: 'match-anagrams',
      label: 'Anagrams',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'Match the Anagram Pairs!',
        instruction: 'Match each word with its anagram (same letters rearranged).',
        pairs: [
          {id: 'an1', left: 'earth', right: 'heart'},
          {id: 'an2', left: 'waste', right: 'sweat'},
          {id: 'an3', left: 'finder', right: 'friend'},
          {id: 'an4', left: 'swing', right: 'wings'},
          {id: 'an5', left: 'garden', right: 'danger'},
          {id: 'an6', left: 'arts', right: 'stars'},
        ],
      },
    },
    {
      id: 'sort-collocations',
      label: 'Collocations',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'Word Partners — Save vs Tell vs Say',
        instruction: 'Sort each phrase into its natural verb partner.',
        buckets: [
          {id: 'save', label: 'Save...', color: '#1b7a45'},
          {id: 'tell', label: 'Tell...', color: '#2466a8'},
          {id: 'say', label: 'Say...', color: '#b45309'},
        ],
        items: [
          {id: 'c1', label: 'electricity', bucketId: 'save', emoji: '💡'},
          {id: 'c2', label: 'energy', bucketId: 'save', emoji: '⚡'},
          {id: 'c3', label: 'the truth', bucketId: 'tell', emoji: '🤝'},
          {id: 'c4', label: 'a story', bucketId: 'tell', emoji: '📖'},
          {id: 'c5', label: 'thank you', bucketId: 'say', emoji: '🙏'},
          {id: 'c6', label: 'goodbye', bucketId: 'say', emoji: '👋'},
        ],
      },
    },
    {
      id: 'quiz-u08',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'The Tree and the River — Practice Quiz',
        questions: [
          {
            id: 'q1',
            prompt: 'A long period with no rain is called a _______.',
            options: ['Flood', 'Drought', 'Storm', 'Mercy'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'I can’t find my socks anywhere. The word ‘anywhere’ is an:',
            options: ['Adverb of Time', 'Adjective', 'Adverb of Place', 'Noun'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: 'Who took the letter seriously and planted trees by the river?',
            options: ['Forest Guards', 'Green Volunteers', 'Woodcutters', 'Shopkeepers'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: 'On which day did Z.P.H.S. P.G Peta do ‘Shramdaan’?',
            options: ['Monday', 'Tuesday', 'Friday', 'Saturday'],
            correctIndex: 3,
          },
          {
            id: 'q5',
            prompt: 'In ‘The Rainbow’ by Christina Rossetti, what builds a road from earth to sky?',
            options: ['A bridge', 'A bird', 'The clouds', 'The Rainbow'],
            correctIndex: 3,
          },
        ],
      },
    },
  ],
};

import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 తెలుగు — పాఠం 8: బారిష్టర్ పార్వతీశం (పూర్తి)
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const lesson08: UnitLesson = {
  id: 'te-c4-l08',
  subject: 'telugu',
  number: 'పాఠం 8',
  title: 'బారిష్టర్ పార్వతీశం',
  subtitle: 'హాస్యం · కథనం · TB పూర్తి (pp. 22–33)',
  month: 'జనవరి',
  pages: '22–33',
  focusBadge: 'సమాపక · అసమాపక క్రియలు',
  lang: 'te-IN',
  steps: [
    {
      id: 'match-meanings',
      label: 'అర్థాలు',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'పదాలు – అర్థాలు జతపరచండి',
        instruction: 'ఎడమవైపు ఉన్న పదానికి సరైన అర్థాన్ని జతపరచండి.',
        pairs: [
          {id: 'm1', left: 'కాపురస్థలం', right: 'నివాసం ఉండే చోటు'},
          {id: 'm2', left: 'హితోపదేశం', right: 'మేలుచేసే మాట చెప్పడం'},
          {id: 'm3', left: 'అంగవస్త్రం', right: 'తువ్వాలు'},
          {id: 'm4', left: 'ప్రాధేయపడితే', right: 'బతిమాలితే'},
          {id: 'm5', left: 'బంట్రోతు', right: 'సేవకుడు'},
          {id: 'm6', left: 'స్టీమరు', right: 'ఆవిరితో నడిచే పెద్ద నావ'},
        ],
      },
    },
    {
      id: 'sort-verbs',
      label: 'క్రియలు',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'సమాపక vs అసమాపక క్రియలు',
        instruction: 'వాక్యాన్ని పూర్తి చేసే క్రియలు ‘సమాపక’, పూర్తి చేయనివి ‘అసమాపక’ పెట్టెలో వేయండి.',
        buckets: [
          {id: 'samapaka', label: 'సమాపక క్రియ', color: '#1b7a45'},
          {id: 'asamapaka', label: 'అసమాపక క్రియ', color: '#2466a8'},
        ],
        items: [
          {id: 'v1', label: 'నాటారు', bucketId: 'samapaka', emoji: '✅'},
          {id: 'v2', label: 'వెళ్ళారు', bucketId: 'samapaka', emoji: '✅'},
          {id: 'v3', label: 'పాడింది', bucketId: 'samapaka', emoji: '✅'},
          {id: 'v4', label: 'నాటి...', bucketId: 'asamapaka', emoji: '⏳'},
          {id: 'v5', label: 'వెళ్ళి...', bucketId: 'asamapaka', emoji: '⏳'},
          {id: 'v6', label: 'పాడి...', bucketId: 'asamapaka', emoji: '⏳'},
        ],
      },
    },
    {
      id: 'quiz-l08',
      label: 'క్విజ్',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'బారిష్టర్ పార్వతీశం — సాధన క్విజ్',
        questions: [
          {
            id: 'q1',
            prompt: '‘బారిష్టర్ పార్వతీశం’ హాస్య నవల రాసినవారు ఎవరు?',
            options: ['గుర్రం జాషువా', 'మొక్కపాటి నరసింహశాస్త్రి', 'అడవి బాపిరాజు', 'బిరుదురాజు రామరాజు'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'రైలులో గొలుసు లాగినందుకు గార్డులు ఎంత జరిమానా అడిగారు?',
            options: ['పది రూపాయలు', 'యాభై రూపాయలు', 'వంద రూపాయలు', 'రెండు వందలు'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'భారతదేశంలో 1853లో మొదటి రైలు ఎక్కడ నుండి ఎక్కడి వరకు నడిచింది?',
            options: ['చెన్నై – బెంగళూరు', 'ముంబయి – థానే', 'ఢిల్లీ – ఆగ్రా', 'హైదరాబాద్ – వరంగల్'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: '‘ఏరువాకే పాట’ రాసిన తెలుగు జానపద పరిశోధకుడు ఎవరు?',
            options: ['బిరుదురాజు రామరాజు', 'త్రిపురనేని రామస్వామి', 'వేమన', 'బద్దెన'],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: '‘అరుణ వేదిక ఎక్కింది. ఉపన్యాసం ఇచ్చింది.’ — దీనిని అసమాపక క్రియతో ఎలా రాయాలి?',
            options: [
              'అరుణ వేదిక ఎక్కాక ఉపన్యాసం లేదు.',
              'అరుణ వేదిక ఎక్కి, ఉపన్యాసం ఇచ్చింది.',
              'అరుణ ఉపన్యాసం వేదికపై రాసింది.',
              'అరుణ వేదికను చూసి వెళ్ళింది.',
            ],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

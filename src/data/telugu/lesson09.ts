import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 తెలుగు — పాఠం 9: రాజు–కవి (పూర్తి)
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const lesson09: UnitLesson = {
  id: 'te-c4-l09',
  subject: 'telugu',
  number: 'పాఠం 9',
  title: 'రాజు–కవి',
  subtitle: 'సామాజిక అంశం · పద్యకథ · TB పూర్తి (pp. 34–43)',
  month: 'ఫిబ్రవరి',
  pages: '34–43',
  focusBadge: 'భాషాభాగాలు · గుర్రం జాషువా',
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
          {id: 'm1', left: 'సౌధం', right: 'భవనం'},
          {id: 'm2', left: 'సుధ', right: 'అమృతం'},
          {id: 'm3', left: 'ఇహం', right: 'ఈ లోకం'},
          {id: 'm4', left: 'పరం', right: 'పరలోకం'},
          {id: 'm5', left: 'గగనం', right: 'ఆకాశం'},
          {id: 'm6', left: 'తార', right: 'నక్షత్రం'},
        ],
      },
    },
    {
      id: 'sort-pos',
      label: 'భాషాభాగాలు',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'నామవాచకం · సర్వనామం · విశేషణం · క్రియ',
        instruction: 'ప్రతి పదాన్ని సరైన భాషాభాగం పెట్టెలో వేయండి.',
        buckets: [
          {id: 'noun', label: 'నామవాచకం', color: '#2466a8'},
          {id: 'pronoun', label: 'సర్వనామం', color: '#1b7a45'},
          {id: 'adj', label: 'విశేషణం', color: '#b45309'},
          {id: 'verb', label: 'క్రియ', color: '#be123c'},
        ],
        items: [
          {id: 'p1', label: 'కోయిలమ్మ', bucketId: 'noun', emoji: '🐦'},
          {id: 'p2', label: 'కొమ్మ', bucketId: 'noun', emoji: '🌿'},
          {id: 'p3', label: 'అది', bucketId: 'pronoun', emoji: '👉'},
          {id: 'p4', label: 'ఆయన', bucketId: 'pronoun', emoji: '👉'},
          {id: 'p5', label: 'ఎత్తైన', bucketId: 'adj', emoji: '✨'},
          {id: 'p6', label: 'చల్లనైన', bucketId: 'adj', emoji: '✨'},
          {id: 'p7', label: 'తీస్తోంది', bucketId: 'verb', emoji: '⚡'},
          {id: 'p8', label: 'కూర్చుని ఉన్నది', bucketId: 'verb', emoji: '⚡'},
        ],
      },
    },
    {
      id: 'quiz-l09',
      label: 'క్విజ్',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'రాజు–కవి — సాధన క్విజ్',
        questions: [
          {
            id: 'q1',
            prompt: '‘రాజు–కవి’ పద్యాలను రచించిన ‘నవయుగ కవి చక్రవర్తి’ ఎవరు?',
            options: ['గుర్రం జాషువా', 'అడవి బాపిరాజు', 'త్రిపురనేని రామస్వామి', 'వేమన'],
            correctIndex: 0,
          },
          {
            id: 'q2',
            prompt: 'సుకవి ఎక్కడ చిరస్థాయిగా జీవిస్తాడు?',
            options: ['రాతి విగ్రహాలలో', 'ప్రజల నాలుకలపై', 'రాజకోటలో', 'డబ్బు పెట్టెలో'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'మహాకవి ఫిరదౌసి 30 సంవత్సరాలు శ్రమించి రాసిన ‘షానామా’లో ఎన్ని పద్యాలున్నాయి?',
            options: ['పదివేలు', 'ముప్పైవేలు', 'అరవైవేలు', 'లక్ష'],
            correctIndex: 2,
          },
          {
            id: 'q4',
            prompt: 'శ్రీకృష్ణదేవరాయల ఆస్థానంలోని ఎనిమిదిమంది కవుల సభ పేరు ఏమిటి?',
            options: ['భువనవిజయం', 'సుమతి సభ', 'తెలుగు సభ', 'మధుర సభ'],
            correctIndex: 0,
          },
          {
            id: 'q5',
            prompt: '‘వెయ్యేళ్ళ కవినోయ్’ గేయాన్ని రాసిన కవి, చిత్రకారుడు ఎవరు?',
            options: ['బిరుదురాజు రామరాజు', 'అడవి బాపిరాజు', 'మొక్కపాటి నరసింహశాస్త్రి', 'గుర్రం జాషువా'],
            correctIndex: 1,
          },
        ],
      },
    },
  ],
};

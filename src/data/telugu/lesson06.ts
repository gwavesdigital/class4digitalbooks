import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 తెలుగు — పాఠం 6: ముగ్గుల్లో సంక్రాంతి
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const lesson06: UnitLesson = {
  id: 'te-c4-l06',
  subject: 'telugu',
  number: 'పాఠం 6',
  title: 'ముగ్గుల్లో సంక్రాంతి',
  subtitle: 'సంస్కృతీ సంప్రదాయాలు · TB పూర్తి · WB త్వరలో',
  month: 'నవంబర్',
  pages: '1–11',
  focusBadge: 'విశేషణాలు',
  lang: 'te-IN',
  steps: [
    {
      id: 'match-meanings',
      label: 'జతపరచండి',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'పదాలు – అర్థాలు జతపరచండి',
        instruction: 'ఎడమవైపు ఉన్న పదానికి సరైన అర్థాన్ని జతపరచండి.',
        pairs: [
          {id: 'm1', left: 'పద్మం', right: 'తామరపువ్వు', speakText: 'పద్మం అంటే తామరపువ్వు'},
          {id: 'm2', left: 'విశిష్టత', right: 'ప్రత్యేకత', speakText: 'విశిష్టత అంటే ప్రత్యేకత'},
          {id: 'm3', left: 'సంబరం', right: 'సంతోషం', speakText: 'సంబరం అంటే సంతోషం'},
          {id: 'm4', left: 'ధనుస్సు', right: 'విల్లు', speakText: 'ధనుస్సు అంటే విల్లు'},
          {id: 'm5', left: 'ఆవశ్యకత', right: 'అవసరం', speakText: 'ఆవశ్యకత అంటే అవసరం'},
          {id: 'm6', left: 'ద్వారం', right: 'గుమ్మం', speakText: 'ద్వారం అంటే గుమ్మం'},
        ],
      },
    },
    {
      id: 'sort-festivals',
      label: 'వర్గీకరణ',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: 'సంక్రాంతి vs రంజాన్',
        instruction: 'ప్రతి పదాన్ని సరైన పండుగ పెట్టెలో వేయండి.',
        buckets: [
          {id: 'sankranti', label: 'సంక్రాంతి', color: '#1b7a45'},
          {id: 'ramzan', label: 'రంజాన్', color: '#2466a8'},
        ],
        items: [
          {id: 's1', label: 'భోగిమంట', bucketId: 'sankranti', emoji: '🔥'},
          {id: 's2', label: 'గొబ్బిళ్ళు', bucketId: 'sankranti', emoji: '🌼'},
          {id: 's3', label: 'గంగిరెద్దులు', bucketId: 'sankranti', emoji: '🐂'},
          {id: 'r1', label: 'సహరి', bucketId: 'ramzan', emoji: '🌅'},
          {id: 'r2', label: 'ఇఫ్తార్', bucketId: 'ramzan', emoji: '🌙'},
          {id: 'r3', label: 'జకాత్', bucketId: 'ramzan', emoji: '🤝'},
        ],
      },
    },
    {
      id: 'quiz-grammar',
      label: 'క్విజ్',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ముగ్గుల్లో సంక్రాంతి — సాధన క్విజ్',
        questions: [
          {
            id: 'q1',
            prompt: '‘అందమైన గులాబీ పువ్వు పూసింది.’ ఈ వాక్యంలో విశేషణం ఏది?',
            options: ['గులాబీ', 'అందమైన', 'పువ్వు', 'పూసింది'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'రథం ముగ్గు ఎన్ని నెలలను సూచిస్తుంది?',
            options: ['6 నెలలు', '10 నెలలు', '12 నెలలు', '4 నెలలు'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: 'సూర్య గమనాన్ని అనుసరించి లెక్కించే కాలం ఏది?',
            options: ['సౌరమానం', 'చాంద్రమానం', 'దినమానం', 'వారమానం'],
            correctIndex: 0,
          },
          {
            id: 'q4',
            prompt: 'సూర్యుడు మకరరాశి నుండి ధనుస్సు రాశిలో ప్రవేశించడాన్ని ఏమంటారు?',
            options: ['ధనుర్మాసం', 'చైత్రమాసం', 'శ్రావణమాసం', 'ఫాల్గుణమాసం'],
            correctIndex: 0,
          },
        ],
      },
    },
  ],
};

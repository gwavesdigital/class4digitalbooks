import type {UnitLesson} from '../../types/curriculum';

/**
 * Class 4 తెలుగు — పాఠం 7: పద్యరత్నాలు (పార్ట్ 1)
 * Interactive Companion Practice (Official WB pages will be merged when WB PDF is uploaded)
 */
export const lesson07: UnitLesson = {
  id: 'te-c4-l07',
  subject: 'telugu',
  number: 'పాఠం 7',
  title: 'పద్యరత్నాలు',
  subtitle: 'నైతిక విలువలు · TB పార్ట్ 1 (pp. 12–17)',
  month: 'డిసెంబర్',
  pages: '12–17',
  focusBadge: 'శతక పద్యాలు',
  lang: 'te-IN',
  steps: [
    {
      id: 'match-poets',
      label: 'కవి-శతకం',
      emoji: '🔗',
      block: {
        type: 'match',
        title: 'కవులను వారి శతకాలతో జతపరచండి',
        instruction: 'ఎడమవైపు ఉన్న కవి పేరును సరైన గ్రంథంతో జతపరచండి.',
        pairs: [
          {id: 'p1', left: 'బద్దెన', right: 'సుమతి శతకం'},
          {id: 'p2', left: 'బమ్మెర పోతన', right: 'భాగవతం'},
          {id: 'p3', left: 'వేమన', right: 'వేమన శతకం'},
          {id: 'p4', left: 'ఏనుగు లక్ష్మణకవి', right: 'సుభాషిత రత్నావళి'},
          {id: 'p5', left: 'జంధ్యాల పాపయ్యశాస్త్రి', right: 'తెలుగు బాల శతకం'},
          {id: 'p6', left: 'నార్ల చిరంజీవి', right: 'తెలుగు బిడ్డ శతకం'},
        ],
      },
    },
    {
      id: 'match-meanings',
      label: 'అర్థాలు',
      emoji: '📖',
      block: {
        type: 'match',
        title: 'పద్య పదాలకు అర్థాలు జతపరచండి',
        instruction: 'ప్రతి పదానికి సరైన అర్థాన్ని ఎంచుకోండి.',
        pairs: [
          {id: 'w1', left: 'సర్పము', right: 'పాము'},
          {id: 'w2', left: 'లేమి', right: 'పేదరికం'},
          {id: 'w3', left: 'గోవులు', right: 'ఆవులు'},
          {id: 'w4', left: 'చెలిమి', right: 'స్నేహం'},
          {id: 'w5', left: 'పరహితము', right: 'ఇతరులకు మేలు'},
          {id: 'w6', left: 'ఛాయ', right: 'నీడ'},
        ],
      },
    },
    {
      id: 'quiz-poems',
      label: 'క్విజ్',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'పద్యరత్నాలు — సాధన క్విజ్',
        questions: [
          {
            id: 'q1',
            prompt: '‘బలవంతమైన సర్పము చలిచీమల చేత చిక్కి చావదె సుమతీ!’ రాసిన కవి ఎవరు?',
            options: ['వేమన', 'బద్దెన', 'పోతన', 'నార్ల చిరంజీవి'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'తేనెటీగ ఎంతో కష్టపడి తేనెను ఎవరికి ఇస్తుందని వేమన చెప్పారు?',
            options: ['రాజుకు', 'బాటసారికి', 'చిలకకు', 'చీమకు'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: '‘పరులకొరకె నదులు ప్రవహించు...’ పద్యంలో ఇతరుల కోసం పాలనిచ్చేది ఏది?',
            options: ['చెట్లు', 'గోవులు', 'నదులు', 'మేఘాలు'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: 'మంచివారి స్నేహం ఏ నీడలా మెల్లగా వృద్ధిచెందుతుంది?',
            options: ['రాత్రి నీడ', 'ఉదయపు నీడ', 'మధ్యాహ్నం ఎండలో నీడ', 'చీకటి నీడ'],
            correctIndex: 2,
          },
        ],
      },
    },
  ],
};

import type {TextbookLesson} from '../../types/textbook';

/**
 * Class 4 English – Blossoms – 4 (Semester 2) — Unit 7: Birbal Caught the Thief (Part 1)
 * Source: 4 TB Telugu + English Part 4 (PDF pp. 10–15 · Printed pp. 75–80 of 75–87)
 * Remaining pp. 81–87 will be added from Part 5 PDF.
 */
export const enC4U07Tb: TextbookLesson = {
  id: 'en-c4-u07',
  subject: 'english',
  number: 'Unit 7',
  title: 'Birbal Caught the Thief',
  subtitle: 'Wisdom & wit · Past Continuous Tense (QR: C2N8E3)',
  pages: 'Pages 75–80 (Part 1)',
  focusBadge: 'Word Web · Alphabetical Order',
  lang: 'en-IN',
  partStatus: 'partial',
  continuedInPart: 'Part 5 PDF',
  steps: [
    {
      id: 'interact',
      label: 'Let us Interact',
      emoji: '👑',
      card: {
        type: 'rhyme',
        title: 'Let us Interact — Activity 1 (Page 75)',
        focusLetters: ['Akbar', 'Birbal', 'court', 'wisdom'],
        outcomes: [
          'Read and understand the theme of ‘Birbal Caught the Thief’ and identify vocabulary related to ‘kingdom’. (CG-2)',
          'Write correct spellings of servant, thief, merchant, precious, equal, and diamonds. (CG-2)',
          'Learn and use the Past Continuous Tense appropriately. (CG-4)',
          'Understand and apply Subject-Verb agreement (Number and Person). (CG-4)',
          'Arrange words in alphabetical order and create word chains. (CG-1)',
          'Listen to the short story ‘Wisdom of Chirpy’ and respond. (CG-1)',
          'Prepare an invitation card on their own. (CG-3)',
        ],
        lines: [
          '1. Who do you think the people in the picture are?',
          '2. Where are they standing and what are they doing?',
          '3. What do you think is happening there?',
        ],
        image: '/images/textbook/english/u07/u07_akbar_court.jpg',
        imageCaption: 'King Akbar in his royal court with ministers',
      },
    },
    {
      id: 'story-1',
      label: 'Stolen Diamonds',
      emoji: '💎',
      card: {
        type: 'listen-story',
        title: 'Birbal Caught the Thief — Part 1 (Page 76)',
        prompts: ['Where did the rich merchant live?', 'What was stolen from the merchant’s house?'],
        image: '/images/textbook/english/u07/u07_merchant_report.jpg',
        imageAlt: 'The merchant narrating the theft to Akbar and Birbal',
        story: [
          'Once there was a rich merchant. He lived in a small village surrounded by a forest. He had many servants in his house. One night, when the merchant was sleeping, someone entered his room quietly and stole his precious diamonds.',
          'In the morning, when the merchant woke up, he found his diamonds stolen. He enquired his servants about the diamonds, but they denied having any information. Since they were not responding properly, the merchant suspected that the thief was one of his servants. So, he went to the court of King Akbar and narrated the whole incident. Akbar asked Birbal, who was a wise minister in his kingdom, to help the merchant find his lost diamonds.',
        ],
      },
    },
    {
      id: 'story-2',
      label: 'Birbal Visits',
      emoji: '🕵️',
      card: {
        type: 'listen-story',
        title: 'Birbal Caught the Thief — Questioning the Servants (Page 76)',
        prompts: ['Who did Akbar ask to help the merchant?'],
        image: '/images/textbook/english/u07/u07_birbal_ask.jpg',
        imageAlt: 'Birbal questioning the merchant’s servants',
        story: [
          'The next day, Birbal went to the merchant’s house and asked all his servants as to who had stolen the merchant’s diamonds the previous night. Again, everybody denied it.',
        ],
      },
    },
    {
      id: 'story-3',
      label: 'The Magic Stick',
      emoji: '🪄',
      card: {
        type: 'listen-story',
        title: 'Birbal Caught the Thief — The Clever Trick (Page 77)',
        prompts: ['What did Birbal give each servant?', 'How did Birbal catch the real thief?'],
        image: '/images/textbook/english/u07/u07_magic_stick.jpg',
        imageAlt: 'Birbal identifying the thief with the shorter stick',
        story: [
          'Birbal thought for a moment and then gave a stick of equal length to all the servants of the merchant. Then he said to them, “I have given you a magic stick each. It can find the thief. The stick of the real thief will be two inches longer by tomorrow. All of you should be present here again tomorrow with your sticks.”',
          'All the servants went to their homes and gathered again at the same place the next day. Birbal asked each one of them to show him their sticks. One of the servants had his stick shorter by two inches. As soon as Birbal saw the servant’s stick, he shouted, “Catch him! He is the thief!”. The thief fell at Birbal’s feet. Birbal took him to the merchant.',
          'Later, the merchant asked Birbal, “How could you catch the thief?”',
          'Birbal said, “The thief cut his stick by two inches during the night, fearing that the stick would grow longer by two inches.”',
          'Thus, the trick to catch the thief worked well.',
        ],
      },
    },
    {
      id: 'glossary',
      label: 'Glossary',
      emoji: '📖',
      card: {
        type: 'domain-map',
        title: 'Glossary — All 8 Words (Page 78)',
        rows: [
          {domain: 'merchant', activity: 'a person who buys and sells goods'},
          {domain: 'surrounded', activity: 'covered around, on all sides'},
          {domain: 'precious', activity: 'something of great value'},
          {domain: 'denied', activity: 'refused to agree'},
          {domain: 'suspect', activity: 'to believe something is likely true without proof'},
          {domain: 'narrated', activity: 'told / described'},
          {domain: 'stolen', activity: 'taken away secretly without permission'},
          {domain: 'trick', activity: 'an act of cleverness'},
        ],
      },
    },
    {
      id: 'activities-2-3',
      label: 'Activities 2–3',
      emoji: '✅',
      card: {
        type: 'tb-check',
        title: 'Let us Think — Activities 2 & 3 (Pages 78–79)',
        subtitle: 'Comprehension & Multiple Choice',
        items: [
          {
            kind: 'reveal-answer',
            id: 'u07-a2',
            number: 1,
            prompt: 'Activity 2: 1. Where did the rich merchant live? · 2. Who stole the diamonds? · 3. Why did he go to Akbar’s court? · 4. Why did Akbar ask Birbal to help? · 5. What did one servant do during the night?',
            answer: '1. In a small village surrounded by a forest. · 2. One of his servants. · 3. To find his stolen diamonds. · 4. Birbal was a wise minister. · 5. He cut his stick shorter by two inches.',
          },
          {
            kind: 'mcq',
            id: 'u07-a3a',
            number: 2,
            prompt: 'Activity 3 (1): Grandmother narrated a story. What does ‘narrated’ mean?',
            options: [{label: 'a) asked'}, {label: 'b) read'}, {label: 'c) told'}],
            correctIndex: 2,
          },
          {
            kind: 'mcq',
            id: 'u07-a3b',
            number: 3,
            prompt: 'Activity 3 (2): Birbal gave _________ to all the servants.',
            options: [{label: 'a) sticks of unequal length'}, {label: 'b) sticks of equal length'}, {label: 'c) papers of equal length'}],
            correctIndex: 1,
          },
          {
            kind: 'mcq',
            id: 'u07-a3c',
            number: 4,
            prompt: 'Activity 3 (3): “I can find the thief”, who said this?',
            options: [{label: 'a) Birbal'}, {label: 'b) Akbar'}, {label: 'c) The merchant'}],
            correctIndex: 0,
          },
          {
            kind: 'mcq',
            id: 'u07-a3d',
            number: 5,
            prompt: 'Activity 3 (4): Gold is a precious metal. What does ‘precious’ mean?',
            options: [{label: 'a) cheap'}, {label: 'b) valueless'}, {label: 'c) highly valuable'}],
            correctIndex: 2,
          },
        ],
      },
    },
    {
      id: 'vocab-4-6',
      label: 'Activities 4–6',
      emoji: '🔤',
      card: {
        type: 'domain-map',
        title: 'Vocabulary — Word Web, Word Chain & Alphabetical Order (Pages 79–80)',
        rows: [
          {domain: 'Activity 4: Word Web (‘kingdom’)', activity: 'rule · king · queen · palace · minister · soldiers · people · throne · crown'},
          {domain: 'Activity 5: Word Chain example', activity: 'diamonds → soap → parrot (next word starts with the last letter of the previous word!)'},
          {domain: 'Activity 5: Chain from ‘merchant’', activity: 'Sample: merchant → tiger → rain → nest → tree → elephant'},
          {domain: 'Activity 6: ABC order example', activity: 'rich, court, home → court, home, rich'},
          {domain: 'Activity 6: Sort 10 words', activity: 'catch · diamond · equal · grow · help · incident · king · many · stole · two'},
        ],
      },
    },
    {
      id: 'continued',
      label: 'Continued',
      emoji: '➡️',
      card: {
        type: 'continued',
        nextPartLabel: 'Part 5 PDF',
        pendingPages: 'Pages 81–87',
        note: 'Past Continuous Tense, Subject-Verb agreement, “Wisdom of Chirpy”, invitation card writing, and Let us Practise for Unit 7 will be added from Part 5 PDF.',
      },
    },
  ],
};

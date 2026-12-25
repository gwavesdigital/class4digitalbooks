export interface FrontMatterIndexRow {
  sno: string;
  title: string;
  focus: string;
  month?: string;
  page: string;
  lessonId?: string;
}

export interface FrontMatterSection {
  id: string;
  label: string;
  emoji: string;
  title: string;
  subtitle?: string;
  image?: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  speakLang?: 'te-IN' | 'en-IN';
  paragraphs?: string[];
  bullets?: {heading?: string; text: string}[];
  verses?: {
    title: string;
    lang: 'te-IN' | 'en-IN';
    lines: string[];
    author?: string;
    audioSrc?: string;
  }[];
  subjectTable?: {sno: string; subject: string; pages: string}[];
  indexRows?: FrontMatterIndexRow[];
  indexNote?: string;
  groupedBullets?: {group: string; items: string[]}[];
  gallery?: {image: string; caption?: string}[];
}

export const FRONT_MATTER_SECTIONS: FrontMatterSection[] = [
  {
    id: 'cover',
    label: 'ముఖచిత్రం',
    emoji: '📘',
    title: '4వ తరగతి · సెమిస్టర్ – 2 (భాషలు)',
    subtitle: 'తెలుగు వికాసం – 4 · English – Blossoms – 4',
    image: '/images/textbook/front/c4_cover_front.jpg',
    secondaryImage: '/images/textbook/front/c4_cover_full.jpg',
    secondaryCaption: 'Department of School Education · Samagra Shiksha · SCERT AP (LEAP)',
    speakLang: 'te-IN',
    paragraphs: [
      'ఆంధ్రప్రదేశ్ ప్రభుత్వ పాఠశాల విద్యాశాఖ — సమగ్ర శిక్ష & SCERT AP (LEAP) 4వ తరగతి సెమిస్టర్ 2 భాషల పాఠ్యపుస్తకం (తెలుగు వికాసం – 4 మరియు English – Blossoms – 4).',
      'First Published 2020 · New Impression 2021–2026 · Free distribution by Government of Andhra Pradesh.',
    ],
    subjectTable: [
      {sno: '1', subject: 'తెలుగు వికాసం – 4', pages: '1 – 44'},
      {sno: '2', subject: 'ENGLISH – BLOSSOMS – 4', pages: '45 – 107'},
    ],
  },
  {
    id: 'index',
    label: 'విషయసూచిక',
    emoji: '🗂️',
    title: 'తెలుగు వికాసం – 4వ తరగతి (సెమిస్టర్ – 2)',
    subtitle: 'విషయసూచిక · పాఠాలు 6–10 & పునశ్చరణ (QR: Teacher U8J4H5 · Student D3Z5M9)',
    speakLang: 'te-IN',
    indexRows: [
      {
        sno: '6',
        title: 'ముగ్గుల్లో సంక్రాంతి',
        focus: 'సంస్కృతీ సంప్రదాయాలు · వ్యాసం',
        month: 'నవంబర్',
        page: '1–11',
        lessonId: 'te-c4-l06',
      },
      {
        sno: '7',
        title: 'పద్యరత్నాలు',
        focus: 'నైతిక, మానవీయ విలువలు · పద్యం',
        month: 'డిసెంబర్',
        page: '12–21',
        lessonId: 'te-c4-l07',
      },
      {
        sno: '8',
        title: 'బారిష్టర్ పార్వతీశం',
        focus: 'హాస్యం · కథనం',
        month: 'జనవరి',
        page: '22–33',
        lessonId: 'te-c4-l08',
      },
      {
        sno: '9',
        title: 'రాజు – కవి',
        focus: 'సామాజిక అంశం · పద్యకథ',
        month: 'ఫిబ్రవరి',
        page: '34–43',
        lessonId: 'te-c4-l09',
      },
      {
        sno: '10',
        title: 'భావనాపటం',
        focus: 'సమగ్ర సమీక్ష',
        month: 'ఫిబ్రవరి',
        page: '44',
      },
    ],
    indexNote: 'పునశ్చరణ: మార్చి, ఏప్రిల్ · తెలుగు వికాసం – 4 (పేజీలు 1–44) మొత్తం పూర్తయింది!',
  },
  {
    id: 'preface',
    label: 'రాజ్యాంగం & RTE',
    emoji: '⚖️',
    title: 'భారత రాజ్యాంగం · పౌర విధులు · RTE 2009',
    subtitle: 'Preamble · Article 51A · ఉచిత నిర్బంధ ప్రాథమిక విద్యాహక్కు చట్టం',
    image: '/images/textbook/front/c4_constitution.jpg',
    speakLang: 'te-IN',
    bullets: [
      {heading: '(ఎ)', text: 'రాజ్యాంగమునకు బద్ధుడై ఉండుట, దాని ఆదర్శాలను, సంస్థలను, జాతీయ పతాకమును, జాతీయ గీతమును గౌరవించుట;'},
      {heading: '(బి)', text: 'జాతీయ స్వాతంత్ర్య పోరాటమునకు స్ఫూర్తినిచ్చిన ఉన్నతాదర్శములను హృదయమందు ఉంచుకొని వాటిని అనుసరించుట;'},
      {heading: '(సి)', text: 'భారత సార్వభౌమత్వం, ఐక్యత, అఖండతను సమర్థించుచు మరింత సంరక్షించుట;'},
      {heading: '(డి)', text: 'దేశమును రక్షించుట మరియు కోరినపుడు జాతి సేవ చేయుట;'},
      {heading: '(ఇ)', text: 'భారత ప్రజల మధ్య మత, భాష, ప్రాంతీయ, వర్గ వైవిధ్యములను అధిగమించి సామరస్యమును, సోదర భావమును పెంపొందించుట, స్త్రీల గౌరవం తగ్గించే ఆచారములను విడనాడుట;'},
      {heading: '(ఎఫ్)', text: 'మన ఉమ్మడి సంస్కృతిని, సుసంపన్న సంప్రదాయాలను గౌరవించి రక్షించుట;'},
      {heading: '(జి)', text: 'అడవులు, సరస్సులు, నదులు, అటవీ జంతువులతో సహా ప్రాకృతిక పరిసరాలను కాపాడి అభివృద్ధి చేయుట మరియు సమస్త జీవుల యెడల కరుణార్ద్రత కలిగి ఉండుట;'},
      {heading: '(హెచ్)', text: 'శాస్త్రీయ దృక్పథాన్ని, మానవతావాదాన్ని, జిజ్ఞాసను, సంస్కరణ తత్వాన్ని పెంపొందించుకొనుట;'},
      {heading: '(ఐ)', text: 'ప్రజల ఆస్తిని సంరక్షించుట, హింసను విడనాడుట;'},
      {heading: '(జె)', text: 'ప్రయత్నాలు, సాధనల ఉన్నతస్థాయిలను నిరంతరం అందుకొనునట్లుగా వైయక్తిక, సమిష్టి కార్య రంగాలన్నింటిలో శ్రేష్టత కోసం కృషి చేయుట ప్రాథమిక కర్తవ్యమై ఉండవలెను;'},
      {heading: '(కె)', text: 'ఆరు నుండి పద్నాలుగు సంవత్సరముల వయస్సు కలిగిన బాలురు లేదా బాలికకు తల్లి తండ్రి లేదా సంరక్షకునిగానున్న వ్యక్తి తన బిడ్డ లేదా సంరక్షణాపాత్రుడు తన సంరక్షితునికి విద్యాభ్యాస అవకాశములు కల్పించవలెను.'},
    ],
    groupedBullets: [
      {
        group: 'ఉచిత నిర్బంధ ప్రాథమిక విద్యాహక్కు చట్టం RTE, 2009 (6–14 సంవత్సరాలు · ఏప్రిల్ 1, 2010)',
        items: [
          'పిల్లలందరికీ అందుబాటులో పాఠశాలలను ఏర్పాటుచేయాలి మరియు మౌలిక వసతులు కల్పించాలి.',
          'పిల్లలందరినీ వయస్సుకు తగిన తరగతిలో చేర్పించాలి; ఎటువంటి రుసుము, ఛార్జీలు వసూలు చేయరాదు.',
          'పిల్లలను శారీరకంగా, మానసికంగా హింసించరాదు; బడిలో చేరిన పిల్లల పేరు తీసివేయడం, అదే తరగతిలో కొనసాగించడం చేయరాదు.',
          'పిల్లలు నిర్దేశించిన సామర్థ్యాలు సాధించేలా బోధనాభ్యసనం, మూల్యాంకనం ఉండాలి.',
          'బలహీన వర్గాలకు, ప్రతికూల పరిస్థితులను ఎదుర్కొంటున్న పిల్లలకు ఏ విధమైన వివక్షతకు గురికాకుండా చూడాలి.',
        ],
      },
    ],
  },
  {
    id: 'telugu-talli',
    label: 'మా తెలుగు తల్లి',
    emoji: '🪔',
    title: 'మా తెలుగు తల్లి',
    subtitle: 'రచన: శంకరంబాడి సుందరాచారి (Page ii)',
    image: '/desageethalu/telugu-thalli.webp',
    speakLang: 'te-IN',
    verses: [
      {
        title: 'మా తెలుగు తల్లి (Maa Telugu Talli)',
        lang: 'te-IN',
        author: '— శంకరంబాడి సుందరాచారి',
        audioSrc: '/audio/telugu-thalli.mp3',
        lines: [
          'మా తెలుగు తల్లికి మల్లెపూదండ',
          'మా కన్నతల్లికి మంగళారతులు',
          'కడుపులో బంగారు కనుచూపులో కరుణ',
          'చిరునవ్వులో సిరులు దొరలించు మా తల్లి',
          'గలగలా గోదారి కదలిపోతుంటేను',
          'బిరబిరా కృష్ణమ్మ పరుగులిడుతుంటేను',
          'బంగారు పంటలే పండుతాయి',
          'మురిపాల ముత్యాలు దొరలుతాయి',
          'అమరావతీ నగర అపురూప శిల్పాలు',
          'త్యాగయ్య గొంతులో తారాడు నాదాలు',
          'తిక్కయ్య కలములో తియ్యందనాలు',
          'నిత్యమై, నిఖిలమై నిలిచియుండేదాక',
          'రుద్రమ్మ భుజశక్తీ, మల్లమ్మ పతిభక్తి',
          'తిమ్మరుసు ధీయుక్తి, కృష్ణరాయల కీర్తి',
          'మా చెవుల రింగుమని మారుమ్రోగేదాక',
          'నీ ఆటలే ఆడుతాం – నీ పాటలే పాడుతాం',
          'జై తెలుగు తల్లీ! జై తెలుగు తల్లీ! జై తెలుగు తల్లీ!',
        ],
      },
    ],
  },
  {
    id: 'songs',
    label: 'గీతాలు, ప్రతిజ్ఞ',
    emoji: '🇮🇳',
    title: 'వందేమాతరం · జాతీయ గీతం · ప్రతిజ్ఞ',
    subtitle: 'Pages iii–iv · పింగళి వెంకయ్య గారి రూపకల్పన',
    image: '/images/front/flag.jpg',
    secondaryImage: '/images/front/pingali.jpg',
    secondaryCaption:
      'పింగళి వెంకయ్యగారు 1876 ఆగస్టు 2న కృష్ణా జిల్లాలోని భట్లపెనుమర్రు గ్రామంలో జన్మించారు. 1921లో విజయవాడలో జరిగిన భారత జాతీయ కాంగ్రెస్ సమావేశంలో మహాత్మా గాంధీజీకి జెండా నమూనాను సమర్పించారు.',
    verses: [
      {
        title: 'వందేమాతరం (Telugu)',
        lang: 'te-IN',
        author: '— బంకించంద్ర ఛటర్జీ',
        audioSrc: '/audio/vande-mataram.mp3',
        lines: [
          'వందేమాతరం! సుజలాం సుఫలాం మలయజ శీతలాం,',
          'సస్యశ్యామలాం మాతరం! వందేమాతరం!',
          'శుభ్రజ్యోత్స్న పులకితయామినీం,',
          'ఫుల్ల కుసుమిత ద్రుమదల శోభినీం',
          'సుహాసినీం సుమధుర భాషిణీం,',
          'సుఖదాం వరదాం మాతరం! వందేమాతరం!',
        ],
      },
      {
        title: 'Vande Mataram (English)',
        lang: 'en-IN',
        author: '— Bankimchandra Chatterji',
        audioSrc: '/audio/vande-mataram.mp3',
        lines: [
          'Vande Mataram! Sujalam, suphalam, malayaja shitalam,',
          'Shasyashyamalam, Mataram! Vande Mataram!',
          'Shubhrajyotsna pulakitayaminim,',
          'Phullakusumita drumadala shobhinim,',
          'Suhasinim sumadhura bhashinim,',
          'Sukhadam varadam, Mataram! Vande Mataram, Vande Mataram!',
        ],
      },
      {
        title: 'జాతీయ గీతం (జనగణమన)',
        lang: 'te-IN',
        author: '— రవీంద్రనాథ్ ఠాగూర్',
        audioSrc: '/audio/jana-gana-mana.mp3',
        lines: [
          'జనగణమన అధినాయక జయహే! భారత భాగ్యవిధాతా!',
          'పంజాబ, సింధు, గుజరాత, మరాఠా, ద్రావిడ, ఉత్కళ, వంగ!',
          'వింధ్య, హిమాచల, యమునా, గంగా! ఉచ్ఛల జలధి తరంగ!',
          'తవ శుభనామే జాగే! తవ శుభ ఆశిష మాగే! గాహే తవ జయగాథా!',
          'జనగణ మంగళదాయక జయహే! భారత భాగ్య విధాతా!',
          'జయహే! జయహే! జయహే! జయ జయ జయ జయహే!!',
        ],
      },
      {
        title: 'Our National Anthem (English)',
        lang: 'en-IN',
        author: '— Rabindranath Tagore',
        audioSrc: '/audio/jana-gana-mana.mp3',
        lines: [
          'Jana-gana-mana-adhinayaka jaya he, Bharata-bhagya-vidhata',
          'Panjaba-Sindhu-Gujarata-Maratha, Dravida-Utkala-Banga',
          'Vindhya-Himachala-Yamuna-Ganga, uchchala-jaladhi-taranga',
          'Tava Subha name jage, tava subha asisa mage, gahe tava jaya-gatha.',
          'Jana-gana-mangala-dayaka jaya he, Bharata-bhagya-vidhata.',
          'Jaya he, Jaya he, Jaya he, jaya jaya jaya jaya he.',
        ],
      },
      {
        title: 'ప్రతిజ్ఞ (Telugu)',
        lang: 'te-IN',
        author: '— పైడిమర్రి వెంకట సుబ్బారావు',
        audioSrc: '/audio/pledge-telugu.mp3',
        lines: [
          '“భారతదేశం నా మాతృభూమి. భారతీయులందరూ నా సహోదరులు.',
          'నేను నా దేశాన్ని ప్రేమిస్తున్నాను. సుసంపన్నమైన, బహువిధమైన నా దేశ వారసత్వ సంపద నాకు గర్వకారణం.',
          'దీనికి అర్హత పొందడానికై సర్వదా నేను కృషి చేస్తాను.',
          'నా తల్లిదండ్రుల్ని, ఉపాధ్యాయుల్ని, పెద్దలందర్నీ గౌరవిస్తాను. ప్రతివారితోనూ మర్యాదగా నడుచుకొంటాను. జంతువులపట్ల దయతో ఉంటాను.',
          'నా దేశంపట్ల, నా ప్రజలపట్ల సేవానిరతితో ఉంటానని ప్రతిజ్ఞ చేస్తున్నాను.',
          'వారి శ్రేయోభివృద్ధే నా ఆనందానికి మూలం.”',
        ],
      },
      {
        title: 'National Pledge (English)',
        lang: 'en-IN',
        author: '— Pydimarri Venkata Subba Rao',
        audioSrc: '/audio/pledge-english.mp3',
        lines: [
          '“India is my country. All Indians are my brothers and sisters.',
          'I love my country and I am proud of its rich and varied heritage. I shall always strive to be worthy of it.',
          'I shall give my parents, teachers and all elders respect, and treat everyone with courtesy. I shall be kind to animals.',
          'To my country and my people, I pledge my devotion. In their well-being and prosperity alone lies my happiness.”',
        ],
      },
    ],
  },
  {
    id: 'gandhi',
    label: 'NEP & గాంధీజీ',
    emoji: '🕊️',
    title: 'NEP-2020 మరియు NCF-SE-2023లో భాషా విద్య దృక్పథం',
    subtitle: 'Page v · గాంధీజీ తలిస్మాన్ (ఆత్మపరిశీలన సూత్రం)',
    image: '/images/front/gandhi.jpg',
    speakLang: 'te-IN',
    paragraphs: [
      'భాషావిద్య పిల్లల మేధస్సు, భావప్రకటన, సామాజిక, సాంస్కృతిక అభివృద్ధికి మౌలిక ఆధారం. భాష ద్వారా పిల్లలు వినడం, మాట్లాడటం, చదవడం, రాయడం వంటి నైపుణ్యాలను అలవర్చుకొని తమ ఆలోచనలు స్పష్టంగా వ్యక్తపరచగలుగుతారు.',
      'NEP-2020 ప్రకారం భాషాభ్యసనం పిల్లల్లో సమర్థవంతమైన సంభాషణ సామర్థ్యాన్ని, సృజనాత్మక ఆలోచనను, పఠన-లేఖన నైపుణ్యాలను పెంపొందిస్తుంది. బహుభాషా విద్య పిల్లల ఆలోచనా శక్తిని విస్తరించి, భిన్న సంస్కృతులను గౌరవించే దృక్పథాన్ని పెంచుతుంది.',
      'గాంధీజీ తలిస్మాన్: “నేను మీకు ఒక తలిస్మాన్ ఇస్తాను. మీరు ఎప్పుడైనా సందిగ్ధంలో ఉన్నప్పుడు లేదా మీ స్వార్థం అధికమైనప్పుడు మీరు చూసిన అత్యంత పేదవాడు, అత్యంత బలహీనుడైన వ్యక్తి ముఖాన్ని గుర్తు చేసుకొని, మీరు తీసుకొనే నిర్ణయం ఆ వ్యక్తికి ఏమైనా ఉపయోగపడుతుందా? అని మిమ్మల్ని మీరే ప్రశ్నించుకోండి. అప్పుడు మీ సందేహాలు తీరిపోతాయి, స్వార్థం కరిగిపోతుంది.”',
    ],
  },
  {
    id: 'goals',
    label: 'పాఠ్య లక్ష్యాలు',
    emoji: '🎯',
    title: 'పాఠ్య ప్రణాళిక లక్ష్యాలు (Curricular Goals)',
    subtitle: 'Page vi · CG-1 నుండి CG-5',
    speakLang: 'te-IN',
    groupedBullets: [
      {
        group: 'CG-1: మౌఖిక భాషా నైపుణ్యాలను పెంపొందించుకోవడం',
        items: [
          '1.1: వివిధ సందర్భాల్లో సులభంగా, అర్థవంతంగా సంభాషించగలగడం.',
          '1.2: తరగతిలో చదివిన పాఠ్యాంశాల నుంచి కీలక అంశాలను సంక్షిప్తంగా వ్యక్తీకరించడం.',
          '1.3: మౌఖిక ప్రదర్శనలు (చూడండి – చెప్పండి, అతిథులను ఆహ్వానించడం, సంక్షిప్త ప్రసంగాలు, చర్చలు) చేయగలగడం.',
        ],
      },
      {
        group: 'CG-2: పరిచిత, అపరిచిత రచనలు చదివి అర్థం చేసుకోవడం, వ్యక్తపరచడం',
        items: [
          '2.1: వివిధ రచనలను అర్థం చేసుకోవడానికి ఊహించడం, అంచనా వేయడం, దృశ్యీకరణ (Visualisation) అమలుచేయడం.',
          '2.2: కీలక అంశాలను అర్థం చేసుకోవడం మరియు సారాంశాన్ని గ్రహించడం.',
        ],
      },
      {
        group: 'CG-3: సరళమైన, అర్థవంతమైన వాక్యాలు రాయగల సామర్థ్యం',
        items: [
          '3.1: వాక్యాలను క్రమంలో రాయడం, శీర్షికలు గుర్తించడం, ప్రారంభం/ముగింపు తెలుసుకోవడం, పేరాలు రూపొందించడం.',
          '3.2: చదివిన తర్వాత అవగాహన, ఆలోచనలు స్పష్టంగా వ్యక్తపరిచే పేరాలు రాయడం.',
          '3.3: పోస్టర్లు, ఆహ్వాన పత్రాలు, సరళమైన కవితలు, కథలు, సంభాషణలు రూపొందించడం.',
          '3.4: రచనలో తగిన వ్యాకరణం, సరైన వాక్య నిర్మాణాన్ని ఉపయోగించడం.',
        ],
      },
      {
        group: 'CG-4: విస్తృతమైన పదసంపదను సంపాదించడం',
        items: [
          '4.1: పదాల అర్థాలను చర్చిస్తూ, వివిధ రకాల రచనలను చదవడం ద్వారా పదసంపదను అభివృద్ధి చేయడం.',
          '4.2: ఇతర విషయాలను వినడం మరియు చదవడం ద్వారా పదాల అర్థాలను చర్చించి పదసంపదను అభివృద్ధి చేయడం.',
        ],
      },
      {
        group: 'CG-5: చదవడంలో ఆసక్తి మరియు అభిరుచిని అభివృద్ధి చేయడం',
        items: [
          '5.1: ఇంట్లో చదవడానికి గ్రంథాలయం నుండి క్రమం తప్పకుండా పుస్తకాలను తీసుకోవడం.',
          '5.2: గ్రంథాలయంలోని పుస్తకాలను చదవడంలో ఆసక్తిని ప్రదర్శించడం.',
        ],
      },
    ],
  },
  {
    id: 'outcomes',
    label: 'అభ్యసన ఫలితాలు',
    emoji: '🌟',
    title: 'ఆశించిన అభ్యసన ఫలితాలు (Learning Outcomes)',
    subtitle: 'Page vii · 7 ప్రధాన సామర్థ్యాలు',
    speakLang: 'te-IN',
    groupedBullets: [
      {
        group: '1. వినడం, ఆలోచించి మాట్లాడడం',
        items: [
          'విన్న, చూసిన, చదివిన అంశాలను క్రమపద్ధతిలో సొంతమాటల్లో చెప్పాలి.',
          'గేయాలు, పాటలు, కథలు, సంభాషణలు, చిత్రాల గురించి స్వేచ్ఛగా మాట్లాడాలి, ప్రశ్నించాలి, చర్చించాలి.',
        ],
      },
      {
        group: '2. చదవడం, వ్యక్తపరచడం',
        items: [
          'గేయం, కథ, సంభాషణ, కథనం, దరఖాస్తు, ఆత్మకథ, వ్యాసం, పద్యం ధారాళంగా చదవాలి.',
          'వార్తా పత్రికలు, సమాచార పట్టికలు, బాలసాహిత్యం, ప్రకటనలు చదివి మాట్లాడాలి.',
        ],
      },
      {
        group: '3. పదజాలం',
        items: [
          'నూతన పదాలను సొంత వాక్యాల్లో ఉపయోగించాలి; నిఘంటువు ద్వారా అర్థాలు తెలుసుకోవాలి.',
        ],
      },
      {
        group: '4. స్వీయరచన',
        items: [
          'పాత్రలు, స్థలాలు, సంఘటనల సారాంశాలు మరియు పండుగల గురించి సొంత మాటల్లో రాయాలి.',
        ],
      },
      {
        group: '5. సృజనాత్మకత',
        items: [
          'గేయాలను, కథలను పొడిగించాలి; ఆహ్వాన పత్రాలు, ప్రకటన బోర్డులు, అభినందన పత్రాలు, మాస్క్‌లు తయారు చేయాలి.',
        ],
      },
      {
        group: '6. ప్రశంస',
        items: [
          'ఇతరుల ఆలోచనలను, సంస్కృతీ సంప్రదాయాలను గౌరవించి, మంచి పనులను అభినందించాలి.',
        ],
      },
      {
        group: '7. భాషాంశాలు',
        items: [
          'నామవాచకాలు, సర్వనామాలు, విశేషణాలు, క్రియ, కాలం, విభక్తి, అవ్యయం, విరామచిహ్నాలు గుర్తించి వాక్యాల్లో ఉపయోగించాలి.',
        ],
      },
    ],
  },
  {
    id: 'mindmap-te',
    label: 'భావనాపటం',
    emoji: '🧠',
    title: 'భావనా పటం – 4వ తరగతి (పేజీ 44)',
    subtitle: 'తెలుగు వికాసం · పాఠాలు 6–9 (CG-1 నుండి CG-5 సమగ్ర సమీక్ష)',
    image: '/images/textbook/telugu/back/c4_mindmap_telugu.jpg',
    speakLang: 'te-IN',
    groupedBullets: [
      {
        group: 'CG-1: మౌఖిక భాషా నైపుణ్యాల అభివృద్ధి',
        items: [
          '1. సంక్రాంతి పండుగ గురించి సొంతమాటల్లో చెప్పగలరు.',
          '2. పద్యాలను రాగయుక్తంగా, భావయుక్తంగా పాడగలరు. భావాలను సొంతమాటల్లో చెప్పగలరు.',
          '3. బారిష్టర్ పార్వతీశం పాఠంలోని సంఘటనలను సొంతమాటల్లో చెప్పగలరు.',
          '4. రాజు – కవి పాఠం సారాంశాన్ని సొంతమాటల్లో చెప్పగలరు.',
        ],
      },
      {
        group: 'CG-2: చదివి అర్థం చేసుకోవడం–వ్యక్తపరచడం',
        items: [
          '1. ముగ్గుల్లో సంక్రాంతిపాఠాన్ని ధారాళంగా చదవగలరు. ప్రశ్నలకు జవాబులు చెప్పగలరు, రాయగలరు.',
          '2. పద్యరత్నాలలోని పద్యాలకు భావాలను చదివి అర్థం చేసుకోగలరు. ప్రశ్నలకు జవాబులు రాయగలరు.',
          '3. బారిష్టర్ పార్వతీశం పాఠాన్ని ధారాళంగా చదవగలరు. గేయకథను చదివి ప్రశ్నలకు జవాబులు రాయగలరు.',
          '4. రాజు–కవి పద్య భావాలను చదవగలరు. పేరాను చదివి, ప్రశ్నలకు జవాబులు రాయగలరు.',
        ],
      },
      {
        group: 'CG-3: స్వీయరచన సామర్థ్యం అభివృద్ధి',
        items: [
          '1. సంక్రాంతి పండుగ విశిష్టతను రాయగలరు. విశేషణాలను ఉపయోగించి సొంతవాక్యాలు రాయగలరు.',
          '2. పద్య భావాలను సొంత మాటలలో రాయగలరు. భూత, భవిష్యత్, వర్తమాన కాలాలను అవగాహన చేసుకొని, క్రియాపదాలను రాయగలరు.',
          '3. బారిష్టర్ పార్వతీశం పాఠంలోని సంఘటనలను సొంతమాటల్లో రాయగలరు. సమాపక, అసమాపక క్రియలను ఉపయోగించి వాక్యాలు రాయగలరు.',
          '4. రాజు – కవి పాఠంలోని పాత్రల గురించి సొంతమాటల్లో రాయగలరు. నామవాచకం, సర్వనామం, క్రియ, విశేషణాలను గుర్తించి రాయగలరు.',
        ],
      },
      {
        group: 'CG-4: పదజాలాభివృద్ధి',
        items: [
          '1. ముగ్గుల్లో సంక్రాంతి పాఠ్యపదాలకు అర్థాలను రాయగలరు. వాటితో సొంత వాక్యాలు రాయగలరు.',
          '2. పద్యరత్నాలలోని పద్యభావాలకు పాదాలను గుర్తించి, వాటిలోని పదాలకు అర్థాలు రాయగలరు.',
          '3. ఒకే హల్లును ఉపయోగించి అర్థవంతమైన వాక్యాలను రాయగలరు.',
          '4. రాజు–కవి పాఠంలోని పదాలకు అర్థాలు రాసి, సొంత వాక్యాలు రాయగలరు.',
        ],
      },
      {
        group: 'CG-5: పఠనాసక్తి – పఠనాభిరుచి',
        items: [
          '1. సౌరమానం, చాంద్రమానం గురించి తెలుసుకుంటారు. మరింత సమాచారం కొరకు గ్రంథాలయ పుస్తకాలు చదవగలరు.',
          '2. పరోపకార జీవుల గురించి తెలుసుకుంటారు. మరింత సమాచారంకొరకు గ్రంథాలయ పుస్తకాలు చదవగలరు.',
          '3. భారతీయ రైల్వే వ్యవస్థ గురించి తెలుసుకుంటారు. మరింత సమాచారం కొరకు గ్రంథాలయ పుస్తకాలు చదవగలరు.',
          '4. శ్రీకృష్ణదేవరాయలవారి గురించి తెలుసుకుంటారు. మరింత సమాచారం కొరకు గ్రంథాలయ పుస్తకాలు చదవగలరు.',
        ],
      },
    ],
  },
  {
    id: 'en-index',
    label: 'Contents',
    emoji: '📑',
    title: 'BLOSSOMS – 4 · English Reader (Semester-2)',
    subtitle: 'Contents (Page 45) · QR: Teacher T4V8T5 · Student Q5Q1M6',
    speakLang: 'en-IN',
    indexRows: [
      {
        sno: '5',
        title: 'The Magic Fish',
        focus: 'Greed brings grief · Past Tense & Present Continuous',
        month: 'November',
        page: '47–61',
        lessonId: 'en-c4-u05',
      },
      {
        sno: '6',
        title: 'The Seed of Truth',
        focus: 'Honesty is the best policy · Future Tense',
        month: 'December',
        page: '62–74',
        lessonId: 'en-c4-u06',
      },
      {
        sno: '7',
        title: 'Birbal Caught the Thief',
        focus: 'Wisdom & wit · Past Continuous & Subject-Verb',
        month: 'Dec–Jan',
        page: '75–87',
        lessonId: 'en-c4-u07',
      },
      {
        sno: '8',
        title: 'The Tree and the River',
        focus: 'Protect nature · Adverbs of Place & Linkers',
        month: 'February',
        page: '88–106',
        lessonId: 'en-c4-u08',
      },
      {
        sno: '9',
        title: 'Revision',
        focus: 'Comprehensive review',
        month: 'Mar–Apr',
        page: '—',
      },
      {
        sno: '10',
        title: 'Mind Map',
        focus: 'Visual summary of Units 5–8',
        page: '107',
      },
    ],
    indexNote: 'ALL of English – Blossoms – 4 (Units 5–8 & Mind Map, pp. 45–107) is 100% COMPLETE!',
  },
  {
    id: 'en-goals',
    label: 'NEP & Goals',
    emoji: '🎯',
    title: 'National Education Policy 2020 — Language & Literacy Goals',
    subtitle: 'Page 46 · CG-1 to CG-4 (C-1.1 to C-4.1)',
    speakLang: 'en-IN',
    paragraphs: [
      'This textbook is prepared in accordance with the National Education Policy (NEP) 2020 and the National Curriculum Framework for School Education (NCF-SE) 2023, highlighting the key principles and goals of language education. Language education lies at the heart of children’s thinking, communication, and cultural understanding. Language helps learners express ideas, understand others, and connect with their family, community, nation, and the wider world.',
      'As emphasized in NEP 2020, learning languages strengthens oracy and literacy, builds effective communication skills, and supports creative expression. Multilingual learning enhances children’s thinking abilities, cultural awareness, and respect for diversity. Language education also helps children develop a strong sense of identity and belonging, while appreciating different cultures and traditions.',
    ],
    groupedBullets: [
      {
        group: 'CG-1: Sustains effective communication skills for day-to-day interactions, enhancing their oral ability to express ideas',
        items: [
          'C-1.1: Listens to poems, stories and conversations, and identifies important ideas in them',
          'C-1.2: Comprehends narrated/read out stories, and identifies characters, storyline, and key aspects',
          'C-1.3: Converses meaningfully and coherently',
          'C-1.4: Makes oral presentations and participates in group discussions',
        ],
      },
      {
        group: 'CG-2: Develops fluency in reading and the ability to read with comprehension',
        items: [
          'C-2.1: Develops further phonological awareness by blending phonemes or syllables into words and segmenting words into phonemes or syllables',
          'C-2.2: Examines the basic structure of the text and recognises words and sentences in print, and basic punctuation marks',
          'C-2.3: Reads stories and passages fluently and accurately with appropriate pauses',
          'C-2.4: Comprehends the meaning of stories, poems, and story posters',
          'C-2.5: Demonstrates interest in picking up and reading a variety of children’s books',
        ],
      },
      {
        group: 'CG-3: Develops the ability to express understanding, experiences, feelings and ideas in writing',
        items: [
          'C-3.1: Writes a paragraph to express understanding and experiences',
          'C-3.2: Creates simple posters, invites, and instructions, with appropriate information and purpose',
          'C-3.3: Writes stories, poems, and conversations based on imagination and experiences',
        ],
      },
      {
        group: 'CG-4: Develops a wide range of vocabulary in various contexts and through different sources',
        items: [
          'C-4.1: Discusses meanings of words and develops vocabulary by listening to and reading a variety of texts in other content areas',
        ],
      },
    ],
  },
  {
    id: 'en-mindmap',
    label: 'Mind Map',
    emoji: '🧠',
    title: 'Class 4 English — MIND MAP (Page 107)',
    subtitle: '5. The Magic Fish · 6. The Seed of Truth · 7. Birbal Caught the Thief · 8. The Tree and the River',
    image: '/images/textbook/english/back/c4_mindmap_english.jpg',
    speakLang: 'en-IN',
    groupedBullets: [
      {
        group: 'CG-1: Listening & Speaking Skills',
        items: [
          'Listen to instructions and respond appropriately in classroom interactions.',
          'Understand the importance of nature and the need to protect it.',
          'Listen to a news item and respond to related questions.',
          'Arrange words in alphabetical order and create word chains.',
          'Listen to a short story and respond.',
          'Understand and use “may” to express probability.',
          'Recite and enjoy the rhythm of a poem.',
        ],
      },
      {
        group: 'CG-2: Reading Fluency & Comprehension',
        items: [
          'Read and comprehend a story and understand the consequences of greed.',
          'Use “-ing” forms to describe ongoing actions and apply quotation marks correctly.',
          'Recite a poem with appropriate expression and intonation.',
          'Read and understand a story, and identify related vocabulary.',
          'Write correct spellings of commonly used words.',
          'Read and comprehend a story, follow simple instructions, and respond appropriately.',
        ],
      },
      {
        group: 'CG-3: Creative Writing & Expression',
        items: [
          'Develop simple conversations and participate in discussions about ongoing activities.',
          'Write a simple recipe for preparing a drink.',
          'Prepare an invitation card independently.',
          'Describe a poster clearly in English.',
        ],
      },
      {
        group: 'CG-4: Vocabulary & Grammar Development',
        items: [
          'Learn unfamiliar words in context and use them appropriately.',
          'Sequence events of a story and solve puzzles using opposites.',
          'Read and comprehend simple texts, inferring meanings using context clues.',
          'Use a dictionary to find meanings and spellings and apply them in writing.',
          'Identify and use adverbs of place correctly.',
          'Write a letter using a guided sequence of ideas.',
          'Use the past continuous tense appropriately.',
          'Apply subject-verb agreement based on number and person.',
          'Form opposites using prefixes.',
          'Understand and use the simple future tense.',
        ],
      },
    ],
  },
  {
    id: 'en-duties',
    label: 'Duties & RTE',
    emoji: '⚖️',
    title: 'Fundamental Duties & RTE Act, 2009 (English)',
    subtitle: 'Constitution of India, Part IV A (Article 51 A) · In force 1st April 2010 in AP',
    speakLang: 'en-IN',
    bullets: [
      {heading: '(a)', text: 'to abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem;'},
      {heading: '(b)', text: 'to cherish and follow the noble ideals which inspired our national struggle for freedom;'},
      {heading: '(c)', text: 'to uphold and protect the sovereignty, unity and integrity of India;'},
      {heading: '(d)', text: 'to defend the country and render national service when called upon to do so;'},
      {heading: '(e)', text: 'to promote harmony and the spirit of common brotherhood amongst all the people of India transcending religious, linguistic and regional or sectional diversities; to renounce practices derogatory to the dignity of women;'},
      {heading: '(f)', text: 'to value and preserve the rich heritage of our composite culture;'},
      {heading: '(g)', text: 'to protect and improve the natural environment including forests, lakes, rivers and wild life, and to have compassion for living creatures;'},
      {heading: '(h)', text: 'to develop the scientific temper, humanism and the spirit of inquiry and reform;'},
      {heading: '(i)', text: 'to safeguard public property and to abjure violence.'},
      {heading: '(j)', text: 'to strive towards excellence in all spheres of individual and collective activity so that the nation constantly rises to higher levels of endeavour and achievement;'},
      {heading: '(k)', text: 'who is a parent or guardian, to provide opportunities for education to his child or, as the case may be ward between the age of six and fourteen years.'},
    ],
    groupedBullets: [
      {
        group: 'Important provisions of RTE Act, 2009 (6–14 years)',
        items: [
          'Ensure availability of schools within the reach of the children and improve school infrastructure facilities.',
          'Enroll children in the class appropriate to his/her age with special training if needed and equal access for children with special needs.',
          'No child shall be liable to pay any kind of fee, charges, or expenses; no test for admitting children.',
          'No removal of name, repetition in the same class, board exams, physical punishment, or mental harassment till completion of elementary education.',
          'Admission shall not be denied or delayed for lack of transfer/other certificates; eligible candidates alone appointed as teachers.',
          'No discrimination against children belonging to backward and marginalized communities; free of fear and anxiety.',
        ],
      },
    ],
  },
  {
    id: 'ma-index',
    label: 'Maths Index',
    emoji: '🔢',
    title: 'Maths Class 4 (గణితం) — Contents',
    subtitle: 'Ready for Table of Contents PDF upload',
    speakLang: 'en-IN',
    paragraphs: [
      'Upload the Contents / Index pages from your 4 TB Maths + EVS (306 pp) and 4 WB Maths + EVS (174 pp) PDFs to populate all clickable Class 4 Maths units here.',
    ],
  },
  {
    id: 'evs-index',
    label: 'EVS Index',
    emoji: '🌿',
    title: 'EVS Class 4 (పరిసరాల విజ్ఞానం) — Contents',
    subtitle: 'Bilingual · Ready for Table of Contents PDF upload',
    speakLang: 'te-IN',
    paragraphs: [
      'Upload the Contents / Index pages from your 4 TB Maths + EVS (306 pp) and 4 WB Maths + EVS (174 pp) PDFs to populate all clickable Class 4 EVS chapters here.',
    ],
  },
];

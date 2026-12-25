// Child-friendly personality stories, in the same order as the uploaded portraits.
export interface Personality {
  nameEn: string; nameTe: string; filename: string;
  storyTe: string; storyEn: string; lessonTe: string; lessonEn: string;
  actionTe?: string; actionEn?: string;
}
const entries: [string,string,string,string,string,string][] = [
  [
    "Swami Vivekananda",
    "స్వామి వివేకానందుడు",
    "చిన్న నరేంద్రుడు కొత్త విషయాలు తెలుసుకోవడానికి ఇష్టపడేవాడు. ఒక చెట్టుపై దెయ్యం ఉందని విన్నప్పుడు, భయపడకుండా నిజం తెలుసుకోవాలని అనుకున్నాడు.",
    "Young Narendra loved learning. When he heard a story about a ghost in a tree, he wanted to find out the truth.",
    "నిన్ను నువ్వు నమ్ము.",
    "Believe in yourself."
  ],
  [
    "Subhas Chandra Bose",
    "సుభాష్ చంద్రబోస్",
    "సుభాష్ చిన్నప్పటి నుంచే దేశాన్ని ప్రేమించేవారు. పెద్దయ్యాక భారతదేశ స్వాతంత్ర్యం కోసం ధైర్యంగా పనిచేశారు.",
    "Subhas loved his country from childhood. He worked bravely for India's freedom.",
    "దేశాన్ని ప్రేమించు.",
    "Care for your country."
  ],
  [
    "Bhagat Singh",
    "భగత్ సింగ్",
    "భగత్ సింగ్ చిన్నప్పటి నుంచే స్వేచ్ఛను కోరుకున్నారు. పుస్తకాలు చదువుతూ దేశం గురించి ఆలోచించేవారు.",
    "Bhagat Singh cared about freedom from a young age. He loved reading and thinking about his country.",
    "చదువు, ధైర్యంగా ఆలోచించు.",
    "Read and think bravely."
  ],
  [
    "Rani Lakshmibai",
    "రాణి లక్ష్మీబాయి",
    "మణికర్ణిక చిన్నప్పుడే గుర్రపు స్వారీ నేర్చుకున్నారు. తరువాత ఝాన్సీ రాణిగా ధైర్యానికి ప్రతీకగా నిలిచారు.",
    "Manikarnika learned horse riding as a child. As the queen of Jhansi, she became known for courage.",
    "ధైర్యంగా ఉండు.",
    "Be courageous."
  ],
  [
    "Mahatma Gandhi",
    "మహాత్మా గాంధీ",
    "చిన్న గాంధీ నిజం చెప్పడం ఎంత ముఖ్యమో నేర్చుకున్నారు. పెద్దయ్యాక సత్యం, అహింస మార్గంలో దేశ స్వాతంత్ర్యం కోసం పనిచేశారు.",
    "Young Gandhi learned the importance of truth. He worked for freedom through truth and nonviolence.",
    "నిజం చెప్పు, శాంతిని పాటించు.",
    "Tell the truth and choose peace."
  ],
  [
    "Sardar Patel",
    "సర్దార్ వల్లభభాయ్ పటేల్",
    "పటేల్ దేశ ప్రజలందరూ కలిసి ఉండాలని కోరుకున్నారు. స్వాతంత్ర్యం తరువాత సంస్థానాలను భారతదేశంలో కలపడంలో ముఖ్యమైన పాత్ర పోషించారు.",
    "Patel wanted people to stay united. He helped bring many princely states together in India.",
    "కలిసి ఉంటే బలం.",
    "Together we are stronger."
  ],
  [
    "B. R. Ambedkar",
    "డా. బి. ఆర్. అంబేద్కర్",
    "అంబేద్కర్ ఎన్నో కష్టాల మధ్య చదువుకున్నారు. అందరికీ సమాన హక్కులు ఉండాలని కృషి చేశారు. భారత రాజ్యాంగ నిర్మాణంలో కీలక పాత్ర పోషించారు.",
    "Ambedkar studied despite many difficulties. He worked for equality and helped frame India's Constitution.",
    "చదువు, అందరినీ సమానంగా చూడు.",
    "Learn and treat everyone equally."
  ],
  [
    "Alluri Sitarama Raju",
    "అల్లూరి సీతారామరాజు",
    "అల్లూరి అడవుల్లో నివసించే ప్రజల కష్టాలను తెలుసుకున్నారు. వారి హక్కుల కోసం ధైర్యంగా నిలబడ్డారు.",
    "Alluri learned about the difficulties of forest communities. He stood up for their rights.",
    "ఇతరుల కోసం నిలబడు.",
    "Stand up for others."
  ],
  [
    "Potti Sriramulu",
    "పొట్టి శ్రీరాములు",
    "శ్రీరాములు సేవ, సత్యం విలువలను పాటించారు. తెలుగు ప్రజల కోసం ప్రత్యేక రాష్ట్రం ఏర్పడాలని కృషి చేశారు.",
    "Sriramulu valued service and truth. He worked for a separate state for Telugu-speaking people.",
    "సేవాభావం పెంచుకో.",
    "Serve others."
  ],
  [
    "Rani Rudrama Devi",
    "రాణి రుద్రమదేవి",
    "రుద్రమదేవి కాకతీయ రాజ్యాన్ని పాలించారు. ఆమె ధైర్యంగా ప్రజల బాధ్యతను చేపట్టారు.",
    "Rudrama Devi ruled the Kakatiya kingdom. She took responsibility for her people with courage.",
    "బాధ్యతగా ఉండు.",
    "Be responsible."
  ],
  [
    "Tanguturi Prakasam",
    "టంగుటూరి ప్రకాశం పంతులు",
    "ప్రకాశం పంతులు న్యాయవాదిగా పనిచేశారు. స్వాతంత్ర్య ఉద్యమంలో ధైర్యంగా పాల్గొని ఆంధ్ర కేసరిగా పేరు పొందారు.",
    "Prakasam worked as a lawyer. His courage in the freedom movement earned him the name Andhra Kesari.",
    "న్యాయం కోసం నిలబడు.",
    "Stand for justice."
  ],
  [
    "Gurajada Apparao",
    "గురజాడ అప్పారావు",
    "గురజాడ ప్రజలకు అర్థమయ్యే భాషలో రచనలు చేశారు. మనుషుల మధ్య సమానత్వం, మంచితనం గురించి రాశారు.",
    "Gurajada wrote in language people could understand. His works encouraged equality and kindness.",
    "మనుషులను ప్రేమించు.",
    "Care for people."
  ],
  [
    "Kandukuri Veeresalingam",
    "కందుకూరి వీరేశలింగం",
    "వీరేశలింగం సమాజంలో మార్పు కోసం పనిచేశారు. బాలికల విద్యకు, మహిళల హక్కులకు మద్దతు ఇచ్చారు.",
    "Veeresalingam worked for social reform. He supported girls' education and women's rights.",
    "అందరికీ చదువు అందాలి.",
    "Everyone deserves education."
  ],
  [
    "Bapu and Ramana",
    "బాపు – రమణ",
    "బాపు బొమ్మలు గీశారు, రమణ కథలు రాశారు. చిన్ననాటి స్నేహితులైన వీరిద్దరూ కలిసి ఎన్నో అందమైన కథలు, సినిమాలు రూపొందించారు.",
    "Bapu drew pictures and Ramana wrote stories. The childhood friends worked together to create many memorable stories and films.",
    "స్నేహం, కలిసి పనిచేయడం గొప్పవి.",
    "Friendship and teamwork are special."
  ],
  [
    "Sarvepalli Radhakrishnan",
    "సర్వేపల్లి రాధాకృష్ణన్",
    "రాధాకృష్ణన్ గొప్ప ఉపాధ్యాయుడు. తరువాత భారత రాష్ట్రపతి అయ్యారు. ఆయన పుట్టినరోజును మనం ఉపాధ్యాయ దినోత్సవంగా జరుపుకుంటాం.",
    "Radhakrishnan was a teacher who later became President of India. We celebrate Teachers' Day on his birthday.",
    "గురువులను గౌరవించు.",
    "Respect your teachers."
  ],
  [
    "M. Visvesvaraya",
    "మోక్షగుండం విశ్వేశ్వరయ్య",
    "విశ్వేశ్వరయ్య గొప్ప ఇంజనీర్. నీటిని సద్వినియోగం చేసే నిర్మాణాల కోసం కృషి చేశారు.",
    "Visvesvaraya was an engineer. He worked on projects to manage water and help communities.",
    "క్రమశిక్షణతో పనిచేయి.",
    "Work with discipline."
  ],
  [
    "A. P. J. Abdul Kalam",
    "డా. ఏ.పి.జె. అబ్దుల్ కలాం",
    "కలాం చిన్నప్పుడు వార్తాపత్రికలు పంచుతూ చదువుకున్నారు. కష్టపడి చదివి శాస్త్రవేత్తగా, భారత రాష్ట్రపతిగా ఎదిగారు.",
    "Kalam delivered newspapers as a child while studying. He became a scientist and President of India.",
    "పెద్ద కలలు కను, కష్టపడి చదువు.",
    "Dream big and work hard."
  ],
  [
    "C. V. Raman",
    "సి. వి. రామన్",
    "రామన్ కాంతి ఎలా పనిచేస్తుందో తెలుసుకోవాలని పరిశోధించారు. ఆయన ఆవిష్కరణకు నోబెల్ బహుమతి లభించింది.",
    "Raman studied how light behaves. His discovery earned him a Nobel Prize.",
    "ప్రశ్నలు అడుగు.",
    "Ask questions."
  ],
  [
    "Srinivasa Ramanujan",
    "శ్రీనివాస రామానుజన్",
    "రామానుజన్‌కు చిన్నప్పటి నుంచే గణితం అంటే ఇష్టం. ఎన్నో కొత్త గణిత సూత్రాలను కనుగొన్నారు.",
    "Ramanujan loved mathematics from childhood. He discovered many new mathematical ideas.",
    "ఇష్టంతో నేర్చుకో.",
    "Learn with curiosity."
  ],
  [
    "Vikram Sarabhai",
    "విక్రమ్ సారాభాయ్",
    "సారాభాయ్‌కు ఆకాశం, అంతరిక్షం అంటే ఆసక్తి. భారతదేశంలో అంతరిక్ష పరిశోధన అభివృద్ధికి కృషి చేశారు.",
    "Sarabhai was interested in space. He helped develop India's space research.",
    "కొత్త విషయాలను అన్వేషించు.",
    "Explore new things."
  ],
  [
    "Homi Bhabha",
    "హోమీ భాభా",
    "భాభా భౌతిక శాస్త్రాన్ని ఎంతో ఇష్టపడ్డారు. భారతదేశంలో శాస్త్రీయ పరిశోధన సంస్థలను నిర్మించడంలో సహాయపడ్డారు.",
    "Bhabha loved physics. He helped build institutions for scientific research in India.",
    "విజ్ఞానాన్ని పెంచుకో.",
    "Value science."
  ],
  [
    "M. S. Swaminathan",
    "ఎం. ఎస్. స్వామినాథన్",
    "స్వామినాథన్ వ్యవసాయ శాస్త్రవేత్త. రైతులకు ఉపయోగపడే పంటల పరిశోధన ద్వారా ఆహార ఉత్పత్తి పెరగడానికి సహాయపడ్డారు.",
    "Swaminathan was an agricultural scientist. His research helped farmers grow more food.",
    "రైతులను గౌరవించు.",
    "Respect farmers."
  ],
  [
    "Janaki Ammal",
    "జానకి అమ్మాళ్",
    "జానకి అమ్మాళ్ మొక్కలను అధ్యయనం చేశారు. ఆమె పరిశోధన వృక్షశాస్త్రానికి ఎంతో ఉపయోగపడింది.",
    "Janaki Ammal studied plants. Her research made important contributions to botany.",
    "ప్రకృతిని తెలుసుకో.",
    "Learn about nature."
  ],
  [
    "Savitribai Phule",
    "సావిత్రిబాయి ఫూలే",
    "సావిత్రిబాయి బాలికలకు చదువు నేర్పారు. ఎన్నో అడ్డంకులు వచ్చినా విద్య కోసం పనిచేశారు.",
    "Savitribai taught girls and worked to make education available despite many obstacles.",
    "చదువును పంచుకో.",
    "Share knowledge."
  ],
  [
    "P. V. Sindhu",
    "పి. వి. సింధు",
    "సింధు చిన్నప్పటి నుంచే బ్యాడ్మింటన్ సాధన చేశారు. కష్టపడి ఆడి ఒలింపిక్ పతకాలు గెలుచుకున్నారు.",
    "Sindhu practised badminton from a young age. Her hard work helped her win Olympic medals.",
    "రోజూ సాధన చేయి.",
    "Practise every day."
  ],
  [
    "P. T. Usha",
    "పి. టి. ఉష",
    "ఉష పరుగులో ఎంతో సాధన చేశారు. భారతదేశానికి గర్వకారణమైన అథ్లెట్‌గా ఎదిగారు.",
    "Usha trained hard in running. She became a celebrated Indian athlete.",
    "పట్టుదలతో ముందుకు సాగు.",
    "Keep going."
  ],
  [
    "Mary Kom",
    "మేరీ కోమ్",
    "మేరీ కోమ్ క్రమంగా శిక్షణ తీసుకొని గొప్ప బాక్సర్‌గా ఎదిగారు. ఆమె ప్రపంచ స్థాయి విజయాలు సాధించారు.",
    "Mary Kom trained regularly and became a champion boxer. She achieved success around the world.",
    "కష్టపడితే ఎదగవచ్చు.",
    "Hard work helps you grow."
  ],
  [
    "Dhyan Chand",
    "ధ్యాన్ చంద్",
    "ధ్యాన్ చంద్ హాకీ ఆటలో ఎంతో నైపుణ్యం సాధించారు. భారత హాకీ జట్టుకు గొప్ప విజయాలు అందించారు.",
    "Dhyan Chand developed amazing hockey skills. He helped India achieve great success in the sport.",
    "సాధనతో నైపుణ్యం పెరుగుతుంది.",
    "Practice builds skill."
  ],
  [
    "Kalpana Chawla",
    "కల్పనా చావ్లా",
    "కల్పనకు చిన్నప్పటి నుంచే ఆకాశం అంటే ఆసక్తి. చదువుతో, పట్టుదలతో వ్యోమగామి అయ్యారు.",
    "Kalpana was fascinated by the sky as a child. Through study and determination, she became an astronaut.",
    "నీ కలలను అనుసరించు.",
    "Follow your dreams."
  ],
  [
    "M. S. Subbulakshmi",
    "ఎం. ఎస్. సుబ్బులక్ష్మి",
    "సుబ్బులక్ష్మి చిన్నప్పటి నుంచే సంగీతం నేర్చుకున్నారు. ఆమె గానం ఎంతోమందిని ఆనందింపజేసింది.",
    "Subbulakshmi learned music from childhood. Her singing brought joy to many people.",
    "కళను ప్రేమించు.",
    "Love the arts."
  ],
  [
    "Rabindranath Tagore",
    "రవీంద్రనాథ్ ఠాగూర్",
    "ఠాగూర్ కవితలు, కథలు, పాటలు రాశారు. పిల్లలు ప్రకృతిలో ఆనందంగా నేర్చుకోవాలని కోరుకున్నారు.",
    "Tagore wrote poems, stories and songs. He wanted children to learn joyfully in nature.",
    "ఆనందంగా నేర్చుకో.",
    "Learn with joy."
  ],
  [
    "Milkha Singh",
    "మిల్ఖా సింగ్",
    "మిల్ఖా సింగ్ ఎంతో సాధనతో గొప్ప పరుగుల వీరుడయ్యారు. ఆయన పట్టుదల అందరికీ స్ఫూర్తి.",
    "Milkha Singh became a great runner through dedicated practice. His determination inspired many.",
    "పట్టుదల వదలకు.",
    "Never give up."
  ],
  [
    "Durgabai Deshmukh",
    "దుర్గాబాయి దేశ్‌ముఖ్",
    "దుర్గాబాయి చిన్నప్పటి నుంచే సేవా కార్యక్రమాల్లో పాల్గొన్నారు. మహిళల విద్య కోసం కృషి చేశారు.",
    "Durgabai took part in public service from a young age. She worked to educate women.",
    "ఇతరులకు సహాయం చేయి.",
    "Help others."
  ],
  [
    "Kapil Dev",
    "కపిల్ దేవ్",
    "కపిల్ దేవ్ భారత క్రికెట్ జట్టుకు నాయకత్వం వహించారు. 1983లో జట్టు ప్రపంచ కప్ గెలిచింది.",
    "Kapil Dev led India's cricket team. Together they won the 1983 World Cup.",
    "జట్టుతో కలిసి ఆడు.",
    "Work as a team."
  ],
  [
    "Sachin Tendulkar",
    "సచిన్ టెండూల్కర్",
    "సచిన్ చిన్నప్పటి నుంచే క్రికెట్ సాధన చేశారు. క్రమశిక్షణతో భారత జట్టుకు ఆడారు.",
    "Sachin practised cricket from childhood. His discipline helped him play for India.",
    "ఇష్టమైన పనిని సాధన చేయి.",
    "Practise what you love."
  ],
  [
    "M. S. Dhoni",
    "ఎం. ఎస్. ధోనీ",
    "ధోనీ ప్రశాంతంగా ఆలోచించే నాయకుడు. ఆయన నాయకత్వంలో భారత జట్టు 2011 క్రికెట్ ప్రపంచ కప్ గెలిచింది.",
    "Dhoni was a calm cricket captain. Under his leadership, India won the 2011 World Cup.",
    "ప్రశాంతంగా ఆలోచించు.",
    "Think calmly."
  ],
  [
    "Viswanathan Anand",
    "విశ్వనాథన్ ఆనంద్",
    "ఆనంద్ చిన్నప్పుడే చదరంగం నేర్చుకున్నారు. సాధనతో ప్రపంచ చదరంగ ఛాంపియన్ అయ్యారు.",
    "Anand learned chess as a child. With practice he became a world chess champion.",
    "ఆలోచించి నిర్ణయం తీసుకో.",
    "Think before you decide."
  ],
  [
    "Pingali Venkaiah",
    "పింగళి వెంకయ్య",
    "పింగళి వెంకయ్య భారత జాతీయ పతాకం రూపకల్పనకు ముఖ్యమైన నమూనాను రూపొందించారు. ఆయన దేశభక్తితో పనిచేశారు.",
    "Pingali Venkaiah designed an important early version of India's national flag. He worked with love for his country.",
    "దేశాన్ని గౌరవించు.",
    "Respect your country."
  ],
  [
    "Yellapragada Subbarow",
    "యల్లాప్రగడ సుబ్బారావు",
    "సుబ్బారావు వైద్య పరిశోధకుడు. ఆయన పరిశోధనలు మందుల అభివృద్ధికి సహాయపడ్డాయి.",
    "Subbarow was a medical researcher. His work helped develop important medicines.",
    "విజ్ఞానంతో సేవ చేయి.",
    "Use knowledge to help others."
  ],
  [
    "Neeraj Chopra",
    "నీరజ్ చోప్రా",
    "నీరజ్ జావెలిన్ త్రోలో ఎంతో సాధన చేశారు. ఒలింపిక్స్‌లో భారతదేశానికి స్వర్ణ పతకం అందించారు.",
    "Neeraj practised javelin throwing with dedication. He won an Olympic gold medal for India.",
    "సాధనతో లక్ష్యాన్ని చేరుకో.",
    "Practise to reach your goal."
  ]
];
const filenames = [
  "01-swami-vivekananda.webp",
  "02-subhas-chandra-bose.webp",
  "03-bhagat-singh.webp",
  "04-rani-lakshmibai.webp",
  "05-mahatma-gandhi.webp",
  "06-sardar-patel.webp",
  "07-br-ambedkar.webp",
  "08-alluri-sitarama-raju.webp",
  "09-potti-sriramulu.webp",
  "10-rani-rudrama-devi.webp",
  "11-tanguturi-prakasam.webp",
  "12-gurajada-apparao.webp",
  "13-kandukuri-veeresalingam.webp",
  "14-bapu-ramana.webp",
  "15-sarvepalli-radhakrishnan.webp",
  "16-m-visvesvaraya.webp",
  "17-apj-abdul-kalam.webp",
  "18-cv-raman.webp",
  "19-srinivasa-ramanujan.webp",
  "20-vikram-sarabhai.webp",
  "21-homi-bhabha.webp",
  "22-ms-swaminathan.webp",
  "23-janaki-ammal.webp",
  "24-savitribai-phule.webp",
  "25-pv-sindhu.webp",
  "26-pt-usha.webp",
  "27-mary-kom.webp",
  "28-dhyan-chand.webp",
  "29-kalpana-chawla.webp",
  "30-ms-subbulakshmi.webp",
  "31-rabindranath-tagore.webp",
  "32-milkha-singh.webp",
  "33-durgabai-deshmukh.webp",
  "34-kapil-dev.webp",
  "35-sachin-tendulkar.webp",
  "36-ms-dhoni.webp",
  "37-viswanathan-anand.webp",
  "38-pingali-venkayya.webp",
  "39-yellapragada-subbarow.webp",
  "40-neeraj-chopra.webp"
];
// Story extensions and activities in portrait order.
const learning: [string,string,string,string][] = [
  [
    "నరేంద్రుడు చదువు, వ్యాయామం, ఆలోచనలకు ప్రాధాన్యం ఇచ్చారు. స్వామి వివేకానందుడిగా ప్రపంచానికి భారతీయ ఆలోచనలను పరిచయం చేశారు. రామకృష్ణ మిషన్ ద్వారా సేవకు కృషి చేశారు.",
    "Narendra valued study, exercise and reflection. As Swami Vivekananda he shared Indian ideas with the world and founded the Ramakrishna Mission to encourage service.",
    "ఒక కొత్త ప్రశ్న అడుగు; ఒకరికి సహాయం చేయి.",
    "Ask a new question and help someone."
  ],
  [
    "సుభాష్ ఉన్నత ఉద్యోగం కంటే దేశ స్వాతంత్ర్యానికి ప్రాధాన్యం ఇచ్చారు. ప్రజలను ఒక లక్ష్యం కోసం ఏకం చేయడానికి కృషి చేశారు.",
    "Subhas chose the freedom movement over a prestigious career. He worked to unite people around a common goal.",
    "నీ లక్ష్యం కోసం ఒక చిన్న అడుగు వేయి.",
    "Take one small step towards your goal."
  ],
  [
    "భగత్ సింగ్ పుస్తకాలను ప్రేమించారు. సమాజంలోని అసమానతలను ప్రశ్నించారు. చదువు ద్వారా స్వేచ్ఛ, న్యాయం గురించి ఆలోచించారు.",
    "Bhagat Singh loved books and questioned inequality. Through reading he explored ideas of freedom and justice.",
    "ఒక పుస్తకం చదివి కొత్త ఆలోచనను పంచుకో.",
    "Read a book and share a new idea."
  ],
  [
    "మణికర్ణిక గుర్రపు స్వారీ నేర్చుకున్నారు. ఝాన్సీ రాణిగా ప్రజల బాధ్యత చేపట్టి కష్టకాలంలో నాయకత్వం చూపారు.",
    "Manikarnika learned horse riding. As the queen of Jhansi she took responsibility for her people and showed leadership in difficult times.",
    "కష్టమైన పనిని చిన్న అడుగులతో ప్రయత్నించు.",
    "Try a difficult task one small step at a time."
  ],
  [
    "దక్షిణాఫ్రికాలో వివక్షను ఎదుర్కొన్న గాంధీ అహింసా ఉద్యమ పద్ధతులను అభివృద్ధి చేశారు. భారత స్వాతంత్ర్య ఉద్యమంలో సత్యానికి ప్రాధాన్యం ఇచ్చారు.",
    "After facing discrimination in South Africa, Gandhi developed methods of nonviolent protest. He placed truth at the heart of India's freedom movement.",
    "తప్పు జరిగితే నిజం చెప్పి సరిదిద్దు.",
    "If you make a mistake, tell the truth and put it right."
  ],
  [
    "పటేల్ రైతుల సమస్యలను విన్నారు. ఖేడా, బార్డోలీ ఉద్యమాల్లో ప్రజలను సంఘటితం చేశారు. స్వాతంత్ర్యం తరువాత సంస్థానాల విలీనంలో పాత్ర పోషించారు.",
    "Patel listened to farmers and organised people during the Kheda and Bardoli movements. After independence he helped integrate princely states into India.",
    "అందరినీ కలుపుకొని ఒక పని చేయి.",
    "Include everyone in a group activity."
  ],
  [
    "అంబేద్కర్ వివక్షను ఎదుర్కొన్నా చదువు కొనసాగించారు. ఉన్నత విద్యతో న్యాయం గురించి అధ్యయనం చేశారు. రాజ్యాంగ ముసాయిదా కమిటీకి అధ్యక్షుడిగా సేవ చేశారు.",
    "Ambedkar continued studying despite discrimination. He pursued higher education and chaired the drafting committee of India's Constitution.",
    "అందరినీ సమానంగా గౌరవించు.",
    "Treat every classmate with equal respect."
  ],
  [
    "అల్లూరి గిరిజన ప్రాంతాల్లో ప్రజల జీవనాన్ని తెలుసుకున్నారు. వారి హక్కులపై వలస పాలనలో వచ్చిన ఆంక్షలకు వ్యతిరేకంగా ఉద్యమానికి నాయకత్వం వహించారు.",
    "Alluri learned about life in tribal communities. He led resistance against colonial restrictions affecting their rights and livelihoods.",
    "ఇతరుల సమస్యలను శ్రద్ధగా విను.",
    "Listen carefully when someone explains a problem."
  ],
  [
    "పొట్టి శ్రీరాములు సేవా కార్యక్రమాల్లో పాల్గొన్నారు. సత్యం, అహింసకు ప్రాధాన్యం ఇచ్చారు. తెలుగు మాట్లాడే ప్రజలకు ప్రత్యేక రాష్ట్రం కోసం కృషి చేశారు.",
    "Potti Sriramulu took part in public service and valued truth and nonviolence. He worked for a separate state for Telugu-speaking people.",
    "నీ సమాజానికి ఉపయోగపడే పని చేయి.",
    "Do something useful for your community."
  ],
  [
    "రుద్రమదేవి కాకతీయ రాజ్య పాలన బాధ్యత చేపట్టారు. ప్రజల రక్షణ, రాజ్య నిర్వహణలో నాయకత్వం చూపారు.",
    "Rudrama Devi ruled the Kakatiya kingdom. She took responsibility for governance and protection, showing leadership in challenging times.",
    "నీకు అప్పగించిన పనిని బాధ్యతగా పూర్తి చేయి.",
    "Complete a responsibility you have been given."
  ],
  [
    "ప్రకాశం పంతులు న్యాయవాదిగా పనిచేశారు. స్వాతంత్ర్య ఉద్యమంలో పాల్గొని ఆంధ్ర కేసరిగా పేరు పొందారు. తరువాత ఆంధ్ర రాష్ట్ర తొలి ముఖ్యమంత్రి అయ్యారు.",
    "Prakasam worked as a lawyer and joined the freedom movement. Known as Andhra Kesari, he later became the first chief minister of Andhra State.",
    "అన్యాయం కనిపిస్తే నమ్మకమైన పెద్దలకు చెప్పు.",
    "Speak to a trusted adult when you see unfairness."
  ],
  [
    "గురజాడ ప్రజలు మాట్లాడే భాషలో రచనలు చేశారు. కన్యాశుల్కం నాటకం ద్వారా సామాజిక సమస్యలను చర్చకు తెచ్చారు. సాహిత్యం మార్పుకు దారి చూపగలదని చూపించారు.",
    "Gurajada wrote in everyday language. His play Kanyasulkam brought social problems into public discussion, showing how literature can encourage change.",
    "నీ మాటల్లో ఒక మంచి సందేశం రాయి.",
    "Write a kind message in your own words."
  ],
  [
    "వీరేశలింగం రచయితగా, సంఘ సంస్కర్తగా పనిచేశారు. బాలికల విద్యకు, వితంతు పునర్వివాహాలకు మద్దతు ఇచ్చారు.",
    "Veeresalingam was a writer and reformer. He supported girls' education and widow remarriage, working to challenge unfair customs.",
    "అందరికీ నేర్చుకునే అవకాశం ఇవ్వు.",
    "Encourage everyone to participate in learning."
  ],
  [
    "బాపు బొమ్మలకు జీవం పోశారు; ముళ్లపూడి వెంకటరమణ కథలకు హాస్యం జోడించారు. చిన్ననాటి స్నేహితులైన వీరిద్దరూ కలిసి ఎన్నో సినిమాలు, కథలు రూపొందించారు.",
    "Bapu drew expressive pictures while Mullapudi Venkata Ramana wrote humorous stories. The childhood friends created films and stories together, showing the power of different talents.",
    "స్నేహితుడితో కలిసి ఒక కథకు బొమ్మ గీయి.",
    "Create a story and illustration with a friend."
  ],
  [
    "రాధాకృష్ణన్ తత్వశాస్త్రం చదివి ఉపాధ్యాయుడయ్యారు. విద్యార్థులకు ఆలోచించడం నేర్పే విద్యకు విలువ ఇచ్చారు. తరువాత భారత రాష్ట్రపతిగా సేవ చేశారు.",
    "Radhakrishnan studied philosophy and became a teacher. He valued education that encourages thought and later served as India's President.",
    "ఈ రోజు గురువును ఒక మంచి ప్రశ్న అడుగు.",
    "Ask your teacher a thoughtful question."
  ],
  [
    "విశ్వేశ్వరయ్య ఇంజనీరింగ్ చదివి నీటి నిర్వహణ, పరిశ్రమల అభివృద్ధికి కృషి చేశారు. కృష్ణరాజసాగర ఆనకట్ట నిర్మాణంలో ముఖ్య పాత్ర పోషించారు.",
    "Visvesvaraya studied engineering and worked on water management and industry. He played a major role in the construction of the Krishna Raja Sagara dam.",
    "ఒక పనిని మొదలుపెట్టే ముందు చిన్న ప్రణాళిక రాయి.",
    "Make a simple plan before starting a task."
  ],
  [
    "అబ్దుల్ కలాం రామేశ్వరంలో పెరిగారు. చిన్నప్పుడు వార్తాపత్రికలు పంచుతూ చదువుకున్నారు. విజ్ఞానంపై ఆసక్తితో శాస్త్రవేత్తగా ఎదిగి భారత రాష్ట్రపతిగా సేవ చేశారు.",
    "Kalam grew up in Rameswaram and delivered newspapers while studying. His curiosity led him to science, and he later served as India's President.",
    "నీ కలను రాసి దానికి సంబంధించిన ఒక విషయం నేర్చుకో.",
    "Write down a dream and learn one thing about it today."
  ],
  [
    "రామన్ కాంతి పదార్థాలపై పడినప్పుడు ఏమవుతుందో పరిశీలించారు. ప్రయోగాల ద్వారా రామన్ ప్రభావాన్ని కనుగొన్నారు. భౌతిక శాస్త్రంలో నోబెల్ బహుమతి పొందారు.",
    "Raman studied what happens when light interacts with matter. His experiments led to the Raman effect and the Nobel Prize in Physics.",
    "నీ చుట్టూ కాంతి ఎలా ప్రతిబింబిస్తుందో గమనించు.",
    "Observe how light reflects from objects around you."
  ],
  [
    "రామానుజన్ సంఖ్యలతో ఆడుకోవడం ఇష్టపడేవారు. స్వయంగా గణితం అభ్యసించి అనేక కొత్త ఫలితాలు కనుగొన్నారు. హార్డీతో కలిసి పరిశోధన చేశారు.",
    "Ramanujan loved exploring numbers. He taught himself advanced mathematics and discovered many results, later working with G. H. Hardy.",
    "ఒక సంఖ్యల పజిల్‌ను కొత్త పద్ధతిలో పరిష్కరించు.",
    "Try solving a number puzzle in a new way."
  ],
  [
    "సారాభాయ్ శాస్త్రీయ పరిశోధన ప్రజలకు ఉపయోగపడాలని కోరుకున్నారు. భారత అంతరిక్ష కార్యక్రమానికి పునాది వేశారు. అంతరిక్ష సాంకేతికతను విద్య, సమాచారానికి ఉపయోగించాలని భావించారు.",
    "Sarabhai wanted scientific research to benefit society. He helped establish India's space programme and saw space technology as a tool for education and communication.",
    "ఒక అంతరిక్ష ఆవిష్కరణ ప్రజలకు ఎలా ఉపయోగపడుతుందో తెలుసుకో.",
    "Find out how a space invention helps people."
  ],
  [
    "భాభా భౌతిక శాస్త్రంపై ఆసక్తితో పరిశోధనలు చేశారు. టాటా ఇన్‌స్టిట్యూట్ ఆఫ్ ఫండమెంటల్ రీసెర్చ్ స్థాపనలో కీలక పాత్ర పోషించారు.",
    "Bhabha studied physics and helped establish the Tata Institute of Fundamental Research. He built opportunities for scientific research in India.",
    "నీకు నచ్చిన శాస్త్ర విషయంపై ఒక ప్రశ్న రాయి.",
    "Write a question about a science topic you enjoy."
  ],
  [
    "స్వామినాథన్ వ్యవసాయ పరిశోధనను ఎంచుకున్నారు. మెరుగైన పంట రకాల అభివృద్ధికి కృషి చేసి భారత హరిత విప్లవంలో ముఖ్య పాత్ర పోషించారు.",
    "Swaminathan chose agricultural research. His work on improved crop varieties helped India's Green Revolution. He focused on farmers and food security.",
    "ఒక పంట ఎలా పండుతుందో రైతును అడిగి తెలుసుకో.",
    "Learn how a crop grows by asking a farmer."
  ],
  [
    "జానకి అమ్మాళ్ మొక్కలపై పరిశోధనలు చేశారు. వృక్షాల క్రోమోజోములు, పంటల వైవిధ్యాన్ని అధ్యయనం చేశారు. వృక్షశాస్త్రానికి ముఖ్యమైన సేవ చేశారు.",
    "Janaki Ammal studied plants, their chromosomes and crop diversity. Her work made important contributions to botany in India.",
    "ఒక మొక్కను గమనించి దాని ఆకుల గురించి రాయి.",
    "Observe a plant and write about its leaves."
  ],
  [
    "సావిత్రిబాయి బాలికల విద్య కోసం కృషి చేశారు. జ్యోతిరావు ఫూలేతో కలిసి పుణెలో బాలికల పాఠశాలను ప్రారంభించారు. అడ్డంకులు ఎదురైనా బోధన కొనసాగించారు.",
    "Savitribai Phule worked for girls' education. With Jyotirao Phule she opened a school for girls in Pune and continued teaching despite opposition.",
    "ఎవరైనా చదువులో ఇబ్బంది పడితే సహాయం చేయి.",
    "Help someone who finds a lesson difficult."
  ],
  [
    "సింధు క్రమశిక్షణతో శిక్షణ తీసుకొని అంతర్జాతీయ స్థాయికి ఎదిగారు. ఒలింపిక్స్‌లో రెండు పతకాలు సాధించారు.",
    "Through disciplined training Sindhu became an international champion and won two Olympic medals.",
    "నీకు నచ్చిన ఆటలో ఒక నైపుణ్యాన్ని సాధన చేయి.",
    "Practise one skill in a game you enjoy."
  ],
  [
    "ఉష పరుగుపై ఆసక్తితో శిక్షణ తీసుకున్నారు. ఆసియా స్థాయిలో విజయాలు సాధించారు. తరువాత యువ క్రీడాకారులకు శిక్షణ అందించారు.",
    "Usha trained as a runner and achieved many successes in Asian competitions. Later she helped train young athletes.",
    "క్రమంగా సాధన చేయి; విశ్రాంతి కూడా తీసుకో.",
    "Practise regularly and remember to rest."
  ],
  [
    "మేరీ కోమ్ క్రీడల్లో ఆసక్తితో బాక్సింగ్ నేర్చుకున్నారు. శిక్షణ, పట్టుదలతో ప్రపంచ ఛాంపియన్ అయ్యారు. తరువాత యువ క్రీడాకారులకు మార్గదర్శకత్వం అందించారు.",
    "Mary Kom discovered boxing through her interest in sport. Dedicated training helped her become a world champion, and she later guided young athletes.",
    "ఓటమి నుంచి ఒక పాఠం నేర్చుకొని మళ్లీ ప్రయత్నించు.",
    "Learn one thing from a setback and try again."
  ],
  [
    "ధ్యాన్ చంద్ హాకీలో బంతిని నియంత్రించే నైపుణ్యాన్ని సాధన చేశారు. భారత జట్టుతో ఒలింపిక్ విజయాలు సాధించారు.",
    "Dhyan Chand developed exceptional ball control through hockey practice. He helped India win Olympic gold medals and showed the value of teamwork.",
    "ఆటలో బంతిని సహచరులతో పంచుకో.",
    "Share the ball with teammates during a game."
  ],
  [
    "కల్పనా చావ్లా ఏరోనాటికల్ ఇంజనీరింగ్ చదివి వ్యోమగామిగా ఎదిగారు. అంతరిక్ష ప్రయాణం ద్వారా విజ్ఞాన పరిశోధనలో పాల్గొన్నారు.",
    "Kalpana Chawla studied aeronautical engineering, became an astronaut and took part in space research.",
    "ఆకాశంలో కనిపించే ఒక విషయాన్ని గురించి తెలుసుకో.",
    "Learn about something you see in the sky."
  ],
  [
    "సుబ్బులక్ష్మి సంగీత కుటుంబంలో పెరిగారు. చిన్నప్పటి నుంచే సంగీత సాధన చేసి గొప్ప గాయనిగా ఎదిగారు. తన గానంతో ఎంతోమందికి ఆనందం పంచారు.",
    "Subbulakshmi grew up in a musical family and practised singing from childhood. She became a celebrated musician whose performances brought joy to many.",
    "నీకు నచ్చిన పాటను శ్రద్ధగా సాధన చేయి.",
    "Practise a song you enjoy with care."
  ],
  [
    "ఠాగూర్ శాంతినికేతన్‌లో పిల్లలు ప్రకృతితో మమేకమై నేర్చుకోవాలని కోరుకున్నారు. సాహిత్యంలో నోబెల్ బహుమతి పొందారు.",
    "At Santiniketan Tagore encouraged learning through nature and creativity. He received the Nobel Prize in Literature.",
    "ప్రకృతిని గమనించి ఒక చిన్న కవిత రాయి.",
    "Observe nature and write a short poem."
  ],
  [
    "మిల్ఖా సింగ్ కష్టమైన బాల్యం నుంచి అథ్లెట్‌గా ఎదిగారు. క్రమమైన శిక్షణతో గొప్ప పరుగుల పోటీల్లో విజయాలు సాధించారు.",
    "Milkha Singh rose from a difficult childhood to become a celebrated runner. Regular training helped him succeed in major competitions.",
    "నీ పురోగతిని గమనిస్తూ సాధన చేయి.",
    "Practise while keeping track of your progress."
  ],
  [
    "దుర్గాబాయి చిన్న వయసులోనే ప్రజా సేవలో పాల్గొన్నారు. మహిళల విద్య, సంక్షేమం కోసం సంస్థలను ఏర్పాటు చేశారు. రాజ్యాంగ సభ సభ్యురాలిగా సేవ చేశారు.",
    "Durgabai joined public service at a young age. She built organisations supporting women's education and welfare and served in the Constituent Assembly.",
    "నీకు తెలిసిన మంచి విషయాన్ని మరొకరికి నేర్పు.",
    "Teach someone a useful skill you know."
  ],
  [
    "కపిల్ దేవ్ బౌలింగ్, బ్యాటింగ్ సాధన చేశారు. భారత క్రికెట్ జట్టుకు నాయకత్వం వహించి 1983 ప్రపంచ కప్ గెలిచారు. జట్టు కలిసి పనిచేయడం విజయానికి దోహదపడింది.",
    "Kapil Dev developed his bowling and batting skills. As captain he led India to the 1983 World Cup victory, showing the value of teamwork.",
    "జట్టులో ప్రతి ఒక్కరి కృషిని గుర్తించు.",
    "Recognise everyone's contribution to your team."
  ],
  [
    "సచిన్ కోచ్ మార్గదర్శకత్వంలో నైపుణ్యాన్ని పెంచుకొని భారత జట్టుకు ఆడారు. నిరంతర సాధన ఆయన ప్రయాణంలో ముఖ్య భాగం.",
    "With guidance from his coach Sachin developed his skills and played for India. Consistent practice was central to his journey.",
    "గురువు సూచనతో ఒక నైపుణ్యాన్ని మెరుగుపరుచుకో.",
    "Improve one skill using advice from a teacher or coach."
  ],
  [
    "ధోనీ వికెట్ కీపర్‌గా, బ్యాట్స్‌మన్‌గా ఎదిగారు. కెప్టెన్‌గా జట్టును ప్రశాంతంగా నడిపించారు. ఆయన నాయకత్వంలో భారత్ 2011 ప్రపంచ కప్ గెలిచింది.",
    "Dhoni developed as a wicketkeeper and batter. As captain he led his team with a calm approach, and India won the 2011 World Cup under his leadership.",
    "తొందరపడకుండా ఆలోచించి నిర్ణయం తీసుకో.",
    "Pause and think before making a decision."
  ],
  [
    "ఆనంద్ ఆటలో అవకాశాలను ముందుగా ఆలోచించడం సాధన చేశారు. ప్రపంచ చదరంగ ఛాంపియన్‌గా ఎదిగారు.",
    "Anand practised thinking ahead and studying positions, becoming a world chess champion.",
    "ఒక నిర్ణయం తీసుకునే ముందు రెండు మార్గాలు ఆలోచించు.",
    "Think of two possible choices before deciding."
  ],
  [
    "పింగళి వెంకయ్య అనేక రంగాలపై ఆసక్తి ఉన్న విద్యావేత్త. భారత జాతీయ పతాకం రూపకల్పనకు ముఖ్యమైన తొలి నమూనాను సమర్పించారు.",
    "Pingali Venkaiah was a scholar with varied interests. He presented an important early design for India's national flag.",
    "జాతీయ పతాకంలోని రంగుల గురించి తెలుసుకో.",
    "Learn about the colours of the national flag."
  ],
  [
    "సుబ్బారావు శరీరంలోని రసాయన ప్రక్రియలను అధ్యయనం చేసి మందుల అభివృద్ధికి సహకరించారు. ఆయన పరిశోధన ప్రజల ఆరోగ్యానికి ఉపయోగపడింది.",
    "Subbarow studied chemical processes in the body and contributed to the development of medicines, using science to help human health.",
    "విజ్ఞానం ఆరోగ్యానికి ఎలా సహాయపడుతుందో తెలుసుకో.",
    "Learn how science helps improve health."
  ],
  [
    "నీరజ్ జావెలిన్ త్రోలో సాధన చేసి అంతర్జాతీయ స్థాయికి ఎదిగారు. శిక్షణ, సాంకేతిక నైపుణ్యంపై దృష్టితో ఒలింపిక్ స్వర్ణం సాధించారు.",
    "Neeraj developed his javelin skills through training and attention to technique. He won Olympic gold and inspired interest in athletics in India.",
    "నీకు నచ్చిన క్రీడలో సురక్షితంగా ఒక నైపుణ్యాన్ని సాధన చేయి.",
    "Practise a sports skill safely with guidance."
  ]
];

export const PERSONALITIES: Personality[] = entries.map(([nameEn,nameTe,storyTe,storyEn,lessonTe,lessonEn], i) => ({
  nameEn, nameTe, filename: filenames[i], storyTe: storyTe + '\n\n' + learning[i][0], storyEn: storyEn + '\n\n' + learning[i][1], lessonTe, lessonEn, actionTe: learning[i][2], actionEn: learning[i][3],
}));


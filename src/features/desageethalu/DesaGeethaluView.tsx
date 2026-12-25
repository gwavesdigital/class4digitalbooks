import React, {useEffect, useState} from 'react';
import {ArrowLeft, BookOpen, Lightbulb, ScrollText} from 'lucide-react';
import {SpeakButton} from '../../components/SpeakButton';
import {stopSpeech} from '../../lib/audio';

const base = import.meta.env.BASE_URL;
const image = (name: string) => `${base}desageethalu/${name}.webp`;
const audio = (name: string) => `${base}audio/${name}.mp3`;

const songs = [
  {id:'telugu-thalli', te:'మా తెలుగు తల్లికి', en:'Maa Telugu Thalliki', category:'తెలుగు గీతం', description:'మన తెలుగు భాష, సంస్కృతి, సంప్రదాయాలను గౌరవించే గీతం.', english:'A song celebrating Telugu language and culture.', tracks:[{label:'గీతం వినండి', lang:'te-IN' as const, file:'telugu-thalli'}]},
  {id:'vande-mataram', te:'వందేమాతరం', en:'Vande Mataram', category:'జాతీయ గేయం', description:'మన మాతృభూమిని గౌరవిస్తూ పాడే జాతీయ గేయం.', english:'The national song of India, honouring the motherland.', tracks:[{label:'గీతం వినండి', lang:'en-IN' as const, file:'vande-mataram'}]},
  {id:'jana-gana-mana', te:'జనగణమన', en:'Jana Gana Mana', category:'జాతీయ గీతం', description:'భారతదేశ జాతీయ గీతం. మనమందరం గౌరవంగా ఆలకిద్దాం.', english:'The national anthem of India. Listen with respect.', tracks:[{label:'గీతం వినండి', lang:'en-IN' as const, file:'jana-gana-mana'}]},
  {id:'national-pledge', te:'భారత ప్రతిజ్ఞ', en:'Indian National Pledge', category:'ప్రతిజ్ఞ', description:'దేశం పట్ల ప్రేమ, గౌరవం, బాధ్యతను తెలియజేసే ప్రతిజ్ఞ.', english:'Our national pledge of respect and responsibility.', tracks:[{label:'తెలుగులో వినండి', lang:'te-IN' as const, file:'pledge-telugu'},{label:'Listen in English', lang:'en-IN' as const, file:'pledge-english'}]},
];

// Best effort: cache complete audio responses, not partial range responses.
function cacheTrack(file: string) {
  if (!('caches' in window) || !navigator.onLine) return;
  const url = audio(file);
  void (async () => {
    try {
      const cache = await caches.open('app-audio-cache');
      const existing = await cache.match(url);
      if (existing && existing.status === 200) return;
      const response = await fetch(url);
      if (response.ok && response.status === 200) await cache.put(url, response);
    } catch { /* Playback still works online. */ }
  })();
}

const reading: Record<string, {te: string; en: string; storyTe: string; storyEn: string; learnTe: string; learnEn: string; quoteTe: string; quoteEn: string}> = {
  'telugu-thalli': {
    te: "మా తెలుగు తల్లికి మల్లెపూదండ\nమా కన్నతల్లికి మంగళారతులు\nకడుపులో బంగారు కనుచూపులో కరుణ\nచిరునవ్వులో సిరులు దొరలించు మా తల్లి\n\nగలగలా గోదారి కదలిపోతుంటేను\nబిరబిరా కృష్ణమ్మ పరుగులిడుతుంటేను\nబంగారు పంటలే పండుతాయి\nమురిపాల ముత్యాలు దొరలుతాయి\n\nఅమరావతీ నగర అపురూప శిల్పాలు\nత్యాగయ్య గొంతులో తారాడు నాదాలు\nతిక్కయ్య కలములో తియ్యందనాలు\nనిత్యమై, నిఖిలమై నిలిచియుండేదాక\n\nరుద్రమ్మ భుజశక్తీ, మల్లమ్మ పతిభక్తి\nతిమ్మరుసు ధీయుక్తి, కృష్ణరాయల కీర్తి\nమా చెవుల రింగుమని మారుమ్రోగేదాక\nనీ ఆటలే ఆడుతాం – నీ పాటలే పాడుతాం\nజై తెలుగు తల్లీ! జై తెలుగు తల్లీ! జై తెలుగు తల్లీ!",
    en: "",
    storyTe: 'మా తెలుగు తల్లికి గీతాన్ని శంకరంబాడి సుందరాచారి రచించారు. తెలుగు నేల అందాలను, తెలుగు ప్రజల సంస్కృతిని ఈ గీతం గుర్తుచేస్తుంది. మన భాషను నేర్చుకోవడం ద్వారా మన సంప్రదాయాలను ముందుకు తీసుకెళ్లవచ్చు.',
    storyEn: 'Shankarambadi Sundarachari wrote Maa Telugu Thalliki. The song celebrates Telugu land and culture. Learning our language helps us carry its traditions forward.',
    learnTe: 'తెలుగులో కథలు చదువుదాం. పెద్దల నుంచి కొత్త పదాలు నేర్చుకుందాం.',
    learnEn: 'Read stories in Telugu and learn new words from elders.',
    quoteTe: 'మన భాష మనకు గర్వకారణం.', quoteEn: 'Our language is a source of pride.'
  },
  'vande-mataram': {
    te: "వందేమాతరం! సుజలాం సుఫలాం మలయజ శీతలాం,\nసస్యశ్యామలాం మాతరం! వందేమాతరం!\n\nశుభ్రజ్యోత్స్న పులకితయామినీం,\nఫుల్ల కుసుమిత ద్రుమదల శోభినీం\nసుహాసినీం సుమధుర భాషిణీం,\nసుఖదాం వరదాం మాతరం! వందేమాతరం!",
    en: "",
    storyTe: 'బంకించంద్ర చటర్జీ ఆనందమఠం నవలలో వందేమాతరం గీతాన్ని చేర్చారు. భారత స్వాతంత్ర్య ఉద్యమంలో ఈ గీతం ప్రజలకు స్ఫూర్తినిచ్చింది. నీరు, పంటలు, ప్రకృతి సంపదతో నిండిన మన దేశాన్ని ఈ గీతం గౌరవిస్తుంది.',
    storyEn: 'Bankim Chandra Chattopadhyay included Vande Mataram in his novel Anandamath. It inspired people during India’s freedom movement and honours the beauty and abundance of the motherland.',
    learnTe: 'నీటిని ఆదా చేద్దాం. మొక్కలను కాపాడుదాం.',
    learnEn: 'Save water and care for plants.',
    quoteTe: 'దేశాన్ని ప్రేమించడం అంటే ప్రకృతిని కాపాడడం.', quoteEn: 'Love your country by caring for nature.'
  },
  'jana-gana-mana': {
    te: "జనగణమన అధినాయక జయహే! భారత భాగ్యవిధాతా!\n\nపంజాబ, సింధు, గుజరాత, మరాఠా, ద్రావిడ, ఉత్కళ, వంగ!\n\nవింధ్య, హిమాచల, యమునా, గంగా! ఉచ్ఛల జలధి తరంగ!\n\nతవ శుభనామే జాగే! తవ శుభ ఆశిష మాగే! గాహే తవ జయగాథా!\n\nజనగణ మంగళదాయక జయహే! భారత భాగ్య విధాతా!\n\nజయహే! జయహే! జయహే! జయ జయ జయ జయహే!!",
    en: "",
    storyTe: 'రవీంద్రనాథ్ ఠాగూర్ రచించిన జనగణమనను 1911లో మొదటిసారి ఆలపించారు. 1950 జనవరి 24న భారత జాతీయ గీతంగా స్వీకరించారు. దేశంలోని విభిన్న ప్రాంతాల ఐక్యతను ఇది తెలియజేస్తుంది.',
    storyEn: 'Rabindranath Tagore wrote Jana Gana Mana. It was first sung in 1911 and adopted as India’s national anthem on 24 January 1950. It celebrates unity across our diverse country.',
    learnTe: 'జాతీయ గీతాన్ని గౌరవంగా ఆలకిద్దాం. అందరినీ సమానంగా గౌరవిద్దాం.',
    learnEn: 'Listen respectfully to the national anthem and respect everyone equally.',
    quoteTe: 'మనమంతా భారతీయులం.', quoteEn: 'We are all Indians.'
  },
  'national-pledge': {
    te: "భారతదేశం నా మాతృభూమి. భారతీయులందరూ నా సహోదరులు.\n\nనేను నా దేశాన్ని ప్రేమిస్తున్నాను. సుసంపన్నమైన, బహువిధమైన నా దేశ వారసత్వ సంపద నాకు గర్వకారణం.\n\nదీనికి అర్హత పొందడానికై సర్వదా నేను కృషి చేస్తాను.\n\nనా తల్లిదండ్రుల్ని, ఉపాధ్యాయుల్ని, పెద్దలందర్నీ గౌరవిస్తాను. ప్రతివారితోనూ మర్యాదగా నడుచుకొంటాను. జంతువులపట్ల దయతో ఉంటాను.\n\nనా దేశంపట్ల, నా ప్రజలపట్ల సేవానిరతితో ఉంటానని ప్రతిజ్ఞ చేస్తున్నాను.\n\nవారి శ్రేయోభివృద్ధే నా ఆనందానికి మూలం.",
    en: "India is my country. All Indians are my brothers and sisters.\n\nI love my country and I am proud of its rich and varied heritage. I shall always strive to be worthy of it.\n\nI shall give my parents, teachers and all elders respect, and treat everyone with courtesy. I shall be kind to animals.\n\nTo my country and my people, I pledge my devotion. In their well-being and prosperity alone lies my happiness.",
    storyTe: 'పాఠశాలల్లో విద్యార్థులు భారత ప్రతిజ్ఞను కలిసి చదువుతారు. ప్రతిజ్ఞ మన బాధ్యతలను గుర్తుచేస్తుంది. మనం నేర్చుకున్న మంచి విలువలను రోజూ ఆచరించాలి.',
    storyEn: 'Students often recite the national pledge together at school. It reminds us of our responsibilities. We can practise these values every day.',
    learnTe: 'నిజం మాట్లాడుదాం. స్నేహితులకు సహాయం చేద్దాం.',
    learnEn: 'Speak the truth and help your friends.',
    quoteTe: 'మంచి పౌరులుగా ఎదుగుదాం.', quoteEn: 'Let us grow into responsible citizens.'
  }
};

function SongReading({song}: {song: typeof songs[number]}) {
  const [lang, setLang] = useState<'te' | 'en'>('te');
  const r = reading[song.id];
  const authors: Record<string, string> = {
    'telugu-thalli': 'శంకరంబాడి సుందరాచారి',
    'vande-mataram': 'బంకించంద్ర ఛటర్జీ',
    'jana-gana-mana': 'రవీంద్రనాథ్ ఠాగూర్',
    'national-pledge': lang === 'te' ? 'పైడిమర్రి వెంకట సుబ్బారావు' : 'Pydimarri Venkata Subba Rao'
  };
  const track = song.id === 'national-pledge'
    ? song.tracks.find(t => t.file === (lang === 'te' ? 'pledge-telugu' : 'pledge-english'))!
    : song.tracks[0];
  const isPledge = song.id === 'national-pledge';
  const voiceLang = lang === 'te' ? 'te-IN' : 'en-IN';
  useEffect(() => { stopSpeech(); }, [lang]);
  return <div className="space-y-4">
    {song.id === 'national-pledge' && <div className="flex justify-center gap-2" aria-label="Reading language">
      {(['te','en'] as const).map(l => <button key={l} type="button" aria-pressed={lang === l} onClick={() => { if (l !== lang) { stopSpeech(); setLang(l); } }} className={`rounded-full border px-5 py-2 font-bold ${lang === l ? 'border-[#173d70] bg-[#173d70] text-white' : 'border-[#d5c69d] bg-white text-[#173d70]'}`}>{l === 'te' ? 'తెలుగు' : 'English'}</button>)}
    </div>}
    <div className="rounded-2xl border border-[#e5d2a6] bg-white p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-extrabold text-[#173d70]"><BookOpen size={19}/>{isPledge ? (lang === 'te' ? 'భారత ప్రతిజ్ఞ' : 'National Pledge') : (lang === 'te' ? 'గీతం చదవండి' : 'Read')}</h2>
        <div onClick={() => cacheTrack(track.file)}><SpeakButton text={lang === 'te' ? song.te : song.en} lang={track.lang} audioSrc={audio(track.file)} showSpeed /></div>
      </div>
      <p className="mb-3 text-sm font-semibold text-[#795719]">— {authors[song.id]}</p>
      <p className="whitespace-pre-line text-lg font-medium leading-loose">{r[lang]}</p>
    </div>
    <div className="rounded-2xl border border-[#e5d2a6] bg-[#fff8e9] p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-extrabold text-[#795719]"><ScrollText size={19}/>{isPledge ? (lang === 'te' ? 'ప్రతిజ్ఞ వెనుక కథ' : 'About the pledge') : (lang === 'te' ? 'గీతం వెనుక కథ' : 'The story behind it')}</h2>
        <SpeakButton text={lang === 'te' ? r.storyTe : r.storyEn} lang={voiceLang}/>
      </div>
      <p className="leading-relaxed">{lang === 'te' ? r.storyTe : r.storyEn}</p>
    </div>
    <div className="rounded-2xl border border-[#b9ddc3] bg-[#edf8ee] p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-extrabold text-[#24613b]"><Lightbulb size={19}/>{lang === 'te' ? 'మనం నేర్చుకుందాం' : 'What we learn'}</h2>
        <SpeakButton text={lang === 'te' ? r.learnTe : r.learnEn} lang={voiceLang}/>
      </div>
      <p className="leading-relaxed">{lang === 'te' ? r.learnTe : r.learnEn}</p>
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-white/80 p-2">
        <p className="font-bold text-[#173d70]">{lang === 'te' ? r.quoteTe : r.quoteEn}</p>
        <SpeakButton text={lang === 'te' ? r.quoteTe : r.quoteEn} lang={voiceLang}/>
      </div>
    </div>
  </div>;
}

export function DesaGeethaluView() {
  const [selected, setSelected] = useState<string | null>(null);
  const song = songs.find(s => s.id === selected);
  useEffect(() => () => { stopSpeech(); }, []);
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { stopSpeech(); setSelected(null); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);
  const open = (id: string) => { stopSpeech(); setSelected(id); window.scrollTo({top:0}); };
  const back = () => { stopSpeech(); setSelected(null); window.scrollTo({top:0}); };
  return <section className="space-y-4 text-[#17302b]">
    {!song ? <>
      <div className="overflow-hidden rounded-[26px] border-2 border-[#e4bd69] bg-white shadow-md">
        <img src={image('india-flag')} alt="భారత జాతీయ పతాకం" className="h-36 w-full object-cover sm:h-52" />
        <div className="bg-gradient-to-b from-[#fff1d8] via-white to-[#e5f5e9] px-4 py-5 text-center">
          <h1 className="text-2xl font-extrabold text-[#183d72]">దేశభక్తి గీతాలు</h1>
          <p className="text-sm font-bold text-[#6b4b1c]">Desa Bhakti Geethalu</p>
          <p className="mt-2 text-sm font-semibold">మన దేశం · మన సంస్కృతి · మన గౌరవం</p>
        </div>
      </div>
      <div className="space-y-3" aria-label="గీతాలు మరియు ప్రతిజ్ఞ">
        {songs.map((s, index) => {
          const themes: Record<string, {border: string; bg: string; ink: string}> = {
            'telugu-thalli': {border: '#65a57a', bg: '#edf8ed', ink: '#22613a'},
            'vande-mataram': {border: '#e5ad56', bg: '#fff4e2', ink: '#875011'},
            'jana-gana-mana': {border: '#8ba8d5', bg: '#edf3ff', ink: '#234b86'},
            'national-pledge': {border: '#b29bd2', bg: '#f5effc', ink: '#65448d'},
          };
          const theme = themes[s.id];
          return <button key={s.id} type="button" onClick={() => open(s.id)}
            className="group flex w-full items-center gap-3 rounded-[24px] border-2 p-2.5 text-left shadow-sm transition-transform active:scale-[0.99] sm:gap-5 sm:p-3"
            style={{borderColor: theme.border, backgroundColor: theme.bg}}>
            <img src={image(s.id)} alt="" className="h-24 w-24 shrink-0 rounded-[17px] border border-white bg-white object-contain shadow-sm sm:h-28 sm:w-28" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold" style={{color: theme.ink}}>{s.category}</p>
              <h2 className="mt-1 text-xl font-extrabold leading-snug sm:text-2xl" style={{color: theme.ink}}>{s.te}</h2>
              
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold" style={{color: theme.ink}}><BookOpen size={14}/> చదవండి · వినండి</span>
            </div>
            <span aria-hidden="true" className="mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xl font-bold" style={{color: theme.ink}}>›</span>
          </button>;
        })}
      </div>
    </> : <>
      <button type="button" onClick={back} className="inline-flex items-center gap-2 rounded-xl border border-[#d6e5d9] bg-white px-4 py-2 font-bold"><ArrowLeft size={18}/> దేశభక్తి గీతాలు</button>
      <article className="overflow-hidden rounded-[26px] border-2 border-[#e4bd69] bg-white shadow-md">
        <img src={image(song.id)} alt={song.te} className="max-h-[48vh] w-full bg-[#fff8e9] object-contain" />
        <div className="space-y-3 bg-gradient-to-b from-[#fff6e5] via-white to-[#eaf6eb] p-4 sm:p-6">
          <div className="text-center">
            <p className="text-xs font-bold text-[#795719]">{song.category}</p>
            <h1 className="text-2xl font-extrabold text-[#173d70]">{song.te}</h1>
            
          </div>
          <div className="rounded-2xl border border-[#e5d2a6] bg-white p-4">
            <div className="mb-1 flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-[#795719]">{song.id === 'national-pledge' ? 'ప్రతిజ్ఞ పరిచయం' : 'గీతం పరిచయం'}</p>
              <div className="flex gap-1">
                <SpeakButton text={song.description} lang="te-IN"/>
              </div>
            </div>
            <p className="font-semibold leading-relaxed">{song.description}</p>
            
          </div>
          <SongReading song={song} />

        </div>
      </article>
    </>}
  </section>;
}

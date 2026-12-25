import React, {useEffect, useRef, useState} from 'react';
import {Volume2, Square, X} from 'lucide-react';
import {BRAND} from '../../lib/brand';
import {speakText, stopSpeech} from '../../lib/audio';
import {useSpeechState} from '../../hooks/useSpeechState';

type GuidePage = 'home'|'books'|'telugu'|'english'|'maths'|'evs'|'lesson'|'front-matter'|'misconceptions'|'desageethalu'|'profile';
type Lines = [string, string];
const guidance: Record<GuidePage, Lines> = {
  home: ['నమస్తే! మన డిజిటల్ మన బడి 4వ తరగతికి స్వాగతం! మంచి మాటలు, గొప్ప వ్యక్తుల జీవితాలు, దేశ భక్తి గీతాలు ఇక్కడ తెలుసుకుందాం.', 'ముందుగా నా గురించి విభాగంలో నీ ఐడీని సృష్టించుకుని, నీ ఫొటోను జోడించు. టెక్స్ట్ బుక్స్‌లో తెలుగు, ఇంగ్లీష్, గణితం, EVS ఎంచుకో. చదువుదాం… నేర్చుకుందాం… ఎదుగుదాం!'],
  books: ['ఇవి మన 4వ తరగతి పాఠ్యపుస్తకాలు! తెలుగు, ఇంగ్లీష్, గణితం, పరిసరాల విజ్ఞానం (EVS) ఇక్కడ ఉన్నాయి.', 'నీకు కావాల్సిన పుస్తకాన్ని నొక్కి మొదలుపెట్టు.'],
  telugu: ['ఇది మన 4వ తరగతి తెలుగు లోగిలి! ఇక్కడ తెలుగు పాఠాలు, వర్క్‌బుక్ ఉన్నాయి.', 'ఒక పాఠాన్ని ఎంచుకో. చదువుతూ, వింటూ నేర్చుకుందాం!'],
  english: ['Welcome to Class 4 English! Let us read, listen, and learn new lessons.', 'Choose a unit to begin. Switch between Textbook and Workbook anytime!'],
  maths: ['ఇది మన 4వ తరగతి గణిత ప్రపంచం! ఇక్కడ సంఖ్యలు, లెక్కలు నేర్చుకుందాం.', 'ఒక పాఠాన్ని ఎంచుకో. ఒక్కో అడుగు వేస్తూ ప్రయత్నించు!'],
  evs: ['ఇది మన పరిసరాల విజ్ఞానం (EVS) ప్రపంచం! ప్రకృతి, కుటుంబం, ఆరోగ్యం గురించి తెలుసుకుందాం.', 'పాఠ్యపుస్తకం, వర్క్‌బుక్ రెండింటినీ చూసి సులభంగా నేర్చుకో!'],
  lesson: ['ఇప్పుడు మన పాఠం నేర్చుకుందాం! ముందుగా చదివి, అవసరమైతే విను.', 'అభ్యాసం పూర్తి చేసినప్పుడు నీ ప్రగతిని గుర్తించు. బాగా ప్రయత్నిస్తున్నావు!'],
  'front-matter': ['ఇక్కడ పుస్తకంలోని ప్రత్యేక విభాగాలు ఉన్నాయి.', 'విభాగాన్ని ఎంచుకొని చదువు. వెనక్కి వెళ్లాలంటే పై బటన్ నొక్కు.'],
  misconceptions: ['ఇక్కడ మనం సాధారణంగా చేసే పొరపాట్లను తెలుసుకుందాం.', 'చిత్రాన్ని జాగ్రత్తగా చూసి సరైన విషయాన్ని నేర్చుకో.'],
  desageethalu: ['మన దేశ భక్తి గీతాల ప్రపంచానికి స్వాగతం! గీతాల ద్వారా మన దేశ గొప్పతనాన్ని తెలుసుకుందాం.', 'నీకు నచ్చిన గీతాన్ని ఎంచుకుని, స్పీకర్ బటన్ నొక్కి విను. గీతంలోని భావాన్ని కూడా తెలుసుకుందాం!'],
  profile: ['ఇది నీ గురించి విభాగం! ముందుగా నీ ఐడీని సృష్టించుకుని, నీ ఫొటోను జోడించు.', 'నీ నక్షత్రాలు, పాఠాల ప్రగతి చూడు. చాలా బాగా నేర్చుకుంటున్నావు!'],
};
type Point = {x: number; y: number};
const SIZE = 52;
const clamp = (p: Point): Point => ({
  x: Math.max(4, Math.min(window.innerWidth - SIZE - 4, p.x)),
  y: Math.max(8, Math.min(window.innerHeight - SIZE - 4, p.y)),
});
const initial = (): Point => {
  const rect = document.getElementById('suri-signature-strip')?.getBoundingClientRect();
  return clamp({x: window.innerWidth - SIZE - 8, y: rect ? rect.top + (rect.height - SIZE) / 2 : window.innerHeight - SIZE - 8});
};
export function SuriSubbuGuide({page, onHide}: {page: GuidePage; onHide: () => void}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<Point>(initial);
  const moved = useRef(false);
  const drag = useRef<{start: Point; origin: Point; didMove: boolean} | null>(null);
  const suppressClick = useRef(false);
  const speech = useSpeechState();
  const active = speech.sourceId === 'suri-subbu-guide' && speech.status !== 'idle';
  const lines = guidance[page];
  useEffect(() => {
    setOpen(false);
    if (!moved.current) setPos(initial());
    return () => { if (speech.sourceId === 'suri-subbu-guide') stopSpeech(); };
  }, [page]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') {setOpen(false); if (active) stopSpeech();} };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open, active]);
  useEffect(() => {
    const resize = () => setPos(p => moved.current ? clamp(p) : initial());
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  const close = () => { if (active) stopSpeech(); setOpen(false); };
  return <>
    <button type="button" aria-label="సూరి సుబ్బు సహాయం — నొక్కండి లేదా జరపండి"
      style={{left: pos.x, top: pos.y, width: SIZE, height: SIZE, touchAction: 'none'}}
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return;
        suppressClick.current = false;
        drag.current = {start: {x: e.clientX, y: e.clientY}, origin: pos, didMove: false};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e => {
        const d = drag.current;
        if (!d || !e.isPrimary) return;
        const dx = e.clientX - d.start.x, dy = e.clientY - d.start.y;
        if (!d.didMove && Math.hypot(dx, dy) < 6) return;
        d.didMove = true; moved.current = true;
        setPos(clamp({x: d.origin.x + dx, y: d.origin.y + dy}));
      }}
      onPointerUp={e => {
        const d = drag.current;
        if (!d || !e.isPrimary) return;
        if (d.didMove) {
          suppressClick.current = true;
          setPos(p => clamp({...p, x: p.x + SIZE / 2 < window.innerWidth / 2 ? 6 : window.innerWidth - SIZE - 6}));
        }
        drag.current = null;
      }}
      onPointerCancel={() => {drag.current = null; suppressClick.current = true;}}
      onClick={() => {if (suppressClick.current) {suppressClick.current = false; return;} setOpen(true);}}
      className="fixed z-40 cursor-grab overflow-hidden rounded-full border-[3px] border-[#d9aa45] bg-[#fff5d9] shadow-[0_4px_14px_rgba(25,76,48,0.35)]">
      <img src={BRAND.suriSubbuImg} alt="" draggable={false} className="pointer-events-none h-full w-full object-cover" />
    </button>
    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3" onClick={close}>
      <section role="dialog" aria-modal="true" aria-label="సూరి సుబ్బు సహాయం" onClick={e => e.stopPropagation()}
        className="max-h-[85dvh] w-full max-w-[360px] overflow-y-auto rounded-[28px] border-2 border-[#d9b363] bg-gradient-to-b from-[#fff7df] to-white p-4 text-[#17302b] shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-[#1b7a45]">సూరి · సుబ్బు సహాయం</h2>
          <button type="button" autoFocus aria-label="Close guide" onClick={close} className="rounded-full bg-white p-2"><X size={20}/></button>
        </div>
        <img src={BRAND.suriSubbuImg} alt="సూరి మరియు సుబ్బు" className="mx-auto my-2 h-24 w-32 object-contain" />
        <div className="space-y-2">
          {lines.map((line, i) => <div key={i} className="rounded-2xl border border-[#d5e8d8] bg-[#f0f9f2] p-3">
            <p className="text-xs font-extrabold text-[#1b7a45]">{i === 0 ? 'సూరి' : 'సుబ్బు'}</p>
            <p className="mt-1 text-sm font-semibold leading-relaxed">{line}</p>
          </div>)}
        </div>
        <button type="button" onClick={() => {close(); onHide();}}
          className="mt-3 w-full rounded-xl border border-[#d9b363] bg-white px-3 py-2 text-sm font-bold text-[#795719]">
          సహాయ చిహ్నాన్ని దాచు
        </button>
        <button type="button" onClick={() => active ? stopSpeech() : speakText(lines.join('\n\n'), page === 'english' ? 'en-IN' : 'te-IN', undefined, {sourceId:'suri-subbu-guide'})}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1b7a45] px-4 py-3 font-bold text-white">
          {active ? <Square size={18}/> : <Volume2 size={20}/>} {active ? 'ఆపండి' : 'విని తెలుసుకోండి'}
        </button>
      </section>
    </div>}
  </>;
}

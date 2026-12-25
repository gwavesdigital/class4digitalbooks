import React, {useEffect, useId, useState} from 'react';
import {PERSONALITIES} from './personalities';
import {stopSpeech, speakText, pauseSpeech, resumeSpeech} from '../../lib/audio';
import {useSpeechState} from '../../hooks/useSpeechState';

export function useTodayClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

const photos = import.meta.glob('/assets/personalities/*.webp', {eager: true, query: '?url', import: 'default'}) as Record<string, string>;
function dailyIndex(now: Date) {
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  // 24 December 2026 is day one (Swami Vivekananda), using the local calendar date.
  const startDay = Math.floor(Date.UTC(2026, 11, 24) / 86400000);
  return (((day - startDay) % PERSONALITIES.length) + PERSONALITIES.length) % PERSONALITIES.length;
}
export function useDailyPerson() {
  const now = useTodayClock();
  const index = dailyIndex(now);
  const person = PERSONALITIES[index];
  const title = now.getHours() >= 5 && now.getHours() < 12 ? '☀️ Morning Motivation' : now.getHours() >= 12 && now.getHours() < 17 ? '☀️ Daily Wisdom' : '🌙 Evening Inspiration';
  return {index, person, title};
}
export function personalityImage(filename: string) {
  return photos['/assets/personalities/' + filename];
}
export function PersonalityPortrait({filename, name, className}: {filename: string; name: string; className: string}) {
  const image = personalityImage(filename);
  const [failed, setFailed] = useState<string | null>(null);
  return image && failed !== image ? <img src={image} alt={name} onError={() => setFailed(image)} className={className} /> :
    <span role="img" aria-label={name} className={className + ' flex items-center justify-center bg-[#fff3d5]'}>📖</span>;
}

function StoryAudio({text, lang}: {text: string; lang: 'te-IN'|'en-IN'}) {
  const id = useId();
  const speech = useSpeechState();
  const active = speech.sourceId === id && speech.status !== 'idle';
  const play = () => {
    if (active && speech.status === 'playing') pauseSpeech();
    else if (active && speech.status === 'paused') resumeSpeech();
    else speakText(text, lang, undefined, {sourceId: id});
  };
  return <button type="button" onClick={play}
    aria-label={active && speech.status === 'playing' ? 'Pause reading' : active && speech.status === 'paused' ? 'Resume reading' : 'Listen to story'}
    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#dfb65d] bg-[#fff1cc] text-[#76521c] shadow-sm">
    {active && speech.status === 'playing' ? '⏸' : active && speech.status === 'paused' ? '▶' : '🎙️'}
  </button>;
}

export function PersonalityFeature() {
  const {index: today, title} = useDailyPerson();
  const index = today;
  const p = PERSONALITIES[index];
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<'te'|'en'>('te');
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); stopSpeech(); };
  }, [open]);
  useEffect(() => () => { stopSpeech(); }, []);
  return <section className="flex w-full min-w-0 flex-col items-center">
    <button type="button" onClick={() => {stopSpeech(); setLang('te'); setOpen(true);}}
      className="flex w-full min-w-0 max-w-[170px] flex-col items-center text-center">
      <span className="mb-1 flex flex-col items-center text-[10px] font-semibold leading-tight text-[#a77a2d] sm:text-xs">
        <span aria-hidden="true">{title.split(' ')[0]}</span>
        <span>{title.split(' ')[1]}</span>
        <span>{title.split(' ')[2]}</span>
      </span>
      <PersonalityPortrait filename={p.filename} name={p.nameEn} className="relative z-10 h-12 w-12 rounded-full border-2 border-[#c99b48] bg-[#fff8e9] object-cover object-top shadow-sm sm:h-16 sm:w-16" />
      <span className="-mt-1 flex w-full min-w-0 flex-col items-center rounded-2xl border border-[#c5a363] bg-gradient-to-b from-[#fffdf5] to-[#fff1d4] px-1.5 pb-2 pt-2 text-[#493512] shadow-[0_2px_8px_rgba(153,112,40,0.12)]">
        <span className="block w-full break-words text-[11px] font-extrabold leading-snug text-[#563414] sm:text-sm">{p.nameTe}</span>
        <span className="mt-1 block w-full break-words text-[10px] font-semibold leading-snug text-[#68502b] sm:text-xs">{p.lessonTe}</span>
        <span className="mt-1 text-[10px] font-bold text-[#865619]">📖 కథ చదవండి</span>
      </span>
    </button>
    <div className="mt-1 flex flex-col items-center justify-center gap-0.5">
      <StoryAudio key={'card-'+index} text={p.nameTe + '. ' + p.storyTe + ' నేర్చుకోవాల్సిన పాఠం. ' + p.lessonTe + ' ఈ రోజు మన పని. ' + (p.actionTe ?? '')} lang="te-IN" />
      <span className="text-[10px] font-medium text-[#a77a2d]">కథ చదవండి · వినండి</span>
    </div>
    {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3" onClick={() => setOpen(false)}>
      <div role="dialog" aria-modal="true" aria-label="Personality story" className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-4 text-[#17302b] shadow-xl" onClick={e => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between"><b>{title}</b><button type="button" autoFocus onClick={() => setOpen(false)} aria-label="Close story" className="rounded-full border px-3 py-1">✕</button></div>
        <PersonalityPortrait filename={p.filename} name={p.nameEn} className="mx-auto max-h-[38vh] w-full rounded-2xl object-contain" />
        <h2 className="mt-3 text-center text-xl font-extrabold">{p.nameTe}</h2>
        <p className="text-center text-sm font-semibold">{p.nameEn}</p>
        <div className="my-3 flex flex-wrap items-center gap-2">
          {(['te','en'] as const).map(l => <button type="button" key={l} onClick={() => {stopSpeech(); setLang(l);}} className={'rounded-xl border px-4 py-2 font-bold '+(lang === l ? 'bg-[#1b7a45] text-white' : 'bg-white')}>{l === 'te' ? 'తెలుగు' : 'English'}</button>)}
          <StoryAudio key={index+'-'+lang} text={(lang === 'te' ? p.storyTe + ' నేర్చుకోవాల్సిన పాఠం. ' + p.lessonTe + ' ఈ రోజు మన పని. ' + (p.actionTe ?? '') : p.storyEn + ' Learning lesson. ' + p.lessonEn + ' Today’s activity. ' + (p.actionEn ?? ''))} lang={lang === 'te' ? 'te-IN' : 'en-IN'} />
        </div>
        <p className="whitespace-pre-line text-base leading-relaxed">{lang === 'te' ? p.storyTe : p.storyEn}</p>
        <div className="mt-4 rounded-2xl border border-[#d5e7d8] bg-[#e6f4ea] p-3">
          <h3 className="mb-1 text-sm font-bold">{lang === 'te' ? '🌱 కథలోని నీతి' : '🌱 Learning lesson'}</h3>
          <p className="font-semibold">{lang === 'te' ? p.lessonTe : p.lessonEn}</p>
        </div>
        <div className="mt-3 rounded-2xl border border-[#e3bc70] bg-[#fff8e9] p-3">
          <h3 className="mb-1 text-sm font-bold">{lang === 'te' ? '⭐ ఈ రోజు మన పని' : '⭐ Today’s activity'}</h3>
          <p>{lang === 'te' ? p.actionTe : p.actionEn}</p>
        </div>
      </div>
    </div>}
  </section>;
}

export function PersonalityClock() {
  const now = useTodayClock();
  const date = now.toLocaleDateString('te-IN', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
  const time = now.toLocaleTimeString('en-IN', {hour:'2-digit', minute:'2-digit', hour12:true});
  return <div className="mb-2 text-center text-sm font-bold text-[#1b7a45]">📅 {date} · 🕒 {time}</div>;
}

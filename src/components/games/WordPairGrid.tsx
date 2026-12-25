import React, {useState} from 'react';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang} from '../../types/curriculum';
import {SpeakButton} from '../SpeakButton';

interface WordPairGridProps {
  title: string;
  instruction: string;
  gridA: string[];
  gridB: string[];
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

const PAIR_COLORS = ['#ffe6a7', '#c7f2d7', '#ffd1e3', '#cfe5ff', '#ead6ff'];

export const WordPairGrid: React.FC<WordPairGridProps> = ({
  title,
  instruction,
  gridA,
  gridB,
  lang,
  onComplete,
  onToast,
}) => {
  const [pickA, setPickA] = useState<string | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({});
  const [shake, setShake] = useState<string | null>(null);

  const commonWords = gridA.filter((w) => gridB.includes(w));

  const handleA = (w: string) => {
    speakText(w, lang, onToast);
    if (matched[w]) return;
    setPickA(w);
  };

  const handleB = (w: string) => {
    speakText(w, lang, onToast);
    if (matched[w]) return;
    if (!pickA) return;
    if (pickA === w) {
      const color = PAIR_COLORS[Object.keys(matched).length % PAIR_COLORS.length];
      const next = {...matched, [w]: color};
      setMatched(next);
      setPickA(null);
      playChime('success');
      if (Object.keys(next).length >= commonWords.length) {
        onComplete();
      }
    } else {
      playChime('retry');
      setShake(w);
      setTimeout(() => setShake(null), 350);
    }
  };

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-[#1b7a45]">{title}</h3>
          <p className="text-sm text-[#355246]">{instruction}</p>
        </div>
        <SpeakButton text={instruction} lang={lang} onToast={onToast} size="sm" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-2xl border-2 border-[#e0a800] bg-[#fffaf0] p-3">
          <div className="grid grid-cols-2 gap-2">
            {gridA.map((w, idx) => (
              <button
                key={`a-${idx}`}
                type="button"
                onClick={() => handleA(w)}
                style={matched[w] ? {backgroundColor: matched[w]} : undefined}
                className={`rounded-xl border-2 px-2 py-3 text-lg font-extrabold transition cursor-pointer ${
                  matched[w]
                    ? 'border-[#1b7a45] text-[#17302b]'
                    : pickA === w
                    ? 'border-[#e0457b] bg-[#fff0f5] text-[#a01b49] scale-105'
                    : 'border-[#e8d5a8] bg-white text-[#17302b]'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border-2 border-[#e0457b] bg-[#fff5f8] p-3">
          <div className="grid grid-cols-2 gap-2">
            {gridB.map((w, idx) => (
              <button
                key={`b-${idx}`}
                type="button"
                onClick={() => handleB(w)}
                style={matched[w] ? {backgroundColor: matched[w]} : undefined}
                className={`rounded-xl border-2 px-2 py-3 text-lg font-extrabold transition cursor-pointer ${
                  matched[w]
                    ? 'border-[#1b7a45] text-[#17302b]'
                    : shake === w
                    ? 'animate-shake border-[#e0457b] bg-white'
                    : 'border-[#f0c2d2] bg-white text-[#17302b]'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center text-xs font-bold text-[#4b6659]">
        {Object.keys(matched).length} / {commonWords.length}{' '}
        {lang === 'te-IN' ? 'జతలు కనిపెట్టావు!' : 'pairs found!'}
      </p>
    </div>
  );
};

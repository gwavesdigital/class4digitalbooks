import React, {useMemo, useState} from 'react';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang, MatchPair} from '../../types/curriculum';
import {SpeakButton} from '../SpeakButton';

interface MatchingGameProps {
  title: string;
  instruction: string;
  pairs: MatchPair[];
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const MatchingGame: React.FC<MatchingGameProps> = ({
  title,
  instruction,
  pairs,
  lang,
  onComplete,
  onToast,
}) => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [shakeRight, setShakeRight] = useState<string | null>(null);

  const shuffledRight = useMemo(() => {
    const arr = [...pairs];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + 3) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [pairs]);

  const handleLeft = (p: MatchPair) => {
    if (matched.includes(p.id)) return;
    setSelectedLeft(p.id);
    speakText(p.speakText || p.left, lang, onToast);
  };

  const handleRight = (p: MatchPair) => {
    if (matched.includes(p.id)) return;
    if (!selectedLeft) {
      speakText(p.right, lang, onToast);
      return;
    }
    if (selectedLeft === p.id) {
      const next = [...matched, p.id];
      setMatched(next);
      setSelectedLeft(null);
      playChime('success');
      if (next.length === pairs.length) {
        onComplete();
      }
    } else {
      playChime('retry');
      setShakeRight(p.id);
      setTimeout(() => setShakeRight(null), 350);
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

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2.5">
          {pairs.map((p) => {
            const isDone = matched.includes(p.id);
            const active = selectedLeft === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleLeft(p)}
                disabled={isDone}
                className={`w-full rounded-2xl border-2 px-3 py-3 text-left font-bold transition cursor-pointer flex items-center gap-2 min-h-[54px] ${
                  isDone
                    ? 'border-[#8fd1a8] bg-[#e6f4ea] text-[#1b7a45] opacity-80'
                    : active
                    ? 'border-[#e0457b] bg-[#fff0f5] text-[#9b1c48] scale-[1.02]'
                    : 'border-[#1b7a45] bg-white text-[#17302b] shadow-[0_3px_0_rgba(27,122,69,0.18)]'
                }`}
              >
                {p.leftEmoji && <span className="text-2xl shrink-0">{p.leftEmoji}</span>}
                <span className="text-base leading-tight">{p.left}</span>
                {isDone && <span className="ml-auto text-sm">✓</span>}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {shuffledRight.map((p) => {
            const isDone = matched.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleRight(p)}
                disabled={isDone}
                className={`w-full rounded-2xl border-2 px-3 py-3 text-left font-bold transition cursor-pointer flex items-center gap-2 min-h-[54px] ${
                  isDone
                    ? 'border-[#8fd1a8] bg-[#e6f4ea] text-[#1b7a45] opacity-80'
                    : shakeRight === p.id
                    ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                    : 'border-[#d6e4dc] bg-[#f8fcf9] text-[#17302b] hover:border-[#1b7a45]'
                }`}
              >
                {p.rightEmoji && <span className="text-2xl shrink-0">{p.rightEmoji}</span>}
                <span className="text-base leading-tight">{p.right}</span>
                {isDone && <span className="ml-auto text-sm">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {matched.length === pairs.length && (
        <div className="rounded-2xl bg-[#e6f4ea] p-3 text-center font-extrabold text-[#1b7a45]">
          ⭐ {lang === 'te-IN' ? 'అద్భుతం! అన్నీ సరిగ్గా జతచేశావు!' : 'Awesome! All matched!'}
        </div>
      )}
    </div>
  );
};

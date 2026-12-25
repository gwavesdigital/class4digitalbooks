import React, {useState} from 'react';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang, MazeCell} from '../../types/curriculum';
import {SpeakButton} from '../SpeakButton';

interface MazeGameProps {
  title: string;
  instruction: string;
  startLabel: string;
  endLabel: string;
  endEmoji?: string;
  targetRule: string;
  steps: {row: MazeCell[]}[];
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const MazeGame: React.FC<MazeGameProps> = ({
  title,
  instruction,
  startLabel,
  endLabel,
  endEmoji = '🏁',
  targetRule,
  steps,
  lang,
  onComplete,
  onToast,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [chosen, setChosen] = useState<string[]>([]);
  const [shakeKey, setShakeKey] = useState<string | null>(null);

  const finished = stepIdx >= steps.length;

  const handleTap = (rIdx: number, cIdx: number, cell: MazeCell) => {
    if (rIdx !== stepIdx || finished) return;
    speakText(cell.label, lang, onToast);
    if (cell.isValid) {
      playChime('success');
      setChosen((prev) => [...prev, cell.label]);
      const next = stepIdx + 1;
      setStepIdx(next);
      if (next >= steps.length) {
        onComplete();
      }
    } else {
      playChime('retry');
      setShakeKey(`${rIdx}-${cIdx}`);
      setTimeout(() => setShakeKey(null), 350);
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

      <div className="flex items-center justify-between rounded-2xl bg-[#eef8f1] px-4 py-2 text-sm font-bold text-[#1b7a45]">
        <span>🚶 {startLabel}</span>
        <span className="text-xs text-[#4b6659]">{targetRule}</span>
        <span>
          {endEmoji} {endLabel}
        </span>
      </div>

      <div className="space-y-2.5">
        {steps.map((s, rIdx) => {
          const isCurrent = rIdx === stepIdx;
          const isPast = rIdx < stepIdx;
          return (
            <div
              key={rIdx}
              className={`rounded-2xl border-2 p-2.5 transition ${
                isCurrent
                  ? 'border-[#1b7a45] bg-[#f4fbf6]'
                  : isPast
                  ? 'border-[#b7e2c7] bg-[#e6f4ea]/60'
                  : 'border-[#e5ebe7] bg-[#fafbfa] opacity-60'
              }`}
            >
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#4b6659]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1b7a45] text-white">
                  {rIdx + 1}
                </span>
                <span>{isPast ? `✔ ${chosen[rIdx]}` : isCurrent ? (lang === 'te-IN' ? 'సరైన దారి నొక్కండి' : 'Pick the right path') : '...'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {s.row.map((cell, cIdx) => {
                  const key = `${rIdx}-${cIdx}`;
                  const picked = isPast && chosen[rIdx] === cell.label && cell.isValid;
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={!isCurrent}
                      onClick={() => handleTap(rIdx, cIdx, cell)}
                      className={`rounded-xl border-2 px-2 py-3 text-lg font-extrabold transition cursor-pointer ${
                        picked
                          ? 'border-[#1b7a45] bg-[#1b7a45] text-white'
                          : shakeKey === key
                          ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                          : isCurrent
                          ? 'border-[#1b7a45] bg-white text-[#17302b] hover:bg-[#e6f4ea] shadow-[0_3px_0_rgba(27,122,69,0.2)]'
                          : 'border-[#dde5df] bg-white text-[#6a7f74]'
                      }`}
                    >
                      {cell.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {finished && (
        <div className="rounded-2xl bg-[#fff3cc] p-3 text-center font-extrabold text-[#5a3b00]">
          🎉 {startLabel} → {endEmoji} {endLabel}! {lang === 'te-IN' ? 'బాగా చేరుకున్నావు!' : 'Reached safely!'}
        </div>
      )}
    </div>
  );
};

import React, {useState} from 'react';
import {playChime} from '../../lib/audio';
import type {MisconceptionPoster} from '../../types/curriculum';

interface MisconceptionCardProps {
  poster: MisconceptionPoster;
}

export const MisconceptionCard: React.FC<MisconceptionCardProps> = ({poster}) => {
  const [picked, setPicked] = useState<number | null>(null);

  const handlePick = (idx: number) => {
    setPicked(idx);
    playChime(poster.options[idx].isCorrect ? 'success' : 'retry');
  };

  return (
    <article className="rounded-[24px] border-2 border-[#d4e7db] bg-white p-5 shadow-[0_3px_14px_rgba(27,122,69,0.1)] space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-extrabold text-[#1b7a45]">
          {poster.subjectLabel}
        </span>
        <span className="text-xs font-bold text-[#e0457b]">Misconception Poster</span>
      </div>

      <h3 className="text-lg font-extrabold text-[#17302b]">{poster.question}</h3>
      {poster.visualHint && (
        <div className="rounded-2xl bg-[#f5fbf7] p-3 text-center text-2xl font-bold text-[#1b7a45]">
          {poster.visualHint}
        </div>
      )}

      <div className="space-y-2">
        {poster.options.map((opt, idx) => {
          const revealed = picked !== null;
          const isMine = picked === idx;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handlePick(idx)}
              className={`w-full rounded-2xl border-2 p-3 text-left transition cursor-pointer ${
                revealed && opt.isCorrect
                  ? 'border-[#1b7a45] bg-[#e6f4ea]'
                  : isMine && !opt.isCorrect
                  ? 'border-[#e0457b] bg-[#fff0f5]'
                  : 'border-[#dce6df] bg-[#fafdfa] hover:border-[#1b7a45]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-bold text-sm sm:text-base">
                <span>
                  <strong className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1b7a45] text-xs text-white">
                    {opt.label}
                  </strong>
                  {opt.text}
                </span>
                {revealed && (
                  <span className="font-extrabold text-[#1b7a45] shrink-0">
                    {opt.pct}% {opt.isCorrect ? '✔' : ''}
                  </span>
                )}
              </div>
              {revealed && (
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      opt.isCorrect ? 'bg-[#1b7a45]' : 'bg-[#e0457b]'
                    }`}
                    style={{width: `${opt.pct}%`}}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="rounded-2xl bg-[#fff8e6] border border-[#f0d38b] p-4 space-y-2 text-sm">
          <p className="font-extrabold text-[#7a4b00]">💡 {poster.mistakeSummary}</p>
          <p className="text-[#354c41] leading-relaxed">{poster.explanation}</p>
          <div className="pt-1">
            <p className="font-extrabold text-[#1b7a45] mb-1">ఎలా సరిదిద్దాలి / How to Correct:</p>
            <ul className="list-disc pl-5 space-y-1 text-[#2e473c]">
              {poster.correctionTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
};

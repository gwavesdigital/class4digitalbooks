import React, {useState} from 'react';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang, WordBranch} from '../../types/curriculum';
import {SpeakButton} from '../SpeakButton';

interface WordBuilderProps {
  title: string;
  instruction: string;
  branches: WordBranch[];
  unscramble?: {scrambled: string; answer: string}[];
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const WordBuilder: React.FC<WordBuilderProps> = ({
  title,
  instruction,
  branches,
  unscramble,
  lang,
  onComplete,
  onToast,
}) => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [unscRevealed, setUnscRevealed] = useState<Record<number, boolean>>({});

  const totalItems =
    branches.reduce((acc, b) => acc + b.suffixes.length, 0) + (unscramble?.length || 0);
  const doneCount =
    Object.keys(revealed).length + Object.keys(unscRevealed).length;

  const reveal = (key: string, word: string) => {
    const next = {...revealed, [key]: true};
    setRevealed(next);
    playChime('tap');
    speakText(word, lang, onToast);
    if (Object.keys(next).length + Object.keys(unscRevealed).length >= totalItems) {
      onComplete();
    }
  };

  const revealUnsc = (idx: number, word: string) => {
    const next = {...unscRevealed, [idx]: true};
    setUnscRevealed(next);
    playChime('success');
    speakText(word, lang, onToast);
    if (Object.keys(revealed).length + Object.keys(next).length >= totalItems) {
      onComplete();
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

      <div className="grid gap-3 sm:grid-cols-2">
        {branches.map((b, bi) => (
          <div key={bi} className="rounded-2xl border-2 border-[#d4e9db] bg-[#f7fbf8] p-3 space-y-2">
            <div className="inline-flex h-12 min-w-[54px] items-center justify-center rounded-full bg-[#e0457b] px-4 text-2xl font-extrabold text-white shadow-sm">
              {b.prefix}
            </div>
            <div className="space-y-1.5 pl-2">
              {b.suffixes.map((suf, si) => {
                const key = `${bi}-${si}`;
                const word = b.results[si];
                const open = !!revealed[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => reveal(key, word)}
                    className={`flex w-full items-center justify-between rounded-xl border-2 px-3 py-2 text-base font-bold transition cursor-pointer ${
                      open
                        ? 'border-[#1b7a45] bg-[#e6f4ea] text-[#17302b]'
                        : 'border-[#c6dfd0] bg-white text-[#17302b] hover:border-[#1b7a45]'
                    }`}
                  >
                    <span>
                      {b.prefix} + {suf}
                    </span>
                    <span className={open ? 'text-[#1b7a45] text-lg font-extrabold' : 'text-xs text-[#668073]'}>
                      {open ? `= ${word} 🔊` : (lang === 'te-IN' ? 'చూపించు' : 'Tap')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {unscramble && unscramble.length > 0 && (
        <div className="rounded-2xl border-2 border-[#ffe082] bg-[#fffaf0] p-3 space-y-2">
          <p className="text-sm font-extrabold text-[#6a4400]">
            {lang === 'te-IN' ? 'అక్షరాలు సరిచేసి చదవండి:' : 'Unscramble the word:'}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {unscramble.map((u, idx) => {
              const open = !!unscRevealed[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => revealUnsc(idx, u.answer)}
                  className={`rounded-xl border-2 px-3 py-2.5 text-center font-bold transition cursor-pointer ${
                    open
                      ? 'border-[#1b7a45] bg-[#e6f4ea] text-[#1b7a45]'
                      : 'border-[#e6c25b] bg-white text-[#4a3200]'
                  }`}
                >
                  <span className="block text-sm opacity-75">{u.scrambled}</span>
                  <span className="block text-lg font-extrabold">
                    {open ? `✔ ${u.answer}` : '?'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <p className="text-right text-xs font-bold text-[#4b6659]">
        {doneCount} / {totalItems}
      </p>
    </div>
  );
};

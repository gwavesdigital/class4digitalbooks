import React, {useState} from 'react';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang, WordSearchSpec} from '../../types/curriculum';
import {SpeakButton} from '../SpeakButton';

interface WordSearchGameProps {
  title: string;
  spec: WordSearchSpec;
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const WordSearchGame: React.FC<WordSearchGameProps> = ({
  title,
  spec,
  lang,
  onComplete,
  onToast,
}) => {
  const [found, setFound] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<Record<string, boolean>>({});

  const checkWord = (word: string) => {
    if (found.includes(word)) return;
    const next = [...found, word];
    setFound(next);
    playChime('success');
    speakText(word, lang, onToast);
    if (next.length === spec.words.length) onComplete();
  };

  const toggleCell = (r: number, c: number) => {
    const key = `${r}-${c}`;
    playChime('tap');
    setSelectedCells((prev) => ({...prev, [key]: !prev[key]}));
  };

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-[#1b7a45]">{title}</h3>
          <p className="text-sm text-[#355246]">{spec.prompt}</p>
        </div>
        <SpeakButton text={spec.prompt} lang={lang} onToast={onToast} size="sm" />
      </div>

      <div className="overflow-x-auto">
        <div className="inline-grid gap-1 mx-auto" style={{gridTemplateColumns: `repeat(${spec.grid[0].length}, minmax(30px, 1fr))`}}>
          {spec.grid.map((row, r) =>
            row.map((ch, c) => {
              const key = `${r}-${c}`;
              const on = !!selectedCells[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleCell(r, c)}
                  className={`h-8 w-8 sm:h-9 sm:w-9 rounded-lg border text-sm font-extrabold uppercase transition cursor-pointer ${
                    on
                      ? 'border-[#1b7a45] bg-[#ffc83d] text-[#4a3200]'
                      : 'border-[#d3e2d9] bg-[#f8fcf9] text-[#17302b]'
                  }`}
                >
                  {ch}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-bold text-[#4b6659]">
          Tap each word after you spot it in the grid:
        </p>
        <div className="flex flex-wrap gap-2">
          {spec.words.map((w) => {
            const done = found.includes(w);
            return (
              <button
                key={w}
                type="button"
                onClick={() => checkWord(w)}
                className={`rounded-full border-2 px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  done
                    ? 'border-[#1b7a45] bg-[#e6f4ea] text-[#1b7a45] line-through'
                    : 'border-[#c6dfd0] bg-white text-[#17302b]'
                }`}
              >
                {done ? `✔ ${w}` : w}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

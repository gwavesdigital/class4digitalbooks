import React, {useState} from 'react';
import {playChime, speakText} from '../../lib/audio';
import {assetUrl} from '../../lib/assetUrl';
import type {
  AppLang,
  NumberBondRow,
  NumberStripTask,
  PatternQuestion,
  ShopItem,
  ShopQuestion,
} from '../../types/curriculum';
import {SpeakButton} from '../SpeakButton';

/* --- 1. Number Bonds --- */
export const NumberBondsGame: React.FC<{
  title: string;
  instruction: string;
  rows: NumberBondRow[];
  onComplete: () => void;
  onToast?: (msg: string) => void;
}> = ({title, instruction, rows, onComplete, onToast}) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const checkAll = () => {
    setChecked(true);
    const allOk = rows.every((r, idx) => {
      const expected = r.a === undefined ? r.total - (r.b ?? 0) : r.total - r.a;
      return Number(answers[idx]) === expected;
    });
    if (allOk) {
      playChime('success');
      onComplete();
    } else {
      playChime('retry');
      onToast?.('కొన్ని సమాధానాలు మళ్ళీ చూడండి! / Check highlighted boxes.');
    }
  };

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-[#1b7a45]">{title}</h3>
          <p className="text-sm text-[#355246]">{instruction}</p>
        </div>
        <SpeakButton text={instruction} lang="en-IN" onToast={onToast} size="sm" />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {rows.map((r, i) => {
          const expected = r.a === undefined ? r.total - (r.b ?? 0) : r.total - r.a;
          const ok = checked && Number(answers[i]) === expected;
          const bad = checked && answers[i] !== '' && Number(answers[i]) !== expected;
          return (
            <div
              key={i}
              className={`flex items-center justify-center gap-1.5 rounded-2xl border-2 px-3 py-2.5 font-extrabold ${
                ok
                  ? 'border-[#1b7a45] bg-[#e6f4ea]'
                  : bad
                  ? 'border-[#e0457b] bg-[#fff0f5]'
                  : 'border-[#cfe0d5] bg-[#f8fcf9]'
              }`}
            >
              {r.a !== undefined ? (
                <span>{r.a}</span>
              ) : (
                <input
                  type="number"
                  inputMode="numeric"
                  value={answers[i] ?? ''}
                  onChange={(e) => {
                    setChecked(false);
                    setAnswers((p) => ({...p, [i]: e.target.value}));
                  }}
                  className="w-12 rounded-lg border-2 border-[#1b7a45] bg-white py-1 text-center text-base font-extrabold"
                />
              )}
              <span>+</span>
              {r.b !== undefined ? (
                <span>{r.b}</span>
              ) : (
                <input
                  type="number"
                  inputMode="numeric"
                  value={answers[i] ?? ''}
                  onChange={(e) => {
                    setChecked(false);
                    setAnswers((p) => ({...p, [i]: e.target.value}));
                  }}
                  className="w-12 rounded-lg border-2 border-[#1b7a45] bg-white py-1 text-center text-base font-extrabold"
                />
              )}
              <span>= {r.total}</span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={checkAll}
        className="w-full rounded-2xl bg-[#ffc83d] py-3 text-base font-extrabold text-[#4a3200] shadow-[0_4px_0_#d89d00] cursor-pointer"
      >
        ✔ తనిఖీ చేయి / Check Answers
      </button>
    </div>
  );
};

/* --- 2. Ten-Frame Counter --- */
export const TenFrameGallery: React.FC<{
  title: string;
  instruction: string;
  items: {number: number; word: string; wordTe?: string; emoji: string}[];
  onComplete: () => void;
  onToast?: (msg: string) => void;
}> = ({title, instruction, items, onComplete, onToast}) => {
  const [seen, setSeen] = useState<Record<number, boolean>>({});

  const tapItem = (it: {number: number; word: string; wordTe?: string}) => {
    const next = {...seen, [it.number]: true};
    setSeen(next);
    playChime('tap');
    speakText(`${it.number}, ${it.word}`, 'en-IN', onToast);
    if (Object.keys(next).length >= Math.min(5, items.length)) {
      onComplete();
    }
  };

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-3">
      <h3 className="text-lg font-extrabold text-[#1b7a45]">{title}</h3>
      <p className="text-sm text-[#355246]">{instruction}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {items.map((it) => {
          const on = !!seen[it.number];
          return (
            <button
              key={it.number}
              type="button"
              onClick={() => tapItem(it)}
              className={`rounded-2xl border-2 p-3 text-center transition cursor-pointer ${
                on ? 'border-[#1b7a45] bg-[#e6f4ea]' : 'border-[#d3e2d9] bg-[#f8fcf9]'
              }`}
            >
              <div className="text-3xl font-extrabold text-[#1b7a45]">{it.number}</div>
              <div className="text-sm font-bold text-[#17302b]">{it.word}</div>
              {it.wordTe && <div className="text-xs font-medium text-[#4b6659]">{it.wordTe}</div>}
              <div className="mt-1.5 text-xs tracking-tight leading-snug break-all">
                {Array.from({length: it.number}, () => it.emoji).join('')}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* --- 3. Interactive Number Strip (1–20) --- */
export const NumberStripGame: React.FC<{
  title: string;
  instruction: string;
  max?: number;
  tasks: NumberStripTask[];
  onComplete: () => void;
  onToast?: (msg: string) => void;
}> = ({title, instruction, max = 20, tasks, onComplete, onToast}) => {
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [shake, setShake] = useState<number | null>(null);
  const task = tasks[idx];
  const expected = task.start + task.delta;

  const handleTap = (n: number) => {
    if (done) return;
    if (n === expected) {
      playChime('success');
      speakText(String(n), 'en-IN', onToast);
      if (idx + 1 >= tasks.length) {
        setDone(true);
        onComplete();
      } else {
        setIdx((p) => p + 1);
      }
    } else {
      playChime('retry');
      setShake(n);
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
        <span className="rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-extrabold text-[#1b7a45]">
          {idx + 1} / {tasks.length}
        </span>
      </div>

      {!done ? (
        <div className="rounded-2xl bg-[#fff8e1] border-2 border-[#ffc83d] p-3 text-center">
          <p className="text-base font-extrabold text-[#5a3b00]">{task.prompt}</p>
          <p className="mt-1 text-2xl font-extrabold text-[#1b7a45]">
            {task.start} {task.delta >= 0 ? `+ ${task.delta}` : `− ${Math.abs(task.delta)}`} = ?
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-[#e6f4ea] p-3 text-center text-base font-extrabold text-[#1b7a45]">
          🎉 అన్నీ సరిగ్గా చేశావు! / All jumps complete!
        </div>
      )}

      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
        {Array.from({length: max}, (_, i) => i + 1).map((n) => {
          const isStart = !done && n === task.start;
          return (
            <button
              key={n}
              type="button"
              onClick={() => handleTap(n)}
              className={`rounded-xl border-2 py-2.5 text-base font-extrabold transition cursor-pointer ${
                isStart
                  ? 'border-[#e0457b] bg-[#ffe6f0] text-[#9b1c48]'
                  : shake === n
                  ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                  : 'border-[#c8dfd0] bg-[#f9fdf9] text-[#17302b] hover:bg-[#e6f4ea]'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* --- 4. School / Snack Shop Money Game --- */
export const ShopGame: React.FC<{
  title: string;
  instruction: string;
  image?: string;
  catalog: ShopItem[];
  questions: ShopQuestion[];
  onComplete: () => void;
  onToast?: (msg: string) => void;
}> = ({title, instruction, image, catalog, questions, onComplete, onToast}) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  const checkShop = () => {
    setChecked(true);
    const allOk = questions.every((q, i) => Number(answers[i]) === q.answer);
    if (allOk) {
      playChime('success');
      onComplete();
    } else {
      playChime('retry');
      onToast?.('మళ్ళీ లెక్కించండి! / Count the prices again.');
    }
  };

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <h3 className="text-lg font-extrabold text-[#1b7a45]">{title}</h3>
      <p className="text-sm text-[#355246]">{instruction}</p>
      {image && (
        <img src={assetUrl(image)} alt={title} className="w-full max-h-60 rounded-2xl object-contain bg-[#f9fbf9] border border-[#dceae1]" />
      )}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {catalog.map((c) => (
          <div key={c.name} className="rounded-xl border border-[#cfe0d5] bg-[#f8fcf9] p-2 text-center">
            <div className="text-2xl">{c.emoji}</div>
            <div className="text-xs font-bold text-[#17302b]">{c.name}</div>
            <div className="text-sm font-extrabold text-[#1b7a45]">₹{c.price}</div>
          </div>
        ))}
      </div>

      <div className="space-y-2.5">
        {questions.map((q, i) => {
          const ok = checked && Number(answers[i]) === q.answer;
          const bad = checked && answers[i] !== '' && Number(answers[i]) !== q.answer;
          return (
            <div
              key={i}
              className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2.5 ${
                ok ? 'border-[#1b7a45] bg-[#e6f4ea]' : bad ? 'border-[#e0457b] bg-[#fff0f5]' : 'border-[#d3e2d9] bg-white'
              }`}
            >
              <span className="text-sm font-bold text-[#17302b]">
                {q.items.join(' + ')} = ?
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <span className="font-extrabold text-[#1b7a45]">₹</span>
                <input
                  type="number"
                  inputMode="numeric"
                  value={answers[i] ?? ''}
                  onChange={(e) => {
                    setChecked(false);
                    setAnswers((p) => ({...p, [i]: e.target.value}));
                  }}
                  className="w-16 rounded-lg border-2 border-[#1b7a45] bg-white px-2 py-1 text-center text-base font-extrabold"
                />
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={checkShop}
        className="w-full rounded-2xl bg-[#ffc83d] py-3 text-base font-extrabold text-[#4a3200] shadow-[0_4px_0_#d89d00] cursor-pointer"
      >
        ✔ లెక్క తనిఖీ / Check Total
      </button>
    </div>
  );
};

/* --- 5. Repeating Patterns Game --- */
export const PatternsGame: React.FC<{
  title: string;
  instruction: string;
  items: PatternQuestion[];
  lang: AppLang;
  onComplete: () => void;
}> = ({title, instruction, items, lang, onComplete}) => {
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [shake, setShake] = useState<string | null>(null);

  const pick = (item: PatternQuestion, oi: number) => {
    if (solved[item.id]) return;
    if (oi === item.correctIndex) {
      const next = {...solved, [item.id]: true};
      setSolved(next);
      playChime('success');
      if (Object.keys(next).length === items.length) onComplete();
    } else {
      playChime('retry');
      setShake(`${item.id}-${oi}`);
      setTimeout(() => setShake(null), 350);
    }
  };

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <h3 className="text-lg font-extrabold text-[#1b7a45]">{title}</h3>
      <p className="text-sm text-[#355246]">{instruction}</p>
      <div className="space-y-3">
        {items.map((it) => {
          const ok = !!solved[it.id];
          const displaySeq = it.sequence.filter((tok) => tok !== '?');
          return (
            <div key={it.id} className={`rounded-2xl border-2 p-3 space-y-2.5 ${ok ? 'border-[#1b7a45] bg-[#e6f4ea]/60' : 'border-[#d3e2d9] bg-[#f8fcf9]'}`}>
              <p className="text-xs font-bold text-[#4b6659]">{it.prompt}</p>
              <div className="flex flex-wrap items-center gap-2 text-2xl font-extrabold">
                {displaySeq.map((tok, i) => (
                  <span key={i} className="rounded-xl bg-white px-2.5 py-1 border border-[#dceae1]">
                    {tok}
                  </span>
                ))}
                <span className="rounded-xl bg-[#fff3cc] px-3 py-1 border-2 border-[#ffc83d] text-[#5a3b00]">
                  {ok ? it.options[it.correctIndex] : '?'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {it.options.map((opt, oi) => (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => pick(it, oi)}
                    className={`rounded-xl border-2 px-4 py-2 text-lg font-extrabold transition cursor-pointer ${
                      ok && oi === it.correctIndex
                        ? 'border-[#1b7a45] bg-[#1b7a45] text-white'
                        : shake === `${it.id}-${oi}`
                        ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                        : 'border-[#c6dfd0] bg-white text-[#17302b]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {Object.keys(solved).length === items.length && (
        <p className="text-center font-extrabold text-[#1b7a45]">
          🎉 {lang === 'te-IN' ? 'క్రమాలన్నీ పూర్తి చేశావు!' : 'All patterns solved!'}
        </p>
      )}
    </div>
  );
};

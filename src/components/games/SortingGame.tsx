import React, {useState} from 'react';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang, SortBucket, SortItem} from '../../types/curriculum';
import {SpeakButton} from '../SpeakButton';

interface SortingGameProps {
  title: string;
  instruction: string;
  buckets: SortBucket[];
  items: SortItem[];
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const SortingGame: React.FC<SortingGameProps> = ({
  title,
  instruction,
  buckets,
  items,
  lang,
  onComplete,
  onToast,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const remaining = items.filter((it) => !placed[it.id]);

  const handleSelectItem = (item: SortItem) => {
    setSelectedId(item.id);
    speakText(item.label, lang, onToast);
  };

  const handleDropBucket = (bucket: SortBucket) => {
    if (!selectedId) {
      speakText(bucket.label, lang, onToast);
      return;
    }
    const item = items.find((i) => i.id === selectedId);
    if (!item) return;

    if (item.bucketId === bucket.id) {
      const next = {...placed, [item.id]: bucket.id};
      setPlaced(next);
      setSelectedId(null);
      playChime('success');
      if (Object.keys(next).length === items.length && !done) {
        setDone(true);
        onComplete();
      }
    } else {
      playChime('retry');
      setShakeId(bucket.id);
      setTimeout(() => setShakeId(null), 350);
      if (onToast) {
        onToast(lang === 'te-IN' ? 'మళ్ళీ ప్రయత్నించండి!' : 'Try again!');
      }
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

      {remaining.length > 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-[#b8dac6] bg-[#f6fbf7] p-3">
          <p className="mb-2 text-xs font-bold text-[#4b6659]">
            {lang === 'te-IN' ? 'ముందు ఒకదానిని నొక్కండి:' : '1. Tap an item:'}
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {remaining.map((item) => {
              const active = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  className={`flex items-center gap-1.5 rounded-2xl border-2 px-4 py-2.5 text-lg font-extrabold transition cursor-pointer ${
                    active
                      ? 'border-[#e0457b] bg-[#fff0f5] text-[#a01b49] scale-105 shadow-md'
                      : 'border-[#1b7a45] bg-white text-[#17302b] shadow-[0_3px_0_rgba(27,122,69,0.2)]'
                  }`}
                >
                  {item.emoji && <span className="text-xl">{item.emoji}</span>}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-[#e6f4ea] p-3 text-center text-base font-extrabold text-[#1b7a45]">
          🎉 {lang === 'te-IN' ? 'అన్నీ సరిగ్గా జతచేశావు!' : 'All sorted correctly!'}
        </div>
      )}

      <div>
        <p className="mb-2 text-xs font-bold text-[#4b6659]">
          {lang === 'te-IN' ? 'సరైన బుట్టలో వేయండి:' : '2. Tap the matching group:'}
        </p>
        <div className={`grid gap-2.5 ${buckets.length >= 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
          {buckets.map((b) => {
            const inside = items.filter((i) => placed[i.id] === b.id);
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => handleDropBucket(b)}
                className={`rounded-2xl border-2 border-[#1b7a45] bg-[#f9fdf9] p-3 text-center transition cursor-pointer min-h-[104px] flex flex-col items-center justify-between shadow-[0_4px_0_rgba(27,122,69,0.16)] active:translate-y-0.5 ${
                  shakeId === b.id ? 'animate-shake border-[#e0457b]' : ''
                }`}
              >
                <div>
                  <span className="block text-2xl font-extrabold text-[#1b7a45]">{b.label}</span>
                  {b.hint && <span className="block text-xs font-medium text-[#526e60]">{b.hint}</span>}
                </div>
                <div className="mt-2 flex flex-wrap justify-center gap-1">
                  {inside.map((it) => (
                    <span
                      key={it.id}
                      className="rounded-full bg-[#e6f4ea] px-2.5 py-0.5 text-xs font-bold text-[#1b7a45]"
                    >
                      {it.emoji ? `${it.emoji} ` : ''}
                      {it.label}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {Object.keys(placed).length > 0 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              setPlaced({});
              setSelectedId(null);
              setDone(false);
            }}
            className="text-xs font-bold text-[#4b6659] underline cursor-pointer"
          >
            {lang === 'te-IN' ? 'మళ్ళీ ఆడు' : 'Play again'}
          </button>
        </div>
      )}
    </div>
  );
};

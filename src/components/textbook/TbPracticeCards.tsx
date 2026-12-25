import React, {useState} from 'react';
import {assetUrl} from '../../lib/assetUrl';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang} from '../../types/curriculum';
import type {TextbookCard} from '../../types/textbook';
import {SpeakButton} from '../SpeakButton';
import {TracingCanvas} from '../TracingCanvas';

type LetterGridProps = {
  card: Extract<TextbookCard, {type: 'letter-grid'}>;
  lang: AppLang;
  onComplete: () => void;
  isDone: boolean;
  onToast: (msg: string) => void;
};

export const LetterGridCard: React.FC<LetterGridProps> = ({
  card,
  lang,
  onComplete,
  isDone,
  onToast,
}) => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [activeIndices, setActiveIndices] = useState<number[]>([]);

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        <h3 className="text-lg font-extrabold text-[#17302b]">{card.title}</h3>
        <p className="text-xs font-semibold text-[#4f6a5c]">{card.breakdownTitle}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {card.breakdowns.map((b, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                playChime('tap');
                speakText(b.word, lang, onToast);
              }}
              className="flex flex-col items-center gap-2 rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-3 hover:border-[#1b7a45] transition cursor-pointer"
            >
              <img
                src={assetUrl(b.image)}
                alt={b.word}
                referrerPolicy="no-referrer"
                className="h-28 w-full rounded-xl object-contain bg-white"
              />
              <div className="flex items-center gap-1.5">
                {b.syllables.map((sy, si) => (
                  <span
                    key={si}
                    className="flex h-10 min-w-[40px] items-center justify-center rounded-xl border border-[#d89872] bg-[#fff1ea] px-2 text-lg font-extrabold text-[#9b3d0c]"
                  >
                    {sy}
                  </span>
                ))}
              </div>
              <span className="text-base font-extrabold text-[#17302b]">{b.word}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Numbered Letter Grid */}
      <div className="space-y-3 rounded-2xl border border-[#d6e8dc] bg-[#f6fbf7] p-4">
        <p className="text-sm font-extrabold text-[#17302b]">{card.gridTitle}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {card.gridLetters.map((ch, idx) => {
            const num = idx + 1;
            const highlighted = activeIndices.includes(num);
            return (
              <button
                key={num}
                type="button"
                onClick={() => {
                  playChime('tap');
                  speakText(ch, lang, onToast);
                }}
                className={`flex flex-col items-center rounded-xl border-2 px-3 py-2 min-w-[54px] transition cursor-pointer ${
                  highlighted
                    ? 'border-[#1b7a45] bg-[#d5efe0] scale-105'
                    : 'border-[#c9a384] bg-white hover:bg-[#fff5e6]'
                }`}
              >
                <span className="text-xl font-extrabold text-[#17302b]">{ch}</span>
                <span className="text-[11px] font-bold text-[#4f6a5c] tabular-nums">{num}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2 pt-1">
          {card.tasks.map((t, ti) => {
            const isOpen = !!revealed[ti];
            return (
              <button
                key={ti}
                type="button"
                onClick={() => {
                  setRevealed((prev) => ({...prev, [ti]: true}));
                  setActiveIndices(t.indices ?? []);
                  playChime('success');
                  speakText(t.answer, lang, onToast);
                }}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#cfe5d7] bg-white px-3.5 py-2.5 text-left hover:bg-[#eef8f1] transition cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-bold text-[#17302b]">{t.question}</span>
                <span
                  className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                    isOpen ? 'bg-[#e6f4ea] text-[#1b7a45]' : 'bg-[#fff3cc] text-[#6d4900]'
                  }`}
                >
                  {isOpen ? t.answer : 'చూపించు'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 cursor-pointer"
      >
        {isDone ? '✅ పూర్తయింది' : 'అక్షర గళ్లు నేర్చుకున్నాను ⭐'}
      </button>
    </div>
  );
};

type PictureWordsProps = {
  card: Extract<TextbookCard, {type: 'picture-words'}>;
  lang: AppLang;
  onComplete: () => void;
  isDone: boolean;
  onToast: (msg: string) => void;
};

export const PictureWordsCard: React.FC<PictureWordsProps> = ({
  card,
  lang,
  onComplete,
  isDone,
  onToast,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-[#17302b]">{card.title}</h3>
          <p className="text-xs font-medium text-[#4f6a5c] mt-0.5">{card.instruction}</p>
        </div>
        <SpeakButton
          text={card.items.map((x) => x.word).join(', ')}
          lang={lang}
          onToast={onToast}
          size="sm"
          showSpeed
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {card.items.map((item, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              playChime('tap');
              speakText(item.word, lang, onToast);
            }}
            className="flex flex-col items-center gap-2 rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-3 hover:border-[#1b7a45] hover:bg-[#f1faf4] active:scale-[0.98] transition cursor-pointer"
          >
            <img
              src={assetUrl(item.image)}
              alt={item.word}
              referrerPolicy="no-referrer"
              className="h-32 w-full rounded-xl bg-white object-contain border border-[#e6efe9]"
            />
            <span className="text-lg font-extrabold text-[#17302b]">{item.word}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 cursor-pointer"
      >
        {isDone ? '✅ పూర్తయింది' : 'పదాలు చదివాను ⭐'}
      </button>
    </div>
  );
};

type WordBankProps = {
  card: Extract<TextbookCard, {type: 'word-bank'}>;
  lang: AppLang;
  onComplete: () => void;
  isDone: boolean;
  onToast: (msg: string) => void;
};

const COL_STYLES = [
  'bg-[#e9f5dc] border-[#b7d699]',
  'bg-[#fce8ef] border-[#e6b3c6]',
  'bg-[#fff3d6] border-[#e6c982]',
  'bg-[#e6f3f2] border-[#a9d1cc]',
  'bg-[#f5e7e1] border-[#d9b5a6]',
];

export const WordBankCard: React.FC<WordBankProps> = ({
  card,
  lang,
  onComplete,
  isDone,
  onToast,
}) => {
  const [readSet, setReadSet] = useState<Record<string, boolean>>({});

  const renderWord = (word: string) => {
    const chars = Array.from(word);
    return chars.map((ch, idx) =>
      card.targetLetters.includes(ch) ? (
        <span key={idx} className="text-[#b82552] underline decoration-2 underline-offset-2">
          {ch}
        </span>
      ) : (
        <span key={idx}>{ch}</span>
      ),
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-[#17302b]">{card.title}</h3>
          <p className="text-xs font-medium text-[#4f6a5c] mt-0.5">{card.instruction}</p>
        </div>
        <SpeakButton
          text={card.columns.flat().join(', ')}
          lang={lang}
          onToast={onToast}
          size="sm"
          showSpeed
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        {card.columns.map((col, ci) => (
          <div
            key={ci}
            className={`rounded-2xl border p-2 space-y-1.5 ${COL_STYLES[ci % COL_STYLES.length]}`}
          >
            {col.map((word, wi) => {
              const key = `${ci}-${wi}`;
              const read = !!readSet[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setReadSet((prev) => ({...prev, [key]: true}));
                    playChime('tap');
                    speakText(word, lang, onToast);
                  }}
                  className={`w-full rounded-xl px-2 py-2 text-center text-sm font-extrabold transition cursor-pointer ${
                    read ? 'bg-white shadow-sm ring-1 ring-[#1b7a45]' : 'hover:bg-white/75'
                  }`}
                >
                  {renderWord(word)}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {card.bottomSentences && card.bottomSentences.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {card.bottomSentences.map((line, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                playChime('tap');
                speakText(line, lang, onToast);
              }}
              className="rounded-xl border border-[#d6e8dc] bg-[#fffdf7] px-3.5 py-2.5 text-sm font-extrabold text-[#17302b] hover:bg-[#fff3cc] cursor-pointer"
            >
              {line}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 cursor-pointer"
      >
        {isDone ? '✅ పూర్తయింది' : 'అన్ని పదాలు చదివాను ⭐'}
      </button>
    </div>
  );
};

type WriteCreateProps = {
  card: Extract<TextbookCard, {type: 'write-create'}>;
  lang: AppLang;
  onComplete: () => void;
  isDone: boolean;
  onToast: (msg: string) => void;
};

export const WriteCreateCard: React.FC<WriteCreateProps> = ({
  card,
  lang,
  onComplete,
  isDone,
  onToast,
}) => {
  const [letterIdx, setLetterIdx] = useState(0);
  const activeLetter = card.letters[letterIdx] ?? card.letters[0];

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-extrabold text-[#17302b]">{card.title}</h3>
        <p className="text-xs font-medium text-[#4f6a5c] mt-0.5">{card.writeInstruction}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {card.letters.map((ch, idx) => (
          <button
            key={ch}
            type="button"
            onClick={() => {
              setLetterIdx(idx);
              speakText(ch, lang, onToast);
            }}
            className={`rounded-xl px-4 py-2 text-lg font-extrabold transition cursor-pointer min-w-[52px] ${
              idx === letterIdx
                ? 'bg-[#1b7a45] text-white'
                : 'border border-[#cbe4d4] bg-white text-[#17302b] hover:bg-[#e6f4ea]'
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      <TracingCanvas
        key={`tb-trace-${activeLetter}`}
        guideText={activeLetter}
        label={`వేలితో దిద్దండి: ${activeLetter}`}
        height={200}
        requireCoverage={0.18}
        onComplete={() => {
          if (letterIdx < card.letters.length - 1) {
            setLetterIdx((i) => i + 1);
            onToast('చక్కగా రాశావు! తర్వాతి అక్షరం దిద్దండి.');
          } else {
            onComplete();
          }
        }}
      />

      {/* Creativity coloring reference */}
      <div className="rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-4 space-y-3">
        <h4 className="text-sm font-extrabold text-[#1b7a45]">{card.creativityTitle}</h4>
        <p className="text-xs text-[#3b5749]">{card.creativityInstruction}</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#e3efe7] bg-white p-2 text-center">
            <img
              src={assetUrl(card.colorRefImage)}
              alt="రంగు నమూనా"
              referrerPolicy="no-referrer"
              className="mx-auto h-40 w-full object-contain"
            />
            <span className="mt-1 block text-[11px] font-bold text-[#4f6a5c]">నమూనా</span>
          </div>
          <div className="rounded-xl border border-[#e3efe7] bg-white p-2 text-center">
            <img
              src={assetUrl(card.outlineImage)}
              alt="రంగు వేయడానికి చిత్రం"
              referrerPolicy="no-referrer"
              className="mx-auto h-40 w-full object-contain"
            />
            <span className="mt-1 block text-[11px] font-bold text-[#4f6a5c]">పుస్తకంలో రంగు వేయండి</span>
          </div>
        </div>
      </div>

      {/* Tongue Twister & Know This Too */}
      {(card.tongueTwister || card.knowText) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {card.tongueTwister && (
            <button
              type="button"
              onClick={() => {
                playChime('tap');
                speakText(card.tongueTwister!.join(' '), lang, onToast);
              }}
              className="rounded-2xl border border-[#e6c982] bg-[#fff8e4] p-3.5 text-left space-y-1 cursor-pointer hover:bg-[#fff1c4]"
            >
              <p className="text-xs font-extrabold text-[#6d4900]">{card.tongueTwisterTitle}</p>
              {card.tongueTwister.map((line, i) => (
                <p key={i} className="text-sm font-extrabold text-[#17302b]">
                  {line}
                </p>
              ))}
            </button>
          )}
          {card.knowText && (
            <div className="rounded-2xl border border-[#cde3d5] bg-[#f6fbf7] p-3.5 space-y-1">
              <p className="text-xs font-extrabold text-[#1b7a45]">{card.knowTitle}</p>
              <p className="text-sm font-bold text-[#17302b]">{card.knowText}</p>
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 cursor-pointer"
      >
        {isDone ? '✅ పూర్తయింది' : 'రాశాను & చదివాను ⭐'}
      </button>
    </div>
  );
};

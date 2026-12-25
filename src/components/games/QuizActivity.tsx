import React, {useState} from 'react';
import {playChime, speakText} from '../../lib/audio';
import type {AppLang, QuizQuestion} from '../../types/curriculum';
import {SpeakButton} from '../SpeakButton';

interface QuizActivityProps {
  title: string;
  instruction?: string;
  questions: QuizQuestion[];
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const QuizActivity: React.FC<QuizActivityProps> = ({
  title,
  instruction,
  questions,
  lang,
  onComplete,
  onToast,
}) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [shakeIdx, setShakeIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const q = questions[idx];

  const handleChoose = (optIdx: number) => {
    if (finished || picked === q.correctIndex) return;
    if (optIdx === q.correctIndex) {
      setPicked(optIdx);
      playChime('success');
      speakText(q.options[optIdx], lang, onToast);
      setTimeout(() => {
        if (idx + 1 >= questions.length) {
          setFinished(true);
          onComplete();
        } else {
          setIdx((p) => p + 1);
          setPicked(null);
        }
      }, 800);
    } else {
      playChime('retry');
      setShakeIdx(optIdx);
      setTimeout(() => setShakeIdx(null), 350);
    }
  };

  if (finished) {
    return (
      <div className="rounded-[22px] bg-white p-6 text-center shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-3">
        <div className="text-5xl">🎉</div>
        <h3 className="text-2xl font-extrabold text-[#1b7a45]">
          {lang === 'te-IN' ? 'శభాష్! చాలా బాగా చేశావు!' : 'Well done! Quiz complete!'}
        </h3>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setPicked(null);
            setFinished(false);
          }}
          className="rounded-2xl bg-[#ffc83d] px-5 py-2.5 text-sm font-extrabold text-[#4a3200] shadow-[0_3px_0_#d89d00] cursor-pointer"
        >
          {lang === 'te-IN' ? 'మళ్ళీ ఆడు' : 'Try again'}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[22px] bg-white p-4 shadow-[0_3px_14px_rgba(27,122,69,0.12)] space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-[#1b7a45]">{title}</h3>
          {instruction && <p className="text-sm text-[#355246]">{instruction}</p>}
        </div>
        <span className="rounded-full bg-[#e6f4ea] px-3 py-1 text-xs font-extrabold text-[#1b7a45] shrink-0">
          {idx + 1} / {questions.length}
        </span>
      </div>

      <div className="rounded-2xl bg-[#f5fbf7] p-4 flex items-center gap-3">
        {q.emoji && <span className="text-4xl shrink-0">{q.emoji}</span>}
        <p className="flex-1 text-lg font-extrabold text-[#17302b]">{q.prompt}</p>
        <SpeakButton text={q.prompt} lang={lang} onToast={onToast} size="sm" />
      </div>

      <div className="space-y-2.5">
        {q.options.map((opt, oi) => {
          const isRight = picked === oi && oi === q.correctIndex;
          return (
            <button
              key={oi}
              type="button"
              onClick={() => handleChoose(oi)}
              className={`w-full rounded-2xl border-2 px-4 py-3.5 text-left text-lg font-bold transition cursor-pointer ${
                isRight
                  ? 'border-[#1b7a45] bg-[#d6f2de] text-[#114e2b]'
                  : shakeIdx === oi
                  ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                  : 'border-[#cfe0d5] bg-white text-[#17302b] hover:border-[#1b7a45] shadow-[0_3px_0_rgba(27,122,69,0.12)]'
              }`}
            >
              {opt} {isRight && '⭐'}
            </button>
          );
        })}
      </div>
    </div>
  );
};

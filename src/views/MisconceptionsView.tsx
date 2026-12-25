import {ArrowLeft} from 'lucide-react';
import React, {useMemo, useState} from 'react';
import {MisconceptionCard} from '../components/games/MisconceptionCard';
import type {MisconceptionPoster, SubjectId} from '../types/curriculum';

interface MisconceptionsViewProps {
  posters: MisconceptionPoster[];
  initialFilter?: SubjectId | 'all';
  onBack: () => void;
}

export const MisconceptionsView: React.FC<MisconceptionsViewProps> = ({
  posters,
  initialFilter = 'all',
  onBack,
}) => {
  const [filter, setFilter] = useState<SubjectId | 'all'>(initialFilter);

  const filters = useMemo(() => {
    const countBy = (id: SubjectId) => posters.filter((p) => p.subject === id).length;
    return [
      {id: 'all' as const, label: `అన్నీ (${posters.length})`},
      {id: 'telugu' as const, label: `📖 తెలుగు (${countBy('telugu')})`},
      {id: 'english' as const, label: `🔤 ఇంగ్లీష్ (${countBy('english')})`},
      {id: 'maths' as const, label: `🔢 గణితం (${countBy('maths')})`},
      {id: 'evs' as const, label: `🌿 EVS (${countBy('evs')})`},
    ];
  }, [posters]);

  const shown = filter === 'all' ? posters : posters.filter((p) => p.subject === filter);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#c6e0cf] bg-white px-3 py-2 text-sm font-bold text-[#1b7a45] hover:bg-[#e6f4ea] cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>వెనుకకు</span>
        </button>
        <h2 className="text-base font-extrabold text-[#17302b]">
          💡 అపోహలు (Misconception Posters)
        </h2>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`min-h-[40px] shrink-0 rounded-full px-3.5 py-2 text-xs font-extrabold whitespace-nowrap cursor-pointer transition ${
              filter === f.id
                ? 'bg-[#c42a60] text-white shadow-sm'
                : 'border border-[#f2c6d5] bg-white text-[#c42a60] hover:bg-[#fff0f5]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-[24px] border-2 border-[#f2c6d5] bg-[#fff9fb] p-6 text-center space-y-2">
          <div className="text-3xl">💡</div>
          <p className="text-sm font-extrabold text-[#7c2341]">
            4వ తరగతి అపోహల పోస్టర్లు త్వరలో చేర్చబడతాయి
          </p>
          <p className="text-xs font-medium text-[#6b4d58] leading-relaxed">
            మీరు పంపే Class 4 TB & WB PDF బ్యాచ్‌ల ఆధారంగా ప్రతి సబ్జెక్టుకు ముఖ్యమైన అపోహల పోస్టర్లు ఇక్కడ సిద్ధం చేయబడతాయి.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {shown.map((poster) => (
            <MisconceptionCard key={poster.id} poster={poster} />
          ))}
        </div>
      )}
    </div>
  );
};

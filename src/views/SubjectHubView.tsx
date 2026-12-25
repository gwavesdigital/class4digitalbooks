import {BookOpen, FileUp, PencilLine} from 'lucide-react';
import React, {useState} from 'react';
import {getTextbookLesson, getTextbookStepCount} from '../data/textbookIndex';
import type {SelfCheckLevel, SubjectId, UnitLesson} from '../types/curriculum';

interface SubjectHubViewProps {
  subject: SubjectId;
  lessons: UnitLesson[];
  misconceptionCount?: number;
  completedMap: Record<string, boolean>;
  levels: Record<string, SelfCheckLevel>;
  onSelectLesson: (lesson: UnitLesson, mode: 'tb' | 'wb') => void;
  onOpenFrontMatter?: (sectionId: string) => void;
  onOpenMisconceptions: (subject: SubjectId) => void;
}

const META: Record<
  SubjectId,
  {
    title: string;
    subtitle: string;
    emoji: string;
    accent: string;
    batchHint: string;
    sourceBook: string;
    pageCountLabel: string;
  }
> = {
  telugu: {
    title: 'తెలుగు — 4వ తరగతి',
    subtitle: 'తెలుగు వికాసం · TB పూర్తి (pp. 1–44) · WB త్వరలో',
    emoji: '📖',
    accent: 'from-[#1b7a45] to-[#269658]',
    batchHint: '4TB_TE_L1_p1-16.pdf & 4WB_TE_L1_p1-14.pdf',
    sourceBook: '4 TB Telugu + English (118 pp) · 4 WB Telugu + English (110 pp)',
    pageCountLabel: '15–25 పేజీల బ్యాచ్',
  },
  english: {
    title: 'English — Class 4',
    subtitle: 'Blossoms – 4 · TB Complete (pp. 45–107) · WB త్వరలో',
    emoji: '🔤',
    accent: 'from-[#2466a8] to-[#3480cb]',
    batchHint: '4TB_EN_U1_p1-18.pdf & 4WB_EN_U1_p1-16.pdf',
    sourceBook: '4 TB Telugu + English (118 pp) · 4 WB Telugu + English (110 pp)',
    pageCountLabel: '15–25 pages / batch',
  },
  maths: {
    title: 'Maths — 4వ తరగతి (గణితం)',
    subtitle: 'Bilingual TB & WB · Ready for Upload',
    emoji: '🔢',
    accent: 'from-[#d43f73] to-[#e45c8a]',
    batchHint: '4TB_MA_U1_p1-22.pdf & 4WB_MA_U1_p1-18.pdf',
    sourceBook: '4 TB Maths + EVS (306 pp) · 4 WB Maths + EVS (174 pp)',
    pageCountLabel: '15–25 pages / batch',
  },
  evs: {
    title: 'EVS — పరిసరాల విజ్ఞానం',
    subtitle: 'Bilingual TB & WB · Ready for Upload',
    emoji: '🌿',
    accent: 'from-[#0f766e] to-[#14b8a6]',
    batchHint: '4TB_EVS_U1_p1-22.pdf & 4WB_EVS_U1_p1-18.pdf',
    sourceBook: '4 TB Maths + EVS (306 pp) · 4 WB Maths + EVS (174 pp)',
    pageCountLabel: '15–25 పేజీల బ్యాచ్',
  },
};

const LEVEL_EMOJI: Record<SelfCheckLevel, string> = {
  stream: '🌊',
  mountain: '⛰️',
  sky: '☁️',
};

export const SubjectHubView: React.FC<SubjectHubViewProps> = ({
  subject,
  lessons,
  misconceptionCount = 0,
  completedMap,
  levels,
  onSelectLesson,
  onOpenFrontMatter,
  onOpenMisconceptions,
}) => {
  const [hubMode, setHubMode] = useState<'tb' | 'wb'>('tb');
  const m = META[subject];
  const tbReadyCount = lessons.filter((l) => !!getTextbookLesson(l.id)).length;
  const totalSteps = lessons.reduce((acc, l) => acc + l.steps.length, 0);
  const doneSteps = lessons.reduce(
    (acc, l) => acc + l.steps.filter((s) => completedMap[`${l.id}:${s.id}`]).length,
    0,
  );
  const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Subject Hero Header */}
      <section className={`rounded-[24px] bg-gradient-to-r ${m.accent} p-5 text-white shadow-md`}>
        <div className="flex items-center gap-3.5">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl">
            {m.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold leading-tight">{m.title}</h2>
            <p className="text-xs font-medium text-white/90 mt-0.5">
              {lessons.length > 0 ? `${lessons.length} పాఠాలు · TB & WB సమీకృతం` : m.subtitle}
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-[#ffc83d] transition-all"
                  style={{width: `${pct}%`}}
                />
              </div>
              <span className="text-xs font-extrabold whitespace-nowrap tabular-nums">
                {doneSteps}/{totalSteps} ⭐
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Textbook / Workbook Mode Switcher */}
      <div
        role="tablist"
        aria-label="పుస్తక విభాగం"
        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#cde3d5] bg-[#eef6f1] p-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'tb'}
          onClick={() => setHubMode('tb')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
            hubMode === 'tb'
              ? 'bg-[#2466a8] text-white shadow-sm'
              : 'text-[#2c4f6e] hover:bg-white/70'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>పాఠ్యపుస్తకం (TB{tbReadyCount > 0 ? ` · ${tbReadyCount}` : ''})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'wb'}
          onClick={() => setHubMode('wb')}
          className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
            hubMode === 'wb'
              ? 'bg-[#1b7a45] text-white shadow-sm'
              : 'text-[#2b5240] hover:bg-white/70'
          }`}
        >
          <PencilLine className="h-4 w-4 shrink-0" />
          <span>వర్క్‌బుక్ (WB{lessons.length > 0 ? ` · ${lessons.length}` : ''})</span>
        </button>
      </div>

      {/* Telugu shared Front Matter quick links */}
      {subject === 'telugu' && onOpenFrontMatter && (
        <div className="grid grid-cols-3 gap-2">
          {[
            {id: 'cover', emoji: '📘', label: 'ముఖచిత్రం'},
            {id: 'index', emoji: '🗂️', label: 'విషయసూచిక'},
            {id: 'preface', emoji: '⚖️', label: 'రాజ్యాంగం & RTE'},
            {id: 'telugu-talli', emoji: '🪔', label: 'మా తెలుగు తల్లి'},
            {id: 'songs', emoji: '🇮🇳', label: 'గీతాలు, ప్రతిజ్ఞ'},
            {id: 'gandhi', emoji: '🕊️', label: 'NEP & గాంధీజీ'},
            {id: 'goals', emoji: '🎯', label: 'పాఠ్య లక్ష్యాలు'},
            {id: 'outcomes', emoji: '🌟', label: 'అభ్యసన ఫలితాలు'},
            {id: 'mindmap-te', emoji: '🧠', label: 'భావనాపటం'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenFrontMatter(item.id)}
              className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl border border-[#d4e8db] bg-white px-2 py-2.5 text-center text-xs font-extrabold text-[#17302b] hover:bg-[#e6f4ea] transition cursor-pointer"
            >
              <span className="text-lg">{item.emoji}</span>
              <span className="leading-tight whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* English / Maths / EVS quick front-matter link */}
      {subject !== 'telugu' && onOpenFrontMatter && (
        <div className={`grid gap-2 ${subject === 'english' ? 'grid-cols-3 sm:grid-cols-5' : 'grid-cols-2'}`}>
          <button
            type="button"
            onClick={() => onOpenFrontMatter(`${subject === 'english' ? 'en' : subject === 'maths' ? 'ma' : 'evs'}-index`)}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer"
          >
            <span>📑</span>
            <span className="whitespace-nowrap">{subject === 'english' ? 'Contents' : 'Contents / విషయసూచిక'}</span>
          </button>
          {subject === 'english' && (
            <>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-goals')}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer"
              >
                <span>🎯</span>
                <span className="whitespace-nowrap">NEP & Goals</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-mindmap')}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer"
              >
                <span>🧠</span>
                <span className="whitespace-nowrap">Mind Map</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenFrontMatter('en-duties')}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer"
              >
                <span>⚖️</span>
                <span className="whitespace-nowrap">Duties & RTE</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => onOpenFrontMatter('songs')}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-[#cde3d5] bg-white px-2.5 py-2.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] transition cursor-pointer"
          >
            <span>🇮🇳</span>
            <span className="whitespace-nowrap">{subject === 'english' ? 'Anthem' : 'గీతాలు & ప్రతిజ్ఞ'}</span>
          </button>
        </div>
      )}

      {/* Misconceptions Button */}
      <button
        type="button"
        onClick={() => onOpenMisconceptions(subject)}
        className="w-full flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border-2 border-[#f2c6d5] bg-[#fff5f8] px-4 py-3 text-left text-sm font-extrabold text-[#c42a60] hover:bg-[#ffe8f0] transition cursor-pointer"
      >
        <span>
          💡 అపోహల పోస్టర్లు{misconceptionCount > 0 ? ` (${misconceptionCount})` : ''}
        </span>
        <span className="rounded-lg bg-white px-2 py-0.5 text-xs border border-[#f2c6d5] whitespace-nowrap shrink-0">
          తెరవండి →
        </span>
      </button>

      {/* Ready state when PDF batches have not been uploaded yet */}
      {lessons.length === 0 ? (
        <section className="rounded-[24px] border-2 border-dashed border-[#b9d9c6] bg-white p-6 text-center space-y-3 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eef8f1] text-[#1b7a45]">
            <FileUp className="h-7 w-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-[#17302b]">
              {hubMode === 'tb' ? 'పాఠ్యపుస్తకం (TB)' : 'వర్క్‌బుక్ (WB)'} స్లాట్ సిద్ధంగా ఉంది
            </h3>
            <p className="text-xs font-semibold text-[#4a6658] leading-relaxed max-w-md mx-auto">
              ముందుగా ఈ పుస్తకం యొక్క విషయసూచిక (Index) పేజీలను పంపండి. ఆ తర్వాత ప్రతి పాఠాన్ని{' '}
              <strong>{m.pageCountLabel}</strong> చొప్పున (గరిష్టంగా 30–35 పేజీలు / 15 MB) అప్‌లోడ్ చేయండి.
            </p>
          </div>
          <div className="rounded-2xl bg-[#f6fbf7] border border-[#d8ece0] px-4 py-3 text-left text-[11px] font-bold text-[#2b5240] space-y-1 max-w-md mx-auto">
            <p>📘 Source PDF: {m.sourceBook}</p>
            <p>🏷️ Naming tip: {m.batchHint}</p>
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {lessons.map((lesson) => {
            const tbLesson = getTextbookLesson(lesson.id);
            const tbTotal = tbLesson ? getTextbookStepCount(lesson.id) : 0;
            const tbDone = tbLesson
              ? tbLesson.steps.filter(
                  (s) => s.card.type !== 'continued' && completedMap[`tb:${lesson.id}:${s.id}`],
                ).length
              : 0;
            const lDone = lesson.steps.filter((s) => completedMap[`${lesson.id}:${s.id}`]).length;
            const lTotal = lesson.steps.length;
            const isComplete =
              hubMode === 'tb' ? tbTotal > 0 && tbDone >= tbTotal : lDone >= lTotal && lTotal > 0;
            const level = levels[lesson.id];
            const openMode: 'tb' | 'wb' = hubMode === 'tb' && tbLesson ? 'tb' : 'wb';

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectLesson(lesson, openMode)}
                className={`group text-left flex flex-col justify-between rounded-[22px] border-2 bg-white p-4 shadow-[0_3px_12px_rgba(27,122,69,0.08)] hover:-translate-y-0.5 transition cursor-pointer ${
                  hubMode === 'tb' && tbLesson
                    ? 'border-[#b9d7f5] hover:border-[#2466a8]'
                    : 'border-[#cbe4d4] hover:border-[#1b7a45]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className={hubMode === 'tb' && tbLesson ? 'text-[#1f5c99]' : 'text-[#1b7a45]'}>
                      {lesson.number} · {lesson.focusBadge}
                    </span>
                    <span className="text-[#5a7568] whitespace-nowrap">{lesson.month}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#17302b] leading-snug group-hover:text-[#1b7a45]">
                    {lesson.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4f6a5c] line-clamp-2">
                    {hubMode === 'tb' && tbLesson ? tbLesson.subtitle : lesson.subtitle}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 pt-2.5 border-t border-[#e8f2ec] text-[11px] font-extrabold">
                  <span className="text-[#2b5240]">
                    {tbLesson
                      ? tbLesson.partStatus === 'partial'
                        ? 'TB పార్ట్ 1 · WB సిద్ధం'
                        : 'TB & WB సిద్ధం'
                      : 'WB సిద్ధం · TB త్వరలో'}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs tabular-nums whitespace-nowrap">
                    {level && <span title={level}>{LEVEL_EMOJI[level]}</span>}
                    {hubMode === 'tb' && tbLesson ? (
                      <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#1f5c99]'}>
                        {tbDone}/{tbTotal} 📘
                      </span>
                    ) : (
                      <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#876200]'}>
                        {lDone}/{lTotal} {isComplete ? '✅' : '⭐'}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      )}
    </div>
  );
};

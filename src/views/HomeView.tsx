import {Pause, Play, Volume2} from 'lucide-react';
import React from 'react';
import {PersonalityClock, PersonalityFeature} from '../features/personality/PersonalityFeature';
import {SpeakButton} from '../components/SpeakButton';
import {getTodayQuotePair} from '../data/dailyQuotes';
import {useSpeechState} from '../hooks/useSpeechState';
import {speakText} from '../lib/audio';
import {BRAND} from '../lib/brand';
import type {SubjectId} from '../types/curriculum';

const DailyAudioBadge: React.FC<{
  active: boolean;
  playing: boolean;
}> = ({active, playing}) => {
  const paused = active && !playing;
  return (
    <span
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
        playing
          ? 'border-[#1b7a45] bg-[#e6f7ec] text-[#145a32] ring-2 ring-[#1b7a45]/25'
          : paused
          ? 'border-[#d99a0e] bg-[#fff4d4] text-[#6b4700] ring-2 ring-[#d99a0e]/25'
          : 'border-[#e6b422] bg-[#fff3cc] text-[#5a3b00]'
      }`}
    >
      {playing ? (
        <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      ) : paused ? (
        <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4" aria-hidden="true" />
      )}
    </span>
  );
};

const SocialTile: React.FC<{
  href: string;
  label: string;
  hoverClass: string;
  children: React.ReactNode;
}> = ({href, label, hoverClass, children}) => {
  const baseClass =
    'flex h-11 w-11 items-center justify-center rounded-xl border border-[#e3efe7] bg-white shadow-[0_2px_6px_rgba(23,48,43,0.06)] transition';

  if (!href) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={`${label} (త్వరలో)`}
        title="త్వరలో (Coming soon)"
        className={`${baseClass} opacity-55 cursor-not-allowed`}
      >
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={`${baseClass} hover:scale-105 active:scale-95 ${hoverClass}`}
    >
      {children}
    </a>
  );
};

interface HomeViewProps {
  totalCompleted: number;
  totalSteps: number;
  totalMisconceptions?: number;
  subjectStats: Record<SubjectId, {done: number; total: number; lessons: number}>;
  onOpenSubject: (subject: SubjectId) => void;
  onOpenFrontMatter: () => void;
  onOpenMisconceptions: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  totalCompleted,
  totalSteps,
  totalMisconceptions = 0,
  subjectStats,
  onOpenSubject,
  onOpenFrontMatter,
  onOpenMisconceptions,
}) => {
  const overallPct = totalSteps > 0 ? Math.round((totalCompleted / totalSteps) * 100) : 0;
  const {sukthi, manchiMaata} = getTodayQuotePair();
  const speech = useSpeechState();
  const isSukthiActive = speech.status !== 'idle' && speech.sourceId === 'home-daily-sukthi';
  const isManchiActive = speech.status !== 'idle' && speech.sourceId === 'home-daily-manchi';

  const handlePlayDaily = (sourceId: string, speechText: string) => {
    speakText(speechText, 'te-IN', undefined, {sourceId, toggle: true});
  };

  return (
    <div className="space-y-4">
      {/* School Banner */}
      <section className="overflow-hidden rounded-[26px] border-2 border-[#c8e3d2] bg-white shadow-[0_4px_18px_rgba(27,122,69,0.12)]">
        <div id="suri-guide-school-banner" className="relative h-44 sm:h-52 w-full bg-[#e6f4ea]">
          <img
            src={BRAND.schoolImg}
            alt={BRAND.schoolName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#123321]/85 via-[#123321]/25 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-4 text-white">
            <span className="inline-block rounded-full bg-[#ffc83d] px-3 py-0.5 text-[11px] font-extrabold text-[#3c2a00] mb-1">
              AP SCERT · 4వ తరగతి
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold leading-tight drop-shadow">
              {BRAND.schoolName}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-white/95">
              {BRAND.tagline}
            </p>
          </div>
        </div>

        {/* Social Media Ribbon */}
        <div className="px-3 pt-3">
          <div className="rounded-2xl border border-[#d8ece0] bg-white px-3 py-2.5 shadow-[0_2px_10px_rgba(27,122,69,0.06)]">
            <p className="mb-2 text-center text-xs sm:text-sm font-extrabold text-[#17302b]">
              మన స్కూల్‌తో అనుసంధానం అవ్వండి
            </p>
            <div className="flex items-center justify-around gap-2">
              <SocialTile
                href={BRAND.social.whatsapp}
                label="WhatsApp"
                hoverClass="hover:border-[#25D366]/60"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  <path
                    fill="#25D366"
                    d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.55 0 8.24 3.7 8.24 8.24 0 4.54-3.69 8.24-8.23 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.16 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z"
                  />
                </svg>
              </SocialTile>

              <SocialTile
                href={BRAND.social.youtube}
                label="YouTube"
                hoverClass="hover:border-[#FF0000]/60"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  <path
                    fill="#FF0000"
                    d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.78C18.25 5 12 5 12 5s-6.25 0-7.81.41A2.51 2.51 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.78C5.75 19 12 19 12 19s6.25 0 7.81-.41a2.51 2.51 0 0 0 1.77-1.78A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81Z"
                  />
                  <path fill="#FFFFFF" d="m10 15.15 5.2-3.15L10 8.85v6.3Z" />
                </svg>
              </SocialTile>

              <SocialTile
                href={BRAND.social.website}
                label="School Website"
                hoverClass="hover:border-[#1d72f3]/60"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#1d72f3" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M2.5 12h19" />
                  <path d="M12 2.5c2.7 2.8 4.1 6 4.1 9.5s-1.4 6.7-4.1 9.5c-2.7-2.8-4.1-6-4.1-9.5s1.4-6.7 4.1-9.5Z" />
                </svg>
              </SocialTile>

              <SocialTile
                href={BRAND.social.instagram}
                label="Instagram"
                hoverClass="hover:border-[#E1306C]/60"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  <defs>
                    <linearGradient id="ig-grad-ribbon" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FCAF45" />
                      <stop offset="50%" stopColor="#E1306C" />
                      <stop offset="100%" stopColor="#833AB4" />
                    </linearGradient>
                  </defs>
                  <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="url(#ig-grad-ribbon)" strokeWidth="2.1" />
                  <circle cx="12" cy="12" r="4.1" fill="none" stroke="url(#ig-grad-ribbon)" strokeWidth="2.1" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="#E1306C" />
                </svg>
              </SocialTile>

              <SocialTile
                href={BRAND.social.facebook}
                label="Facebook"
                hoverClass="hover:border-[#1877F2]/60"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  <path
                    fill="#1877F2"
                    d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.87.24-1.46 1.49-1.46h1.59V4.45c-.27-.04-1.22-.12-2.32-.12-2.3 0-3.87 1.4-3.87 3.98v2.19H7.8v3h2.59V21h3.11Z"
                  />
                </svg>
              </SocialTile>
            </div>
          </div>
        </div>

        {/* Headmaster Card */}
        <div className="flex items-center gap-3.5 bg-[#f6fbf7] px-4 py-3.5 mt-2 border-t border-[#d8ece0]">
          <img
            src={BRAND.headmasterImg}
            alt={BRAND.headmasterName}
            className="h-16 w-16 shrink-0 rounded-full border-2 border-[#1b7a45] object-cover object-top shadow-sm bg-white"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-[#1b7a45]">
              {BRAND.headmasterTitle}
            </p>
            <p className="text-base font-extrabold text-[#17302b] truncate">
              {BRAND.headmasterName}
            </p>
            <p className="text-xs font-medium text-[#4a6658]">
              {BRAND.headmasterSubtitle}
            </p>
          </div>
          <SpeakButton
            text={`నమస్కారం! ${BRAND.schoolName} ప్రధానోపాధ్యాయులు ${BRAND.headmasterName} గారి మార్గదర్శకంలో డిజిటల్ మన బడికి స్వాగతం.`}
            lang="te-IN"
            size="sm"
          />
        </div>
      </section>

      {/* Suri & Subbu Welcome Mascots with Speech Bubbles */}
      <section className="pt-1">
        <PersonalityClock />
        <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1.35fr)] items-center gap-1 px-1 sm:gap-4">
          <div className="flex min-w-0 flex-col items-center">
            <div className="relative flex w-full max-w-[230px] flex-col items-center gap-1 rounded-2xl border-2 border-[#4ea86d] bg-white px-2 py-2 shadow-sm">
              <div className="text-center leading-snug">
                <p className="text-[11px] font-extrabold text-[#17302b] sm:text-sm">స్వాగతం పిల్లలు</p>
                <p className="text-[11px] font-extrabold text-[#17302b] sm:text-sm">నా పేరు సూరి</p>
              </div>
              <SpeakButton text="స్వాగతం పిల్లలు! నా పేరు సూరి. మన 4వ తరగతి తెలుగు, ఇంగ్లీష్, గణితం, పరిసరాల విజ్ఞానం పాఠాలు ఆడుతూ నేర్చుకుందాం!" lang="te-IN" size="sm" />
              <span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#4ea86d] bg-white" />
            </div>
            <img src={BRAND.suriImg} alt="సూరి (Suri)" className="mx-auto mt-2 h-auto w-full max-w-[160px] select-none object-contain mix-blend-multiply" />
          </div>
          <div className="min-w-0 self-center"><PersonalityFeature /></div>
          <div className="flex min-w-0 flex-col items-center">
            <div className="relative flex w-full max-w-[230px] flex-col items-center gap-1 rounded-2xl border-2 border-[#4ea86d] bg-white px-2 py-2 shadow-sm">
              <div className="text-center leading-snug">
                <p className="text-[11px] font-extrabold text-[#17302b] sm:text-sm">నమస్తే పిల్లలు</p>
                <p className="text-[11px] font-extrabold text-[#17302b] sm:text-sm">నా పేరు సుబ్బు</p>
              </div>
              <SpeakButton text="నమస్తే పిల్లలు! నా పేరు సుబ్బు! ప్రతి పాఠంలో ఆటలు ఆడి బంగారు నక్షత్రాలు గెలుచుకోండి. ఇంటర్నెట్ లేకపోయినా పనిచేస్తుంది!" lang="te-IN" size="sm" />
              <span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#4ea86d] bg-white" />
            </div>
            <img src={BRAND.subbuImg} alt="సుబ్బు (Subbu)" className="mx-auto mt-2 h-auto w-full max-w-[160px] select-none object-contain mix-blend-multiply" />
          </div>
        </div>

        {/* Daily Sukthi (Suri side) & Daily Manchi Maata (Subbu side) */}
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div
            role="button"
            tabIndex={0}
            onClick={() =>
              handlePlayDaily(
                'home-daily-sukthi',
                `ఈ రోజు సూక్తి. ${sukthi.quote} భావం: ${sukthi.meaning}`
              )
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handlePlayDaily(
                  'home-daily-sukthi',
                  `ఈ రోజు సూక్తి. ${sukthi.quote} భావం: ${sukthi.meaning}`
                );
              }
            }}
            aria-label={isSukthiActive ? 'ఈ రోజు సూక్తి పాజ్ లేదా కొనసాగించు' : `ఈ రోజు సూక్తి వినండి: ${sukthi.quote}`}
            className={`relative text-left rounded-[28px] border-[3px] border-[#8870c8] bg-gradient-to-br from-[#f0e9ff] via-white to-[#e3eaff] p-4 shadow-[0_5px_0_#c6b8ed] transition active:scale-[0.99] cursor-pointer ${
              isSukthiActive ? 'ring-2 ring-[#8870c8]/45 border-[#7053b8]' : 'hover:border-[#7053b8]'
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute -top-2 left-10 h-4 w-4 rotate-45 border-l-[3px] border-t-[3px] border-[#8870c8] bg-[#f0e9ff]"
            />
            <div className="flex items-center justify-between gap-2 mb-1.5 min-h-[34px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e4dbff] px-2.5 py-0.5 text-xs font-extrabold text-[#553b94]">
                <span aria-hidden="true" className="text-xl leading-none">🌕</span>
                <span>ఈ రోజు సూక్తి</span>
              </span>
              <DailyAudioBadge
                active={isSukthiActive}
                playing={isSukthiActive && speech.status === 'playing'}
              />
            </div>
            <p className="text-sm sm:text-[15px] font-extrabold leading-snug text-[#30215c]">
              “{sukthi.quote}”
            </p>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#514476]">
              <span className="font-extrabold text-[#553b94]">భావం:</span> {sukthi.meaning}
            </p>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={() =>
              handlePlayDaily(
                'home-daily-manchi',
                `ఈ రోజు మంచి మాట. ${manchiMaata.quote} భావం: ${manchiMaata.meaning}`
              )
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handlePlayDaily(
                  'home-daily-manchi',
                  `ఈ రోజు మంచి మాట. ${manchiMaata.quote} భావం: ${manchiMaata.meaning}`
                );
              }
            }}
            aria-label={isManchiActive ? 'ఈ రోజు మంచి మాట పాజ్ లేదా కొనసాగించు' : `ఈ రోజు మంచి మాట వినండి: ${manchiMaata.quote}`}
            className={`relative text-left rounded-[28px] border-[3px] border-[#e3a12b] bg-gradient-to-br from-[#fff0bc] via-[#fffaf0] to-[#ffe0a0] p-4 shadow-[0_5px_0_#efc36d] transition active:scale-[0.99] cursor-pointer ${
              isManchiActive ? 'ring-2 ring-[#d99a0e]/45 border-[#c98b08]' : 'hover:border-[#d49f17]'
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute -top-2 right-10 h-4 w-4 rotate-45 border-l-[3px] border-t-[3px] border-[#e3a12b] bg-[#fff0bc]"
            />
            <div className="flex items-center justify-between gap-2 mb-1.5 min-h-[34px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ffefc2] px-2.5 py-0.5 text-xs font-extrabold text-[#704b00]">
                <span aria-hidden="true" className="text-xl leading-none">☀️</span>
                <span>ఈ రోజు మంచి మాట</span>
              </span>
              <DailyAudioBadge
                active={isManchiActive}
                playing={isManchiActive && speech.status === 'playing'}
              />
            </div>
            <p className="text-sm sm:text-[15px] font-extrabold leading-snug text-[#3d2900]">
              “{manchiMaata.quote}”
            </p>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#5c4314]">
              <span className="font-extrabold text-[#704b00]">భావం:</span> {manchiMaata.meaning}
            </p>
          </div>
        </div>

        {/* Welcome Message Banner */}
        <div className="mt-2.5 rounded-2xl border border-[#cce7d6] bg-[#f4fcf6] px-4 py-3 text-center shadow-[0_2px_10px_rgba(27,122,69,0.06)]">
          <span className="inline-block rounded-full bg-[#e4f5ea] px-3 py-0.5 text-[11px] font-extrabold text-[#1b7a45] mb-1.5">
            ✨ 4వ తరగతి · డిజిటల్ మన బడి ✨
          </span>
          <p className="text-xs sm:text-sm font-bold leading-relaxed text-[#17302b]">
            నమస్కారం పిల్లలూ! మన సూరి, సుబ్బుతో కలిసి ఈరోజు కొత్త విషయాలు నేర్చుకుందామా? మీ అభ్యసన ప్రయాణాన్ని ప్రారంభిద్దాం!
          </p>
        </div>
      </section>

      {/* Subject Launch Cards (2×2 balanced grid for Class 4's 4 subjects) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-extrabold text-[#17302b]">
            📚 4వ తరగతి సబ్జెక్టులు (TB & WB)
          </h2>
          <span className="text-[11px] font-bold text-[#4a6658]">4 పుస్తకాలు</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(
            [
              {
                id: 'telugu' as const,
                emoji: '📖',
                title: 'తెలుగు (Class 4)',
                subtitle: 'పాఠ్యపుస్తకం & వర్క్‌బుక్',
                cardClass: 'border-[#efc58c] bg-gradient-to-r from-[#fff0db] to-[#ffe3bc] text-[#794411] shadow-[0_4px_0_#e6ba7e]',
                iconBg: 'bg-[#fff7eb]',
                trackBg: 'bg-[#e9cda8]',
                barBg: 'bg-[#c97a16]',
              },
              {
                id: 'english' as const,
                emoji: '🔤',
                title: 'English (Class 4)',
                subtitle: 'Textbook & Workbook',
                cardClass: 'border-[#cbd9e9] bg-gradient-to-r from-white to-[#f0f5fc] text-[#244b83] shadow-[0_4px_0_#c4d3e6]',
                iconBg: 'bg-[#e2ebf8]',
                trackBg: 'bg-[#d8e4f3]',
                barBg: 'bg-[#2466a8]',
              },
              {
                id: 'maths' as const,
                emoji: '🔢',
                title: 'గణితం · Maths',
                subtitle: 'TB & WB (Bilingual)',
                cardClass: 'border-[#f2c6d5] bg-gradient-to-r from-[#fff4f8] to-[#fce3ec] text-[#9b224f] shadow-[0_4px_0_#eab4c7]',
                iconBg: 'bg-white',
                trackBg: 'bg-[#f4d3df]',
                barBg: 'bg-[#d43f73]',
              },
              {
                id: 'evs' as const,
                emoji: '🌿',
                title: 'EVS · పరిసరాల విజ్ఞానం',
                subtitle: 'TB & WB (Bilingual)',
                cardClass: 'border-[#a7dbd5] bg-gradient-to-r from-[#ecfaf8] to-[#d5f2ee] text-[#0f5952] shadow-[0_4px_0_#9fd3cc]',
                iconBg: 'bg-white',
                trackBg: 'bg-[#bde5df]',
                barBg: 'bg-[#0f766e]',
              },
            ]
          ).map((subj) => {
            const st = subjectStats[subj.id];
            const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onOpenSubject(subj.id)}
                className={`text-left flex items-center gap-3.5 rounded-[22px] border-2 p-4 active:translate-y-0.5 transition cursor-pointer ${subj.cardClass}`}
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl ${subj.iconBg}`}>
                  {subj.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-extrabold leading-tight truncate">{subj.title}</p>
                  <p className="text-xs opacity-90 mt-0.5 truncate">
                    {st.lessons > 0 ? `${st.lessons} పాఠాలు · TB & WB` : `${subj.subtitle} · సిద్ధంగా ఉంది`}
                  </p>
                  <p className="text-[11px] font-bold mt-1 tabular-nums">
                    {st.total > 0 ? `${st.done}/${st.total} ⭐` : 'PDF బ్యాచ్‌కు సిద్ధం'}
                  </p>
                  <div className={`mt-1.5 h-2 w-full overflow-hidden rounded-full ${subj.trackBg}`}>
                    <div
                      className={`h-full rounded-full transition-all ${subj.barBg}`}
                      style={{width: `${pct}%`}}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quick Links: Front Matter & Misconceptions */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onOpenFrontMatter}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border-2 border-[#cfe6d8] bg-white px-3 py-3 text-xs sm:text-sm font-extrabold text-[#1b7a45] shadow-sm hover:bg-[#e6f4ea] transition cursor-pointer"
          >
            <span>🇮🇳</span>
            <span className="whitespace-nowrap">ముఖచిత్రం & గీతాలు</span>
          </button>
          <button
            type="button"
            onClick={onOpenMisconceptions}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border-2 border-[#f3c8d7] bg-[#fff5f8] px-3 py-3 text-xs sm:text-sm font-extrabold text-[#c42a60] shadow-sm hover:bg-[#ffe8f0] transition cursor-pointer"
          >
            <span>💡</span>
            <span className="whitespace-nowrap">
              {totalMisconceptions > 0 ? `అపోహలు (${totalMisconceptions})` : 'అపోహల పోస్టర్లు'}
            </span>
          </button>
        </div>
      </section>

      {/* Overall Progress */}
      <section className="rounded-[22px] border-2 border-[#cbe4d4] bg-white p-4 shadow-[0_3px_12px_rgba(27,122,69,0.08)]">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-sm font-extrabold text-[#17302b]">🌱 నా ప్రయాణం</h3>
          <span className="text-xs font-extrabold text-[#1b7a45]">
            {totalCompleted} / {totalSteps} ⭐ ({overallPct}%)
          </span>
        </div>
        <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#e6f4ea]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1b7a45] to-[#43b672] transition-all duration-500"
            style={{width: `${overallPct}%`}}
          />
        </div>
      </section>
    </div>
  );
};

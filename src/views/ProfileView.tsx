import {
  Camera,
  Check,
  Copy,
  Edit3,
  Home,
  IdCard,
  MessageCircle,
  RotateCcw,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';
import {IdCardPreviewModal} from '../components/profile/IdCardPreviewModal';
import {COLOR_SWATCHES, ProfileEditorModal} from '../components/profile/ProfileEditorModal';
import {useStudentProfile} from '../hooks/useStudentProfile';
import {BRAND} from '../lib/brand';
import {formatStudentDob} from '../lib/idCardCanvas';
import type {SelfCheckLevel, SubjectId} from '../types/curriculum';

interface ProfileViewProps {
  totalDone: number;
  totalSteps: number;
  subjectStats: Record<SubjectId, {done: number; total: number; lessons: number}>;
  levels: Record<string, SelfCheckLevel>;
  onResetAll: () => void;
  onToast?: (msg: string) => void;
}

const GENDER_LABEL = {
  boy: '👦 బాలుడు',
  girl: '👧 బాలిక',
  other: '🧒 విద్యార్థి',
} as const;

const SUBJECT_LABEL = {
  telugu: '📖 తెలుగు',
  english: '🔤 ఇంగ్లీష్',
  maths: '🔢 గణితం',
  evs: '🌿 EVS (పరిసరాల విజ్ఞానం)',
} as const;

const SHARE_MESSAGE =
  `డిజిటల్ మన బడి — 4వ తరగతి 📚✨\n` +
  `తెలుగు, ఇంగ్లీష్, గణితం, EVS పాఠ్యపుస్తకం, వర్క్‌బుక్ మరియు ఆడియోతో కూడిన అద్భుతమైన డిజిటల్ పుస్తకం!\n` +
  `${BRAND.schoolName}\n\n` +
  `ఇక్కడ ఓపెన్ చేయండి: ${BRAND.appShareUrl}`;

async function copyTextSafe(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  totalDone,
  totalSteps,
  subjectStats,
  levels,
  onResetAll,
  onToast,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [idCardOpen, setIdCardOpen] = useState(false);
  const [autoOpenPhoto, setAutoOpenPhoto] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const {profile, updateProfile} = useStudentProfile();

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const counts = Object.values(levels).reduce(
    (acc, lv) => {
      acc[lv] = (acc[lv] || 0) + 1;
      return acc;
    },
    {stream: 0, mountain: 0, sky: 0} as Record<SelfCheckLevel, number>,
  );

  const pct = totalSteps > 0 ? Math.round((totalDone / totalSteps) * 100) : 0;
  const colorMeta = COLOR_SWATCHES.find((c) => c.id === profile.favouriteColor);
  const favouriteItems: {emoji: string; label: string; value: string; swatchClass?: string}[] = [
    profile.favouriteSubject
      ? {emoji: '📚', label: 'ఇష్టమైన సబ్జెక్టు', value: SUBJECT_LABEL[profile.favouriteSubject]}
      : null,
    profile.favouriteTeacher
      ? {emoji: '👩‍🏫', label: 'ఇష్టమైన టీచర్', value: profile.favouriteTeacher}
      : null,
    colorMeta
      ? {
          emoji: '🎨',
          label: 'ఇష్టమైన రంగు',
          value: colorMeta.label,
          swatchClass: colorMeta.className,
        }
      : null,
    profile.favouriteGame
      ? {emoji: '⚽', label: 'ఇష్టమైన ఆట', value: profile.favouriteGame}
      : null,
    profile.favouriteFruit
      ? {emoji: '🍎', label: 'ఇష్టమైన పండు', value: profile.favouriteFruit}
      : null,
    profile.bestFriend
      ? {emoji: '🤝', label: 'ప్రాణ స్నేహితుడు', value: profile.bestFriend}
      : null,
  ].filter(Boolean) as {emoji: string; label: string; value: string; swatchClass?: string}[];

  const hasParentsOrAddress = Boolean(profile.motherName || profile.fatherName || profile.address);
  const hasAnyProfileData = Boolean(
    profile.name ||
      profile.photoDataUrl ||
      profile.gender ||
      profile.dob ||
      hasParentsOrAddress ||
      favouriteItems.length > 0 ||
      profile.dream,
  );
  const formattedDob = formatStudentDob(profile.dob);

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(SHARE_MESSAGE)}`;

  const handleCopyLink = async () => {
    const ok = await copyTextSafe(BRAND.appShareUrl);
    if (ok) {
      setCopied(true);
      onToast?.('లింక్ కాపీ అయింది! ✅');
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } else {
      onToast?.('దయచేసి లింక్‌ను ఎంచుకుని కాపీ చేయండి');
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${BRAND.appName} — ${BRAND.appSubtitle}`,
          text: `${BRAND.appName} (${BRAND.schoolName}) — 4వ తరగతి పిల్లల కోసం డిజిటల్ పుస్తకం!`,
          url: BRAND.appShareUrl,
        });
        return;
      } catch (err) {
        if ((err as DOMException)?.name === 'AbortError') return;
        // Fall back to copy if share is blocked in preview iframe
      }
    }
    await handleCopyLink();
  };

  return (
    <div className="space-y-4">
      {/* Official Digital Mana Badi Student ID Card */}
      <section className="overflow-hidden rounded-[26px] border-2 border-[#1b7a45]/40 bg-white shadow-[0_10px_28px_rgba(20,90,50,0.14)]">
        {/* School ID Top Branded Header */}
        <div className="relative bg-gradient-to-br from-[#11522e] via-[#1b7a45] to-[#238e53] px-4 pt-3 pb-3.5 text-white">
          {/* Lanyard slot detail */}
          <div
            aria-hidden="true"
            className="mx-auto mb-2.5 h-2 w-12 rounded-full bg-[#0a361e]/55 ring-1 ring-white/25"
          />

          <div className="flex items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-[#f5c84c] bg-white p-0.5 shadow-sm">
                <img
                  src={BRAND.logoImg}
                  alt={BRAND.appName}
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-base font-extrabold leading-tight tracking-tight text-white">
                  {BRAND.appName}
                </h2>
                <p className="truncate text-[10px] font-bold tracking-wide text-[#d4f2df]">
                  {BRAND.schoolName}
                </p>
                <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#ffe082]">
                  విద్యార్థి ఐడి కార్డ్ · STUDENT ID
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setAutoOpenPhoto(false);
                setEditorOpen(true);
              }}
              aria-label="ప్రొఫైల్ మార్చు"
              className="shrink-0 inline-flex items-center gap-1 rounded-full border border-[#ffe082]/55 bg-white/15 px-3 py-1.5 text-[11px] font-extrabold text-white backdrop-blur-sm hover:bg-white/25 active:scale-95 transition cursor-pointer"
            >
              <Edit3 className="h-3 w-3" />
              <span>{hasAnyProfileData ? 'మార్చు' : 'వివరాలు'}</span>
            </button>
          </div>
        </div>

        {/* Gold Signature Stripe */}
        <div
          aria-hidden="true"
          className="h-1.5 bg-gradient-to-r from-[#d4a017] via-[#ffe082] to-[#d4a017]"
        />

        {/* ID Card Body */}
        {!hasAnyProfileData ? (
          <div className="px-5 py-6 text-center bg-gradient-to-b from-white to-[#f5fbf7]">
            <div className="relative mx-auto h-24 w-24">
              <div className="h-full w-full overflow-hidden rounded-full border-4 border-[#1b7a45] bg-[#f4fbf6] shadow-sm">
                <img
                  src={BRAND.suriSubbuImg}
                  alt="సూరి మరియు సుబ్బు"
                  className="h-full w-full object-contain p-1.5"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setAutoOpenPhoto(true);
                  setEditorOpen(true);
                }}
                aria-label="ఫోటో అప్‌లోడ్ చేయండి"
                className="absolute bottom-0 right-0 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#1b7a45] text-white shadow-md hover:bg-[#156337] cursor-pointer"
              >
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-[#17302b]">
              మీ డిజిటల్ మన బడి ఐడి కార్డ్ తయారు చేయండి!
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#4a6658]">
              పేరు, ఫోటో, పుట్టిన తేదీ & మీ ఇష్టాలను సేవ్ చేస్తే మీ స్కూల్ ఐడి కార్డ్ ఇక్కడ అందంగా కనిపిస్తుంది.
            </p>
            <button
              type="button"
              onClick={() => {
                setAutoOpenPhoto(false);
                setEditorOpen(true);
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1b7a45] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] active:scale-95 transition cursor-pointer"
            >
              <Camera className="h-4 w-4" />
              <span>వివరాలు & ఫోటో పెట్టు</span>
            </button>
          </div>
        ) : (
          <div className="relative bg-gradient-to-br from-white via-[#fcfefd] to-[#f1f9f4] px-4 py-4 space-y-3.5">
            {/* Subtle watermark logo */}
            <img
              src={BRAND.logoImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 h-24 w-24 object-contain opacity-[0.05] select-none"
            />

            {/* Main Identity Row: Photo + Primary Fields */}
            <div className="relative flex items-center gap-3.5">
              {/* Portrait Student Photo */}
              <div className="relative shrink-0">
                <div className="h-24 w-24 overflow-hidden rounded-2xl border-[3px] border-[#1b7a45] bg-[#f4fbf6] shadow-[0_4px_12px_rgba(20,90,50,0.18)] ring-2 ring-[#f5c84c]/70">
                  <img
                    src={profile.photoDataUrl || BRAND.suriSubbuImg}
                    alt={profile.name || 'విద్యార్థి ఫోటో'}
                    className={
                      profile.photoDataUrl
                        ? 'h-full w-full object-cover'
                        : 'h-full w-full object-contain p-1.5'
                    }
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAutoOpenPhoto(true);
                    setEditorOpen(true);
                  }}
                  aria-label="ఫోటో మార్చు"
                  title="ఫోటో మార్చు"
                  className="absolute -bottom-1.5 -right-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#1b7a45] text-white shadow-md hover:bg-[#156337] active:scale-95 transition cursor-pointer"
                >
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Primary ID Fields */}
              <div className="min-w-0 flex-1 space-y-1.5 text-left">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#5a7567]">
                    పేరు / Name
                  </p>
                  <h3 className="text-lg font-extrabold leading-tight text-[#143326] break-words">
                    {profile.name || 'విద్యార్థి'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-1 text-xs">
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-extrabold text-[#1b7a45]">తరగతి:</span>
                    <span className="font-extrabold text-[#17302b]">4వ తరగతి</span>
                  </div>
                  {formattedDob && (
                    <div className="flex flex-wrap items-baseline gap-x-1.5">
                      <span className="font-extrabold text-[#1b7a45]">పుట్టిన తేదీ:</span>
                      <span className="font-bold text-[#17302b]">{formattedDob}</span>
                    </div>
                  )}
                </div>

                {profile.gender && (
                  <span className="inline-flex items-center rounded-full border border-[#b9dfc6] bg-[#e6f4ea] px-2.5 py-0.5 text-[11px] font-extrabold text-[#145a32]">
                    {GENDER_LABEL[profile.gender]}
                  </span>
                )}
              </div>
            </div>

            {/* Secondary Official Details: Parents & Address */}
            {hasParentsOrAddress && (
              <div className="relative rounded-2xl border border-[#d6eadc] bg-white/90 px-3 py-2.5 space-y-1.5">
                {profile.motherName && (
                  <div className="flex items-start gap-2 text-xs">
                    <span className="shrink-0 font-extrabold text-[#1b7a45] min-w-[74px]">
                      👩 అమ్మ పేరు
                    </span>
                    <span className="font-bold text-[#17302b] break-words">: {profile.motherName}</span>
                  </div>
                )}
                {profile.fatherName && (
                  <div className="flex items-start gap-2 text-xs">
                    <span className="shrink-0 font-extrabold text-[#1b7a45] min-w-[74px]">
                      👨 నాన్న పేరు
                    </span>
                    <span className="font-bold text-[#17302b] break-words">: {profile.fatherName}</span>
                  </div>
                )}
                {profile.address && (
                  <div className="flex items-start gap-2 text-xs">
                    <span className="inline-flex shrink-0 items-center gap-1 font-extrabold text-[#1b7a45] min-w-[74px]">
                      <Home className="h-3 w-3" />
                      <span>చిరునామా</span>
                    </span>
                    <span className="font-bold text-[#17302b] break-words">: {profile.address}</span>
                  </div>
                )}
              </div>
            )}

            {/* Create Printable 9:16 School ID Card Button */}
            <button
              type="button"
              onClick={() => setIdCardOpen(true)}
              className="relative w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1b7a45] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] active:scale-[0.98] transition cursor-pointer"
            >
              <IdCard className="h-4 w-4" />
              <span>ఐడి కార్డ్ క్రియేట్ / డౌన్‌లోడ్ (9:16)</span>
            </button>
          </div>
        )}

        {/* School ID Footer Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#d8ece0] bg-gradient-to-r from-[#eef8f1] via-[#fffdf2] to-[#eef8f1] px-4 py-2.5">
          <p className="text-[10px] font-extrabold text-[#1b7a45]">
            ✨ {BRAND.tagline}
          </p>
          <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#ffc83d] bg-[#fff5d6] px-3 py-0.5 text-xs font-extrabold text-[#5c3e00]">
            <span>⭐</span>
            <span>
              {totalDone} / {totalSteps} ({pct}%)
            </span>
          </span>
        </div>
      </section>

      {/* Fun Favourites Card */}
      {(favouriteItems.length > 0 || profile.dream) && (
        <section className="rounded-[24px] border-2 border-[#f2d479] bg-gradient-to-br from-[#fffdf5] to-[#fff6dc] p-4 shadow-sm space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#6b4700]">🌟 నా ఇష్టాలు</h3>
            <button
              type="button"
              onClick={() => {
                setAutoOpenPhoto(false);
                setEditorOpen(true);
              }}
              className="text-[11px] font-extrabold text-[#8a6100] underline-offset-2 hover:underline cursor-pointer"
            >
              మార్చు
            </button>
          </div>

          {favouriteItems.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {favouriteItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#f0dda8] bg-white px-3 py-2.5 text-left shadow-[0_1px_4px_rgba(140,100,0,0.05)]"
                >
                  <p className="text-[10px] font-bold text-[#7a6126]">
                    {item.emoji} {item.label}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-extrabold text-[#17302b] break-words">
                    {item.swatchClass && (
                      <span
                        aria-hidden="true"
                        className={`inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-[#17302b]/20 ${item.swatchClass}`}
                      />
                    )}
                    <span>{item.value}</span>
                  </p>
                </div>
              ))}
            </div>
          )}

          {profile.dream && (
            <div className="rounded-2xl border-2 border-[#ffc83d] bg-gradient-to-r from-[#fff3c4] to-[#ffe9a0] px-3.5 py-2.5 text-left">
              <p className="text-[10px] font-extrabold text-[#7a5200]">🚀 నా కల</p>
              <p className="mt-0.5 text-sm font-extrabold text-[#4a3000] break-words">
                {profile.dream}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Subject Breakdown */}
      <section className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-4 space-y-3 shadow-sm">
        <h3 className="text-sm font-extrabold text-[#17302b]">📊 సబ్జెక్టుల వారీగా ప్రగతి</h3>
        {(
          [
            {id: 'telugu', label: '📖 తెలుగు (Class 4)', color: 'bg-[#1b7a45]'},
            {id: 'english', label: '🔤 English (Class 4)', color: 'bg-[#2466a8]'},
            {id: 'maths', label: '🔢 Maths (గణితం)', color: 'bg-[#d43f73]'},
            {id: 'evs', label: '🌿 EVS (పరిసరాల విజ్ఞానం)', color: 'bg-[#0f766e]'},
          ] as const
        ).map((s) => {
          const st = subjectStats[s.id];
          const p = st.total > 0 ? Math.round((st.done / st.total) * 100) : 0;
          return (
            <div key={s.id} className="space-y-1">
              <div className="flex justify-between text-xs font-extrabold text-[#17302b]">
                <span>{s.label}</span>
                <span>
                  {st.done}/{st.total} ⭐ ({p}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eaf3ed]">
                <div className={`h-full rounded-full ${s.color} transition-all`} style={{width: `${p}%`}} />
              </div>
            </div>
          );
        })}
      </section>

      {/* AP SCERT Self-Check Badges */}
      <section className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-4 shadow-sm">
        <h3 className="text-sm font-extrabold text-[#17302b] mb-3">
          🌟 స్వీయ మూల్యాంకనం (Self-Check Badges)
        </h3>
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-2xl border border-[#bcd8f5] bg-[#eef6ff] p-3">
            <div className="text-2xl">🌊</div>
            <div className="text-xs font-extrabold text-[#1c4f8a] mt-1">సెలయేరు</div>
            <div className="text-lg font-extrabold text-[#1c4f8a]">{counts.stream}</div>
          </div>
          <div className="rounded-2xl border border-[#b9dfc6] bg-[#e6f4ea] p-3">
            <div className="text-2xl">⛰️</div>
            <div className="text-xs font-extrabold text-[#1b7a45] mt-1">కొండ</div>
            <div className="text-lg font-extrabold text-[#1b7a45]">{counts.mountain}</div>
          </div>
          <div className="rounded-2xl border border-[#f2d479] bg-[#fff8dc] p-3">
            <div className="text-2xl">☁️</div>
            <div className="text-xs font-extrabold text-[#5c3e00] mt-1">ఆకాశం</div>
            <div className="text-lg font-extrabold text-[#5c3e00]">{counts.sky}</div>
          </div>
        </div>
      </section>

      {/* Share App with Friend Card */}
      <section className="rounded-[24px] border-2 border-[#b9dfc6] bg-gradient-to-br from-[#f2fbf5] to-[#e6f4ea] p-4 shadow-sm space-y-3">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1b7a45] text-white shadow-sm">
            <Share2 className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-[#145a32]">
              స్నేహితుడితో యాప్ షేర్ చేయండి
            </h3>
            <p className="mt-0.5 text-xs font-semibold text-[#35634a]">
              మీ ఫ్రెండ్స్ కూడా ఈ యాప్‌తో ఆడుతూ చదువుకునేలా మెయిన్ యాప్ లింక్ పంపండి!
            </p>
          </div>
        </div>

        {/* Clean Link Box */}
        <div className="flex items-center gap-2 rounded-xl border border-[#c6e2cf] bg-white px-3 py-2">
          <span className="min-w-0 flex-1 truncate text-xs font-bold text-[#17302b] select-all">
            {BRAND.appShareUrl}
          </span>
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="లింక్ కాపీ చేయండి"
            className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-[#e6f4ea] px-2.5 py-1 text-[11px] font-extrabold text-[#145a32] hover:bg-[#d4ebd9] active:scale-95 transition cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'కాపీ అయింది' : 'కాపీ'}</span>
          </button>
        </div>

        {/* Primary Share Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1b7a45] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#156337] active:scale-95 transition cursor-pointer"
          >
            <Share2 className="h-4 w-4" />
            <span>షేర్ చేయండి</span>
          </button>
          <a
            href={whatsappShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1f9d55] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#188045] active:scale-95 transition"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#3f6a52]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1b7a45]" />
          <span>మెయిన్ యాప్ లింక్ మాత్రమే షేర్ అవుతుంది — మీ వ్యక్తిగత వివరాలు సురక్షితంగా ఉంటాయి.</span>
        </p>
      </section>

      {/* Safe Inline Progress Reset */}
      <section className="rounded-[22px] border border-[#e3dce0] bg-white p-4">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#f0c7d3] bg-[#fff6f8] px-4 py-2.5 text-xs font-extrabold text-[#b42c5c] hover:bg-[#ffe9f0] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>ప్రగతిని మళ్ళీ మొదటి నుండి ప్రారంభించండి</span>
          </button>
        ) : (
          <div className="space-y-2.5 text-center">
            <p className="text-xs font-bold text-[#7c2341]">
              నిజంగానే సేవ్ అయిన నక్షత్రాలన్నీ తొలగించాలా?
            </p>
            <div className="flex gap-2 justify-center">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-[#cbe4d4] bg-white px-4 py-2 text-xs font-bold text-[#17302b] cursor-pointer"
              >
                వద్దు
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="rounded-xl bg-[#c42a60] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
              >
                అవును, తొలగించు
              </button>
            </div>
          </div>
        )}
      </section>

      {editorOpen && (
        <ProfileEditorModal
          initialProfile={profile}
          autoOpenPhotoPicker={autoOpenPhoto}
          onClose={() => setEditorOpen(false)}
          onSave={(next) => {
            updateProfile(next);
            setEditorOpen(false);
            onToast?.('మీ ప్రొఫైల్ సేవ్ అయింది! 🌟');
          }}
        />
      )}

      {idCardOpen && (
        <IdCardPreviewModal
          profile={profile}
          onClose={() => setIdCardOpen(false)}
          onEdit={() => {
            setIdCardOpen(false);
            setAutoOpenPhoto(false);
            setEditorOpen(true);
          }}
          onToast={onToast}
        />
      )}
    </div>
  );
};

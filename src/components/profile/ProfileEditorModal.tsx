import {Camera, Crop, Trash2, X} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';
import type {FavouriteSubjectId, StudentGender, StudentProfile} from '../../hooks/useStudentProfile';
import {BRAND} from '../../lib/brand';
import {PhotoCropModal} from './PhotoCropModal';

interface ProfileEditorModalProps {
  initialProfile: StudentProfile;
  onSave: (next: StudentProfile) => void;
  onClose: () => void;
  autoOpenPhotoPicker?: boolean;
}

const GENDER_OPTIONS: {id: StudentGender; label: string; emoji: string}[] = [
  {id: 'boy', label: 'బాలుడు', emoji: '👦'},
  {id: 'girl', label: 'బాలిక', emoji: '👧'},
  {id: 'other', label: 'ఇతర', emoji: '🧒'},
];

const SUBJECT_OPTIONS: {id: FavouriteSubjectId; label: string; emoji: string}[] = [
  {id: 'telugu', label: 'తెలుగు', emoji: '📖'},
  {id: 'english', label: 'ఇంగ్లీష్', emoji: '🔤'},
  {id: 'maths', label: 'గణితం', emoji: '🔢'},
  {id: 'evs', label: 'EVS', emoji: '🌿'},
];

export const COLOR_SWATCHES: {id: string; label: string; className: string}[] = [
  {id: 'red', label: 'ఎరుపు', className: 'bg-[#e53935]'},
  {id: 'blue', label: 'నీలం', className: 'bg-[#1e88e5]'},
  {id: 'green', label: 'ఆకుపచ్చ', className: 'bg-[#2e7d32]'},
  {id: 'yellow', label: 'పసుపు', className: 'bg-[#fbc02d]'},
  {id: 'pink', label: 'గులాబీ', className: 'bg-[#ec407a]'},
  {id: 'orange', label: 'నారింజ', className: 'bg-[#fb8c00]'},
  {id: 'purple', label: 'ఊదా', className: 'bg-[#8e24aa]'},
  {id: 'teal', label: 'సముద్ర నీలం', className: 'bg-[#00897b]'},
];

const DREAM_CHIPS = [
  'డాక్టర్',
  'టీచర్',
  'సైంటిస్ట్',
  'పైలట్',
  'పోలీస్',
  'సైనికుడు',
  'నాయకుడు',
  'కళాకారుడు',
  'రైతు',
  'క్రికెటర్',
];

export const ProfileEditorModal: React.FC<ProfileEditorModalProps> = ({
  initialProfile,
  onSave,
  onClose,
  autoOpenPhotoPicker = false,
}) => {
  const [draft, setDraft] = useState<StudentProfile>(initialProfile);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const autoOpenedRef = useRef(false);

  useEffect(() => {
    if (autoOpenPhotoPicker && !autoOpenedRef.current) {
      autoOpenedRef.current = true;
      window.setTimeout(() => {
        fileInputRef.current?.click();
      }, 150);
    }
  }, [autoOpenPhotoPicker]);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, []);

  const clearTempObjectUrl = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    clearTempObjectUrl();
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setCropSrc(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...draft,
      name: draft.name.trim(),
      motherName: draft.motherName.trim(),
      fatherName: draft.fatherName.trim(),
      address: draft.address.trim(),
      favouriteTeacher: draft.favouriteTeacher.trim(),
      favouriteGame: draft.favouriteGame.trim(),
      favouriteFruit: draft.favouriteFruit.trim(),
      bestFriend: draft.bestFriend.trim(),
      dream: draft.dream.trim(),
    });
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-editor-title"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#10241b]/55 backdrop-blur-sm p-0 sm:p-4"
        onClick={onClose}
      >
        <form
          onSubmit={handleSubmit}
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[92vh] w-full max-w-md flex-col rounded-t-3xl sm:rounded-3xl border-2 border-[#cbe4d4] bg-white shadow-2xl overflow-hidden"
        >
          {/* Sticky Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[#dcece2] bg-[#f4fbf6] px-5 py-3.5 shrink-0">
            <h3 id="profile-editor-title" className="text-base font-extrabold text-[#17302b]">
              ✏️ నా ప్రొఫైల్ వివరాలు
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="మూసివేయి"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#d6e8dc] text-[#3c5949] hover:bg-[#e6f4ea] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Form Body */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {/* Photo Picker */}
            <div className="flex flex-col items-center gap-2.5 rounded-2xl border border-[#d8ece0] bg-[#f8fcf9] p-4">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-[#1b7a45] bg-white shadow-sm">
                <img
                  src={draft.photoDataUrl || BRAND.suriSubbuImg}
                  alt="విద్యార్థి ఫోటో"
                  className={draft.photoDataUrl ? 'h-full w-full object-cover' : 'h-full w-full object-contain p-1'}
                />
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1b7a45] px-3.5 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#156337] cursor-pointer"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>{draft.photoDataUrl ? 'ఫోటో మార్చు' : 'ఫోటో పెట్టు'}</span>
                </button>
                {draft.photoDataUrl && (
                  <>
                    <button
                      type="button"
                      onClick={() => setCropSrc(draft.photoDataUrl)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#cbe4d4] bg-white px-3 py-2 text-xs font-extrabold text-[#1b7a45] hover:bg-[#e6f4ea] cursor-pointer"
                    >
                      <Crop className="h-3.5 w-3.5" />
                      <span>కట్ / జూమ్</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraft((prev) => ({...prev, photoDataUrl: ''}))}
                      aria-label="ఫోటో తొలగించు"
                      className="inline-flex items-center gap-1 rounded-xl border border-[#f0c7d3] bg-[#fff5f8] px-3 py-2 text-xs font-extrabold text-[#b42c5c] hover:bg-[#ffe8f0] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
              </div>
              <p className="text-[11px] font-semibold text-[#5a7567] text-center">
                🔒 మీ ఫోటో & వివరాలు మీ ఫోన్‌లోనే సురక్షితంగా ఉంటాయి.
              </p>
            </div>

            {/* Basic Info */}
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-[#1b7a45]">📋 ప్రాథమిక వివరాలు</h4>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#2c4a3e]">విద్యార్థి పేరు</span>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft((prev) => ({...prev, name: e.target.value}))}
                  placeholder="మీ పేరు రాయండి..."
                  maxLength={50}
                  className="w-full rounded-xl border-2 border-[#d4e8db] bg-white px-3.5 py-2.5 text-sm font-bold text-[#17302b] outline-none focus:border-[#1b7a45]"
                />
              </label>

              <div className="space-y-1">
                <span className="text-xs font-bold text-[#2c4a3e]">లింగం</span>
                <div className="grid grid-cols-3 gap-2">
                  {GENDER_OPTIONS.map((g) => {
                    const active = draft.gender === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            gender: prev.gender === g.id ? '' : g.id,
                          }))
                        }
                        className={`flex items-center justify-center gap-1 rounded-xl border-2 px-2 py-2 text-xs font-extrabold transition cursor-pointer ${
                          active
                            ? 'border-[#1b7a45] bg-[#e6f4ea] text-[#145a32]'
                            : 'border-[#d4e8db] bg-white text-[#4a6658] hover:bg-[#f6fbf7]'
                        }`}
                      >
                        <span>{g.emoji}</span>
                        <span>{g.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#2c4a3e]">పుట్టిన తేదీ (Date of Birth)</span>
                <input
                  type="date"
                  value={draft.dob}
                  max={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setDraft((prev) => ({...prev, dob: e.target.value}))}
                  className="w-full rounded-xl border-2 border-[#d4e8db] bg-white px-3.5 py-2 text-sm font-bold text-[#17302b] outline-none focus:border-[#1b7a45]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#2c4a3e]">అమ్మ పేరు</span>
                  <input
                    type="text"
                    value={draft.motherName}
                    onChange={(e) => setDraft((prev) => ({...prev, motherName: e.target.value}))}
                    placeholder="అమ్మ పేరు"
                    maxLength={50}
                    className="w-full rounded-xl border-2 border-[#d4e8db] bg-white px-3 py-2 text-sm font-semibold text-[#17302b] outline-none focus:border-[#1b7a45]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#2c4a3e]">నాన్న పేరు</span>
                  <input
                    type="text"
                    value={draft.fatherName}
                    onChange={(e) => setDraft((prev) => ({...prev, fatherName: e.target.value}))}
                    placeholder="నాన్న పేరు"
                    maxLength={50}
                    className="w-full rounded-xl border-2 border-[#d4e8db] bg-white px-3 py-2 text-sm font-semibold text-[#17302b] outline-none focus:border-[#1b7a45]"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#2c4a3e]">చిరునామా / గ్రామం</span>
                <textarea
                  rows={2}
                  value={draft.address}
                  onChange={(e) => setDraft((prev) => ({...prev, address: e.target.value}))}
                  placeholder="మీ ఊరు / వీధి పేరు రాయండి..."
                  maxLength={140}
                  className="w-full resize-none rounded-xl border-2 border-[#d4e8db] bg-white px-3.5 py-2 text-sm font-semibold text-[#17302b] outline-none focus:border-[#1b7a45]"
                />
              </label>
            </div>

            {/* Fun Questions */}
            <div className="space-y-3 border-t border-[#e3efe7] pt-3.5">
              <h4 className="text-xs font-extrabold text-[#b42c5c]">🌟 నా ఇష్టాలు (Fun Questions)</h4>

              <div className="space-y-1">
                <span className="text-xs font-bold text-[#2c4a3e]">ఇష్టమైన సబ్జెక్టు</span>
                <div className="grid grid-cols-3 gap-2">
                  {SUBJECT_OPTIONS.map((s) => {
                    const active = draft.favouriteSubject === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            favouriteSubject: prev.favouriteSubject === s.id ? '' : s.id,
                          }))
                        }
                        className={`flex items-center justify-center gap-1 rounded-xl border-2 px-2 py-2 text-xs font-extrabold transition cursor-pointer ${
                          active
                            ? 'border-[#1b7a45] bg-[#e6f4ea] text-[#145a32]'
                            : 'border-[#d4e8db] bg-white text-[#4a6658] hover:bg-[#f6fbf7]'
                        }`}
                      >
                        <span>{s.emoji}</span>
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#2c4a3e]">ఇష్టమైన ఉపాధ్యాయులు</span>
                <input
                  type="text"
                  value={draft.favouriteTeacher}
                  onChange={(e) => setDraft((prev) => ({...prev, favouriteTeacher: e.target.value}))}
                  placeholder="టీచర్ పేరు"
                  maxLength={50}
                  className="w-full rounded-xl border-2 border-[#d4e8db] bg-white px-3.5 py-2 text-sm font-semibold text-[#17302b] outline-none focus:border-[#1b7a45]"
                />
              </label>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#2c4a3e]">ఇష్టమైన రంగు</span>
                <div className="flex flex-wrap gap-2">
                  {COLOR_SWATCHES.map((c) => {
                    const active = draft.favouriteColor === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        title={c.label}
                        aria-label={c.label}
                        aria-pressed={active}
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            favouriteColor: prev.favouriteColor === c.id ? '' : c.id,
                          }))
                        }
                        className={`h-9 w-9 rounded-full transition cursor-pointer ${c.className} ${
                          active ? 'ring-4 ring-[#17302b]/30 scale-110 border-2 border-white' : 'border-2 border-white shadow-sm opacity-90 hover:opacity-100'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#2c4a3e]">ఇష్టమైన ఆట</span>
                  <input
                    type="text"
                    value={draft.favouriteGame}
                    onChange={(e) => setDraft((prev) => ({...prev, favouriteGame: e.target.value}))}
                    placeholder="ఉదా: కబడ్డీ, క్రికెట్"
                    maxLength={40}
                    className="w-full rounded-xl border-2 border-[#d4e8db] bg-white px-3 py-2 text-sm font-semibold text-[#17302b] outline-none focus:border-[#1b7a45]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#2c4a3e]">ఇష్టమైన పండు</span>
                  <input
                    type="text"
                    value={draft.favouriteFruit}
                    onChange={(e) => setDraft((prev) => ({...prev, favouriteFruit: e.target.value}))}
                    placeholder="ఉదా: మామిడి, అరటి"
                    maxLength={40}
                    className="w-full rounded-xl border-2 border-[#d4e8db] bg-white px-3 py-2 text-sm font-semibold text-[#17302b] outline-none focus:border-[#1b7a45]"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#2c4a3e]">ప్రాణ స్నేహితుడు</span>
                <input
                  type="text"
                  value={draft.bestFriend}
                  onChange={(e) => setDraft((prev) => ({...prev, bestFriend: e.target.value}))}
                  placeholder="స్నేహితుడి పేరు"
                  maxLength={50}
                  className="w-full rounded-xl border-2 border-[#d4e8db] bg-white px-3.5 py-2 text-sm font-semibold text-[#17302b] outline-none focus:border-[#1b7a45]"
                />
              </label>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#2c4a3e]">నేను పెద్దయ్యాక ఏమవ్వాలి?</span>
                <div className="flex flex-wrap gap-1.5">
                  {DREAM_CHIPS.map((d) => {
                    const active = draft.dream === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            dream: prev.dream === d ? '' : d,
                          }))
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-extrabold transition cursor-pointer ${
                          active
                            ? 'border-[#1b7a45] bg-[#1b7a45] text-white'
                            : 'border-[#d4e8db] bg-[#f6fbf7] text-[#2c4a3e] hover:bg-[#e6f4ea]'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
                <label className="block pt-1 space-y-1">
                  <span className="text-[11px] font-bold text-[#4a6658]">
                    పై ఆప్షన్లు కాకుండా వేరేదైతే — నీ కలను ఇక్కడ రాయి:
                  </span>
                  <div className="relative">
                    <input
                      type="text"
                      value={draft.dream}
                      onChange={(e) => setDraft((prev) => ({...prev, dream: e.target.value}))}
                      placeholder="నీ కలను ఇక్కడ రాయి..."
                      maxLength={50}
                      className="w-full rounded-xl border-2 border-[#d4e8db] bg-white pl-3.5 pr-9 py-2 text-sm font-semibold text-[#17302b] outline-none focus:border-[#1b7a45]"
                    />
                    {draft.dream && (
                      <button
                        type="button"
                        onClick={() => setDraft((prev) => ({...prev, dream: ''}))}
                        aria-label="తొలగించు"
                        title="తొలగించు"
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#edf5f0] text-[#4a6658] hover:bg-[#dcece2] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="flex gap-2 border-t border-[#dcece2] bg-[#f4fbf6] px-5 py-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border-2 border-[#cbe4d4] bg-white py-2.5 text-sm font-extrabold text-[#3c5949] hover:bg-[#f6fbf7] cursor-pointer"
            >
              రద్దు
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[#1b7a45] py-2.5 text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] cursor-pointer"
            >
              సేవ్ చేయి
            </button>
          </div>
        </form>
      </div>

      {cropSrc && (
        <PhotoCropModal
          imageSrc={cropSrc}
          onCancel={() => {
            setCropSrc(null);
            clearTempObjectUrl();
          }}
          onSave={(croppedDataUrl) => {
            setDraft((prev) => ({...prev, photoDataUrl: croppedDataUrl}));
            setCropSrc(null);
            clearTempObjectUrl();
          }}
        />
      )}
    </>
  );
};

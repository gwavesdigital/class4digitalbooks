import {Download, Edit3, Loader2, Share2, X} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import type {StudentProfile} from '../../hooks/useStudentProfile';
import {renderStudentIdCardCanvas} from '../../lib/idCardCanvas';

interface IdCardPreviewModalProps {
  profile: StudentProfile;
  onClose: () => void;
  onEdit: () => void;
  onToast?: (msg: string) => void;
}

function buildSafeFilename(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-+|-+$/g, '');
  return slug ? `digital-mana-badi-id-${slug}.png` : 'digital-mana-badi-id-card.png';
}

export const IdCardPreviewModal: React.FC<IdCardPreviewModalProps> = ({
  profile,
  onClose,
  onEdit,
  onToast,
}) => {
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [blob, setBlob] = useState<Blob | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError('');

    renderStudentIdCardCanvas(profile)
      .then((canvas) => {
        if (!active) return;
        const dataUrl = canvas.toDataURL('image/png');
        setPreviewUrl(dataUrl);
        canvas.toBlob((generatedBlob) => {
          if (!active) return;
          if (generatedBlob) {
            setBlob(generatedBlob);
          }
          setLoading(false);
        }, 'image/png');
      })
      .catch(() => {
        if (!active) return;
        setError('ఐడి కార్డ్ తయారు చేయడంలో సమస్య వచ్చింది. దయచేసి మళ్లీ ప్రయత్నించండి.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [profile]);

  const handleDownload = () => {
    if (!previewUrl) return;
    const filename = buildSafeFilename(profile.name);
    const link = document.createElement('a');
    link.href = previewUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onToast?.('ఐడి కార్డ్ డౌన్‌లోడ్ అయింది! 🎉');
  };

  const handleShare = async () => {
    const filename = buildSafeFilename(profile.name);
    if (blob && typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      const file = new File([blob], filename, {type: 'image/png'});
      const canShareFile =
        typeof navigator.canShare === 'function' ? navigator.canShare({files: [file]}) : false;
      if (canShareFile) {
        try {
          await navigator.share({
            title: 'డిజిటల్ మన బడి ఐడి కార్డ్',
            text: `${profile.name || 'విద్యార్థి'} — డిజిటల్ మన బడి ఐడి కార్డ్`,
            files: [file],
          });
          return;
        } catch (err) {
          if ((err as DOMException)?.name === 'AbortError') return;
        }
      }
    }
    // Clean fallback: save PNG locally so user can attach it anywhere
    handleDownload();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="id-card-preview-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0f291c]/70 backdrop-blur-sm p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border-2 border-[#b9dfc6] bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[#dcece2] bg-[#f4fbf6] px-4 py-3 shrink-0">
          <div className="min-w-0">
            <h3 id="id-card-preview-title" className="truncate text-sm font-extrabold text-[#145a32]">
              🪪 డిజిటల్ మన బడి ఐడి కార్డ్ (9:16)
            </h3>
            <p className="text-[11px] font-semibold text-[#4a6658]">
              మీ ఫోన్‌లోనే తయారైంది — సేవ్ లేదా షేర్ చేయండి
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="మూసివేయి"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d6e8dc] bg-white text-[#3c5949] hover:bg-[#e6f4ea] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live 9:16 Preview Area */}
        <div className="flex-1 overflow-y-auto bg-[#e9f5ed] px-5 py-4 flex items-center justify-center min-h-[280px]">
          {loading ? (
            <div className="flex flex-col items-center gap-2 text-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-[#1b7a45]" />
              <p className="text-xs font-extrabold text-[#145a32]">ఐడి కార్డ్ తయారవుతోంది...</p>
            </div>
          ) : error ? (
            <p className="rounded-2xl border border-[#f0c7d3] bg-white px-4 py-3 text-xs font-bold text-[#b42c5c] text-center">
              {error}
            </p>
          ) : (
            <img
              src={previewUrl}
              alt={`${profile.name || 'విద్యార్థి'} డిజిటల్ మన బడి ఐడి కార్డ్`}
              className="max-h-[58vh] w-auto rounded-2xl border-2 border-white shadow-[0_12px_32px_rgba(17,82,46,0.22)] object-contain"
            />
          )}
        </div>

        {/* Action Buttons */}
        <div className="border-t border-[#dcece2] bg-white px-4 py-3.5 space-y-2 shrink-0">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={loading || !previewUrl}
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1b7a45] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] disabled:opacity-50 active:scale-95 transition cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>డౌన్‌లోడ్ (PNG)</span>
            </button>
            <button
              type="button"
              disabled={loading || !previewUrl}
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#1b7a45] bg-[#e6f4ea] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#145a32] hover:bg-[#d5efe0] disabled:opacity-50 active:scale-95 transition cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              <span>షేర్ చేయండి</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onEdit}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-1.5 text-xs font-extrabold text-[#3c664f] hover:text-[#145a32] cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>వివరాలు మార్చుకోవాలనుకుంటున్నారా?</span>
          </button>
        </div>
      </div>
    </div>
  );
};

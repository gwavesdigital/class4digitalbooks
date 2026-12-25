import {MessageCircle, X} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';
import {BRAND} from '../../lib/brand';

const POPUP_OPEN_DELAY_MS = 320;

export const SignatureFooter: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [pressing, setPressing] = useState(false);
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleSignatureClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (open || openTimerRef.current !== null) return;
    setPressing(true);
    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      setPressing(false);
      setOpen(true);
    }, POPUP_OPEN_DELAY_MS);
  };

  const handleClose = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setPressing(false);
    setOpen(false);
  };

  return (
    <>
      {/* Isolated light-green signature strip fixed below the 5-tab bar */}
      <div id="suri-signature-strip" className="w-full border-t border-[#b9dfc6] bg-[#e6f4ea]">
        <div className="mx-auto flex max-w-[720px] justify-center px-2 py-1">
          <button
            type="button"
            onClick={handleSignatureClick}
            className={`w-full rounded-lg px-2 py-1 text-center transition cursor-pointer select-none ${
              pressing ? 'bg-[#cfead7] scale-[0.99]' : 'hover:bg-[#d8efe0] active:bg-[#cfead7]'
            }`}
          >
            <span className="block text-[11px] sm:text-xs font-extrabold tracking-wide text-[#1b7a45] leading-snug">
              ✨ A work by Godavari Creative Space
            </span>
            <span className="mt-0.5 block text-[9px] sm:text-[10px] font-medium leading-[1.28] text-[#35634a]">
              Created solely for student learning support,
              <br />
              no ownership claimed over AP SCERT content.
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17302b]/45 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gi-modal-title"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-[380px] rounded-[32px] bg-white px-7 py-8 text-center shadow-2xl animate-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="మూసివేయి"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#eff5f1] text-[#355543] hover:bg-[#dcebe1] transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[22px] border border-[#cde0d3] bg-gradient-to-b from-white to-[#f2faf5] shadow-sm">
              <span className="font-display text-3xl font-extrabold tracking-tight text-[#1b7a45]">
                GI
              </span>
            </div>

            <h2
              id="gi-modal-title"
              className="mt-5 text-[22px] font-extrabold leading-snug text-[#17302b]"
            >
              మీ పాఠశాల డిజిటల్ అవసరాల కోసం
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#374e44]">
              మీ పాఠశాల కోసం వెబ్‌సైట్లు, యాప్స్ మరియు సృజనాత్మక డిజిటల్ పరిష్కారాలను రూపొందించుకుందాం.
            </p>

            <div className="mt-6 space-y-1">
              <p className="text-lg font-extrabold text-[#1f332a]">GI Creative Space</p>
              <p className="text-sm font-medium text-[#3f554b]">మీ ఆలోచనలకు డిజిటల్ రూపం</p>
              <p className="text-xs font-medium text-[#5c7268]">Inspired by Godavari</p>
            </div>

            <div className="mt-4 rounded-xl border border-[#d6eadc] bg-[#f4fbf6] px-3 py-2 text-[10px] sm:text-[11px] font-medium leading-[1.35] text-[#35634a]">
              Created solely for student learning support,
              <br />
              no ownership claimed over AP SCERT content.
            </div>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#127343] px-5 py-4 text-base font-bold text-white shadow-[0_4px_0_#0b502e] hover:bg-[#0e5e37] active:translate-y-0.5 active:shadow-none transition"
            >
              <MessageCircle className="h-5 w-5 shrink-0" />
              <span>WhatsApp ద్వారా సంప్రదించండి</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};

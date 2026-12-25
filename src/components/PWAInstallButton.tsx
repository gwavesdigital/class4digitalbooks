import {CheckCircle2, Download, Share, Share2, X} from 'lucide-react';
import React, {useState} from 'react';
import {usePWAInstall} from '../hooks/usePWAInstall';
import {BRAND} from '../lib/brand';

interface PWAInstallButtonProps {
  variant?: 'header' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({variant = 'header'}) => {
  const {isInstallable, isInstalled, isIOS, isInAppBrowser, isInIframe, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  const handleInstallClick = async () => {
    if (isInstallable) {
      const result = await install();
      if (result === 'unavailable') {
        setShowGuide(true);
      }
      return;
    }
    setShowGuide(true);
  };

  if (isInstalled) {
    if (variant === 'card') {
      return (
        <div className="rounded-2xl border border-[#b9dfc6] bg-[#e6f4ea] p-4 flex items-center gap-2.5 text-sm font-bold text-[#1b7a45]">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>యాప్ మీ ఫోన్‌లో ఇన్‌స్టాల్ అయింది! ఆఫ్‌లైన్‌లో ఎప్పుడైనా వాడుకోవచ్చు.</span>
        </div>
      );
    }
    return null;
  }

  return (
    <>
      {variant === 'card' ? (
        <div className="rounded-[22px] border-2 border-[#b9dfc6] bg-[#eef8f1] p-4 space-y-2.5">
          <p className="text-sm font-extrabold text-[#17302b]">
            📲 ఆఫ్‌లైన్ యాప్‌గా ఇన్‌స్టాల్ చేసుకోండి
          </p>
          <p className="text-xs font-medium text-[#3f5b4d] leading-relaxed">
            ఒక్కసారి ఇన్‌స్టాల్ చేసుకుంటే ఇంటర్నెట్ లేకపోయినా అన్ని పాఠాలు, ఆటలు మరియు చిత్రాలు పనిచేస్తాయి.
          </p>
          <button
            type="button"
            onClick={handleInstallClick}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1b7a45] px-5 py-3 text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] active:translate-y-0.5 transition min-h-[46px] cursor-pointer"
          >
            {isIOS ? <Share className="h-4 w-4 shrink-0" /> : <Download className="h-4 w-4 shrink-0" />}
            <span>యాప్‌గా ఇన్‌స్టాల్ చేయి</span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1b7a45] px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-extrabold text-white shadow-[0_2px_0_#11522e] hover:bg-[#156337] active:scale-[0.98] transition whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer"
        >
          {isIOS ? <Share className="h-4 w-4 shrink-0" /> : <Download className="h-4 w-4 shrink-0" />}
          <span>Install App</span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17302b]/50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl animate-pop-in space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 id="pwa-install-guide-title" className="text-lg font-extrabold text-[#17302b]">
                {isIOS ? 'iPhone / iPad లో ఇన్‌స్టాల్ చేయండి' : 'యాప్ ఇన్‌స్టాల్ చేసే విధానం'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="మూసివేయి"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef5f0] text-[#3c5949] hover:bg-[#dcebe1] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isInIframe && (
              <div className="rounded-2xl border border-[#bcd8f5] bg-[#eef6ff] p-3 text-xs font-bold leading-relaxed text-[#144070]">
                ℹ️ మీరు ఈ యాప్‌ను ప్రివ్యూలో చూస్తున్నారు. బ్రౌజర్ ఇన్‌స్టాల్ పాపప్ ప్రివ్యూలో రాదు — యాప్ లింక్‌ను నేరుగా <strong>Chrome</strong> లేదా <strong>Safari</strong> లో తెరిచి ఇన్‌స్టాల్ చేయండి.
              </div>
            )}

            {isInAppBrowser && (
              <div className="rounded-2xl border border-[#f2d479] bg-[#fff8dc] p-3 text-xs font-bold leading-relaxed text-[#5c3e00]">
                ⚠️ మీరు WhatsApp / యాప్ బ్రౌజర్ లోపల ఉన్నారు. ముందుగా కుడివైపు పైనున్న <strong>⋮</strong> నొక్కి <strong>“Open in Chrome”</strong> (లేదా Safari) ఎంచుకోండి.
              </div>
            )}

            <p className="rounded-xl bg-[#f1faf4] px-3 py-2 text-xs font-bold text-[#1b7a45] leading-relaxed">
              📲 ఇన్‌స్టాల్ పేరు: <strong>డిజిటల్ మన బడి — 4వ తరగతి</strong>
              <br />
              హోమ్ స్క్రీన్ ఐకాన్: <strong>DMB Class4</strong>
            </p>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm leading-relaxed text-[#2c4a3e]">
                <li>1. Safari లో క్రింద ఉన్న <strong>Share (↑)</strong> బటన్‌ను నొక్కండి.</li>
                <li>2. <strong>Add to Home Screen</strong> ఎంచుకోండి.</li>
                <li>3. పైన ఉన్న <strong>Add</strong> నొక్కితే ఆఫ్‌లైన్ యాప్ సిద్ధం!</li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm leading-relaxed text-[#2c4a3e]">
                <li>1. Chrome లో కుడివైపు పైన ఉన్న <strong>⋮ (మూడు చుక్కలు)</strong> నొక్కండి.</li>
                <li>2. <strong>Install app</strong> లేదా <strong>Add to Home screen</strong> ఎంచుకోండి.</li>
                <li>3. <strong>Install</strong> నొక్కితే ఫోన్‌లో ఆఫ్‌లైన్ యాప్ ఐకాన్ వస్తుంది!</li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full rounded-xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white hover:bg-[#156337] cursor-pointer"
            >
              అర్థమైంది
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const PWAShareButton: React.FC<{iconOnly?: boolean}> = ({iconOnly = false}) => {
  const [message, setMessage] = useState('');
  const shareUrl = BRAND.appShareUrl;
  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({title: `${BRAND.appName} — ${BRAND.appSubtitle}`, url: shareUrl});
        return;
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setMessage('లింక్ కాపీ అయింది!');
      window.setTimeout(() => setMessage(''), 2400);
    } catch {
      window.prompt('ఈ లింక్‌ను కాపీ చేయండి:', shareUrl);
    }
  };
  return (
    <>
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share"
        title="Share"
        className={iconOnly ? "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#bcd8f5] bg-[#eaf3ff] text-[#174c85]" : "inline-flex items-center gap-1.5 rounded-xl bg-[#eaf3ff] border border-[#bcd8f5] px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-extrabold text-[#174c85] shadow-[0_2px_0_#bcd8f5] hover:bg-[#dcecff] active:scale-[0.98] transition whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer"}
      >
        <Share2 className="h-4 w-4 shrink-0" />
        {!iconOnly && <span>Share</span>}
      </button>
      {message && (
        <div role="status" className="fixed bottom-40 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#17302b] px-5 py-2.5 text-sm font-bold text-white shadow-lg whitespace-nowrap">
          {message}
        </div>
      )}
    </>
  );
};

import {useEffect, useState} from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome: 'accepted' | 'dismissed'; platform: string}>;
}

// Capture the install prompt globally so no component misses an early browser event.
let sharedPrompt: BeforeInstallPromptEvent | null = null;

const installedKey = 'dmb-class4-pwa-installed';
function wasInstalled() {
  try { return window.localStorage.getItem(installedKey) === 'true'; }
  catch { return false; }
}
function markInstalled() {
  try { window.localStorage.setItem(installedKey, 'true'); }
  catch { /* Storage may be unavailable. */ }
}
const promptListeners = new Set<(event: BeforeInstallPromptEvent | null) => void>();

function notifyPromptChange(next: BeforeInstallPromptEvent | null) {
  sharedPrompt = next;
  promptListeners.forEach((cb) => cb(next));
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    notifyPromptChange(e as BeforeInstallPromptEvent);
  });
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(
    () => sharedPrompt,
  );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isInAppBrowser, setIsInAppBrowser] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const checkStandalone = () =>
      mediaQuery.matches ||
      (window.navigator as unknown as {standalone?: boolean}).standalone === true;

    if (checkStandalone()) markInstalled();
    setIsInstalled(checkStandalone() || wasInstalled());

    // Where supported, detect this PWA even when opened in a browser tab.
    let active = true;
    const nav = navigator as Navigator & {
      getInstalledRelatedApps?: () => Promise<Array<{platform: string}>>;
    };
    if (nav.getInstalledRelatedApps) {
      void nav.getInstalledRelatedApps().then(apps => {
        if (active && apps.some(app => app.platform === 'webapp')) {
          markInstalled();
          setIsInstalled(true);
          notifyPromptChange(null);
        }
      }).catch(() => {});
    }

    try {
      setIsInIframe(window.self !== window.top);
    } catch {
      setIsInIframe(true);
    }

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));
    setIsInAppBrowser(/whatsapp|fbav|fban|instagram|wv\)|webview/.test(ua));

    const handleChange = (next: BeforeInstallPromptEvent | null) => {
      setDeferredPrompt(next);
    };
    promptListeners.add(handleChange);
    // Sync immediately in case the event fired between render and effect.
    setDeferredPrompt(sharedPrompt);

    const onDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        markInstalled();
        setIsInstalled(true);
        notifyPromptChange(null);
      }
    };
    const onInstalled = () => {
      markInstalled();
      setIsInstalled(true);
      notifyPromptChange(null);
    };
    mediaQuery.addEventListener('change', onDisplayModeChange);
    window.addEventListener('appinstalled', onInstalled);
    const onStorage = (e: StorageEvent) => {
      if (e.key === installedKey && e.newValue === 'true') {
        setIsInstalled(true);
        notifyPromptChange(null);
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      active = false;
      promptListeners.delete(handleChange);
      mediaQuery.removeEventListener('change', onDisplayModeChange);
      window.removeEventListener('appinstalled', onInstalled);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const install = async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    const promptEvent = deferredPrompt ?? sharedPrompt;
    if (!promptEvent) return 'unavailable';

    try {
      await promptEvent.prompt();
      const {outcome} = await promptEvent.userChoice;
      notifyPromptChange(null);
      if (outcome === 'accepted') {
        markInstalled();
        setIsInstalled(true);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      notifyPromptChange(null);
      return 'unavailable';
    }
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isInAppBrowser,
    isInIframe,
    install,
  };
}

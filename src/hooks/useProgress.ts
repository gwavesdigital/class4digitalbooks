import {useCallback, useEffect, useState} from 'react';
import {playChime, speakText} from '../lib/audio';

const STORAGE_KEY = 'dmb_class4_v1_progress';

export type ProgressMap = Record<string, boolean>;

export function useProgress(onToast: (message: string) => void) {
  const [progress, setProgress] = useState<ProgressMap>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ProgressMap) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progress]);

  const awardStar = useCallback(
    (key: string, message = 'శభాష్! నక్షత్రం లభించింది', lang: 'te-IN' | 'en-IN' = 'te-IN') => {
      setProgress((prev) => {
        if (prev[key]) return prev;
        return {...prev, [key]: true};
      });
      playChime('star');
      onToast(message);
      speakText(lang === 'te-IN' ? 'శభాష్' : 'Great job!', lang, undefined, {interrupt: false});
    },
    [onToast]
  );

  const resetProgress = useCallback(() => {
    setProgress({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    playChime('tap');
    onToast('పురోగతి మళ్ళీ మొదటి నుండి ప్రారంభమైంది.');
  }, [onToast]);

  const totalStars = Object.keys(progress).filter((k) => progress[k]).length;

  return {
    progress,
    totalStars,
    awardStar,
    resetProgress,
  };
}

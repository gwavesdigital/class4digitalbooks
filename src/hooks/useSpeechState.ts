import {useSyncExternalStore} from 'react';
import {getSpeechSnapshot, subscribeSpeech, type SpeechSnapshot} from '../lib/audio';

const SERVER_SNAPSHOT: SpeechSnapshot = {
  status: 'idle',
  sourceId: null,
  text: '',
  lang: 'te-IN',
  chunkIndex: 0,
  chunkCount: 0,
  rate: 1,
};

export function useSpeechState(): SpeechSnapshot {
  return useSyncExternalStore(subscribeSpeech, getSpeechSnapshot, () => SERVER_SNAPSHOT);
}

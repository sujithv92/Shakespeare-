/**
 * Audio Speech Helper
 * Supports both Web Speech Synthesis (browser fallback) and Gemini TTS PCM base64 playback!
 */

import { AudioSettings } from '../types';

let currentUtterance: SpeechSynthesisUtterance | null = null;
let currentAudioContext: AudioContext | null = null;

export const playSystemSpeech = (
  text: string,
  settings: AudioSettings,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (err: any) => void
) => {
  if (!('speechSynthesis' in window)) {
    onError?.('Web Speech API is not supported in this browser.');
    return;
  }

  stopAllAudio();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = settings.rate;
  utterance.pitch = settings.pitch;

  // Try to find an English voice, preferably British/English or theatrical tone
  const voices = window.speechSynthesis.getVoices();
  const englishVoice =
    voices.find((v) => v.lang.startsWith('en-GB') || v.name.includes('UK') || v.name.includes('British') || v.name.includes('Daniel') || v.name.includes('Oliver')) ||
    voices.find((v) => v.lang.startsWith('en')) ||
    null;

  if (englishVoice) {
    utterance.voice = englishVoice;
  }

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = (e) => onError?.(e);

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
};

export const stopAllAudio = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  currentUtterance = null;

  if (currentAudioContext && currentAudioContext.state !== 'closed') {
    try {
      currentAudioContext.close();
    } catch (e) {
      // ignore
    }
    currentAudioContext = null;
  }
};

/**
 * Play PCM audio from Gemini TTS base64 string
 */
export const playGeminiPcmAudio = async (
  base64Data: string,
  sampleRate: number = 24000,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (err: any) => void
) => {
  try {
    stopAllAudio();

    // Decode base64 to binary
    const binaryString = atob(base64Data);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    // Convert 16-bit PCM little endian to float32
    const int16Array = new Int16Array(bytes.buffer);
    const float32Array = new Float32Array(int16Array.length);
    for (let i = 0; i < int16Array.length; i++) {
      float32Array[i] = int16Array[i] / 32768.0;
    }

    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    currentAudioContext = new AudioCtx({ sampleRate });

    const buffer = currentAudioContext.createBuffer(1, float32Array.length, sampleRate);
    buffer.getChannelData(0).set(float32Array);

    const source = currentAudioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(currentAudioContext.destination);

    source.onended = () => {
      onEnd?.();
    };

    onStart?.();
    source.start(0);
  } catch (err) {
    console.error('Error playing Gemini audio:', err);
    onError?.(err);
  }
};

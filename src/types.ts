export type CategoryType = 'All' | 'Tragedy' | 'Comedy' | 'History' | 'Sonnet';

export type SubjectType =
  | 'All'
  | 'Love & Passion'
  | 'Ambition & Power'
  | 'Fate & Free Will'
  | 'Mortality & Death'
  | 'Jealousy & Betrayal'
  | 'Foolery & Wit'
  | 'Time & Change'
  | 'Honor & Duty'
  | 'Grief & Sorrow'
  | 'Human Nature & Madness'
  | 'Friendship & Loyalty'
  | 'Nature & Cosmos';

export interface ArchaicWord {
  word: string;
  definition: string;
}

export interface LiteraryContext {
  summary: string;
  dramaticSituation: string;
  characterMotivation: string;
  literaryDevices: string;
  historicalBackground: string;
  keyTakeaway: string;
}

export interface ShakespeareQuote {
  id: string;
  quote: string;
  play: string;
  category: Exclude<CategoryType, 'All'>;
  subjects: string[];
  speaker: string;
  listener: string;
  location: string;
  modernTranslation: string;
  archaicWords: ArchaicWord[];
  literaryContext: LiteraryContext;
  popularity?: number;
  isCustomAi?: boolean;
}

export interface AudioSettings {
  mode: 'system' | 'gemini';
  voicePreset: 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';
  rate: number;
  pitch: number;
}

export interface ScholarMessage {
  id: string;
  sender: 'user' | 'scholar';
  text: string;
  timestamp: string;
}

export interface CheckInData {
  mood: number;
  hunger: number;
  stress: number;
  love: number;
  gossip: string;
}

export enum AppStep {
  INTRO = 'INTRO',
  MOOD = 'MOOD',
  HUNGER = 'HUNGER',
  LOVE = 'LOVE',
  GOSSIP = 'GOSSIP',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
}

export interface AnalysisResult {
  diagnosis: string;
  prescription: string;
  cuteNote: string;
}
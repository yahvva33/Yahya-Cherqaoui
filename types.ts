export enum AppView {
  CHAT = 'CHAT',
  VISION = 'VISION',
  SPEECH = 'SPEECH'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface VisionResult {
  text: string;
  relatedPrompts?: string[];
}

export interface SpeechConfig {
  text: string;
  voice: 'Kore' | 'Puck' | 'Fenrir' | 'Charon' | 'Zephyr';
}

export interface TtsState {
  isLoading: boolean;
  isPlaying: boolean;
  audioUrl: string | null;
  error: string | null;
}

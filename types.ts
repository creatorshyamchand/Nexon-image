
export type Screen = 'onboarding' | 'create' | 'gallery' | 'history' | 'settings' | 'result';

export type AspectRatio = '9:16' | '1:1' | '16:9';

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
  aspectRatio: AspectRatio;
  guidance: number;
  isPermanent?: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

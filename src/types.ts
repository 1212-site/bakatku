export type CareerPath = 'WEB_DEVELOPER' | 'UIUX_DESIGNER' | 'DATA_ANALYST' | 'NETWORKING';

export interface Option {
  id: string;
  text: string;
  scores: {
    [key in CareerPath]?: number;
  };
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
  icon?: string;
}

export interface CareerInfo {
  title: string;
  description: string;
  skills: string[];
  recommendations: string[];
  emoji: string;
}

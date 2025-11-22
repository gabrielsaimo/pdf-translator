export interface Translation {
  word: string;
  translation: string;
  context: string;
  timestamp: Date;
  pronunciation?: string;
  phonetic?: string;
  examples?: string[];
  sourceLanguage?: string;
  targetLanguage?: string;
}

export interface VocabularyItem extends Translation {
  id: string;
  timesViewed: number;
  lastViewed: Date;
  notes?: string;
  isFavorite: boolean;
  difficulty?: 'easy' | 'medium' | 'hard';
  nextReview?: Date;
  reviewCount: number;
  correctCount: number;
  tags?: string[];
}

export interface Annotation {
  id: string;
  pageNumber: number;
  text: string;
  color: string;
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  note?: string;
  createdAt: Date;
}

export interface PDFHistory {
  id: string;
  fileName: string;
  lastOpened: Date;
  currentPage: number;
  totalPages: number;
  progress: number;
  thumbnail?: string;
}

export interface FlashCard {
  id: string;
  front: string;
  back: string;
  difficulty: number;
  nextReview: Date;
  interval: number;
  repetitions: number;
  easeFactor: number;
}

export interface StudyStats {
  totalWords: number;
  wordsToday: number;
  streak: number;
  totalStudyTime: number;
  averageAccuracy: number;
  lastStudyDate: Date;
}

export interface TooltipPosition {
  x: number;
  y: number;
}

export interface PDFSettings {
  zoom: number;
  currentPage: number;
  totalPages: number;
  darkMode: boolean;
  theme?: 'blue' | 'purple' | 'green' | 'orange';
  targetLanguage?: string;
  autoSpeak?: boolean;
}

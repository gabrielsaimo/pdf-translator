import type { StudyStats } from '../types';
import { getVocabulary } from './vocabularyService';

const STORAGE_KEY = 'pdf-learning-stats';

export const getStats = (): StudyStats => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {
      totalWords: 0,
      wordsToday: 0,
      streak: 0,
      totalStudyTime: 0,
      averageAccuracy: 0,
      lastStudyDate: new Date(),
    };
  } catch {
    return {
      totalWords: 0,
      wordsToday: 0,
      streak: 0,
      totalStudyTime: 0,
      averageAccuracy: 0,
      lastStudyDate: new Date(),
    };
  }
};

export const updateStats = (updates: Partial<StudyStats>): void => {
  const stats = getStats();
  const updatedStats = { ...stats, ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStats));
};

export const incrementWordsToday = (): void => {
  const stats = getStats();
  const today = new Date().toDateString();
  const lastStudy = new Date(stats.lastStudyDate).toDateString();
  
  if (today === lastStudy) {
    stats.wordsToday += 1;
  } else {
    stats.wordsToday = 1;
    // Calcular streak
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (yesterday.toDateString() === lastStudy) {
      stats.streak += 1;
    } else {
      stats.streak = 1;
    }
  }
  
  stats.lastStudyDate = new Date();
  stats.totalWords += 1;
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
};

export const addStudyTime = (minutes: number): void => {
  const stats = getStats();
  stats.totalStudyTime += minutes;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
};

export const calculateAccuracy = (): number => {
  const vocabulary = getVocabulary();
  if (vocabulary.length === 0) return 0;
  
  const totalReviews = vocabulary.reduce((sum, item) => sum + item.reviewCount, 0);
  const totalCorrect = vocabulary.reduce((sum, item) => sum + item.correctCount, 0);
  
  return totalReviews > 0 ? Math.round((totalCorrect / totalReviews) * 100) : 0;
};

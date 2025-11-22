import type { FlashCard } from '../types';

const STORAGE_KEY = 'pdf-learning-flashcards';

// Algoritmo SM-2 (SuperMemo 2) para spaced repetition
export const calculateNextReview = (
  quality: number, // 0-5
  repetitions: number,
  interval: number,
  easeFactor: number
): { nextInterval: number; nextEaseFactor: number; nextRepetitions: number } => {
  let newEaseFactor = easeFactor;
  let newRepetitions = repetitions;
  let newInterval = interval;

  if (quality >= 3) {
    if (repetitions === 0) {
      newInterval = 1;
    } else if (repetitions === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * easeFactor);
    }
    newRepetitions += 1;
  } else {
    newRepetitions = 0;
    newInterval = 1;
  }

  newEaseFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (newEaseFactor < 1.3) newEaseFactor = 1.3;

  return {
    nextInterval: newInterval,
    nextEaseFactor: newEaseFactor,
    nextRepetitions: newRepetitions,
  };
};

export const getFlashcards = (): FlashCard[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveFlashcard = (card: Omit<FlashCard, 'id' | 'nextReview' | 'interval' | 'repetitions' | 'easeFactor'>): void => {
  const cards = getFlashcards();
  const newCard: FlashCard = {
    ...card,
    id: Date.now().toString(),
    nextReview: new Date(),
    interval: 0,
    repetitions: 0,
    easeFactor: 2.5,
  };
  cards.push(newCard);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
};

export const updateFlashcard = (id: string, quality: number): void => {
  const cards = getFlashcards();
  const cardIndex = cards.findIndex(c => c.id === id);
  
  if (cardIndex !== -1) {
    const card = cards[cardIndex];
    const { nextInterval, nextEaseFactor, nextRepetitions } = calculateNextReview(
      quality,
      card.repetitions,
      card.interval,
      card.easeFactor
    );

    const nextReview = new Date();
    nextReview.setDate(nextReview.getDate() + nextInterval);

    cards[cardIndex] = {
      ...card,
      interval: nextInterval,
      repetitions: nextRepetitions,
      easeFactor: nextEaseFactor,
      nextReview,
      difficulty: quality,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  }
};

export const getDueFlashcards = (): FlashCard[] => {
  const cards = getFlashcards();
  const now = new Date();
  return cards.filter(card => new Date(card.nextReview) <= now);
};

export const deleteFlashcard = (id: string): void => {
  const cards = getFlashcards();
  const filtered = cards.filter(c => c.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

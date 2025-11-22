import type { VocabularyItem } from '../types';

const STORAGE_KEY = 'pdf-learning-vocabulary';

export const saveVocabularyItem = (item: Omit<VocabularyItem, 'id'>): VocabularyItem => {
  const vocabulary = getVocabulary();
  
  // Verificar se a palavra já existe
  const existingIndex = vocabulary.findIndex(v => v.word.toLowerCase() === item.word.toLowerCase());
  
  if (existingIndex !== -1) {
    // Atualizar item existente
    vocabulary[existingIndex] = {
      ...vocabulary[existingIndex],
      timesViewed: vocabulary[existingIndex].timesViewed + 1,
      lastViewed: new Date(),
      reviewCount: (vocabulary[existingIndex].reviewCount || 0),
      correctCount: (vocabulary[existingIndex].correctCount || 0),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vocabulary));
    return vocabulary[existingIndex];
  } else {
    // Adicionar novo item
    const newItem: VocabularyItem = {
      ...item,
      id: Date.now().toString(),
      timesViewed: 1,
      lastViewed: new Date(),
      isFavorite: false,
      reviewCount: 0,
      correctCount: 0,
    };
    vocabulary.push(newItem);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vocabulary));
    return newItem;
  }
};

export const getVocabulary = (): VocabularyItem[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  
  try {
    const parsed = JSON.parse(stored);
    // Converter strings de data em objetos Date
    return parsed.map((item: any) => ({
      ...item,
      timestamp: new Date(item.timestamp),
      lastViewed: new Date(item.lastViewed),
    }));
  } catch {
    return [];
  }
};

export const toggleFavorite = (id: string): void => {
  const vocabulary = getVocabulary();
  const index = vocabulary.findIndex(v => v.id === id);
  
  if (index !== -1) {
    vocabulary[index].isFavorite = !vocabulary[index].isFavorite;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vocabulary));
  }
};

export const updateNotes = (id: string, notes: string): void => {
  const vocabulary = getVocabulary();
  const index = vocabulary.findIndex(v => v.id === id);
  
  if (index !== -1) {
    vocabulary[index].notes = notes;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vocabulary));
  }
};

export const deleteVocabularyItem = (id: string): void => {
  const vocabulary = getVocabulary();
  const filtered = vocabulary.filter(v => v.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const exportVocabulary = (): string => {
  return JSON.stringify(getVocabulary(), null, 2);
};

export const importVocabulary = (data: string): void => {
  try {
    const parsed = JSON.parse(data);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  } catch (error) {
    throw new Error('Invalid vocabulary data format');
  }
};

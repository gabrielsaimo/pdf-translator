import type { PDFHistory } from '../types';

const STORAGE_KEY = 'pdf-learning-history';
const MAX_HISTORY = 10;

export const getHistory = (): PDFHistory[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const addToHistory = (file: File, currentPage: number, totalPages: number): void => {
  const history = getHistory();
  
  const existingIndex = history.findIndex(h => h.fileName === file.name);
  
  const historyItem: PDFHistory = {
    id: Date.now().toString(),
    fileName: file.name,
    lastOpened: new Date(),
    currentPage,
    totalPages,
    progress: Math.round((currentPage / totalPages) * 100),
  };

  if (existingIndex !== -1) {
    history[existingIndex] = historyItem;
  } else {
    history.unshift(historyItem);
    if (history.length > MAX_HISTORY) {
      history.pop();
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

export const updateHistoryProgress = (fileName: string, currentPage: number, totalPages: number): void => {
  const history = getHistory();
  const index = history.findIndex(h => h.fileName === fileName);
  
  if (index !== -1) {
    history[index].currentPage = currentPage;
    history[index].lastOpened = new Date();
    history[index].progress = Math.round((currentPage / totalPages) * 100);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }
};

export const removeFromHistory = (id: string): void => {
  const history = getHistory();
  const filtered = history.filter(h => h.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const clearHistory = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

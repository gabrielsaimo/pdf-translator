import type { Annotation } from '../types';

const STORAGE_KEY = 'pdf-learning-annotations';

export const getAnnotations = (pdfId?: string): Annotation[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    const allAnnotations: Annotation[] = data ? JSON.parse(data) : [];
    return pdfId 
      ? allAnnotations.filter(a => a.id.startsWith(pdfId))
      : allAnnotations;
  } catch {
    return [];
  }
};

export const saveAnnotation = (annotation: Omit<Annotation, 'id' | 'createdAt'>, pdfId: string): void => {
  const annotations = getAnnotations();
  const newAnnotation: Annotation = {
    ...annotation,
    id: `${pdfId}-${Date.now()}`,
    createdAt: new Date(),
  };
  annotations.push(newAnnotation);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(annotations));
};

export const updateAnnotation = (id: string, updates: Partial<Annotation>): void => {
  const annotations = getAnnotations();
  const index = annotations.findIndex(a => a.id === id);
  
  if (index !== -1) {
    annotations[index] = { ...annotations[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(annotations));
  }
};

export const deleteAnnotation = (id: string): void => {
  const annotations = getAnnotations();
  const filtered = annotations.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const getAnnotationsByPage = (pdfId: string, pageNumber: number): Annotation[] => {
  const annotations = getAnnotations(pdfId);
  return annotations.filter(a => a.pageNumber === pageNumber);
};

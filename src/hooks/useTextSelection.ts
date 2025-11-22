import { useState, useCallback, useEffect } from 'react';
import type { TooltipPosition } from '../types';

interface UseTextSelectionReturn {
  selectedText: string;
  tooltipPosition: TooltipPosition | null;
  clearSelection: () => void;
}

export const useTextSelection = (): UseTextSelectionReturn => {
  const [selectedText, setSelectedText] = useState('');
  const [tooltipPosition, setTooltipPosition] = useState<TooltipPosition | null>(null);

  const handleSelection = useCallback(() => {
    // Pequeno delay para garantir que a seleção foi completada
    setTimeout(() => {
      const selection = window.getSelection();
      const text = selection?.toString().trim();

      if (text && text.length > 0) {
        const range = selection?.getRangeAt(0);
        const rect = range?.getBoundingClientRect();

        if (rect) {
          setSelectedText(text);
          setTooltipPosition({
            x: rect.left + rect.width / 2,
            y: rect.top - 10,
          });
        }
      }
    }, 10);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedText('');
    setTooltipPosition(null);
    // Limpar a seleção visual do navegador
    window.getSelection()?.removeAllRanges();
  }, []);

  useEffect(() => {
    document.addEventListener('mouseup', handleSelection);
    document.addEventListener('touchend', handleSelection);

    // Limpar seleção ao clicar fora
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.translation-tooltip') && selectedText) {
        // Não limpar imediatamente para permitir cliques no tooltip
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mouseup', handleSelection);
      document.removeEventListener('touchend', handleSelection);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleSelection, selectedText]);

  return {
    selectedText,
    tooltipPosition,
    clearSelection,
  };
};

import React, { useEffect, useState } from 'react';
import type { TooltipPosition } from '../../types';
import { translateWithCache } from '../../services/translationService';
import { saveVocabularyItem } from '../../services/vocabularyService';
import {
  TooltipContainer,
  TooltipContent,
  TooltipHeader,
  OriginalText,
  CloseButton,
  TranslatedText,
  LoadingSpinner,
  TooltipActions,
  ActionButton,
  ErrorMessage,
  Arrow,
} from './styles';

interface TranslationTooltipProps {
  text: string;
  position: TooltipPosition;
  onClose: () => void;
  $darkMode: boolean;
}

const TranslationTooltip: React.FC<TranslationTooltipProps> = ({
  text,
  position,
  onClose,
  darkMode,
}) => {
  const [translation, setTranslation] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [saved, setSaved] = useState<boolean>(false);

  useEffect(() => {
    const fetchTranslation = async () => {
      setLoading(true);
      setError('');
      
      console.log('🔍 Buscando tradução para:', text);
      
      try {
        const result = await translateWithCache(text);
        console.log('✅ Tradução recebida:', result.translation);
        setTranslation(result.translation);
      } catch (err) {
        console.error('❌ Erro ao traduzir:', err);
        setError('Erro ao traduzir. Tente novamente.');
      } finally {
        setLoading(false);
      }
    };

    fetchTranslation();
  }, [text]);

  const handleSaveToVocabulary = () => {
    saveVocabularyItem({
      word: text,
      translation: translation,
      context: '',
      timestamp: new Date(),
      timesViewed: 1,
      lastViewed: new Date(),
      isFavorite: false,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <TooltipContainer x={position.x} y={position.y} $darkMode={darkMode} className="translation-tooltip">
      <TooltipContent $darkMode={darkMode}>
        <TooltipHeader>
          <div>
            <OriginalText>{text}</OriginalText>
          </div>
          <CloseButton $darkMode={darkMode} onClick={onClose}>
            ✕
          </CloseButton>
        </TooltipHeader>

        {loading && (
          <LoadingSpinner>
            🔄 Traduzindo...
          </LoadingSpinner>
        )}

        {error && <ErrorMessage>{error}</ErrorMessage>}

        {!loading && !error && translation && (
          <>
            <TranslatedText>{translation}</TranslatedText>
            
            <TooltipActions>
              <ActionButton
                $darkMode={darkMode}
                variant="primary"
                onClick={handleSaveToVocabulary}
              >
                {saved ? '✓ Salvo!' : '💾 Salvar'}
              </ActionButton>
              <ActionButton
                $darkMode={darkMode}
                variant="secondary"
                onClick={handleSpeak}
              >
                🔊 Ouvir
              </ActionButton>
            </TooltipActions>
          </>
        )}
        
        <Arrow $darkMode={darkMode} />
      </TooltipContent>
    </TooltipContainer>
  );
};

export default TranslationTooltip;

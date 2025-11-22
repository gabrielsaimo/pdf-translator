import React, { useState, useEffect } from 'react';
import type { VocabularyItem } from '../../types';
import {
  getVocabulary,
  toggleFavorite,
  deleteVocabularyItem,
  exportVocabulary,
} from '../../services/vocabularyService';
import {
  PanelContainer,
  PanelHeader,
  PanelTitle,
  SearchInput,
  FilterButtons,
  FilterButton,
  VocabularyList,
  VocabularyItem as VocabItem,
  WordHeader,
  Word,
  ItemActions,
  IconButton,
  Translation,
  ItemMeta,
  EmptyState,
  Stats,
  StatItem,
  ExportButton,
} from './styles';

interface VocabularyPanelProps {
  $darkMode: boolean;
}

type FilterType = 'all' | 'favorites' | 'recent';

const VocabularyPanel: React.FC<VocabularyPanelProps> = ({ darkMode }) => {
  const [vocabulary, setVocabulary] = useState<VocabularyItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const loadVocabulary = () => {
    const vocab = getVocabulary();
    setVocabulary(vocab);
  };

  useEffect(() => {
    loadVocabulary();
    
    // Atualizar a cada 2 segundos para pegar novas palavras
    const interval = setInterval(loadVocabulary, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleFavorite = (id: string) => {
    toggleFavorite(id);
    loadVocabulary();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Deseja realmente excluir esta palavra?')) {
      deleteVocabularyItem(id);
      loadVocabulary();
    }
  };

  const handleSpeak = (word: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleExport = () => {
    const data = exportVocabulary();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vocabulary-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredVocabulary = vocabulary
    .filter(item => {
      // Filtro de busca
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        return (
          item.word.toLowerCase().includes(term) ||
          item.translation.toLowerCase().includes(term)
        );
      }
      return true;
    })
    .filter(item => {
      // Filtro de tipo
      if (filter === 'favorites') return item.isFavorite;
      if (filter === 'recent') {
        const oneDayAgo = new Date();
        oneDayAgo.setDate(oneDayAgo.getDate() - 1);
        return new Date(item.lastViewed) > oneDayAgo;
      }
      return true;
    })
    .sort((a, b) => {
      // Ordenar por mais recente
      return new Date(b.lastViewed).getTime() - new Date(a.lastViewed).getTime();
    });

  const stats = {
    total: vocabulary.length,
    favorites: vocabulary.filter(v => v.isFavorite).length,
    today: vocabulary.filter(v => {
      const today = new Date().toDateString();
      return new Date(v.lastViewed).toDateString() === today;
    }).length,
  };

  return (
    <PanelContainer>
      <PanelHeader $darkMode={darkMode}>
        <PanelTitle>📚 Meu Vocabulário</PanelTitle>
        <SearchInput
          $darkMode={darkMode}
          type="text"
          placeholder="Buscar palavras..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <FilterButtons>
          <FilterButton
            $darkMode={darkMode}
            $active={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            Todas
          </FilterButton>
          <FilterButton
            $darkMode={darkMode}
            $active={filter === 'favorites'}
            onClick={() => setFilter('favorites')}
          >
            ⭐ Favoritas
          </FilterButton>
          <FilterButton
            $darkMode={darkMode}
            $active={filter === 'recent'}
            onClick={() => setFilter('recent')}
          >
            🕒 Recentes
          </FilterButton>
        </FilterButtons>
      </PanelHeader>

      <VocabularyList>
        {filteredVocabulary.length === 0 ? (
          <EmptyState>
            <div className="icon">📖</div>
            <div className="text">
              {vocabulary.length === 0
                ? 'Selecione palavras no PDF para começar seu vocabulário!'
                : 'Nenhuma palavra encontrada com esses filtros.'}
            </div>
          </EmptyState>
        ) : (
          filteredVocabulary.map(item => (
            <VocabItem key={item.id} $darkMode={darkMode}>
              <WordHeader>
                <Word>{item.word}</Word>
                <ItemActions>
                  <IconButton
                    $darkMode={darkMode}
                    onClick={() => handleSpeak(item.word)}
                    title="Ouvir pronúncia"
                  >
                    🔊
                  </IconButton>
                  <IconButton
                    $darkMode={darkMode}
                    onClick={() => handleToggleFavorite(item.id)}
                    title={item.isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                  >
                    {item.isFavorite ? '⭐' : '☆'}
                  </IconButton>
                  <IconButton
                    $darkMode={darkMode}
                    onClick={() => handleDelete(item.id)}
                    title="Excluir"
                  >
                    🗑️
                  </IconButton>
                </ItemActions>
              </WordHeader>
              <Translation $darkMode={darkMode}>{item.translation}</Translation>
              <ItemMeta $darkMode={darkMode}>
                <span>Visto {item.timesViewed}x</span>
                <span>{new Date(item.lastViewed).toLocaleDateString('pt-BR')}</span>
              </ItemMeta>
            </VocabItem>
          ))
        )}
      </VocabularyList>

      {vocabulary.length > 0 && (
        <>
          <Stats $darkMode={darkMode}>
            <StatItem>
              <div className="value">{stats.total}</div>
              <div className="label">Total</div>
            </StatItem>
            <StatItem>
              <div className="value">{stats.favorites}</div>
              <div className="label">Favoritas</div>
            </StatItem>
            <StatItem>
              <div className="value">{stats.today}</div>
              <div className="label">Hoje</div>
            </StatItem>
          </Stats>
          <ExportButton $darkMode={darkMode} onClick={handleExport}>
            📥 Exportar Vocabulário
          </ExportButton>
        </>
      )}
    </PanelContainer>
  );
};

export default VocabularyPanel;

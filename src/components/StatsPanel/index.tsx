import React, { useState, useEffect } from 'react';
import { getStats, calculateAccuracy } from '../../services/statsService';
import { getVocabulary } from '../../services/vocabularyService';
import type { StudyStats } from '../../types';
import {
  Container,
  Header,
  Title,
  CloseButton,
  Content,
  StatCard,
  StatIcon,
  StatValue,
  StatLabel,
  ChartContainer,
  ProgressRing,
  ProgressCircle,
  ProgressText,
  Streak,
  StreakIcon,
  Grid,
} from './styles';

interface StatsPanelProps {
  $darkMode: boolean;
  onClose: () => void;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ $darkMode, onClose }) => {
  const [stats, setStats] = useState<StudyStats | null>(null);
  const [vocabulary, setVocabulary] = useState<any[]>([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    const currentStats = getStats();
    const vocab = getVocabulary();
    setStats(currentStats);
    setVocabulary(vocab);
  };

  const accuracy = calculateAccuracy();
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (circumference * accuracy) / 100;

  return (
    <Container $darkMode={$darkMode}>
      <Header $darkMode={$darkMode}>
        <Title>📊 Estatísticas de Estudo</Title>
        <CloseButton onClick={onClose} $darkMode={$darkMode}>✕</CloseButton>
      </Header>

      <Content>
        {stats && (
          <>
            <Streak $darkMode={$darkMode}>
              <StreakIcon>🔥</StreakIcon>
              <div>
                <StatValue>{stats.streak}</StatValue>
                <StatLabel>Dias de Sequência</StatLabel>
              </div>
            </Streak>

            <Grid>
              <StatCard $darkMode={$darkMode}>
                <StatIcon>📚</StatIcon>
                <StatValue>{vocabulary.length}</StatValue>
                <StatLabel>Total de Palavras</StatLabel>
              </StatCard>

              <StatCard $darkMode={$darkMode}>
                <StatIcon>✨</StatIcon>
                <StatValue>{stats.wordsToday}</StatValue>
                <StatLabel>Palavras Hoje</StatLabel>
              </StatCard>

              <StatCard $darkMode={$darkMode}>
                <StatIcon>⏱️</StatIcon>
                <StatValue>{Math.round(stats.totalStudyTime)}</StatValue>
                <StatLabel>Minutos de Estudo</StatLabel>
              </StatCard>

              <StatCard $darkMode={$darkMode}>
                <StatIcon>⭐</StatIcon>
                <StatValue>{vocabulary.filter(v => v.isFavorite).length}</StatValue>
                <StatLabel>Favoritos</StatLabel>
              </StatCard>
            </Grid>

            <ChartContainer $darkMode={$darkMode}>
              <StatLabel>Precisão Geral</StatLabel>
              <ProgressRing>
                <svg width="120" height="120">
                  <ProgressCircle
                    $darkMode={$darkMode}
                    $isBackground
                    cx="60"
                    cy="60"
                    r="45"
                    strokeDasharray={circumference}
                  />
                  <ProgressCircle
                    $darkMode={$darkMode}
                    $isBackground={false}
                    cx="60"
                    cy="60"
                    r="45"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <ProgressText>{accuracy}%</ProgressText>
              </ProgressRing>
            </ChartContainer>
          </>
        )}
      </Content>
    </Container>
  );
};

export default StatsPanel;

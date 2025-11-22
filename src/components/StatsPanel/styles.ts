import styled from 'styled-components';

export const Container = styled.div<{ $darkMode: boolean }>`
  width: 100%;
  height: 100%;
  background: ${props => props.$darkMode 
    ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'
    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  color: white;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const Header = styled.div<{ $darkMode: boolean }>`
  padding: 24px;
  border-bottom: 1px solid ${props => props.$darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.3)'};
  display: flex;
  justify-content: space-between;
  align-items: center;
  backdrop-filter: blur(10px);
`;

export const Title = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const CloseButton = styled.button<{ $darkMode: boolean }>`
  background: ${props => props.$darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.2)'};
  border: none;
  color: white;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.$darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.3)'};
    transform: rotate(90deg);
  }
`;

export const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 24px;
`;

export const Streak = styled.div<{ $darkMode: boolean }>`
  background: ${props => props.$darkMode 
    ? 'rgba(255,255,255,0.05)'
    : 'rgba(255,255,255,0.2)'};
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  border: 1px solid ${props => props.$darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.3)'};
  box-shadow: 0 8px 32px rgba(0,0,0,0.1);
`;

export const StreakIcon = styled.div`
  font-size: 48px;
  animation: pulse 2s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
`;

export const StatCard = styled.div<{ $darkMode: boolean }>`
  background: ${props => props.$darkMode 
    ? 'rgba(255,255,255,0.05)'
    : 'rgba(255,255,255,0.2)'};
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  border: 1px solid ${props => props.$darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.3)'};
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  }
`;

export const StatIcon = styled.div`
  font-size: 32px;
  margin-bottom: 8px;
`;

export const StatValue = styled.div`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 4px;
`;

export const StatLabel = styled.div`
  font-size: 13px;
  opacity: 0.9;
  font-weight: 500;
`;

export const ChartContainer = styled.div<{ $darkMode: boolean }>`
  background: ${props => props.$darkMode 
    ? 'rgba(255,255,255,0.05)'
    : 'rgba(255,255,255,0.2)'};
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  border: 1px solid ${props => props.$darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.3)'};
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);
`;

export const ProgressRing = styled.div`
  position: relative;
  display: inline-block;
  margin-top: 16px;
`;

export const ProgressCircle = styled.circle<{ $darkMode: boolean; $isBackground: boolean }>`
  fill: none;
  stroke: ${props => {
    if (props.$isBackground) {
      return props.$darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.3)';
    }
    return 'white';
  }};
  stroke-width: 8;
  stroke-linecap: round;
  transform: rotate(-90deg);
  transform-origin: 50% 50%;
  transition: stroke-dashoffset 1s ease;
`;

export const ProgressText = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 28px;
  font-weight: 700;
`;

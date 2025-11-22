import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const TooltipContainer = styled.div<{ x: number; y: number; $darkMode: boolean }>`
  position: fixed;
  left: ${props => props.x}px;
  top: ${props => props.y}px;
  transform: translate(-50%, -100%);
  z-index: 9999;
  animation: ${fadeIn} 0.3s ease;
`;

export const TooltipContent = styled.div<{ $darkMode: boolean }>`
  background: ${props => props.darkMode ? '#2d2d2d' : 'white'};
  color: ${props => props.darkMode ? '#e0e0e0' : '#333'};
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  min-width: 300px;
  max-width: 400px;
  border: 1px solid ${props => props.darkMode ? '#444' : '#e0e0e0'};
`;

export const TooltipHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
`;

export const OriginalText = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
  margin-bottom: 5px;
  word-wrap: break-word;
`;

export const CloseButton = styled.button<{ $darkMode: boolean }>`
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: ${props => props.darkMode ? '#e0e0e0' : '#666'};
  padding: 0;
  line-height: 1;
  transition: transform 0.2s;
  
  &:hover {
    transform: scale(1.2);
  }
`;

export const TranslatedText = styled.div`
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 15px;
  line-height: 1.5;
`;

export const LoadingSpinner = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-size: 14px;
  color: #999;
`;

export const TooltipActions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;
`;

export const ActionButton = styled.button<{ $darkMode: boolean; variant?: 'primary' | 'secondary' }>`
  padding: 8px 16px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 5px;
  
  ${props => props.variant === 'primary' ? `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }
  ` : `
    background: ${props.darkMode ? '#3d3d3d' : '#f0f0f0'};
    color: ${props.darkMode ? '#e0e0e0' : '#333'};
    
    &:hover {
      background: ${props.darkMode ? '#4d4d4d' : '#e0e0e0'};
    }
  `}
`;

export const ErrorMessage = styled.div`
  color: #ff6b6b;
  font-size: 14px;
  padding: 10px;
  text-align: center;
`;

export const Arrow = styled.div<{ $darkMode: boolean }>`
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 8px solid ${props => props.darkMode ? '#2d2d2d' : 'white'};
`;

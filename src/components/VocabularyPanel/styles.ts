import styled from 'styled-components';

export const PanelContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
`;

export const PanelHeader = styled.div<{ $darkMode: boolean }>`
  padding: 20px;
  border-bottom: 1px solid ${props => props.darkMode ? '#444' : '#e0e0e0'};
`;

export const PanelTitle = styled.h2`
  font-size: 24px;
  margin: 0 0 10px 0;
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const SearchInput = styled.input<{ $darkMode: boolean }>`
  width: 100%;
  padding: 12px;
  border: 1px solid ${props => props.darkMode ? '#444' : '#ddd'};
  border-radius: 8px;
  font-size: 14px;
  background: ${props => props.darkMode ? '#3d3d3d' : 'white'};
  color: ${props => props.darkMode ? '#e0e0e0' : '#333'};
  margin-bottom: 10px;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

export const FilterButtons = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

export const FilterButton = styled.button<{ $darkMode: boolean; $active: boolean }>`
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  background: ${props => props.active 
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
    : props.darkMode ? '#3d3d3d' : '#f0f0f0'};
  color: ${props => props.active ? 'white' : props.darkMode ? '#e0e0e0' : '#666'};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

export const VocabularyList = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 10px;
`;

export const VocabularyItem = styled.div<{ $darkMode: boolean }>`
  padding: 15px;
  margin-bottom: 10px;
  background: ${props => props.darkMode ? '#3d3d3d' : '#f9f9f9'};
  border-radius: 10px;
  border: 1px solid ${props => props.darkMode ? '#444' : '#e0e0e0'};
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateX(5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
`;

export const WordHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

export const Word = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
`;

export const ItemActions = styled.div`
  display: flex;
  gap: 5px;
`;

export const IconButton = styled.button<{ $darkMode: boolean }>`
  background: transparent;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 2px;
  transition: transform 0.2s;
  
  &:hover {
    transform: scale(1.2);
  }
`;

export const Translation = styled.div<{ $darkMode: boolean }>`
  font-size: 14px;
  color: ${props => props.darkMode ? '#b0b0b0' : '#666'};
  margin-bottom: 8px;
`;

export const ItemMeta = styled.div<{ $darkMode: boolean }>`
  font-size: 12px;
  color: ${props => props.darkMode ? '#888' : '#999'};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 40px;
  text-align: center;
  color: #999;
  
  .icon {
    font-size: 60px;
    margin-bottom: 20px;
  }
  
  .text {
    font-size: 16px;
  }
`;

export const Stats = styled.div<{ $darkMode: boolean }>`
  padding: 15px 20px;
  border-top: 1px solid ${props => props.darkMode ? '#444' : '#e0e0e0'};
  display: flex;
  justify-content: space-around;
  font-size: 12px;
`;

export const StatItem = styled.div`
  text-align: center;
  
  .value {
    font-size: 20px;
    font-weight: 600;
    color: #667eea;
  }
  
  .label {
    color: #999;
    margin-top: 5px;
  }
`;

export const ExportButton = styled.button<{ $darkMode: boolean }>`
  width: calc(100% - 40px);
  margin: 10px 20px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  }
`;

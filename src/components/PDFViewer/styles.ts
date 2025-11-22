import styled from 'styled-components';

export const ViewerContainer = styled.div<{ $darkMode: boolean }>`
  display: flex;
  height: 100vh;
  background: ${props => props.$darkMode ? '#1a1a1a' : '#f5f5f5'};
  color: ${props => props.$darkMode ? '#e0e0e0' : '#333'};
  transition: all 0.3s ease;
`;

export const Sidebar = styled.div<{ $isOpen: boolean; $darkMode: boolean }>`
  width: ${props => props.$isOpen ? '350px' : '0'};
  background: ${props => props.$darkMode ? '#2d2d2d' : 'white'};
  overflow-y: auto;
  overflow-x: hidden;
  transition: width 0.3s ease;
  border-right: 1px solid ${props => props.$darkMode ? '#444' : '#e0e0e0'};
  box-shadow: ${props => props.$isOpen ? '2px 0 10px rgba(0,0,0,0.1)' : 'none'};
`;

export const MainContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const Toolbar = styled.div<{ $darkMode: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
  background: ${props => props.$darkMode ? '#2d2d2d' : 'white'};
  border-bottom: 1px solid ${props => props.$darkMode ? '#444' : '#e0e0e0'};
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  gap: 15px;
  flex-wrap: wrap;
`;

export const ToolbarGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const ToolbarButton = styled.button<{ $darkMode: boolean; $active?: boolean }>`
  padding: 10px 15px;
  background: ${props => props.$active 
    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
    : props.$darkMode ? '#3d3d3d' : '#f0f0f0'};
  color: ${props => props.$active ? 'white' : props.$darkMode ? '#e0e0e0' : '#333'};
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 5px;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

export const PageInfo = styled.div<{ $darkMode: boolean }>`
  padding: 8px 15px;
  background: ${props => props.$darkMode ? '#3d3d3d' : '#f0f0f0'};
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
`;

export const PDFContainer = styled.div`
  flex: 1;
  overflow: auto;
  display: flex;
  justify-content: center;
  padding: 20px;
  position: relative;
`;

export const PDFWrapper = styled.div<{ $zoom: number }>`
  transform: scale(${props => props.$zoom});
  transform-origin: top center;
  transition: transform 0.3s ease;
  user-select: text;
  cursor: text;
  
  .react-pdf__Page {
    margin-bottom: 20px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    position: relative;
  }
  
  .react-pdf__Page__canvas {
    max-width: 100%;
    height: auto !important;
  }
  
  .react-pdf__Page__textContent {
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    overflow: hidden !important;
    opacity: 1 !important;
    line-height: 1 !important;
    user-select: text !important;
    cursor: text !important;
    
    span {
      color: transparent !important;
      position: absolute;
      white-space: pre;
      cursor: text;
      transform-origin: 0% 0%;
      user-select: text !important;
      
      &:hover {
        background-color: rgba(102, 126, 234, 0.2) !important;
      }
    }
    
    ::selection {
      background: rgba(102, 126, 234, 0.4);
    }
  }
`;

export const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  font-size: 18px;
`;

export const ZoomControl = styled.div<{ $darkMode: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 15px;
  background: ${props => props.$darkMode ? '#3d3d3d' : '#f0f0f0'};
  border-radius: 8px;
`;

export const ZoomValue = styled.span`
  min-width: 60px;
  text-align: center;
  font-weight: 600;
`;

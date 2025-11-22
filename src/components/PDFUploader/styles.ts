import styled, { keyframes } from 'styled-components';

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(20px); }
`;

const bounce = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: 100vh;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;

  &::before {
    content: '';
    position: fixed;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    top: -250px;
    right: -250px;
    animation: ${float} 6s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: fixed;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
    bottom: -200px;
    left: -200px;
    animation: ${float} 8s ease-in-out infinite reverse;
  }
`;

export const Content = styled.div`
  max-width: 1400px;
  width: 100%;
  z-index: 1;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
  color: white;
`;

export const Logo = styled.div`
  font-size: 64px;
  margin-bottom: 16px;
  animation: ${bounce} 2s ease-in-out infinite;
`;

export const Title = styled.h1`
  font-size: 48px;
  font-weight: 700;
  margin: 0 0 12px 0;
  background: linear-gradient(135deg, #fff 0%, #e0e7ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const Subtitle = styled.p`
  font-size: 18px;
  opacity: 0.95;
  margin: 0;
  font-weight: 400;
`;

export const UploadBox = styled.div<{ $isDragging: boolean }>`
  background: ${props => props.$isDragging 
    ? 'rgba(255, 255, 255, 0.25)'
    : 'rgba(255, 255, 255, 0.15)'};
  backdrop-filter: blur(20px);
  border: 3px dashed ${props => props.$isDragging ? 'white' : 'rgba(255, 255, 255, 0.4)'};
  border-radius: 24px;
  padding: 60px 40px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: ${props => props.$isDragging 
    ? '0 20px 60px rgba(0,0,0,0.3)'
    : '0 10px 40px rgba(0,0,0,0.2)'};
  transform: ${props => props.$isDragging ? 'scale(1.02)' : 'scale(1)'};
  position: relative;
  overflow: hidden;
  max-width: 700px;
  margin: 0 auto;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
    opacity: ${props => props.$isDragging ? 1 : 0};
    transition: opacity 0.3s ease;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: white;
    transform: scale(1.02);
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  }
`;

export const UploadIcon = styled.div<{ $isDragging: boolean }>`
  font-size: 80px;
  margin-bottom: 20px;
  animation: ${props => props.$isDragging ? pulse : float} 2s ease-in-out infinite;
`;

export const UploadText = styled.p`
  color: white;
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 12px 0;
`;

export const UploadSubtext = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: 16px;
  margin: 0 0 24px 0;
`;

export const BrowseButton = styled.button`
  background: white;
  color: #667eea;
  border: none;
  padding: 14px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.2);
    background: #f8f9ff;
  }

  &:active {
    transform: translateY(0);
  }
`;

export const HiddenInput = styled.input`
  display: none;
`;

export const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  margin-top: 40px;
`;

export const Feature = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  color: white;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  }
`;

export const FeatureIcon = styled.div`
  font-size: 36px;
  margin-bottom: 12px;
`;

export const FeatureText = styled.div`
  font-size: 14px;
  font-weight: 500;
  opacity: 0.95;
`;

export const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 48px 0 32px;
  color: white;
  opacity: 0.9;

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  }
`;

export const DividerText = styled.span`
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
`;

export const BooksSection = styled.div`
  margin-top: 32px;
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  color: white;
`;

export const SectionTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

export const FilterButton = styled.button<{ $active: boolean }>`
  background: ${props => props.$active 
    ? 'white'
    : 'rgba(255, 255, 255, 0.15)'};
  color: ${props => props.$active ? '#667eea' : 'white'};
  border: 1px solid ${props => props.$active 
    ? 'white'
    : 'rgba(255, 255, 255, 0.3)'};
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.$active 
      ? 'white'
      : 'rgba(255, 255, 255, 0.25)'};
    transform: translateY(-2px);
  }
`;

export const BooksGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 24px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
  }
`;

export const BookCard = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;

  &:hover {
    transform: translateY(-8px) scale(1.02);
    background: rgba(255, 255, 255, 0.2);
    box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    border-color: rgba(255, 255, 255, 0.5);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover::before {
    opacity: 1;
  }
`;

export const BookCover = styled.div`
  position: relative;
  width: 100%;
  height: 320px;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  ${BookCard}:hover & img {
    transform: scale(1.1);
  }
`;

export const BookBadge = styled.div<{ $level: string }>`
  position: absolute;
  top: 12px;
  right: 12px;
  background: ${props => {
    switch(props.$level) {
      case 'Beginner': return 'rgba(34, 197, 94, 0.9)';
      case 'Intermediate': return 'rgba(234, 179, 8, 0.9)';
      case 'Advanced': return 'rgba(239, 68, 68, 0.9)';
      default: return 'rgba(100, 116, 139, 0.9)';
    }
  }};
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
`;

export const BookInfo = styled.div`
  padding: 20px;
  color: white;
`;

export const BookTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 8px 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const BookAuthor = styled.p`
  font-size: 14px;
  opacity: 0.9;
  margin: 0 0 12px 0;
  font-weight: 500;
`;

export const BookDescription = styled.p`
  font-size: 13px;
  opacity: 0.85;
  margin: 0 0 16px 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const BookMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  opacity: 0.9;
`;

export const BookPages = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const BookRating = styled.span`
  display: flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: white;
  opacity: 0.7;

  .icon {
    font-size: 64px;
    margin-bottom: 16px;
  }

  .text {
    font-size: 18px;
  }
`;

export const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  color: white;
`;

export const LoadingSpinner = styled.div`
  width: 60px;
  height: 60px;
  border: 4px solid rgba(255, 255, 255, 0.2);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

export const LoadingText = styled.div`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
`;

export const LoadingSubtext = styled.div`
  font-size: 14px;
  opacity: 0.8;
`;

export const QuickStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 32px 0;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
`;

export const StatBox = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  color: white;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    background: rgba(255, 255, 255, 0.2);
  }
`;

export const StatNumber = styled.div`
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #fff 0%, #e0e7ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const StatLabel = styled.div`
  font-size: 14px;
  opacity: 0.9;
  font-weight: 500;
`;

export const HowItWorks = styled.div`
  max-width: 700px;
  margin: 40px auto;
  padding: 32px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  color: white;
`;

export const HowItWorksTitle = styled.h3`
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 24px 0;
  text-align: center;
`;

export const Steps = styled.div`
  display: grid;
  gap: 16px;
`;

export const Step = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateX(8px);
  }
`;

export const StepNumber = styled.div`
  min-width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
  color: #667eea;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
`;

export const StepContent = styled.div`
  flex: 1;
`;

export const StepTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
`;

export const StepDescription = styled.div`
  font-size: 14px;
  opacity: 0.9;
  line-height: 1.5;
`;
